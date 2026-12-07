"use strict";

/* ---------- Sample nursery data ---------- */

const samplePlants = [
  { id: "lav", name: "French lavender", el: "Γαλλική λεβάντα", species: "Lavandula dentata", size: "2 L", qty: 300, category: "Aromatics", priceCents: 420,
    credit: ["RedrumCarol", "CC BY-SA 4.0", "Lavandula_dentata_L_-_Brazil_-_2024.jpg"] },
  { id: "ros", name: "Upright rosemary", el: "Όρθιο δεντρολίβανο", species: "Salvia rosmarinus", size: "2 L", qty: 180, category: "Aromatics", priceCents: 390,
    credit: ["Christian Ferrer", "CC BY 4.0", "Rosmarinus_officinalis_in_Vieussan.jpg"] },
  { id: "san", name: "Cotton lavender", el: "Σαντολίνα", species: "Santolina chamaecyparissus", size: "1 L", qty: 240, category: "Aromatics", priceCents: 310,
    credit: ["David J. Stang", "CC BY-SA 4.0", "Santolina_chamaecyparissus_7zz.jpg"] },
  { id: "cis", name: "Sage-leaved rockrose", el: "Λαδανιά φασκομηλόφυλλη", species: "Cistus salviifolius", size: "2 L", qty: 96, category: "Shrubs", priceCents: null,
    credit: ["Hans Hillewaert", "CC BY-SA 3.0", "Cistus_salviifolius_(plant).jpg"] },
  { id: "myr", name: "Common myrtle", el: "Μυρτιά", species: "Myrtus communis", size: "3 L", qty: 72, category: "Shrubs", priceCents: null,
    credit: ["unknown author", "public domain", "Myrtus_communis.jpg"] },
  { id: "oli", name: "Olive", el: "Ελιά", species: "Olea europaea", size: "5 L", qty: 48, category: "Trees", priceCents: 1850,
    credit: ["Olivepaktehi", "CC BY-SA 4.0", "Flowering_in_pot_tehi_pakistan.jpg"] }
].map(p => ({ ...p, photo: "./assets/plants/" + p.id + ".jpg" }));

const categories = ["Aromatics", "Shrubs", "Trees", "Perennials", "Grasses", "Climbers"];

const groups = [
  { name: "All wholesale buyers", count: 84, description: "Everyone subscribed to wholesale updates." },
  { name: "Landscape contractors", count: 39, description: "Project orders and larger matching quantities." },
  { name: "Garden centres", count: 27, description: "Retail-ready plants and mixed orders." },
  { name: "Design studios", count: 18, description: "Plant inspiration and sourcing for upcoming projects." }
];

const templates = {
  weekly: {
    label: "Weekly catalog", icon: "list", hint: "Everything ready to dispatch this week",
    title: "Ready this week", subject: "This week at Fytagora | Wholesale availability",
    intro: "See what’s ready for upcoming projects and retail orders. Reply to talk through quantities or delivery.",
    layout: "photo", ids: samplePlants.map(p => p.id),
    el: { title: "Έτοιμα αυτή την εβδομάδα", subject: "Αυτή την εβδομάδα στη Fytagora | Διαθεσιμότητα χονδρικής",
      intro: "Δείτε τι είναι έτοιμο για τα επόμενα έργα και τις παραγγελίες λιανικής. Απαντήστε σε αυτό το email για ποσότητες ή παράδοση." }
  },
  offer: {
    label: "Quick offer", icon: "spark", hint: "One batch, new arrival or short-notice deal",
    title: "French lavender is ready", subject: "Fresh batch | French lavender in 2 L pots",
    intro: "This batch is ready for dispatch. Tell us how many you need and when you’d like them.",
    layout: "compact", ids: ["lav"],
    el: { title: "Η γαλλική λεβάντα είναι έτοιμη", subject: "Νέα παρτίδα | Γαλλική λεβάντα σε γλάστρα 2 L",
      intro: "Η παρτίδα είναι έτοιμη για αποστολή. Πείτε μας πόσες γλάστρες χρειάζεστε και πότε τις θέλετε." }
  },
  showcase: {
    label: "Plant showcase", icon: "flower", hint: "A planting idea for a season or project",
    title: "Plants for a sunny border", subject: "Three plants for dry, sunny borders",
    intro: "Three textures for an exposed planting: purple lavender spikes, upright rosemary, and silvery santolina foliage.",
    layout: "photo", ids: ["lav", "ros", "san"],
    el: { title: "Φυτά για ηλιόλουστο παρτέρι", subject: "Τρία φυτά για ξηρά, ηλιόλουστα παρτέρια",
      intro: "Τρεις υφές για μια εκτεθειμένη φύτευση: μωβ στάχυα λεβάντας, όρθιο δεντρολίβανο και το ασημί φύλλωμα της σαντολίνας." }
  }
};

/* Words buyers see: the email, the catalog and the request form. */
const copy = {
  en: {
    nursery: "Fytagora Nursery", from: "From", subject: "Subject", ask: "Ask for price",
    potReady: (size, n) => size + " pot, " + n + " ready",
    viewCatalog: "View the full catalog", requestPlants: "Request plants",
    emailFoot: "Questions about delivery? Reply to this email or call us on 210 000 0000.",
    noSubject: "No subject yet", addHeadline: "Add a headline", addPlants: "Add plants to show them here.",
    where: "Wholesale, Attica", catTitle: "Ready this week",
    catIntro: "Everything ready for dispatch this week. Ask for the quantities you need and we’ll confirm price and delivery.",
    cats: { All: "All", Aromatics: "Aromatics", Shrubs: "Shrubs", Trees: "Trees", Perennials: "Perennials", Grasses: "Grasses", Climbers: "Climbers" },
    catLabel: "Plant category",
    plantsN: n => n + (n === 1 ? " plant" : " plants"), pot: "Pot", ready: "Ready", perPot: "Per pot",
    request: "Request", soldOut: "Sold out this week",
    shopFoot: "Prices exclude VAT and delivery. Quantities change during the week; we confirm every request by phone or email.",
    photos: "Plant photos from Wikimedia Commons:", by: "by",
    formTitle: "Ask for plants", formLead: "Tell Fytagora what you need. They confirm price and delivery within a working day.",
    company: "Company", plant: "Plant", howMany: "How many pots", deliveryBy: "Delivery by", optional: "optional",
    cancel: "Cancel", send: "Send request",
    errCompany: "Add your company name so Fytagora knows who to reply to.",
    errQty: max => "Enter a whole number of pots between 1 and " + max + ", the amount ready this week.",
    sentTitle: "Request sent", sentBody: (q, plant, buyer) => q + " × " + plant + " for " + buyer + ". Fytagora will be in touch to confirm.",
    keep: "Keep browsing", none: "No plants in stock to request right now."
  },
  el: {
    nursery: "Φυτώριο Fytagora", from: "Από", subject: "Θέμα", ask: "Ρωτήστε για τιμή",
    potReady: (size, n) => "γλάστρα " + size + ", " + n + " διαθέσιμα",
    viewCatalog: "Δείτε όλο τον κατάλογο", requestPlants: "Ζητήστε φυτά",
    emailFoot: "Ερωτήσεις για την παράδοση; Απαντήστε σε αυτό το email ή καλέστε μας στο 210 000 0000.",
    noSubject: "Χωρίς θέμα ακόμα", addHeadline: "Προσθέστε τίτλο", addPlants: "Προσθέστε φυτά για να εμφανιστούν εδώ.",
    where: "Χονδρική, Αττική", catTitle: "Έτοιμα αυτή την εβδομάδα",
    catIntro: "Ό,τι είναι έτοιμο για αποστολή αυτή την εβδομάδα. Ζητήστε τις ποσότητες που χρειάζεστε και θα σας επιβεβαιώσουμε τιμή και παράδοση.",
    cats: { All: "Όλα", Aromatics: "Αρωματικά", Shrubs: "Θάμνοι", Trees: "Δέντρα", Perennials: "Πολυετή", Grasses: "Αγρωστώδη", Climbers: "Αναρριχώμενα" },
    catLabel: "Κατηγορία φυτών",
    plantsN: n => n + (n === 1 ? " φυτό" : " φυτά"), pot: "Γλάστρα", ready: "Διαθέσιμα", perPot: "Ανά γλάστρα",
    request: "Ζητήστε", soldOut: "Εξαντλήθηκε αυτή την εβδομάδα",
    shopFoot: "Οι τιμές δεν περιλαμβάνουν ΦΠΑ και μεταφορικά. Οι ποσότητες αλλάζουν μέσα στην εβδομάδα· επιβεβαιώνουμε κάθε αίτημα τηλεφωνικά ή με email.",
    photos: "Φωτογραφίες φυτών από το Wikimedia Commons:", by: "από",
    formTitle: "Ζητήστε φυτά", formLead: "Πείτε στη Fytagora τι χρειάζεστε. Θα σας επιβεβαιώσουν τιμή και παράδοση μέσα σε μία εργάσιμη.",
    company: "Επιχείρηση", plant: "Φυτό", howMany: "Πόσες γλάστρες", deliveryBy: "Παράδοση έως", optional: "προαιρετικό",
    cancel: "Άκυρο", send: "Αποστολή αιτήματος",
    errCompany: "Γράψτε το όνομα της επιχείρησής σας για να ξέρει η Fytagora σε ποιον να απαντήσει.",
    errQty: max => "Γράψτε έναν ακέραιο αριθμό γλαστρών από 1 έως " + max + ", όσες είναι διαθέσιμες αυτή την εβδομάδα.",
    sentTitle: "Το αίτημα στάλθηκε", sentBody: (q, plant, buyer) => q + " × " + plant + " για " + buyer + ". Η Fytagora θα επικοινωνήσει μαζί σας για επιβεβαίωση.",
    keep: "Συνέχεια", none: "Δεν υπάρχουν διαθέσιμα φυτά αυτή τη στιγμή."
  }
};

function campaign(id, type, status, when, overrides = {}) {
  const { label, icon, hint, el, ...content } = templates[type];
  /* Buyers are Greek, so campaigns start in Greek. */
  return { id, type, status, when, lang: "el", audience: groups[0].name, ...structuredClone(content), ...structuredClone(el), ...overrides };
}

const sampleCampaigns = [
  campaign(1, "weekly", "Prepared", "7–11 Dec"),
  campaign(2, "offer", "Draft", "3 Dec"),
  campaign(3, "showcase", "Sent", "27 Nov", { audience: "Design studios" }),
  campaign(4, "weekly", "Sent", "23 Nov", { title: "Διαθεσιμότητα Νοεμβρίου", subject: "Διαθεσιμότητα χονδρικής Νοεμβρίου" })
];

const sampleRequests = [
  { id: "s1", buyer: "Attica Garden Studio", plant: "lav", quantity: 60, date: "", source: "Διαθεσιμότητα Νοεμβρίου", sourceId: 4, received: "24 Nov", handled: false },
  { id: "s2", buyer: "Kifisia Garden Centre", plant: "oli", quantity: 12, date: "2026-12-15", source: "Διαθεσιμότητα Νοεμβρίου", sourceId: 4, received: "25 Nov", handled: false },
  { id: "s3", buyer: "Lithos Landscapes", plant: "ros", quantity: 40, date: "", source: "Φυτά για ηλιόλουστο παρτέρι", sourceId: 3, received: "28 Nov", handled: true }
];

/* ---------- Storage (this browser only) ---------- */

const campaignKey = "fytagora-campaigns-v4";
const requestKey = "fytagora-requests-v4";
const plantKey = "fytagora-plants-v1";

function readDemoList(key, fallback) {
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    return Array.isArray(stored) ? stored : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}
/* A campaign text still at its template default follows the buyer's language. */
function sourceText(c, field) {
  const t = templates[c.type];
  const value = c[field];
  if (!t || (c.lang || "el") === catalogLang) return value;
  const stock = (c.lang || "el") === "el" ? t.el?.[field] : t[field];
  if (value !== stock) return value;
  return catalogLang === "el" ? (t.el?.[field] ?? value) : t[field];
}
function writeDemoList(key, items) {
  try { localStorage.setItem(key, JSON.stringify(items)); return true; } catch {
    setTimeout(() => notify("This browser’s storage is full, so the last change won’t be kept after a reload. Remove some plant photos to make room."), 0);
    return false;
  }
}

const plants = readDemoList(plantKey, samplePlants);
const campaigns = readDemoList(campaignKey, sampleCampaigns);
const requests = readDemoList(requestKey, sampleRequests);

/* ---------- State ---------- */

const screen = document.querySelector("#screen");
const modal = document.querySelector("#modal");
const notice = document.querySelector("#notice");
const labels = { home: "This week", campaigns: "Campaigns", plants: "Plants", catalog: "Buyer catalog", buyers: "Buyer groups", requests: "Buyer requests", edit: "Campaigns", how: "How it works" };

let page = "home";
let current = 1;
let device = "desktop";
let category = "All";
let requestTab = "open";
let catalogCampaign = null;
let catalogLang = "el";
let returnPage = "home";
let messageTimer;
let lastRequestTrigger = null;
let dockObserver = null;
let editingPlant = null;
let pendingPhoto;

/* ---------- Helpers ---------- */

const icons = {
  home: '<path d="M3.5 10.5 12 3.5l8.5 7V20h-5.5v-6h-6v6H3.5z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  inbox: '<path d="M3 13.5h5l1.5 2.5h5l1.5-2.5h5"/><path d="M5.5 5h13l2.5 8.5V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5.5z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/><path d="M15.5 4.6a3.5 3.5 0 0 1 0 6.8M18 14c2.1.8 3.5 3.1 3.5 6"/>',
  eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  leaf: '<path d="M5 19.5C5 11 10.5 5 20 4.5c0 9.5-6 15-14.5 15"/><path d="M5 20l8.5-8.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/>',
  camera: '<path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  up: '<path d="m6 14.5 6-6 6 6"/>',
  down: '<path d="m6 9.5 6 6 6-6"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  back: '<path d="M19 12H5.5M11 6l-6 6 6 6"/>',
  next: '<path d="M5 12h13.5M13 6l6 6-6 6"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8.5 20h7M12 16v4"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
  send: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/>',
  list: '<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.75" cy="6.5" r="1"/><circle cx="4.75" cy="12" r="1"/><circle cx="4.75" cy="17.5" r="1"/>',
  spark: '<path d="M12 3c.7 4.6 2.4 6.3 7 7-4.6.7-6.3 2.4-7 7-.7-4.6-2.4-6.3-7-7 4.6-.7 6.3-2.4 7-7z"/><path d="M19 16.5c.3 1.6.9 2.2 2.5 2.5-1.6.3-2.2.9-2.5 2.5-.3-1.6-.9-2.2-2.5-2.5 1.6-.3 2.2-.9 2.5-2.5z"/>',
  flower: '<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8C12 4.5 10.8 3 9.5 3S7 4.4 7.8 6.4M14.2 9c2.3 0 3.8-1.2 3.8-2.5s-1.4-2.5-3.4-1.7M12 11.2c0 2.3 1.2 3.8 2.5 3.8s2.5-1.4 1.7-3.4M9.8 9C7.5 9 6 10.2 6 11.5S7.4 14 9.4 13.2"/><path d="M12 15v6M12 18.5c-1.5-1.6-3.3-2.2-5-1.8M12 20c1.4-1.2 3-1.6 4.5-1.2"/>',
  reset: '<path d="M4 4.5v5h5"/><path d="M4.6 14.5A7.8 7.8 0 1 0 6.3 7L4 9.5"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'
};
function icon(name) {
  return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (icons[name] || "") + '</svg>';
}
function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach(el => { if (!el.firstChild) el.innerHTML = icon(el.dataset.icon); });
}

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
const isSent = c => c.status === "Sent" || c.status === "Demo sent";
const active = () => campaigns.find(item => item.id === current);
const save = () => writeDemoList(campaignKey, campaigns);
const savePlants = () => writeDemoList(plantKey, plants);
const getPlant = id => plants.find(plant => plant.id === id);
const inStock = () => plants.filter(p => !p.archived);
const idsOf = c => c.ids.filter(id => getPlant(id));
const groupNamed = name => groups.find(g => g.name === name) || groups[0];
const money = { en: new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }), el: new Intl.NumberFormat("el-GR", { style: "currency", currency: "EUR" }) };
const count = new Intl.NumberFormat("en-IE");
const plantName = (p, lang = "en") => (lang === "el" && p.el ? p.el : p.name);
const buyerLang = () => (page === "catalog" ? catalogLang : active()?.lang || "el");

function plantOffer(c, id) {
  const plant = getPlant(id);
  const edits = c?.plantOffers?.[id];
  const priceCents = edits && "priceCents" in edits ? edits.priceCents : plant.priceCents ?? null;
  return { ...plant, quantity: edits?.quantity ?? plant.qty, priceCents };
}
function priceText(priceCents, lang = "en") {
  return priceCents === null ? copy[lang].ask : money[lang].format(priceCents / 100);
}
function parsePrice(text) {
  const parts = /^(\d{1,7})(?:[.,](\d{1,2}))?$/.exec(text.trim());
  return parts ? Number(parts[1]) * 100 + Number((parts[2] || "").padEnd(2, "0")) : null;
}
function photo(p, cls) {
  return p.photo
    ? '<img class="' + cls + '" src="' + safe(p.photo) + '" alt="" loading="lazy">'
    : '<span class="' + cls + ' no-photo" aria-hidden="true">' + icon("leaf") + '</span>';
}
function prettyDate(value) {
  if (!value) return "Flexible";
  const date = new Date(value + "T12:00:00");
  return Number.isNaN(date.getTime()) ? safe(value) : date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}
function requestsFor(c) { return requests.filter(r => r.sourceId != null ? r.sourceId === c.id : r.source === c.title); }
function notify(message) {
  notice.textContent = message;
  notice.hidden = false;
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => (notice.hidden = true), 3200);
}

function badge(status) {
  const style = isSent({ status }) ? "sent" : status === "Prepared" ? "ready" : status === "Needs follow-up" || status === "Low stock" ? "wait" : status === "Handled" ? "sent" : "draft";
  return '<span class="badge ' + style + '">' + safe(status) + '</span>';
}
function button(text, action, kind = "", id = "", iconName = "") {
  return '<button type="button" class="btn ' + kind + '" data-action="' + action + '" data-id="' + safe(id) + '">'
    + (iconName ? icon(iconName) : "") + text + '</button>';
}
function pageTitle(heading, description, action = "") {
  return '<div class="page-title"><div><h1>' + heading + '</h1>' + (description ? '<p>' + description + '</p>' : "") + '</div>' + action + '</div>';
}

/* The garden path: one campaign's route from preparing to buyer requests. */
const stages = ["Prepare", "Review", "Send", "Requests"];
function stageIndex(c) {
  if (isSent(c)) return requestsFor(c).length ? 4 : 3;
  return c.status === "Prepared" ? 1 : 0;
}
function gardenPath(c, extraClass = "") {
  const at = stageIndex(c);
  const replies = requestsFor(c).length;
  return '<ol class="path ' + extraClass + '" aria-label="Campaign progress">' + stages.map((name, i) => {
    const state = i < at ? "done" : i === at ? "now" : "next";
    const note = name === "Requests" && isSent(c) ? (replies ? replies + " in" : "waiting") : "";
    return '<li class="' + state + '"' + (state === "now" ? ' aria-current="step"' : "") + '><span class="stone">'
      + (state === "done" ? icon("check") : "") + '</span><span class="stage">' + name
      + (note ? ' <small>' + note + '</small>' : "") + '</span></li>';
  }).join("") + '</ol>';
}

/* ---------- Overview ---------- */

function home() {
  const weekly = campaigns.find(c => c.type === "weekly" && !isSent(c)) || campaigns.find(c => c.type === "weekly");
  const open = requests.filter(r => !r.handled);
  let hero;
  if (weekly) {
    const offers = idsOf(weekly).map(id => plantOffer(weekly, id));
    const pots = offers.reduce((sum, p) => sum + p.quantity, 0);
    const priced = offers.filter(p => p.priceCents !== null).length;
    const cta = isSent(weekly)
      ? button("Start next week’s catalog", "create", "primary", "weekly", "plus")
      : button(weekly.status === "Prepared" ? "Review and send" : "Continue preparing", "edit", "primary", weekly.id, "next");
    const lead = isSent(weekly)
      ? "This catalog has gone out. Update stock in Plants, then start next week’s."
      : weekly.status === "Prepared"
        ? "The plant list is in and prices are filled where you have them. Check it reads well, choose who gets it, and send."
        : "Pick what’s ready, set prices, and order the list so the plants buyers ask for most come first.";
    hero = '<section class="week">'
      + '<div class="week-photo" role="img" aria-label="Rows of potted French lavender under the olive trees at the nursery"></div>'
      + '<div class="week-copy"><p class="week-when">' + icon("calendar") + 'Week of ' + safe(weekly.when) + '</p>'
      + '<h2>' + safe(weekly.title) + '</h2><p class="week-lead">' + lead + '</p>'
      + gardenPath(weekly, "on-dark")
      + '<dl class="facts"><div><dt>Plants</dt><dd>' + offers.length + '</dd></div>'
      + '<div><dt>Pots ready</dt><dd>' + count.format(pots) + '</dd></div>'
      + '<div><dt>Priced</dt><dd>' + priced + '<span> of ' + offers.length + '</span></dd></div></dl>'
      + '<div class="week-actions">' + cta + '</div></div></section>';
  } else {
    hero = '<section class="week"><div class="week-photo" role="img" aria-label="Rows of potted French lavender"></div><div class="week-copy"><h2>No catalog this week yet</h2><p class="week-lead">Start from this week’s stock list.</p><div class="week-actions">' + button("Start weekly catalog", "create", "primary", "weekly", "plus") + '</div></div></section>';
  }

  const waiting = '<section class="card waiting"><div class="heading"><h2>Waiting on you</h2>' + (open.length ? '<span class="count-pill">' + open.length + '</span>' : "") + '</div>'
    + (open.length
      ? '<ul class="req-list">' + open.slice(0, 3).map(r => {
          const p = getPlant(r.plant);
          return '<li>' + (p ? photo(p, "req-img") : "") + '<div><strong>' + safe(r.buyer) + '</strong><span class="req-what">' + count.format(r.quantity) + ' × ' + safe(p?.name || "Plant") + ' <em>' + safe(p?.size || "") + '</em></span>'
            + '<span class="req-meta">' + (r.date ? "Wants delivery by " + prettyDate(r.date) : "Delivery date flexible") + '</span></div>'
            + button("Mark handled", "toggle-request", "ghost small", r.id, "check") + '</li>';
        }).join("") + '</ul>' + (open.length > 3 ? '<p class="more">' + (open.length - 3) + ' more in buyer requests</p>' : "")
      : '<p class="empty-note">No requests waiting. When buyers ask for plants from an email or the catalog, they land here.</p>')
    + '<div class="card-foot">' + button("All buyer requests", "go", "link", "requests") + '</div></section>';

  const recent = '<section><div class="heading"><h2>Recent campaigns</h2>' + button("All campaigns", "go", "link", "campaigns") + '</div>' + campaignList(campaigns.slice(0, 4)) + '</section>';
  const start = '<section class="card start"><h2>Start something new</h2><div class="templates">' + templateButtons() + '</div></section>';

  return '<div class="home-head"><h1>Good morning, Eleni</h1><p>' + (open.length ? open.length + (open.length === 1 ? " buyer is" : " buyers are") + " waiting to hear back" : "No buyers waiting") + (weekly && !isSent(weekly) ? ", and this week’s catalog is " + (weekly.status === "Prepared" ? "ready for review." : "still being prepared.") : ".") + '</p></div>'
    + '<div class="home-grid">' + hero + waiting + recent + start + '</div>';
}

function templateButtons() {
  return Object.entries(templates).map(([key, t]) =>
    '<button type="button" class="template" data-action="create" data-id="' + key + '"><span class="tile-icon">' + icon(t.icon) + '</span><span><strong>' + t.label + '</strong><span>' + t.hint + '</span></span>' + icon("next") + '</button>'
  ).join("");
}

function campaignList(items) {
  if (!items.length) return '<p class="empty-note">No campaigns here yet.</p>';
  return '<ul class="list">' + items.map(c => {
    const replies = requestsFor(c).length;
    return '<li><button type="button" class="row" data-action="edit" data-id="' + c.id + '">'
      + '<span class="row-icon">' + icon(templates[c.type].icon) + '</span>'
      + '<span class="row-main"><strong>' + safe(c.title) + '</strong><span>' + safe(templates[c.type].label) + ', ' + (c.sentOn ? "sent " + safe(c.sentOn) : safe(c.when)) + (isSent(c) ? ', to ' + safe(c.audience.toLowerCase()) : "") + (c.lang === "en" ? ", in English" : "") + '</span></span>'
      + (replies ? '<span class="replies">' + replies + (replies === 1 ? " request" : " requests") + '</span>' : '<span></span>')
      + badge(c.status) + icon("next") + '</button></li>';
  }).join("") + '</ul>';
}

function campaignsPage() {
  const working = campaigns.filter(c => !isSent(c));
  const sent = campaigns.filter(isSent);
  return pageTitle("Campaigns", "Drafts you’re working on, and what has already gone to buyers.", button("New campaign", "new", "primary", "", "plus"))
    + '<section class="block"><h2 class="block-title">In progress</h2>' + campaignList(working) + '</section>'
    + '<section class="block"><h2 class="block-title">Sent</h2>' + campaignList(sent) + '</section>';
}

/* ---------- Plants (stock list) ---------- */

function plantsPage() {
  const live = inStock();
  const gone = plants.filter(p => p.archived);
  const pots = live.reduce((sum, p) => sum + p.qty, 0);
  const cards = live.map(p => {
    const status = p.qty === 0 ? '<span class="badge draft">Sold out</span>' : p.qty < 60 ? badge("Low stock") : "";
    return '<li><button type="button" class="plant-card" data-action="plant-edit" data-id="' + safe(p.id) + '" aria-label="Edit ' + safe(p.name) + '">'
      + '<span class="pc-photo">' + photo(p, "pc-img") + status + '</span>'
      + '<span class="pc-body"><strong>' + safe(p.name) + '</strong><em>' + safe(p.species) + '</em>'
      + '<span class="pc-el" lang="el">' + safe(p.el || "") + '</span>'
      + '<span class="pc-facts"><span><b>' + count.format(p.qty) + '</b> ready</span><span>' + safe(p.size) + ' pot</span><span>' + (p.priceCents === null ? "No list price" : '<b>' + money.en.format(p.priceCents / 100) + '</b>') + '</span></span>'
      + '</span><span class="pc-edit">' + icon("edit") + 'Edit</span></button></li>';
  }).join("");
  return pageTitle("Plants", "Your stock list. Campaigns and the buyer catalog take names, photos, stock and list prices from here.", button("Add plant", "plant-new", "primary", "", "plus"))
    + '<p class="stock-sum">' + live.length + ' plants in stock, ' + count.format(pots) + ' pots ready</p>'
    + '<ul class="plant-grid">' + cards + '<li><button type="button" class="plant-card add" data-action="plant-new">' + icon("plus") + '<strong>Add a plant</strong><span>Name, photo, pot size, stock and price</span></button></li></ul>'
    + (gone.length ? '<section class="block"><h2 class="block-title">Removed from stock</h2><ul class="list">' + gone.map(p => '<li class="gone-row">' + photo(p, "gone-img") + '<span class="row-main"><strong>' + safe(p.name) + '</strong><span>' + safe(p.species) + ', ' + safe(p.size) + '</span></span>' + button("Put back in stock", "plant-restore", "ghost small", p.id, "reset") + '</li>').join("") + '</ul></section>' : "");
}

function plantDialog(id) {
  const p = id ? getPlant(id) : { name: "", el: "", species: "", size: "2 L", qty: 0, category: "Aromatics", priceCents: null, photo: "" };
  editingPlant = id || null;
  pendingPhoto = undefined;
  openDialog('<form id="plant-form" novalidate><h2 id="modal-title">' + (id ? "Edit " + safe(p.name) : "Add a plant") + '</h2>'
    + '<div class="photo-field"><div class="photo-prev" id="photo-prev">' + photo(p, "pf-img") + '</div><div>'
    + '<label class="btn ghost small file-btn">' + icon("camera") + '<span id="photo-label">' + (p.photo ? "Change photo" : "Add photo") + '</span><input type="file" name="photo" accept="image/*"></label>'
    + '<button type="button" class="btn link small" data-action="photo-clear"' + (p.photo ? "" : " hidden") + '>Remove photo</button>'
    + '<p class="fine">A clear photo of the plant in its pot works best. It is resized to keep the demo light.</p></div></div>'
    + '<label class="field"><span>Name</span><input name="name" required maxlength="60" value="' + safe(p.name) + '" placeholder="French lavender"></label>'
    + '<div class="field-row"><label class="field"><span>Name in Greek</span><input name="el" lang="el" maxlength="60" value="' + safe(p.el || "") + '" placeholder="Γαλλική λεβάντα"></label>'
    + '<label class="field"><span>Botanical name</span><input name="species" maxlength="80" value="' + safe(p.species) + '" placeholder="Lavandula dentata"></label></div>'
    + '<div class="field-row three"><label class="field"><span>Category</span><select name="category">' + categories.map(c => '<option' + (c === p.category ? " selected" : "") + '>' + c + '</option>').join("") + '</select></label>'
    + '<label class="field"><span>Pot size</span><input name="size" required maxlength="12" value="' + safe(p.size) + '"></label>'
    + '<label class="field"><span>Pots ready</span><input name="qty" type="number" required min="0" max="99999" step="1" value="' + p.qty + '"></label></div>'
    + '<label class="field"><span>List price per pot <em>optional</em></span><span class="affix"><span class="sym" aria-hidden="true">€</span><input name="price" inputmode="decimal" maxlength="10" placeholder="Ask for price" value="' + (p.priceCents === null ? "" : (p.priceCents / 100).toFixed(2)) + '"></span></label>'
    + '<p id="plant-error" class="error" role="alert"></p>'
    + '<div class="actions spread">' + (id && !p.archived ? button("Remove from stock", "plant-archive", "link danger", id) : "<span></span>")
    + '<span class="actions-end">' + button("Cancel", "close", "ghost") + '<button type="submit" class="btn primary">' + (id ? "Save changes" : "Add plant") + '</button></span></div></form>');
}

/* Shrink an uploaded photo so it fits in browser storage. */
function readPhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) { reject(new Error("Choose an image file, such as a JPG or PNG.")); return; }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 640 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("That file could not be read as a picture.")); };
    img.src = url;
  });
}

/* ---------- Buyer groups, requests ---------- */

function buyersPage() {
  const total = groups[0].count;
  return pageTitle("Buyer groups", "Saved audiences you choose from when sending a campaign.")
    + '<ul class="groups">' + groups.map(g => '<li class="card group"><div><h3>' + g.name + '</h3><p>' + g.description + '</p></div>'
      + '<div class="group-count"><strong>' + g.count + '</strong><span>buyers</span></div>'
      + '<div class="share" aria-hidden="true"><span style="width:' + Math.round(g.count / total * 100) + '%"></span></div></li>').join("") + '</ul>';
}

function requestsPage() {
  const open = requests.filter(r => !r.handled);
  const done = requests.filter(r => r.handled);
  const shown = requestTab === "open" ? open : requestTab === "done" ? done : requests;
  const tabs = [["open", "Needs follow-up", open.length], ["done", "Handled", done.length], ["all", "All", requests.length]]
    .map(([key, name, n]) => '<button type="button" data-action="request-tab" data-id="' + key + '" aria-pressed="' + (requestTab === key) + '">' + name + ' <span>' + n + '</span></button>').join("");
  const rows = shown.map(item => {
    const p = getPlant(item.plant);
    return '<tr class="' + (item.handled ? "is-done" : "") + '"><td><strong>' + safe(item.buyer) + '</strong><span class="sub">Received ' + safe(item.received || "today") + '</span></td>'
      + '<td><div class="ask-cell">' + (p ? photo(p, "req-img") : "") + '<div><strong>' + count.format(item.quantity) + ' × ' + safe(p?.name || "Plant") + '</strong><span class="sub">' + safe(p?.size || "") + ' pots</span></div></div></td>'
      + '<td>' + prettyDate(item.date) + '</td>'
      + '<td><span class="sub">' + safe(item.source) + '</span></td>'
      + '<td>' + badge(item.handled ? "Handled" : "Needs follow-up") + '</td>'
      + '<td class="end">' + button(item.handled ? "Reopen" : "Mark handled", "toggle-request", item.handled ? "link small" : "ghost small", item.id, item.handled ? "" : "check") + '</td></tr>';
  }).join("");
  const empty = requestTab === "open"
    ? '<div class="empty"><h3>All caught up</h3><p>Every buyer has heard back. New requests from emails and the catalog will appear here.</p></div>'
    : '<div class="empty"><h3>Nothing here yet</h3><p>Requests appear once buyers ask for plants.</p></div>';
  return pageTitle("Buyer requests", "Plants buyers asked for from an email or the catalog. Call or email to confirm price and delivery, then mark them handled.")
    + '<div class="seg tabs" role="group" aria-label="Show requests">' + tabs + '</div>'
    + (shown.length ? '<div class="scroller"><table class="data-table requests"><thead><tr><th scope="col">Buyer</th><th scope="col">Asked for</th><th scope="col">Delivery</th><th scope="col">From</th><th scope="col">Status</th><th scope="col"><span class="sr">Action</span></th></tr></thead><tbody>' + rows + '</tbody></table></div>' : empty);
}

/* ---------- Buyer catalog ---------- */

function catalogPage() {
  const T = copy[catalogLang];
  const source = catalogCampaign;
  const ids = source ? idsOf(source) : inStock().map(plant => plant.id);
  const entries = ids.map(id => plantOffer(source, id));
  const cats = ["All", ...new Set(entries.map(p => p.category))];
  if (!cats.includes(category)) category = "All";
  const shown = category === "All" ? entries : entries.filter(plant => plant.category === category);
  const filters = cats.map(name => '<button type="button" class="filter" aria-pressed="' + (name === category) + '" data-action="filter" data-id="' + safe(name) + '">' + safe(T.cats[name] || name) + '</button>').join("");
  const rows = shown.map(p => '<li class="stock">' + photo(p, "stock-img")
    + '<div class="stock-name"><strong>' + safe(plantName(p, catalogLang)) + '</strong><em>' + safe(p.species) + '</em></div>'
    + '<div class="stock-cell"><span class="k">' + T.pot + '</span>' + safe(p.size) + '</div>'
    + '<div class="stock-cell"><span class="k">' + T.ready + '</span>' + count.format(p.quantity) + '</div>'
    + '<div class="stock-cell price ' + (p.priceCents === null ? "ask" : "") + '"><span class="k">' + T.perPot + '</span>' + priceText(p.priceCents, catalogLang) + '</div>'
    + (p.quantity > 0 ? button(T.request, "request", "ghost small", p.id) : '<span class="sold">' + T.soldOut + '</span>') + '</li>').join("");
  const credited = entries.filter(p => p.credit && p.photo && p.photo.startsWith("./assets/"));
  const credits = credited.length ? '<p class="credits">' + T.photos + ' ' + credited.map(p => safe(plantName(p, catalogLang)) + ' ' + T.by + ' <a href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.credit[2]) + '" target="_blank" rel="noopener">' + safe(p.credit[0]) + '</a> (' + safe(p.credit[1]) + ')').join(", ") + '.</p>' : "";
  const title = source ? sourceText(source, "title") : T.catTitle;
  const intro = source ? sourceText(source, "intro") : T.catIntro;
  return '<header class="shop-head" lang="' + catalogLang + '"><div class="shop-brand"><svg class="brandmark" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20"/><path d="M12 29c3-9 8-15 17-18-1 9-6 15-15 17m-2 1 9-10" /></svg><span>' + T.nursery + '</span></div>'
    + '<div class="shop-right"><span class="shop-where">' + T.where + '</span><div class="seg lang" role="group" aria-label="Language"><button type="button" data-action="catalog-lang" data-id="el" aria-pressed="' + (catalogLang === "el") + '" lang="el">ΕΛ</button><button type="button" data-action="catalog-lang" data-id="en" aria-pressed="' + (catalogLang === "en") + '" lang="en">EN</button></div></div></header>'
    + '<div lang="' + catalogLang + '"><section class="shop-hero"><h1>' + safe(title) + '</h1><p>' + safe(intro) + '</p></section>'
    + '<div class="shop-tools"><div class="filters" role="group" aria-label="' + T.catLabel + '">' + filters + '</div><p class="shop-count">' + T.plantsN(shown.length) + '</p></div>'
    + '<ul class="stock-list">' + rows + '</ul>'
    + '<p class="shop-foot">' + T.shopFoot + '</p>' + credits + '</div>';
}

/* ---------- How it works ---------- */

function howPage() {
  const steps = [
    ["Prepare", "Keep <b>Plants</b> up to date with stock, photos and list prices. Open this week’s catalog, choose what to show and in what order, and adjust prices for this email if you need to."],
    ["Review", "Check the email as buyers will see it, on a computer and on a phone, in Greek or English."],
    ["Send", "Pick a buyer group and send. In the live version an email service such as Brevo or Mailchimp delivers it from Fytagora’s own address."],
    ["Requests", "Buyers ask for plants from the email or the catalog. Each request lands in <b>Buyer requests</b>, tagged with the campaign it came from."]
  ];
  return pageTitle("How it works", "Fytagora Campaign Studio turns the weekly stock list into an email for wholesale buyers, and collects what they ask for in one place.")
    + '<section class="how-path card"><h2>The weekly path</h2><ol class="how-steps">' + steps.map(([name, text], i) => '<li><span class="stone' + (i < 3 ? " done" : "") + '">' + (i < 3 ? icon("check") : "") + '</span><div><h3>' + name + '</h3><p>' + text + '</p></div></li>').join("") + '</ol></section>'
    + '<div class="how-grid">'
    + '<section class="card"><h2>Two sides of one app</h2><div class="sides"><div><h3>' + icon("home") + 'The studio</h3><p>For the nursery team. Plants, campaigns, buyer groups and requests. In the live version it sits behind a sign-in.</p></div>'
    + '<div><h3>' + icon("eye") + 'The buyer catalog</h3><p>A public web page with what is ready this week, with photos, pot sizes, stock and prices, in Greek or English. Buyers open it from the email without an account. The same link can go on the website, Viber or WhatsApp. Stock and prices come straight from <b>Plants</b>, so it is never out of date.</p></div></div></section>'
    + '<section class="card"><h2>How orders come in</h2><ol class="flow">'
    + '<li>A buyer taps <b>Request</b> on a plant, in the email or the catalog.</li>'
    + '<li>They fill in company, how many pots and a delivery date. No account needed.</li>'
    + '<li>The request is saved and appears in <b>Buyer requests</b> and on <b>This week</b>. In the live version Fytagora also gets an email or SMS alert, and the buyer gets a confirmation.</li>'
    + '<li>You call or email to confirm price, availability and delivery, then mark it handled. A request becomes an order once you confirm it.</li>'
    + '</ol><p class="fine">Buyers can also simply reply to the email. Replies go to Fytagora’s inbox as usual.</p></section>'
    + '<section class="card"><h2>What this demo simulates</h2><ul class="plain"><li>No email is sent. <b>Send</b> records the campaign as sent.</li><li>Everything is stored in this browser only, so each browser has its own copy. <b>Reset demo data</b> restores the samples.</li><li>Buyer groups are sample numbers.</li><li>Plant photos are from Wikimedia Commons, credited in the catalog. Fytagora’s own photos would replace them.</li></ul></section>'
    + '<section class="card"><h2>What the live version needs</h2><ul class="plain"><li>A small server and database for plants, campaigns and requests, for example on Vercel with Supabase.</li><li>An email service sending from Fytagora’s domain, with unsubscribe links, as GDPR requires.</li><li>The existing buyer mailing list, imported from a spreadsheet.</li><li>Sign-in for the nursery team.</li><li>Optional: export confirmed orders to the invoicing system.</li></ul></section>'
    + '</div>';
}

/* ---------- Editor ---------- */

function renderedEmail(c) {
  const lang = c.lang || "el";
  const T = copy[lang];
  const rows = idsOf(c).map(id => {
    const p = plantOffer(c, id);
    return '<div class="em-row">' + photo(p, "em-img") + '<div class="em-name"><strong>' + safe(plantName(p, lang)) + '</strong><em>' + safe(p.species) + '</em></div><div class="em-right"><strong class="' + (p.priceCents === null ? "ask" : "") + '">' + priceText(p.priceCents, lang) + '</strong><span>' + T.potReady(safe(p.size), count.format(p.quantity)) + '</span></div></div>';
  }).join("");
  const cta = c.type === "weekly" ? button(T.viewCatalog, "catalog", "email-btn") : button(T.requestPlants, "request", "email-btn");
  return '<div class="email ' + (device === "mobile" ? "phone" : "") + '" lang="' + lang + '">'
    + '<div class="email-top"><div><span>' + T.from + '</span>' + T.nursery + '</div><div><span>' + T.subject + '</span>' + safe(c.subject || T.noSubject) + '</div></div>'
    + '<div class="email-cover ' + (c.layout === "compact" ? "tinted" : "") + '"><p>' + T.nursery + '</p><h2>' + safe(c.title || T.addHeadline) + '</h2></div>'
    + '<div class="email-body"><p>' + safe(c.intro) + '</p>'
    + (rows ? '<div class="em-table">' + rows + '</div>' : '<p class="em-empty">' + T.addPlants + '</p>')
    + cta + '<p class="em-foot">' + T.emailFoot + '</p></div></div>';
}

function plantRows(c) {
  const ids = idsOf(c);
  return ids.map((id, index) => {
    const p = plantOffer(c, id);
    const priceValue = p.priceCents === null ? "" : (p.priceCents / 100).toFixed(2);
    return '<li class="pl-row">'
      + '<div class="pl-move"><button type="button" data-action="up" data-id="' + safe(id) + '" aria-label="Move ' + safe(p.name) + ' up"' + (index === 0 ? " disabled" : "") + '>' + icon("up") + '</button>'
      + '<button type="button" data-action="down" data-id="' + safe(id) + '" aria-label="Move ' + safe(p.name) + ' down"' + (index === ids.length - 1 ? " disabled" : "") + '>' + icon("down") + '</button></div>'
      + '<div class="pl-name">' + photo(p, "pl-img") + '<div><strong>' + safe(p.name) + '</strong><span>' + safe(p.size) + ' pot' + (p.archived ? ", removed from stock" : "") + '</span></div></div>'
      + '<label class="pl-field"><span>Price per pot</span><span class="affix"><span class="sym" aria-hidden="true">€</span><input type="text" inputmode="decimal" maxlength="10" data-offer="priceCents" data-id="' + safe(id) + '" aria-label="Price per pot for ' + safe(p.name) + ' in euros" placeholder="Ask" value="' + priceValue + '"></span></label>'
      + '<label class="pl-field"><span>Ready</span><input type="number" min="0" max="99999" step="1" required data-offer="quantity" data-id="' + safe(id) + '" aria-label="Pots of ' + safe(p.name) + ' ready" value="' + p.quantity + '"></label>'
      + '<button type="button" class="pl-remove" data-action="remove-plant" data-id="' + safe(id) + '" aria-label="Remove ' + safe(p.name) + ' from this email">' + icon("x") + '</button></li>';
  }).join("");
}

function editorPage() {
  const c = active();
  if (!c) { page = "campaigns"; return campaignsPage(); }
  const readonly = isSent(c);
  const ids = idsOf(c);
  const others = inStock().filter(p => !ids.includes(p.id));
  const head = '<div class="ed-head">' + button("Campaigns", "go", "link back", "campaigns", "back")
    + '<div class="ed-title"><div><h1>' + safe(c.title || "Untitled campaign") + '</h1><p>' + safe(templates[c.type].label) + ', ' + safe(c.when) + ' ' + badge(c.status) + '</p></div>'
    + '<div class="ed-go">' + gardenPath(c) + (readonly ? "" : button("Review and send", "review", "primary", "", "send")) + '</div></div></div>';

  let left;
  if (readonly) {
    const replies = requestsFor(c);
    left = '<section class="card"><h2>Sent to ' + safe(c.audience.toLowerCase()) + '</h2><p>' + groupNamed(c.audience).count + ' buyers received this campaign' + (c.lang === "en" ? ", in English" : "") + '.</p>'
      + '<div class="sent-replies"><h3>' + (replies.length ? replies.length + (replies.length === 1 ? " request" : " requests") + " so far" : "No requests yet") + '</h3>'
      + (replies.length ? '<ul class="req-list compact">' + replies.map(r => '<li><div><strong>' + safe(r.buyer) + '</strong><span class="req-what">' + count.format(r.quantity) + ' × ' + safe(getPlant(r.plant)?.name || "Plant") + '</span></div>' + badge(r.handled ? "Handled" : "Needs follow-up") + '</li>').join("") + '</ul>' + button("Open buyer requests", "go", "ghost", "requests") : '<p class="empty-note">Requests from this email will show up here and in buyer requests.</p>')
      + '</div></section>';
  } else {
    left = '<section class="card">'
      + '<h2>Message</h2>'
      + '<div class="field"><span id="lang-label">Language buyers see</span><div class="seg" role="group" aria-labelledby="lang-label">'
      + '<button type="button" data-action="lang" data-id="el" aria-pressed="' + (c.lang !== "en") + '" lang="el">Ελληνικά</button>'
      + '<button type="button" data-action="lang" data-id="en" aria-pressed="' + (c.lang === "en") + '">English</button></div></div>'
      + '<label class="field"><span>Subject line</span><input maxlength="120" data-field="subject" value="' + safe(c.subject) + '" lang="' + (c.lang || "el") + '"></label>'
      + '<label class="field"><span>Headline on the photo</span><input maxlength="72" data-field="title" value="' + safe(c.title) + '" lang="' + (c.lang || "el") + '"></label>'
      + '<label class="field"><span>Opening note</span><textarea maxlength="420" rows="3" data-field="intro" lang="' + (c.lang || "el") + '">' + safe(c.intro) + '</textarea></label>'
      + '<div class="field"><span id="cover-label">Cover</span><div class="seg" role="group" aria-labelledby="cover-label">'
      + '<button type="button" data-action="layout" data-id="photo" aria-pressed="' + (c.layout !== "compact") + '">Full photo</button>'
      + '<button type="button" data-action="layout" data-id="compact" aria-pressed="' + (c.layout === "compact") + '">Tinted</button></div></div>'
      + '</section>'
      + '<section class="card"><div class="heading"><h2>Plants in this email</h2><span class="count-pill">' + ids.length + '</span></div>'
      + '<p class="hint">The order here is the order buyers see. Prices start from the list price in Plants; change them here for this email only, or clear one to show “Ask for price”.</p>'
      + (ids.length ? '<ol class="pl-list">' + plantRows(c) + '</ol>' : '<p class="empty-note">No plants yet. Add some from this week’s stock below.</p>')
      + (others.length ? '<h3 class="add-title">Add from this week’s stock</h3><div class="add-list">' + others.map(p => '<button type="button" class="add-chip" data-action="add-plant" data-id="' + safe(p.id) + '">' + icon("plus") + safe(p.name) + ' <span>' + safe(p.size) + ', ' + p.qty + ' ready</span></button>').join("") + '</div>' : "")
      + '</section>';
  }

  const preview = '<section class="preview" id="preview" tabindex="-1"><div class="preview-head"><h2>What buyers see</h2><div class="seg" role="group" aria-label="Preview size">'
    + '<button type="button" data-action="device" data-id="desktop" aria-pressed="' + (device === "desktop") + '">' + icon("monitor") + 'Desktop</button>'
    + '<button type="button" data-action="device" data-id="mobile" aria-pressed="' + (device === "mobile") + '">' + icon("phone") + 'Phone</button></div></div>'
    + '<div id="email-preview">' + renderedEmail(c) + '</div></section>';

  const dock = '<div class="ed-dock">' + '<button type="button" class="btn light" data-action="dock-jump" id="dock-jump">' + icon("eye") + '<span>See the email</span></button>'
    + (readonly ? "" : button("Review and send", "review", "primary", "", "send")) + '</div>';

  return head + '<div class="editor"><div class="ed-left" id="ed-left" tabindex="-1">' + left + '</div>' + preview + '</div>' + dock;
}

/* On narrow screens the preview sits below the form; the dock jumps between them. */
function setupDock() {
  dockObserver?.disconnect();
  const target = document.querySelector("#preview");
  const jump = document.querySelector("#dock-jump");
  if (!target || !jump) return;
  dockObserver = new IntersectionObserver(([entry]) => {
    const seeing = entry.isIntersecting;
    jump.dataset.mode = seeing ? "edit" : "preview";
    jump.querySelector("span").textContent = seeing ? "Back to editing" : "See the email";
    jump.querySelector("svg").outerHTML = icon(seeing ? "edit" : "eye");
  }, { rootMargin: "-40% 0px -40% 0px" });
  dockObserver.observe(target);
}

/* ---------- Render ---------- */

function updateCount() {
  const pending = requests.filter(item => !item.handled).length;
  const countEl = document.querySelector("#request-count");
  countEl.hidden = pending === 0;
  countEl.textContent = pending;
}
function render() {
  updateCount();
  document.body.classList.toggle("buyer-mode", page === "catalog");
  document.body.classList.toggle("has-dock", page === "edit");
  document.querySelector("#crumb").textContent = labels[page];
  document.querySelectorAll(".nav").forEach(el => el.setAttribute("aria-current", el.dataset.page === (page === "edit" ? "campaigns" : page) ? "page" : "false"));
  const pages = { home, campaigns: campaignsPage, plants: plantsPage, catalog: catalogPage, buyers: buyersPage, requests: requestsPage, edit: editorPage, how: howPage };
  screen.innerHTML = pages[page]();
  if (page === "edit") setupDock(); else dockObserver?.disconnect();
}
function go(next) {
  if (next === "catalog" && page !== "catalog") returnPage = page;
  page = next;
  render();
  window.scrollTo(0, 0);
}
function openCatalog(fromCampaign) {
  catalogCampaign = fromCampaign;
  catalogLang = fromCampaign?.lang || "el";
  category = "All";
  if (modal.open) modal.close();
  go("catalog");
}
function openDialog(content, kind = "") {
  modal.className = kind;
  modal.innerHTML = content;
  if (!modal.open) modal.showModal();
}
function refreshPreview() {
  const preview = document.querySelector("#email-preview");
  if (preview) preview.innerHTML = renderedEmail(active());
  const h1 = document.querySelector(".ed-title h1");
  if (h1 && active()) h1.textContent = active().title || "Untitled campaign";
}
function refocus(selector) { document.querySelector(selector)?.focus(); }

/* ---------- Dialogs ---------- */

function reviewDialog() {
  const invalid = screen.querySelector("[data-offer]:invalid");
  if (invalid) { invalid.reportValidity(); return; }
  const c = active();
  const ids = idsOf(c);
  if (!c.subject.trim() || !c.title.trim() || !ids.length) { notify("Add a subject, a headline and at least one plant before sending."); return; }
  const priced = ids.filter(id => plantOffer(c, id).priceCents !== null).length;
  openDialog('<form id="send-form" method="dialog"><h2 id="modal-title">Send this campaign</h2>'
    + '<div class="sum"><span>Subject</span><strong>' + safe(c.subject) + '</strong><span>' + ids.length + ' plants, ' + priced + ' with a price' + (priced < ids.length ? ", the rest show “Ask for price”" : "") + (c.lang === "en" ? ". In English." : "") + '</span></div>'
    + '<fieldset class="audience"><legend>Who gets it</legend>' + groups.map((g, i) => '<label class="aud"><input type="radio" name="audience" value="' + i + '"' + (g.name === c.audience ? " checked" : "") + '><span><strong>' + g.name + '</strong><span>' + g.description + '</span></span><b>' + g.count + '</b></label>').join("") + '</fieldset>'
    + '<p class="fine">This demo records the send but no email leaves the browser.</p>'
    + '<div class="actions">' + button("Cancel", "close", "ghost") + '<button type="submit" class="btn primary" id="send-btn">' + icon("send") + '<span>Send to ' + groupNamed(c.audience).count + ' buyers</span></button></div></form>');
}

function sentDialog(c) {
  const g = groupNamed(c.audience);
  openDialog('<div class="sent-art" aria-hidden="true"><svg viewBox="0 0 320 60"><path class="trail" d="M10 40 C 70 10, 110 55, 160 30 S 260 12, 310 30"/><circle cx="10" cy="40" r="6"/><circle cx="110" cy="38" r="6"/><circle cx="210" cy="22" r="6"/><circle class="last" cx="310" cy="30" r="8"/></svg></div>'
    + '<h2 id="modal-title">On its way to ' + g.count + ' ' + safe(g.name.toLowerCase()) + '</h2>'
    + '<p>When buyers ask for plants from this email, their requests arrive in <strong>Buyer requests</strong> and on your overview.</p>'
    + '<div class="actions">' + button("Back to this week", "close-to", "ghost", "home")
    + (c.type === "weekly" ? button("Open it as a buyer", "catalog", "primary", "", "eye") : button("Try a buyer request", "request", "primary")) + '</div>', "celebrate");
  modal.querySelector(".actions .primary")?.focus();
}

function requestDialog(plantId) {
  const lang = buyerLang();
  const T = copy[lang];
  const source = page === "edit" ? active() : catalogCampaign;
  const ids = (source ? idsOf(source) : inStock().map(p => p.id)).filter(id => plantOffer(source, id).quantity > 0);
  lastRequestTrigger = plantId || null;
  const pick = ids.includes(plantId) ? plantId : ids[0];
  if (!pick) { notify(T.none); return; }
  const options = ids.map(id => { const p = plantOffer(source, id); return '<option value="' + safe(id) + '"' + (id === pick ? " selected" : "") + '>' + safe(plantName(p, lang)) + ', ' + safe(p.size) + ' (' + p.quantity + ')</option>'; }).join("");
  const p = plantOffer(source, pick);
  openDialog('<form id="request-form" novalidate lang="' + lang + '"><h2 id="modal-title">' + T.formTitle + '</h2><p>' + T.formLead + '</p>'
    + '<label class="field"><span>' + T.company + '</span><input name="buyer" required maxlength="80" value="Attica Garden Studio" autocomplete="organization"></label>'
    + '<label class="field"><span>' + T.plant + '</span><select name="plant">' + options + '</select></label>'
    + '<div class="field-row"><label class="field"><span>' + T.howMany + '</span><input name="quantity" required type="number" min="1" max="' + p.quantity + '" value="' + Math.min(24, p.quantity) + '"></label>'
    + '<label class="field"><span>' + T.deliveryBy + ' <em>' + T.optional + '</em></span><input name="date" type="date" min="2026-12-07"></label></div>'
    + '<p id="request-error" class="error" role="alert"></p>'
    + '<div class="actions">' + button(T.cancel, "close", "ghost") + '<button class="btn primary" type="submit">' + icon("send") + T.send + '</button></div></form>');
}

function resetDialog() {
  openDialog('<h2 id="modal-title">Reset the demo?</h2><p>This puts back the sample plants, campaigns and buyer requests in this browser. Your edits, uploaded photos and test requests are removed.</p><div class="actions">' + button("Keep my changes", "close", "ghost") + button("Reset demo data", "reset-confirm", "primary") + '</div>');
}

/* ---------- Events ---------- */

function move(id, delta) {
  const c = active();
  c.ids = idsOf(c);
  const pos = c.ids.indexOf(id);
  const to = pos + delta;
  if (pos < 0 || to < 0 || to >= c.ids.length) return;
  [c.ids[pos], c.ids[to]] = [c.ids[to], c.ids[pos]];
  save();
  render();
  const target = document.querySelector('[data-action="' + (delta < 0 ? "up" : "down") + '"][data-id="' + id + '"]');
  (target && !target.disabled ? target : document.querySelector('[data-action="' + (delta < 0 ? "down" : "up") + '"][data-id="' + id + '"]'))?.focus();
}

function switchLanguage(c, lang) {
  const from = c.lang || "el";
  if (from === lang) return;
  const t = templates[c.type];
  const text = l => (l === "el" ? t.el : t);
  for (const field of ["subject", "title", "intro"]) {
    if (c[field] === text(from)[field]) c[field] = text(lang)[field];
  }
  c.lang = lang;
  save();
  render();
  refocus('[data-action="lang"][data-id="' + lang + '"]');
}

document.addEventListener("click", event => {
  const trigger = event.target.closest("button");
  if (!trigger) return;
  if (trigger.dataset.page) {
    if (trigger.dataset.page === "catalog") { openCatalog(null); return; }
    go(trigger.dataset.page);
    return;
  }
  const { action, id } = trigger.dataset;
  switch (action) {
    case "go": go(id); break;
    case "catalog": openCatalog(page === "edit" || modal.open ? active() : null); break;
    case "catalog-lang": catalogLang = id; render(); refocus('[data-action="catalog-lang"][data-id="' + id + '"]'); break;
    case "leave-catalog": go(returnPage === "catalog" ? "home" : returnPage); break;
    case "new": openDialog('<h2 id="modal-title">New campaign</h2><p>Pick a starting point. You can change everything after.</p><div class="templates">' + templateButtons() + '</div><div class="actions">' + button("Cancel", "close", "ghost") + '</div>'); break;
    case "create": {
      const item = campaign(Date.now(), id, "Draft", "Just now");
      if (id === "weekly") item.ids = inStock().filter(p => p.qty > 0).map(p => p.id);
      else item.ids = item.ids.filter(pid => getPlant(pid) && !getPlant(pid).archived);
      campaigns.unshift(item);
      save();
      if (modal.open) modal.close();
      current = item.id;
      device = "desktop";
      go("edit");
      break;
    }
    case "edit": current = Number(id); device = "desktop"; go("edit"); break;
    case "device":
      device = id;
      document.querySelectorAll('[data-action="device"]').forEach(el => el.setAttribute("aria-pressed", String(el.dataset.id === device)));
      refreshPreview();
      break;
    case "layout":
      active().layout = id;
      save();
      document.querySelectorAll('[data-action="layout"]').forEach(el => el.setAttribute("aria-pressed", String(el.dataset.id === id)));
      refreshPreview();
      break;
    case "lang": switchLanguage(active(), id); break;
    case "dock-jump": {
      const target = document.querySelector(trigger.dataset.mode === "edit" ? "#ed-left" : "#preview");
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
      break;
    }
    case "up": move(id, -1); break;
    case "down": move(id, 1); break;
    case "remove-plant": {
      const c = active();
      const ids = idsOf(c);
      const pos = ids.indexOf(id);
      c.ids = ids.filter(item => item !== id);
      save();
      render();
      const next = c.ids[Math.min(pos, c.ids.length - 1)];
      refocus(next ? '[data-action="remove-plant"][data-id="' + next + '"]' : '[data-action="add-plant"]');
      notify(getPlant(id).name + " removed from this email.");
      break;
    }
    case "add-plant":
      active().ids = [...idsOf(active()), id];
      save();
      render();
      refocus('[data-offer="priceCents"][data-id="' + id + '"]');
      break;
    case "filter": category = id; render(); refocus('[data-action="filter"][data-id="' + id + '"]'); break;
    case "request-tab": requestTab = id; render(); refocus('[data-action="request-tab"][data-id="' + id + '"]'); break;
    case "review": reviewDialog(); break;
    case "close": modal.close(); break;
    case "close-to": modal.close(); go(id); break;
    case "request": requestDialog(id); break;
    case "show-requests": modal.close(); requestTab = "open"; go("requests"); break;
    case "reset": resetDialog(); break;
    case "reset-confirm":
      try { [campaignKey, requestKey, plantKey].forEach(key => localStorage.removeItem(key)); } catch {}
      location.reload();
      break;
    case "plant-new": plantDialog(null); break;
    case "plant-edit": plantDialog(id); break;
    case "photo-clear": {
      pendingPhoto = "";
      modal.querySelector("#photo-prev").innerHTML = photo({}, "pf-img");
      modal.querySelector("#photo-label").textContent = "Add photo";
      trigger.hidden = true;
      modal.querySelector('input[name="photo"]').value = "";
      break;
    }
    case "plant-archive": {
      const p = getPlant(id);
      p.archived = true;
      campaigns.filter(c => !isSent(c)).forEach(c => { c.ids = c.ids.filter(pid => pid !== id); });
      savePlants();
      save();
      modal.close();
      render();
      refocus('[data-action="plant-restore"][data-id="' + id + '"]');
      notify(p.name + " removed from stock and from draft campaigns.");
      break;
    }
    case "plant-restore": {
      const p = getPlant(id);
      p.archived = false;
      savePlants();
      render();
      refocus('[data-action="plant-edit"][data-id="' + id + '"]');
      notify(p.name + " is back in stock.");
      break;
    }
    case "toggle-request": {
      const item = requests.find(entry => entry.id === id);
      if (!item) break;
      const before = [...screen.querySelectorAll('[data-action="toggle-request"]')];
      const pos = before.indexOf(trigger);
      item.handled = !item.handled;
      writeDemoList(requestKey, requests);
      render();
      const after = [...screen.querySelectorAll('[data-action="toggle-request"]')];
      const same = after.find(el => el.dataset.id === id);
      const fallback = page === "home" ? '.waiting [data-action="go"]' : '[data-action="request-tab"][aria-pressed="true"]';
      (same || after[Math.min(pos, after.length - 1)] || document.querySelector(fallback))?.focus();
      notify(item.handled ? item.buyer + " marked handled." : item.buyer + " moved back to follow-up.");
      break;
    }
  }
});

function editPlantOffer(input) {
  const c = active();
  const { offer, id } = input.dataset;
  const text = input.value.trim();
  let value = input.valueAsNumber;
  if (offer === "priceCents") {
    value = parsePrice(text);
    input.setCustomValidity(text && value === null ? "Enter a price like 4.20, or leave it empty to show “Ask for price”." : "");
  }
  if (!input.validity.valid) return;
  c.plantOffers ??= {};
  c.plantOffers[id] ??= {};
  c.plantOffers[id][offer] = value;
  save();
  refreshPreview();
}

document.addEventListener("input", event => {
  const el = event.target;
  if (el.dataset.offer) { editPlantOffer(el); return; }
  const field = el.dataset.field;
  if (field && active()) { active()[field] = el.value; save(); refreshPreview(); }
  if (el.name === "audience" && modal.open) {
    const g = groups[Number(el.value)];
    active().audience = g.name;
    save();
    modal.querySelector("#send-btn span").textContent = "Send to " + g.count + " buyers";
  }
  if (el.name === "plant" && el.form?.id === "request-form") {
    const source = page === "edit" ? active() : catalogCampaign;
    el.form.elements.quantity.max = plantOffer(source, el.value).quantity;
  }
});

document.addEventListener("change", async event => {
  const el = event.target;
  if (el.name !== "photo" || el.form?.id !== "plant-form" || !el.files[0]) return;
  const error = modal.querySelector("#plant-error");
  const form = el.form;
  try {
    const result = await readPhoto(el.files[0]);
    if (!modal.open || !form.isConnected) return;
    pendingPhoto = result;
    modal.querySelector("#photo-prev").innerHTML = '<img class="pf-img" src="' + pendingPhoto + '" alt="">';
    modal.querySelector("#photo-label").textContent = "Change photo";
    modal.querySelector('[data-action="photo-clear"]').hidden = false;
    error.textContent = "";
  } catch (problem) {
    error.textContent = problem.message;
  }
});

function submitPlant(form) {
  const data = new FormData(form);
  const error = form.querySelector("#plant-error");
  const name = String(data.get("name")).trim();
  const size = String(data.get("size")).trim();
  const qtyText = String(data.get("qty") ?? "").trim();
  const qty = qtyText ? Number(qtyText) : NaN;
  const priceText = String(data.get("price")).trim();
  const priceCents = priceText ? parsePrice(priceText) : null;
  if (!name) { error.textContent = "Add the plant’s name."; form.elements.name.focus(); return; }
  if (!size) { error.textContent = "Add the pot size, for example 2 L."; form.elements.size.focus(); return; }
  if (!Number.isInteger(qty) || qty < 0 || qty > 99999) { error.textContent = "Pots ready must be a whole number from 0 to 99999."; form.elements.qty.focus(); return; }
  if (priceText && priceCents === null) { error.textContent = "Enter the price like 4.20, or leave it empty."; form.elements.price.focus(); return; }
  const fields = { name, el: String(data.get("el")).trim(), species: String(data.get("species")).trim(), category: data.get("category"), size, qty, priceCents };
  let p = editingPlant ? getPlant(editingPlant) : null;
  const before = p ? structuredClone(p) : null;
  if (p) Object.assign(p, fields);
  else { p = { id: "p" + Date.now(), ...fields, photo: "" }; plants.push(p); }
  if (pendingPhoto !== undefined) { p.photo = pendingPhoto; delete p.credit; }
  if (!savePlants()) {
    if (before) Object.assign(p, before); else plants.pop();
    error.textContent = "This browser has no room left for that photo. Try a smaller picture, or remove photos from other plants.";
    return;
  }
  modal.close();
  render();
  refocus('[data-action="plant-edit"][data-id="' + p.id + '"]');
  notify(editingPlant ? p.name + " saved." : p.name + " added to stock.");
}

document.addEventListener("submit", event => {
  const form = event.target;
  if (form.id === "plant-form") { event.preventDefault(); submitPlant(form); return; }
  if (form.id === "send-form") {
    event.preventDefault();
    const c = active();
    c.status = "Demo sent";
    c.sentOn = "today";
    save();
    render();
    sentDialog(c);
    return;
  }
  if (form.id !== "request-form") return;
  event.preventDefault();
  const T = copy[buyerLang()];
  const data = new FormData(form);
  const plant = getPlant(data.get("plant"));
  const buyer = String(data.get("buyer") || "").trim();
  const quantity = Number(data.get("quantity"));
  const max = Number(form.elements.quantity.max);
  if (!buyer) { form.querySelector("#request-error").textContent = T.errCompany; form.elements.buyer.focus(); return; }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > max) { form.querySelector("#request-error").textContent = T.errQty(max); form.elements.quantity.focus(); return; }
  const from = page === "edit" ? active() : catalogCampaign;
  requests.unshift({ id: String(Date.now()), buyer, plant: plant.id, quantity, date: data.get("date") || "", source: from?.title || "Buyer catalog", sourceId: from?.id ?? null, received: "today", handled: false });
  writeDemoList(requestKey, requests);
  if (page === "catalog") updateCount(); else render();
  openDialog('<div lang="' + buyerLang() + '"><h2 id="modal-title">' + T.sentTitle + '</h2><p>' + T.sentBody(count.format(quantity), safe(plantName(plant, buyerLang())), safe(buyer)) + '</p></div>'
    + '<p class="fine">Demo note: in the studio, this request now waits under Buyer requests.</p>'
    + '<div class="actions">' + button(T.keep, "close", "ghost") + button("See it in the studio", "show-requests", "primary") + '</div>');
  refocus('[data-action="show-requests"]');
});

modal.addEventListener("close", () => {
  if (lastRequestTrigger && (document.activeElement === document.body || !document.activeElement)) {
    document.querySelector('[data-action="request"][data-id="' + lastRequestTrigger + '"]')?.focus();
  }
});

hydrateIcons();
render();
