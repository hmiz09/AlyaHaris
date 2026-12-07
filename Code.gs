// =========================================================================
// GOOGLE APPS SCRIPT: WEDDING PLANNER SYNC v2
// =========================================================================
// HONEST DESCRIPTION OF THE BACKEND:
// This is NOT a spreadsheet. There is no SpreadsheetApp here and no sheet
// rows. Data lives in Apps Script PropertiesService, split into chunks of
// about 8000 characters per property, because one property value is limited
// to roughly 9 KB. Main data and Inspirasi photos are stored separately:
//
//   wd_meta          JSON: { v:2, hash, chunks, updated, images:{id:{hash,chunks}} }
//   wd_main_0..n     chunks of the main JSON string (photos replaced by
//                    "imgref:<id>" references inside that JSON)
//   wd_img_<id>_0..n chunks of one Inspirasi photo (a data: URL)
//
// Old v1 data (single "wedding_data" property) is still readable: if no
// wd_meta exists yet, doGet falls back to that property, and the first v2
// save migrates everything to the chunked format. The old property can be
// deleted by hand afterwards (Project Settings, Script Properties).
//
// HOW TO DEPLOY (owner does this, in the Apps Script editor):
// 1. Paste this whole file over the old Code.gs and save.
// 2. Deploy, Manage deployments, edit the existing deployment (or New
//    deployment), type Web app, Execute as: Me, Who has access: Anyone.
//    The web app URL stays the same when editing the existing deployment.
// 3. OPTIONAL BUT RECOMMENDED, sync token: open Project Settings (gear),
//    Script Properties, Add script property: name SYNC_TOKEN, value a long
//    random phrase you invent. The server only enforces the token when this
//    property exists. The same token is typed once inside the web app
//    (click the sync badge, or "Masukkan token" on the error banner); it is
//    kept in the browser localStorage, never in the repo or config.js.
// =========================================================================

var CHUNK_SIZE = 8000;
var META_KEY = "wd_meta";
var MAIN_PREFIX = "wd_main_";
var IMG_PREFIX = "wd_img_";
var LEGACY_KEY = "wedding_data";

function props_() { return PropertiesService.getScriptProperties(); }

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function checkToken_(given) {
  var expected = props_().getProperty("SYNC_TOKEN");
  if (!expected) return true; // token is enforced only when the owner set one
  return given === expected;
}

function simpleHash_(str) {
  var hh = 0x811c9dc5;
  for (var i = 0; i < str.length; i++) {
    hh ^= str.charCodeAt(i);
    hh = Math.imul(hh, 0x01000193);
  }
  return ("0000000" + (hh >>> 0).toString(16)).slice(-8);
}

function splitWrite_(prefix, str) {
  var p = props_();
  var n = Math.max(1, Math.ceil(str.length / CHUNK_SIZE));
  for (var i = 0; i < n; i++) {
    p.setProperty(prefix + i, str.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE));
  }
  return n;
}

function readChunks_(prefix, n) {
  var p = props_();
  var out = "";
  for (var i = 0; i < n; i++) out += p.getProperty(prefix + i) || "";
  return out;
}

function deleteChunks_(prefix, n) {
  var p = props_();
  for (var i = 0; i < n; i++) p.deleteProperty(prefix + i);
}

function readMeta_() {
  var raw = props_().getProperty(META_KEY);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (e) { return null; }
}

function readMainString_() {
  var meta = readMeta_();
  if (meta && meta.chunks) return readChunks_(MAIN_PREFIX, meta.chunks);
  return props_().getProperty(LEGACY_KEY); // v1 fallback, may be null
}

function doGet(e) {
  var params = (e && e.parameter) || {};
  if (!checkToken_(params.token)) {
    return jsonOut_({ error: "unauthorized", status: 401 });
  }

  var meta = readMeta_();

  // Lightweight verification: tiny payload, main data is never assembled.
  if (params.meta) {
    if (!meta) return jsonOut_({ v: 0, hash: null, legacy: true });
    var imgHashes = {};
    Object.keys(meta.images || {}).forEach(function (id) { imgHashes[id] = meta.images[id].hash; });
    return jsonOut_({ v: 2, hash: meta.hash, chunks: meta.chunks, updated: meta.updated, images: imgHashes });
  }

  // Full load (used once at startup): envelope { data, images }.
  var mainStr = readMainString_();
  var data = {};
  if (mainStr) { try { data = JSON.parse(mainStr); } catch (err) { data = {}; } }
  var images = {};
  if (meta && meta.images) {
    Object.keys(meta.images).forEach(function (id) {
      images[id] = readChunks_(IMG_PREFIX + id + "_", meta.images[id].chunks);
    });
  }
  return jsonOut_({ v: meta ? 2 : 0, hash: meta ? meta.hash : null, data: data, images: images });
}

function doPost(e) {
  var env = {};
  try { env = JSON.parse(e.postData.contents); } catch (err) { env = {}; }
  if (!checkToken_(env.token)) {
    return jsonOut_({ error: "unauthorized", status: 401 });
  }

  var meta = readMeta_() || { v: 2, hash: null, chunks: 0, images: {} };
  if (!meta.images) meta.images = {};

  // Main data: written only when the client actually sent it (delta).
  if (env.data != null) {
    var mainStr = typeof env.data === "string" ? env.data : JSON.stringify(env.data);
    if (meta.chunks) deleteChunks_(MAIN_PREFIX, meta.chunks);
    meta.chunks = splitWrite_(MAIN_PREFIX, mainStr);
    meta.hash = env.hash || simpleHash_(mainStr);
  }

  // Photos: written/deleted per item id, never inside the main JSON.
  if (env.images) {
    Object.keys(env.images).forEach(function (id) {
      if (meta.images[id]) deleteChunks_(IMG_PREFIX + id + "_", meta.images[id].chunks);
      var n = splitWrite_(IMG_PREFIX + id + "_", String(env.images[id]));
      meta.images[id] = {
        hash: (env.imageHashes && env.imageHashes[id]) || simpleHash_(String(env.images[id])),
        chunks: n
      };
    });
  }
  if (env.deleteImages && env.deleteImages.length) {
    env.deleteImages.forEach(function (id) {
      if (meta.images[id]) { deleteChunks_(IMG_PREFIX + id + "_", meta.images[id].chunks); delete meta.images[id]; }
    });
  }

  meta.v = 2;
  meta.updated = new Date().toISOString();
  props_().setProperty(META_KEY, JSON.stringify(meta));
  return jsonOut_({ status: "success", hash: meta.hash });
}
