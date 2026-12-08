// Concept catalogue -> Zotero filing (built by Claude, 8 Dec 2026): sources of the 29 entries drafted 7-8 Dec
// (Food security ... Food consumption, plus Nature-based solutions).
// HOW TO RUN: Zotero > Tools > Developer > Run JavaScript.
//   Tick "Run as async function", paste this whole file, press Run.
//   This file is LIVE (DRY_RUN = false): it changes your library when you press Run.
// What it does (additive only: nothing is moved, deleted or merged; items keep the folders they are already in):
//   1. Creates (or reuses) 12 sub-folders: Blue foods and blue transition; Ecosystem-based adaptation; Food distribution and logistics; Food processing; Food production; Food retailing; Food wholesaling; Informal food sector; Livestock transition; Missing middle; Short food supply chains; Traditional and wet markets.
//   2. Imports 3 DOIs checked on Crossref on 8 Dec 2026 (skipped and filed if already in the library):
//      OHHLEP 2022 (One Health); Golden et al. 2021 and Naylor et al. 2021 (Blue foods / Blue transition).
//   3. Files 161 item placements: every item cited on each page goes into that concept's folder.
//   4. Tries Find Available PDF for touched items without a PDF; erases any download that is not a PDF.
//   5. Ends with a summary and a check that no touched item is outside a folder.
//   Every item touched gets the tag below.

const DRY_RUN = false;                 // LIVE run (set to true to only list what it would do)
const TAG = "_cc-import 2026-12-08";
const DELAY_MS = 1500;

const FOLDERS = [
  { id: "F01", key: "3NVTJUKX", name: "", page: "Food security",
    dois: [], manual: [],
    items: ["G7EXNP8T", "Q826NCLA", "9J3R6CSE", "MWQFBRNS", "U4NE2GCY", "2V3WWLNS", "WDVUAM8M", "Z67II7Z7", "ZSYKP86N", "F7P3LYBE"] },
  { id: "F02", key: "KB5HC6YN", name: "", page: "Food sovereignty",
    dois: [], manual: [],
    items: ["Y855628M"] },
  { id: "F03", key: "VH9QVKZV", name: "", page: "Food regime",
    dois: [], manual: [],
    items: ["D89VJ8UY"] },
  { id: "F04", key: "I9I8ZFX4", name: "", page: "Alternative food networks",
    dois: [], manual: [],
    items: ["NLNWPF3E", "JMPIV9QB", "D5BKER8C", "952CKSD5", "7P4P6KTG", "Y6LF5Z86", "WVIE3IMT", "3D7JRN3Q"] },
  { id: "F05", key: "VY9CCUMD", name: "", page: "Food system governance",
    dois: [], manual: [],
    items: ["7CKYT87J", "42JUPD7R", "3DIZ9I45", "U4NE2GCY", "PD6PA7ER", "JWAJJ9PZ", "QH9GMT3P", "VD8LS9ZG"] },
  { id: "F06", key: "F4MF4Y8B", name: "", page: "Food systems metrics and dashboards",
    dois: [], manual: [],
    items: ["AIZBLS6T", "ALZKDR9Y", "QKHXXK5K", "AP8A6AUA", "4RRCR4RX", "YLMDN8JT"] },
  { id: "F07", key: "V6WIT6NR", name: "", page: "Biosecurity",
    dois: [], manual: [],
    items: ["PJ6SATD9"] },
  { id: "F08", key: "7BANH8RM", name: "", page: "Nutrition transition",
    dois: [], manual: [],
    items: ["S7V25SAE", "THZGU74Y", "26523ILG", "XMBSAR74"] },
  { id: "F09", parent: "QEPTCVT6", name: "Livestock transition", page: "Livestock transition",
    dois: [], manual: [],
    items: ["9PBX4HHV", "IYJQZEVS", "YDZF9NCE", "WFJK64KD", "C6PLPGHZ", "LCRJD6GV", "CP7QASVY", "PJ6SATD9", "V5AQ39F9", "PJ2NPGJQ"] },
  { id: "F10", parent: "NZ8RTA5J", name: "Blue foods and blue transition", page: "Blue foods, Blue transition",
    dois: [{ doi: "10.1038/s41586-021-03917-1", note: "Golden et al. 2021, Aquatic foods to nourish nations (Blue foods, B06)" },
      { doi: "10.1038/s41586-021-03308-6", note: "Naylor et al. 2021, A 20-year retrospective review of global aquaculture (Blue foods / Blue transition)" }], manual: [],
    items: ["T9C77THK", "Z5IWWAZJ", "26523ILG", "DQL6895J", "U8HEP5YG", "YCWJHEL4", "6VNRM2HI", "2ID4YTVK", "TPQ395YR"] },
  { id: "F11", parent: "QSVXMQBT", name: "Ecosystem-based adaptation", page: "Ecosystem-based adaptation",
    dois: [], manual: [],
    items: ["IJ3LPGK6", "RZ8NHXYU", "Q7GEZZEH", "3DPX6YB2", "SNJ7VQMW", "4TZHN2DY", "NA7LE4N6"] },
  { id: "F13", key: "NQNMXQ9V", name: "", page: "Food environment",
    dois: [], manual: [],
    items: ["2I34VI75", "LYDXGNZC", "8KQ5MJ8A", "53NY8YKX", "H6AIRA7I"] },
  { id: "F14", key: "Y8WXSWCK", name: "", page: "Supermarket revolution",
    dois: [], manual: [],
    items: ["KUP965VZ", "RN5SE549", "CHHBN5ZR"] },
  { id: "F15", parent: "M8QBVE76", name: "Missing middle", page: "Missing middle",
    dois: [], manual: [],
    items: ["8WIVR7Y3", "HZE4DBXS", "JV8BM78T", "3UVK9XTQ", "7P4P6KTG", "6JXTYFJT", "47GUCMXY", "H9QDPXW9", "5P7IEMZN", "DF3FJNV8"] },
  { id: "F16", key: "EZYNNHUR", name: "", page: "One Health",
    dois: [{ doi: "10.1371/journal.ppat.1010537", note: "OHHLEP et al. 2022, One Health: A new definition (One Health, A12)" }], manual: [],
    items: [] },
  { id: "F17", key: "54BF5XS3", name: "", page: "Food safety",
    dois: [], manual: [],
    items: ["S26AX4D5", "JWAJJ9PZ"] },
  { id: "F18", key: "537QL4SH", name: "", page: "Sustainability transitions",
    dois: [], manual: [],
    items: ["TELSVBIE", "EWZGF9K5", "BFDCT8AZ", "FMTC3CDH", "KBK7RJRF", "MSY44YT7", "N84HB5SU", "7QLDKG9N", "3CRZS489", "CP7QASVY", "NYF9CIUV"] },
  { id: "F19", parent: "M8QBVE76", name: "Informal food sector", page: "Informal food sector",
    dois: [], manual: [],
    items: ["RYRB9KWP", "XGQJDEEI", "CSYHUAN5", "3INX6N7R", "3UVK9XTQ", "Z62DLXQ6", "L85CQU95", "H7TG8PNP"] },
  { id: "F21", parent: "I9I8ZFX4", name: "Short food supply chains", page: "Short food supply chains",
    dois: [], manual: [],
    items: ["NLNWPF3E", "UILE8RSA", "6VI6VL8J", "4NFKA6Y9", "PUJRAKXV", "NMZ4FBCL", "FV87MMPE", "D77FVR8M", "6GZJBFNS"] },
  { id: "F22", parent: "WMC8FS8W", name: "Traditional and wet markets", page: "Traditional markets",
    dois: [], manual: [],
    items: ["S26AX4D5", "4WV5K2NA", "5SGJY6YJ", "H6AIRA7I", "M8GM4VR9", "YTIF468T", "CP6VXQWE", "MS9HZT5K"] },
  { id: "F23", parent: "NZ8RTA5J", name: "Food production", page: "Food production",
    dois: [], manual: [],
    items: ["KRPQBDAL", "ZQ6J5DDQ", "53NY8YKX", "26523ILG", "IMH4Y3AJ", "X3KQ2KJ2", "C4UITRR7"] },
  { id: "F24", parent: "WMC8FS8W", name: "Food processing", page: "Food processing",
    dois: [], manual: [],
    items: ["SABBUQ96", "S7V25SAE", "THZGU74Y", "53NY8YKX", "CKAR5YDV", "H6AIRA7I", "47GUCMXY", "H9QDPXW9"] },
  { id: "F25", parent: "WMC8FS8W", name: "Food distribution and logistics", page: "Food distribution",
    dois: [], manual: [],
    items: ["53NY8YKX", "FV87MMPE", "47GUCMXY", "YTDLKBLK", "PFGNCVGN"] },
  { id: "F26", parent: "WMC8FS8W", name: "Food wholesaling", page: "Food wholesaling",
    dois: [], manual: [],
    items: ["KLK3YEZ2", "UIURXZ26", "4293EXYF", "AKPWT7IB", "47GUCMXY"] },
  { id: "F27", parent: "WMC8FS8W", name: "Food retailing", page: "Food retailing",
    dois: [], manual: [],
    items: ["IRS77CTK", "5SGJY6YJ", "53NY8YKX", "KUP965VZ", "H6AIRA7I", "34DCNSVT", "ZNBVVL2Y", "CP6VXQWE"] },
  { id: "F28", key: "FBHWMX7M", name: "", page: "Food consumption",
    dois: [], manual: [],
    items: ["THZGU74Y", "A2RXU4Q3", "ICI4F8KU", "53NY8YKX", "H6AIRA7I", "TNW56ETC", "XV2M4EJ7"] },
];

const PDF_URLS = {};
const DOI_PDF = {};
// ---------------------------------------------------------------------------
const lib = Zotero.Libraries.userLibraryID;
const log = [];
const say = (s) => { log.push(s); Zotero.debug("[cc-import] " + s); };

function hasPDF(item) {
  return item.getAttachments().map(id => Zotero.Items.get(id)).some(a => a && !a.deleted && a.attachmentContentType === "application/pdf");
}
async function tryPDF(item) {
  if (hasPDF(item)) return false;
  try {
    const att = await Zotero.Attachments.addAvailableFile(item);
    if (att && att.attachmentContentType === "application/pdf") return true;
    if (att) { await att.eraseTx(); say(`  Removed non-PDF download for "${item.getField("title").slice(0, 60)}"`); }
  } catch (e) { /* no PDF found */ }
  return false;
}
async function attachFromURL(item, urls) {
  for (const url of [].concat(urls || [])) {
    try {
      const att = await Zotero.Attachments.importFromURL({ libraryID: lib, url, parentItemID: item.id, contentType: "application/pdf" });
      if (att && att.attachmentContentType === "application/pdf") return true;
      if (att) await att.eraseTx();
    } catch (e) { say(`  Could not fetch PDF from ${url}: ${e}`); }
  }
  return false;
}
const made = {};
async function getFolder(f) {
  if (f.key) return Zotero.Collections.getByLibraryAndKey(lib, f.key);
  const parent = f.parentId ? made[f.parentId] : Zotero.Collections.getByLibraryAndKey(lib, f.parent);
  if (!parent && f.parentId && DRY_RUN) { say(`WOULD CREATE folder "${f.name}" inside "${f.parentId}"`); return null; }
  if (!parent) throw new Error(`Parent folder key ${f.parent} not found: stop and tell Claude.`);
  const existing = Zotero.Collections.getByParent(parent.id).find(c => c.name === f.name);
  if (existing) return existing;
  if (DRY_RUN) { say(`WOULD CREATE folder "${f.name}" under "${parent.name}"`); return null; }
  const c = new Zotero.Collection({ libraryID: lib, name: f.name, parentID: parent.id });
  await c.saveTx();
  say(`Created folder "${f.name}" under "${parent.name}"`);
  return c;
}
async function findByDOI(doi) {
  const s = new Zotero.Search(); s.libraryID = lib;
  s.addCondition("DOI", "contains", doi);
  const ids = await s.search();
  return Zotero.Items.get(ids).filter(i => !i.deleted && i.isTopLevelItem() && (i.getField("DOI") || "").toLowerCase().trim() === doi.toLowerCase());
}
async function findByTitle(title) {
  const s = new Zotero.Search(); s.libraryID = lib;
  s.addCondition("title", "is", title);
  const ids = await s.search();
  return Zotero.Items.get(ids).filter(i => !i.deleted && i.isTopLevelItem());
}
async function fileIt(item, col) {
  let changed = false;
  if (!item.inCollection(col.id)) { item.addToCollection(col.id); changed = true; }
  if (!item.hasTag(TAG)) { item.addTag(TAG); changed = true; }
  if (changed) await item.saveTx();
  return changed;
}

const touched = new Map();
let nImp = 0, nSkip = 0, nFail = 0, nFiled = 0, nPDF = 0, nBad = 0, nManual = 0;

for (const f of FOLDERS) {
  const col = await getFolder(f);
  made[f.id] = col;
  say(`\n${f.page} → "${f.name}"`);
  for (const d of f.dois) {
    const have = await findByDOI(d.doi);
    if (have.length) {
      nSkip++;
      if (DRY_RUN || !col) { say(`  ALREADY IN LIBRARY: ${d.note} (would file it)`); continue; }
      if (await fileIt(have[0], col)) nFiled++;
      touched.set(have[0].key, have[0]); say(`  Already in library, filed: ${d.note}`); continue;
    }
    if (DRY_RUN || !col) { say(`  WOULD IMPORT ${d.doi} (${d.note})`); continue; }
    try {
      const tr = new Zotero.Translate.Search();
      tr.setIdentifier({ DOI: d.doi });
      const translators = await tr.getTranslators();
      if (!translators.length) throw new Error("no translator");
      tr.setTranslator(translators);
      const items = await tr.translate({ libraryID: lib, collections: [col.id], saveAttachments: true });
      for (const it of items) { it.addTag(TAG); await it.saveTx(); touched.set(it.key, it); }
      nImp++; say(`  Imported: ${d.note}`);
    } catch (e) { nFail++; say(`  FAILED ${d.doi} (${d.note}): ${e}`); }
    await Zotero.Promise.delay(DELAY_MS);
  }
  for (const m of f.manual) {
    const have = await findByTitle(m.fields.title);
    if (have.length) {
      nSkip++;
      if (DRY_RUN || !col) { say(`  ALREADY IN LIBRARY: ${m.note} (would file it)`); continue; }
      if (await fileIt(have[0], col)) nFiled++;
      touched.set(have[0].key, have[0]); say(`  Already in library, filed: ${m.note}`); continue;
    }
    if (DRY_RUN || !col) { say(`  WOULD ADD BY HAND: ${m.note}`); continue; }
    try {
      const it = new Zotero.Item(m.itemType);
      it.libraryID = lib;
      for (const [k, v] of Object.entries(m.fields)) it.setField(k, v);
      it.setCreators(m.creators);
      it.addToCollection(col.id);
      it.addTag(TAG);
      await it.saveTx();
      touched.set(it.key, it); nManual++; say(`  Added by hand: ${m.note}`);
      if (m.pdf && await attachFromURL(it, m.pdf)) { nPDF++; say(`  PDF attached: ${m.note}`); }
    } catch (e) { nFail++; say(`  FAILED to add ${m.note}: ${e}`); }
  }
  for (const key of f.items) {
    const item = Zotero.Items.getByLibraryAndKey(lib, key);
    if (!item) { say(`  MISSING item key ${key}`); nBad++; continue; }
    if (!item.isTopLevelItem()) { say(`  SKIPPED ${key}: not a top-level item`); nBad++; continue; }
    if (DRY_RUN || !col) { say(`  WOULD FILE ${key} "${item.getField("title").slice(0, 70)}"`); continue; }
    if (await fileIt(item, col)) nFiled++;
    touched.set(key, item);
  }
}

if (!DRY_RUN) {
  for (const [key, urls] of Object.entries(PDF_URLS)) {
    const item = touched.get(key) || Zotero.Items.getByLibraryAndKey(lib, key);
    if (!item || hasPDF(item)) continue;
    if (await attachFromURL(item, urls)) { nPDF++; say(`PDF attached from open-access link: ${item.getField("title").slice(0, 70)}`); }
  }
  for (const item of touched.values()) {
    if (hasPDF(item)) continue;
    const doi = (item.getField("DOI") || "").toLowerCase();
    if (DOI_PDF[doi] && await attachFromURL(item, DOI_PDF[doi])) { nPDF++; say(`PDF attached from open-access link: ${item.getField("title").slice(0, 70)}`); continue; }
    if (await tryPDF(item)) { nPDF++; say(`PDF added: ${item.getField("title").slice(0, 70)}`); }
  }
}

const all = [...touched.values()];
const noFolder = all.filter(i => !i.getCollections().length);
const noPDF = all.filter(i => !hasPDF(i));
say(`\n${DRY_RUN ? "DRY RUN: nothing changed. " : ""}Imported ${nImp}, added by hand ${nManual}, already in library ${nSkip}, failed ${nFail}, newly filed ${nFiled}, missing/skipped keys ${nBad}, PDFs added ${nPDF}.`);
say(noFolder.length ? `NOT IN ANY FOLDER: ${noFolder.map(i => i.key).join(", ")}` : "Check: every touched item is in a folder.");
if (noPDF.length) say(`Still without PDF (${noPDF.length}): ` + noPDF.map(i => `${i.key} "${i.getField("title").slice(0, 50)}"`).join("; "));
return log.join("\n");
