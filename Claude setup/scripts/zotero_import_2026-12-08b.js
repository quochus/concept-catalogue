// Concept catalogue -> Zotero: literature top-up and group-library fix (built by Claude, 8 Dec 2026, batch b).
// HOW TO RUN: Zotero > Tools > Developer > Run JavaScript.
//   Tick "Run as async function", paste this whole file, press Run.
//   This file is LIVE (DRY_RUN = false): it changes your library when you press Run.
// What it does (additive only: nothing is moved, deleted or merged):
//   1. Imports 24 new papers (DOIs checked on Crossref on 8 Dec 2026) into thin folders: Food wholesaling,
//      Food distribution and logistics, Food processing, Informal food sector, Ecosystem-based adaptation,
//      Food hubs, Incentives, Food culture identity & heritage.
//   2. Files 14 existing My Library items into the matching concept folders (Food production, Food environment,
//      Food security, Food system governance, Food processing, Informal food sector, Food wholesaling).
//   3. Copies 9 items (with PDFs) that the catalogue cites from the FECB_Alliance group library into My Library,
//      because Zotero links to group items do not open from the catalogue. The group items stay as they are.
//   4. Copies 2 group PDFs onto My Library items that have no PDF.
//   5. Tries Find Available PDF for touched items without one; erases any download that is not a PDF.
//   6. Ends with a summary, the old -> new keys of the copies, and a folder check.
//   Every item touched gets the tag below.

const DRY_RUN = false;                 // LIVE run (set to true to only list what it would do)
const TAG = "_cc-import 2026-12-08b";
const DELAY_MS = 1500;

const FOLDERS = [
  { id: "G01", key: "D6FH243K", name: "Food wholesaling", page: "Food wholesaling",
    dois: [{ doi: "10.1007/s12571-021-01224-1", note: "Reardon et al. 2021, Quiet Revolution by SMEs in the midstream: wholesale, logistics, processing" },
      { doi: "10.22434/ifamr2022.0138", note: "Reardon et al. 2023, Resilience innovations revolutionizing logistics, wholesale and retail" }], manual: [],
    items: ["F9VADKHF"] },
  { id: "G02", key: "QV6CWQ7W", name: "Food distribution and logistics", page: "Food distribution and logistics",
    dois: [{ doi: "10.1098/rsta.2013.0302", note: "Jedermann et al. 2014, Reducing food losses by intelligent food logistics" },
      { doi: "10.3390/logistics5010002", note: "Jagtap et al. 2020, Food Logistics 4.0" },
      { doi: "10.1080/00207540802356747", note: "van der Vorst et al. 2009, Simulation modelling for food supply chain redesign" },
      { doi: "10.1016/j.ijpe.2013.12.012", note: "Soysal et al. 2014, Modelling food logistics networks with emission considerations" },
      { doi: "10.22434/ifamr2022.0138", note: "Reardon et al. 2023 (also filed here)" }], manual: [],
    items: [] },
  { id: "G03", key: "4ACEVYV4", name: "Food processing", page: "Food processing",
    dois: [{ doi: "10.1017/s1368980017000234", note: "Monteiro et al. 2017, The UN Decade of Nutrition, the NOVA food classification" },
      { doi: "10.1017/S1368980018003762", note: "Monteiro et al. 2019, Ultra-processed foods: what they are and how to identify them" },
      { doi: "10.1016/j.gfs.2020.100466", note: "Reardon et al. 2021, The processed food revolution in African food systems" },
      { doi: "10.1111/obr.13126", note: "Baker et al. 2020, Ultra-processed foods and the nutrition transition" }], manual: [],
    items: ["E96888CA"] },
  { id: "G04", key: "D8449DQD", name: "Food production", page: "Food production",
    dois: [], manual: [],
    items: ["IHXZQPIV", "A8LUQUPT", "822YAK6W", "C4UITRR7"] },
  { id: "G05", key: "7VAQXX2Y", name: "Informal food sector", page: "Informal food sector",
    dois: [{ doi: "10.1080/03057070.2011.617532", note: "Crush et al. 2011, Supermarket expansion and the informal food economy" },
      { doi: "10.1007/s12571-020-01078-z", note: "Wegerif 2020, Informal food traders and food security (COVID-19, South Africa)" },
      { doi: "10.2499/9780896292529_06", note: "IFPRI 2017, Informal food markets in Africa’s cities (GFPR chapter)" }], manual: [],
    items: ["CVIPSWVB", "3YZ58T5W"] },
  { id: "G06", key: "G9CVFCT7", name: "Ecosystem-based adaptation", page: "Ecosystem-based adaptation",
    dois: [{ doi: "10.1016/j.cosust.2012.12.001", note: "Munang et al. 2013, Climate change and ecosystem-based adaptation" },
      { doi: "10.1016/j.pecon.2017.05.003", note: "Scarano 2017, Ecosystem-based adaptation: concept, scalability" },
      { doi: "10.1016/j.gloenvcha.2015.11.003", note: "Brink et al. 2016, Cascades of green: EbA in urban areas" }], manual: [],
    items: [] },
  { id: "G07", key: "VRJPT786", name: "Food hubs", page: "Food hubs",
    dois: [{ doi: "10.1080/13549839.2013.797156", note: "Blay-Palmer et al. 2013, Sustainable food hubs" },
      { doi: "10.1016/j.cstp.2014.08.003", note: "Morganti et al. 2015, City logistics for perishables: Parma’s food hub" }], manual: [],
    items: [] },
  { id: "G08", key: "S2FEZ8YC", name: "Incentives", page: "Incentives",
    dois: [{ doi: "10.1007/s13593-014-0237-2", note: "Lefebvre et al. 2014, Incentives and policies for IPM in Europe" },
      { doi: "10.1016/j.jenvman.2019.04.107", note: "Bopp et al. 2019, Farmers’ intrinsic motivation and policy incentives" },
      { doi: "10.1016/j.agee.2012.04.017", note: "Garbach et al. 2012, Payment for ecosystem services: positive incentives" }], manual: [],
    items: [] },
  { id: "G09", key: "KQ6FTX77", name: "Food culture, identity & heritage", page: "Food culture, identity & heritage",
    dois: [{ doi: "10.1111/1467-9523.00061", note: "Bessière 1998, Local development and heritage: traditional food and cuisine" },
      { doi: "10.1057/palgrave.pb.5990051", note: "Tellström et al. 2006, Consuming heritage: local food culture in branding" },
      { doi: "10.3390/su141811311", note: "Swiderska et al. 2022, Indigenous Peoples’ food systems and biocultural heritage" }], manual: [],
    items: [] },
  { id: "G10", key: "NQNMXQ9V", name: "Food environment", page: "Food environment",
    dois: [], manual: [],
    items: ["M87JF3EP", "PIG5AHU8"] },
  { id: "G11", key: "3NVTJUKX", name: "Food security", page: "Food security",
    dois: [], manual: [],
    items: ["KZWBJYIH", "M32765QF"] },
  { id: "G12", key: "VY9CCUMD", name: "Food system governance", page: "Food system governance",
    dois: [], manual: [],
    items: ["UQCLMQ6Y", "ENCNNCP4", "M32765QF"] },
];

const GROUP_NAME = "FECB_Alliance";
// Group-library items cited in the catalogue with no copy in My Library: copy each (with its PDF) into My Library
// and file the copy. The group item itself is left untouched.
const GROUP_COPY = [
  { key: "3KNLH45N", folders: ["NDDC87IU"], note: "Co-created food system profiles (Food systems approach)" },
  { key: "LYDXGNZC", folders: ["NQNMXQ9V", "92HAHT3R"], note: "Food environment research in Vietnam: a desk review" },
  { key: "CKAR5YDV", folders: ["4ACEVYV4"], note: "UPF exposure and adverse health outcomes (BMJ)" },
  { key: "THZGU74Y", folders: ["4ACEVYV4", "FBHWMX7M", "7BANH8RM"], note: "Bene et al. 2026, UPF consumption on a rural-urban gradient in Vietnam" },
  { key: "4RRCR4RX", folders: ["F4MF4Y8B"], note: "State of food systems worldwide (countdown)" },
  { key: "ALZKDR9Y", folders: ["F4MF4Y8B"], note: "Measuring the end of hunger: knowledge politics" },
  { key: "AP8A6AUA", folders: ["F4MF4Y8B"], note: "Vietnam integrates Alliance climate mobility indicators" },
  { key: "WDVUAM8M", folders: ["3NVTJUKX"], note: "The history of hunger: counting calories" },
  { key: "9J3R6CSE", folders: ["3NVTJUKX"], note: "Food security measurement in a global context (FIES)" },
];
// Items already in My Library without a PDF whose group copy has one: copy the group PDF to the My Library item.
const GROUP_PDF = [
  { from: "2I34VI75", to: "M87JF3EP", note: "Ambikapathi et al. 2021, Informal food environment (Tanzania)" },
  { from: "XGQJDEEI", to: "3YZ58T5W", note: "Giroux et al. 2021, Informal vendors and food systems planning" },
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


// ---- group-library copies ----
const grp = Zotero.Groups.getAll().find(g => g.name === GROUP_NAME);
if (!grp) say(`Group "${GROUP_NAME}" not found: group copies skipped.`);
else {
  const glib = grp.libraryID;
  say(`\nCopies from group "${GROUP_NAME}"`);
  for (const g of GROUP_COPY) {
    const src = Zotero.Items.getByLibraryAndKey(glib, g.key);
    if (!src) { say(`  MISSING group item ${g.key} (${g.note})`); nBad++; continue; }
    const doi = (src.getField("DOI") || "").trim();
    let have = doi ? await findByDOI(doi) : await findByTitle(src.getField("title"));
    const cols = g.folders.map(k => Zotero.Collections.getByLibraryAndKey(lib, k)).filter(Boolean);
    if (have.length) {
      say(`  Already in My Library: ${g.note} -> ${have[0].key}`);
      if (!DRY_RUN) for (const col of cols) if (await fileIt(have[0], col)) nFiled++;
      touched.set(have[0].key, have[0]); continue;
    }
    if (DRY_RUN) { say(`  WOULD COPY ${g.key} (${g.note})`); continue; }
    try {
      const copy = src.clone(lib);
      for (const col of cols) copy.addToCollection(col.id);
      copy.addTag(TAG);
      await copy.saveTx();
      for (const id of src.getAttachments()) {
        const att = Zotero.Items.get(id);
        if (att && !att.deleted && att.attachmentContentType === "application/pdf") {
          await Zotero.Attachments.copyAttachmentToLibrary(att, lib, copy.id);
        }
      }
      touched.set(copy.key, copy); nImp++;
      say(`  COPIED ${g.key} -> ${copy.key}: ${g.note}`);
    } catch (e) { nFail++; say(`  FAILED to copy ${g.key} (${g.note}): ${e}`); }
  }
  for (const p of GROUP_PDF) {
    const src = Zotero.Items.getByLibraryAndKey(glib, p.from);
    const dst = Zotero.Items.getByLibraryAndKey(lib, p.to);
    if (!src || !dst) { say(`  MISSING ${p.from} or ${p.to}`); nBad++; continue; }
    if (hasPDF(dst)) { say(`  ${p.to} already has a PDF`); continue; }
    if (DRY_RUN) { say(`  WOULD COPY PDF ${p.from} -> ${p.to}`); continue; }
    try {
      for (const id of src.getAttachments()) {
        const att = Zotero.Items.get(id);
        if (att && !att.deleted && att.attachmentContentType === "application/pdf") {
          await Zotero.Attachments.copyAttachmentToLibrary(att, lib, dst.id); nPDF++;
          say(`  PDF copied ${p.from} -> ${p.to}: ${p.note}`); break;
        }
      }
      if (!dst.hasTag(TAG)) { dst.addTag(TAG); await dst.saveTx(); }
      touched.set(dst.key, dst);
    } catch (e) { nFail++; say(`  FAILED to copy PDF ${p.from} -> ${p.to}: ${e}`); }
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
