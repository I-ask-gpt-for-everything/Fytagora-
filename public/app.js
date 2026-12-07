"use strict";

/* ---------- Sample nursery data ---------- */

const plants = [
  { id: "lav", name: "French lavender", species: "Lavandula dentata", size: "2 L", qty: 300, category: "Aromatics" },
  { id: "ros", name: "Upright rosemary", species: "Salvia rosmarinus", size: "2 L", qty: 180, category: "Aromatics" },
  { id: "san", name: "Cotton lavender", species: "Santolina chamaecyparissus", size: "1 L", qty: 240, category: "Aromatics" },
  { id: "cis", name: "Sage-leaved rockrose", species: "Cistus salviifolius", size: "2 L", qty: 96, category: "Shrubs" },
  { id: "myr", name: "Common myrtle", species: "Myrtus communis", size: "3 L", qty: 72, category: "Shrubs" },
  { id: "oli", name: "Olive", species: "Olea europaea", size: "5 L", qty: 48, category: "Trees" }
];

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
    layout: "photo", ids: plants.map(p => p.id)
  },
  offer: {
    label: "Quick offer", icon: "spark", hint: "One batch, new arrival or short-notice deal",
    title: "French lavender is ready", subject: "Fresh batch | French lavender in 2 L pots",
    intro: "This batch is ready for dispatch. Tell us how many you need and when you’d like them.",
    layout: "compact", ids: ["lav"]
  },
  showcase: {
    label: "Plant showcase", icon: "flower", hint: "A planting idea for a season or project",
    title: "Plants for a sunny border", subject: "Three plants for dry, sunny borders",
    intro: "Three textures for an exposed planting: purple lavender spikes, upright rosemary, and silvery santolina foliage.",
    layout: "photo", ids: ["lav", "ros", "san"]
  }
};

function campaign(id, type, status, when, overrides = {}) {
  return { id, type, status, when, audience: groups[0].name, ...structuredClone(templates[type]), ...overrides };
}

const sampleCampaigns = [
  campaign(1, "weekly", "Prepared", "7–11 Dec", {
    plantOffers: { lav: { priceCents: 420 }, ros: { priceCents: 390 }, san: { priceCents: 310 }, oli: { priceCents: 1850 } }
  }),
  campaign(2, "offer", "Draft", "3 Dec"),
  campaign(3, "showcase", "Sent", "27 Nov", { audience: "Design studios" }),
  campaign(4, "weekly", "Sent", "23 Nov", { title: "November availability", subject: "November wholesale availability" })
];

const sampleRequests = [
  { id: "s1", buyer: "Attica Garden Studio", plant: "lav", quantity: 60, date: "", source: "November availability", received: "24 Nov", handled: false },
  { id: "s2", buyer: "Kifisia Garden Centre", plant: "oli", quantity: 12, date: "2026-12-15", source: "November availability", received: "25 Nov", handled: false },
  { id: "s3", buyer: "Lithos Landscapes", plant: "ros", quantity: 40, date: "", source: "Plants for a sunny border", received: "28 Nov", handled: true }
];

/* ---------- Storage ---------- */

const campaignKey = "fytagora-campaigns-v2";
const requestKey = "fytagora-requests-v2";

function readDemoList(key, fallback) {
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    return Array.isArray(stored) ? stored : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}
function writeDemoList(key, items) {
  try { localStorage.setItem(key, JSON.stringify(items)); } catch {}
}

const campaigns = readDemoList(campaignKey, sampleCampaigns);
const requests = readDemoList(requestKey, sampleRequests);

/* ---------- State ---------- */

const screen = document.querySelector("#screen");
const modal = document.querySelector("#modal");
const notice = document.querySelector("#notice");
const labels = { home: "This week", campaigns: "Campaigns", catalog: "Buyer catalog", buyers: "Buyer groups", requests: "Buyer requests", edit: "Campaigns" };

let page = "home";
let current = 1;
let device = "desktop";
let category = "All";
let requestTab = "open";
let catalogCampaign = null;
let returnPage = "home";
let messageTimer;
let lastRequestTrigger = null;

/* ---------- Helpers ---------- */

const icons = {
  home: '<path d="M3.5 10.5 12 3.5l8.5 7V20h-5.5v-6h-6v6H3.5z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  inbox: '<path d="M3 13.5h5l1.5 2.5h5l1.5-2.5h5"/><path d="M5.5 5h13l2.5 8.5V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5.5z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/><path d="M15.5 4.6a3.5 3.5 0 0 1 0 6.8M18 14c2.1.8 3.5 3.1 3.5 6"/>',
  eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  up: '<path d="m6 14.5 6-6 6 6"/>',
  down: '<path d="m6 9.5 6 6 6-6"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  back: '<path d="M19 12H5.5M11 6l-6 6 6 6"/>',
  next: '<path d="M5 12h13.5M13 6l6 6-6 6"/>',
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
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
const isSent = c => c.status === "Sent" || c.status === "Demo sent";
const active = () => campaigns.find(item => item.id === current);
const save = () => writeDemoList(campaignKey, campaigns);
const getPlant = id => plants.find(plant => plant.id === id);
const groupNamed = name => groups.find(g => g.name === name) || groups[0];
const euroPrice = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });
const count = new Intl.NumberFormat("en-IE");

function plantOffer(c, id) {
  const plant = getPlant(id);
  const edits = c?.plantOffers?.[id];
  return { ...plant, quantity: edits?.quantity ?? plant.qty, priceCents: edits?.priceCents ?? null };
}
function priceText(priceCents) {
  return priceCents === null ? "Ask for price" : euroPrice.format(priceCents / 100);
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
  const style = isSent({ status }) ? "sent" : status === "Prepared" ? "ready" : status === "Needs follow-up" ? "wait" : status === "Handled" ? "sent" : "draft";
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

/* ---------- Screens ---------- */

function home() {
  const weekly = campaigns.find(c => c.type === "weekly" && !isSent(c)) || campaigns.find(c => c.type === "weekly");
  const open = requests.filter(r => !r.handled);
  let hero;
  if (weekly) {
    const offers = weekly.ids.map(id => plantOffer(weekly, id));
    const pots = offers.reduce((sum, p) => sum + p.quantity, 0);
    const priced = offers.filter(p => p.priceCents !== null).length;
    const cta = isSent(weekly)
      ? button("Start next week’s catalog", "create", "primary", "weekly", "plus")
      : button(weekly.status === "Prepared" ? "Review and send" : "Continue preparing", "edit", "primary", weekly.id, "next");
    const lead = isSent(weekly)
      ? "This catalog has gone out. Start next week’s when the new stock list is in."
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
          return '<li><div><strong>' + safe(r.buyer) + '</strong><span class="req-what">' + count.format(r.quantity) + ' × ' + safe(p?.name || "Plant") + ' <em>' + safe(p?.size || "") + '</em></span>'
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
      + '<span class="row-main"><strong>' + safe(c.title) + '</strong><span>' + safe(templates[c.type].label) + ', ' + (c.sentOn ? "sent " + safe(c.sentOn) : safe(c.when)) + (isSent(c) ? ', to ' + safe(c.audience.toLowerCase()) : "") + '</span></span>'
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
      + '<td><strong>' + count.format(item.quantity) + ' × ' + safe(p?.name || "Plant") + '</strong><span class="sub">' + safe(p?.size || "") + ' pots</span></td>'
      + '<td>' + prettyDate(item.date) + '</td>'
      + '<td><span class="sub">' + safe(item.source) + '</span></td>'
      + '<td>' + badge(item.handled ? "Handled" : "Needs follow-up") + '</td>'
      + '<td class="end">' + button(item.handled ? "Reopen" : "Mark handled", "toggle-request", item.handled ? "link small" : "ghost small", item.id, item.handled ? "" : "check") + '</td></tr>';
  }).join("");
  const empty = requestTab === "open"
    ? '<div class="empty"><h3>All caught up</h3><p>Every buyer has heard back. New requests from emails and the catalog will appear here.</p></div>'
    : '<div class="empty"><h3>Nothing here yet</h3><p>Requests appear once buyers ask for plants.</p></div>';
  return pageTitle("Buyer requests", "Plants buyers asked for from an email or the catalog. Follow up, then mark them handled.")
    + '<div class="seg tabs" role="group" aria-label="Show requests">' + tabs + '</div>'
    + (shown.length ? '<div class="scroller"><table class="data-table requests"><thead><tr><th scope="col">Buyer</th><th scope="col">Asked for</th><th scope="col">Delivery</th><th scope="col">From</th><th scope="col">Status</th><th scope="col"><span class="sr">Action</span></th></tr></thead><tbody>' + rows + '</tbody></table></div>' : empty);
}

function catalogPage() {
  const source = catalogCampaign;
  const ids = source?.ids ?? plants.map(plant => plant.id);
  const entries = ids.map(id => plantOffer(source, id));
  const cats = ["All", ...new Set(entries.map(p => p.category))];
  if (!cats.includes(category)) category = "All";
  const shown = category === "All" ? entries : entries.filter(plant => plant.category === category);
  const filters = cats.map(name => '<button type="button" class="filter" aria-pressed="' + (name === category) + '" data-action="filter" data-id="' + name + '">' + name + '</button>').join("");
  const rows = shown.map(p => '<li class="stock"><div class="stock-name"><strong>' + p.name + '</strong><em>' + p.species + '</em></div>'
    + '<div class="stock-cell"><span class="k">Pot</span>' + p.size + '</div>'
    + '<div class="stock-cell"><span class="k">Ready</span>' + count.format(p.quantity) + '</div>'
    + '<div class="stock-cell price ' + (p.priceCents === null ? "ask" : "") + '"><span class="k">Per pot</span>' + priceText(p.priceCents) + '</div>'
    + (p.quantity > 0 ? button("Request", "request", "ghost small", p.id) : '<span class="sold">Sold out this week</span>') + '</li>').join("");
  return '<header class="shop-head"><div class="shop-brand"><svg class="brandmark" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20"/><path d="M12 29c3-9 8-15 17-18-1 9-6 15-15 17m-2 1 9-10" /></svg><span>Fytagora Nursery</span></div><span class="shop-where">Wholesale, Attica</span></header>'
    + '<section class="shop-hero"><h1>' + safe(source?.title || "Ready this week") + '</h1><p>' + safe(source?.intro || "Everything ready for dispatch this week. Ask for the quantities you need and we’ll confirm price and delivery.") + '</p></section>'
    + '<div class="shop-tools"><div class="filters" role="group" aria-label="Plant category">' + filters + '</div><p class="shop-count">' + shown.length + (shown.length === 1 ? " plant" : " plants") + '</p></div>'
    + '<ul class="stock-list">' + rows + '</ul>'
    + '<p class="shop-foot">Prices exclude VAT and delivery. Quantities change during the week; we confirm every request by phone or email.</p>';
}

/* ---------- Editor ---------- */

function renderedEmail(c) {
  const rows = c.ids.map(id => {
    const p = plantOffer(c, id);
    return '<div class="em-row"><div><strong>' + p.name + '</strong><em>' + p.species + '</em></div><div class="em-right"><strong class="' + (p.priceCents === null ? "ask" : "") + '">' + priceText(p.priceCents) + '</strong><span>' + p.size + ' pot, ' + count.format(p.quantity) + ' ready</span></div></div>';
  }).join("");
  const cta = c.type === "weekly" ? button("View the full catalog", "catalog", "email-btn") : button("Request plants", "request", "email-btn");
  return '<div class="email ' + (device === "mobile" ? "phone" : "") + '">'
    + '<div class="email-top"><div><span>From</span>Fytagora Nursery</div><div><span>Subject</span>' + safe(c.subject || "No subject yet") + '</div></div>'
    + '<div class="email-cover ' + (c.layout === "compact" ? "tinted" : "") + '"><p>Fytagora Nursery</p><h2>' + safe(c.title || "Add a headline") + '</h2></div>'
    + '<div class="email-body"><p>' + safe(c.intro) + '</p>'
    + (rows ? '<div class="em-table">' + rows + '</div>' : '<p class="em-empty">Add plants to show them here.</p>')
    + cta + '<p class="em-foot">Questions about delivery? Reply to this email or call us on 210 000 0000.</p></div></div>';
}

function plantRows(c) {
  return c.ids.map((id, index) => {
    const p = plantOffer(c, id);
    const priceValue = p.priceCents === null ? "" : (p.priceCents / 100).toFixed(2);
    return '<li class="pl-row">'
      + '<div class="pl-move">' + '<button type="button" data-action="up" data-id="' + id + '" aria-label="Move ' + p.name + ' up"' + (index === 0 ? " disabled" : "") + '>' + icon("up") + '</button>'
      + '<button type="button" data-action="down" data-id="' + id + '" aria-label="Move ' + p.name + ' down"' + (index === c.ids.length - 1 ? " disabled" : "") + '>' + icon("down") + '</button></div>'
      + '<div class="pl-name"><strong>' + p.name + '</strong><span>' + p.size + ' pot, ' + p.category.toLowerCase() + '</span></div>'
      + '<label class="pl-field"><span>Price per pot</span><span class="affix"><span class="sym" aria-hidden="true">€</span><input type="text" inputmode="decimal" maxlength="10" data-offer="priceCents" data-id="' + id + '" aria-label="Price per pot for ' + p.name + ' in euros" placeholder="Ask" value="' + priceValue + '"></span></label>'
      + '<label class="pl-field"><span>Ready</span><input type="number" min="0" max="99999" step="1" required data-offer="quantity" data-id="' + id + '" aria-label="Pots of ' + p.name + ' ready" value="' + p.quantity + '"></label>'
      + '<button type="button" class="pl-remove" data-action="remove-plant" data-id="' + id + '" aria-label="Remove ' + p.name + ' from this email">' + icon("x") + '</button></li>';
  }).join("");
}

function editorPage() {
  const c = active();
  if (!c) { page = "campaigns"; return campaignsPage(); }
  const readonly = isSent(c);
  const others = plants.filter(p => !c.ids.includes(p.id));
  const head = '<div class="ed-head">' + button("Campaigns", "go", "link back", "campaigns", "back")
    + '<div class="ed-title"><div><h1>' + safe(c.title || "Untitled campaign") + '</h1><p>' + safe(templates[c.type].label) + ', ' + safe(c.when) + ' ' + badge(c.status) + '</p></div>'
    + '<div class="ed-go">' + gardenPath(c) + (readonly ? "" : button("Review and send", "review", "primary", "", "send")) + '</div></div></div>';

  let left;
  if (readonly) {
    const replies = requestsFor(c);
    left = '<section class="card"><h2>Sent to ' + safe(c.audience.toLowerCase()) + '</h2><p>' + groupNamed(c.audience).count + ' buyers received this campaign.</p>'
      + '<div class="sent-replies"><h3>' + (replies.length ? replies.length + (replies.length === 1 ? " request" : " requests") + " so far" : "No requests yet") + '</h3>'
      + (replies.length ? '<ul class="req-list compact">' + replies.map(r => '<li><div><strong>' + safe(r.buyer) + '</strong><span class="req-what">' + count.format(r.quantity) + ' × ' + safe(getPlant(r.plant)?.name || "Plant") + '</span></div>' + badge(r.handled ? "Handled" : "Needs follow-up") + '</li>').join("") + '</ul>' + button("Open buyer requests", "go", "ghost", "requests") : '<p class="empty-note">Requests from this email will show up here and in buyer requests.</p>')
      + '</div></section>';
  } else {
    left = '<section class="card">'
      + '<h2>Message</h2>'
      + '<label class="field"><span>Subject line</span><input maxlength="120" data-field="subject" value="' + safe(c.subject) + '"></label>'
      + '<label class="field"><span>Headline on the photo</span><input maxlength="72" data-field="title" value="' + safe(c.title) + '"></label>'
      + '<label class="field"><span>Opening note</span><textarea maxlength="420" rows="3" data-field="intro">' + safe(c.intro) + '</textarea></label>'
      + '<div class="field"><span id="cover-label">Cover</span><div class="seg" role="group" aria-labelledby="cover-label">'
      + '<button type="button" data-action="layout" data-id="photo" aria-pressed="' + (c.layout !== "compact") + '">Full photo</button>'
      + '<button type="button" data-action="layout" data-id="compact" aria-pressed="' + (c.layout === "compact") + '">Tinted</button></div></div>'
      + '</section>'
      + '<section class="card"><div class="heading"><h2>Plants in this email</h2><span class="count-pill">' + c.ids.length + '</span></div>'
      + '<p class="hint">The order here is the order buyers see. Leave a price empty to show “Ask for price”.</p>'
      + (c.ids.length ? '<ol class="pl-list">' + plantRows(c) + '</ol>' : '<p class="empty-note">No plants yet. Add some from this week’s stock below.</p>')
      + (others.length ? '<h3 class="add-title">Add from this week’s stock</h3><div class="add-list">' + others.map(p => '<button type="button" class="add-chip" data-action="add-plant" data-id="' + p.id + '">' + icon("plus") + p.name + ' <span>' + p.size + ', ' + p.qty + ' ready</span></button>').join("") + '</div>' : "")
      + '</section>';
  }

  const preview = '<section class="preview"><div class="preview-head"><h2>What buyers see</h2><div class="seg" role="group" aria-label="Preview size">'
    + '<button type="button" data-action="device" data-id="desktop" aria-pressed="' + (device === "desktop") + '">' + icon("monitor") + 'Desktop</button>'
    + '<button type="button" data-action="device" data-id="mobile" aria-pressed="' + (device === "mobile") + '">' + icon("phone") + 'Phone</button></div></div>'
    + '<div id="email-preview">' + renderedEmail(c) + '</div></section>';

  return head + '<div class="editor"><div class="ed-left">' + left + '</div>' + preview + '</div>';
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
  document.querySelector("#crumb").textContent = labels[page];
  document.querySelectorAll(".nav").forEach(el => el.setAttribute("aria-current", el.dataset.page === (page === "edit" ? "campaigns" : page) ? "page" : "false"));
  const pages = { home, campaigns: campaignsPage, catalog: catalogPage, buyers: buyersPage, requests: requestsPage, edit: editorPage };
  screen.innerHTML = pages[page]();
}
function go(next) {
  if (next === "catalog" && page !== "catalog") returnPage = page;
  page = next;
  render();
  window.scrollTo(0, 0);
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
  if (!c.subject.trim() || !c.title.trim() || !c.ids.length) { notify("Add a subject, a headline and at least one plant before sending."); return; }
  const priced = c.ids.filter(id => plantOffer(c, id).priceCents !== null).length;
  openDialog('<form id="send-form" method="dialog"><h2 id="modal-title">Send this campaign</h2>'
    + '<div class="sum"><span>Subject</span><strong>' + safe(c.subject) + '</strong><span>' + c.ids.length + ' plants, ' + priced + ' with a price' + (priced < c.ids.length ? ", the rest show “Ask for price”" : "") + '</span></div>'
    + '<fieldset class="audience"><legend>Who gets it</legend>' + groups.map((g, i) => '<label class="aud"><input type="radio" name="audience" value="' + i + '"' + (g.name === c.audience ? " checked" : "") + '><span><strong>' + g.name + '</strong><span>' + g.description + '</span></span><b>' + g.count + '</b></label>').join("") + '</fieldset>'
    + '<p class="fine">This demo records the send but no email leaves the browser.</p>'
    + '<div class="actions">' + button("Cancel", "close", "ghost") + '<button type="submit" class="btn primary" id="send-btn">' + icon("send") + 'Send to ' + groupNamed(c.audience).count + ' buyers</button></div></form>');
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
  const source = page === "edit" ? active() : catalogCampaign;
  const ids = (source?.ids?.length ? source.ids : plants.map(p => p.id)).filter(id => plantOffer(source, id).quantity > 0);
  lastRequestTrigger = plantId || null;
  const pick = ids.includes(plantId) ? plantId : ids[0];
  if (!pick) { notify("No plants in stock to request right now."); return; }
  const options = ids.map(id => { const p = plantOffer(source, id); return '<option value="' + id + '"' + (id === pick ? " selected" : "") + '>' + p.name + ', ' + p.size + ' (' + p.quantity + ' ready)</option>'; }).join("");
  const p = plantOffer(source, pick);
  openDialog('<form id="request-form"><h2 id="modal-title">Ask for plants</h2><p>Tell Fytagora what you need. They confirm price and delivery within a working day.</p>'
    + '<label class="field"><span>Company</span><input name="buyer" required maxlength="80" value="Attica Garden Studio" autocomplete="organization"></label>'
    + '<label class="field"><span>Plant</span><select name="plant">' + options + '</select></label>'
    + '<div class="field-row"><label class="field"><span>How many pots</span><input name="quantity" required type="number" min="1" max="' + p.quantity + '" value="' + Math.min(24, p.quantity) + '"></label>'
    + '<label class="field"><span>Delivery by <em>optional</em></span><input name="date" type="date" min="2026-12-07"></label></div>'
    + '<p id="request-error" class="error" role="alert"></p>'
    + '<div class="actions">' + button("Cancel", "close", "ghost") + '<button class="btn primary" type="submit">' + icon("send") + 'Send request</button></div></form>');
}

function resetDialog() {
  openDialog('<h2 id="modal-title">Reset the demo?</h2><p>This puts back the sample campaigns and buyer requests in this browser. Your edits and test requests are removed.</p><div class="actions">' + button("Keep my changes", "close", "ghost") + button("Reset demo data", "reset-confirm", "primary") + '</div>');
}

/* ---------- Events ---------- */

function move(id, delta) {
  const ids = active().ids;
  const pos = ids.indexOf(id);
  const to = pos + delta;
  if (pos < 0 || to < 0 || to >= ids.length) return;
  [ids[pos], ids[to]] = [ids[to], ids[pos]];
  save();
  render();
  const target = document.querySelector('[data-action="' + (delta < 0 ? "up" : "down") + '"][data-id="' + id + '"]');
  (target && !target.disabled ? target : document.querySelector('[data-action="' + (delta < 0 ? "down" : "up") + '"][data-id="' + id + '"]'))?.focus();
}

document.addEventListener("click", event => {
  const trigger = event.target.closest("button");
  if (!trigger) return;
  if (trigger.dataset.page) {
    if (trigger.dataset.page === "catalog") { catalogCampaign = null; category = "All"; }
    go(trigger.dataset.page);
    return;
  }
  const { action, id } = trigger.dataset;
  switch (action) {
    case "go": go(id); break;
    case "catalog":
      catalogCampaign = page === "edit" ? active() : modal.open ? active() : null;
      category = "All";
      if (modal.open) modal.close();
      go("catalog");
      break;
    case "leave-catalog": go(returnPage === "catalog" ? "home" : returnPage); break;
    case "new": openDialog('<h2 id="modal-title">New campaign</h2><p>Pick a starting point. You can change everything after.</p><div class="templates">' + templateButtons() + '</div><div class="actions">' + button("Cancel", "close", "ghost") + '</div>'); break;
    case "create": {
      const item = campaign(Date.now(), id, "Draft", "Just now");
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
    case "up": move(id, -1); break;
    case "down": move(id, 1); break;
    case "remove-plant": {
      const c = active();
      const pos = c.ids.indexOf(id);
      c.ids = c.ids.filter(item => item !== id);
      save();
      render();
      const next = c.ids[Math.min(pos, c.ids.length - 1)];
      refocus(next ? '[data-action="remove-plant"][data-id="' + next + '"]' : '[data-action="add-plant"]');
      notify(getPlant(id).name + " removed from this email.");
      break;
    }
    case "add-plant":
      active().ids.push(id);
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
      try { localStorage.removeItem(campaignKey); localStorage.removeItem(requestKey); } catch {}
      location.reload();
      break;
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
    const parts = /^(\d{1,7})(?:[.,](\d{1,2}))?$/.exec(text);
    input.setCustomValidity(text && !parts ? "Enter a price like 4.20, or leave it empty to show “Ask for price”." : "");
    value = parts ? Number(parts[1]) * 100 + Number((parts[2] || "").padEnd(2, "0")) : null;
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
    modal.querySelector("#send-btn").lastChild.textContent = "Send to " + g.count + " buyers";
  }
  if (el.name === "plant" && el.form?.id === "request-form") {
    const source = page === "edit" ? active() : catalogCampaign;
    const qty = el.form.elements.quantity;
    qty.max = plantOffer(source, el.value).quantity;
  }
});

document.addEventListener("submit", event => {
  const form = event.target;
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
  const data = new FormData(form);
  const plant = getPlant(data.get("plant"));
  const buyer = String(data.get("buyer") || "").trim();
  const quantity = Number(data.get("quantity"));
  const max = Number(form.elements.quantity.max);
  if (!buyer) { form.querySelector("#request-error").textContent = "Add your company name so Fytagora knows who to reply to."; return; }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > max) { form.querySelector("#request-error").textContent = "Enter a whole number of pots between 1 and " + max + ", the amount ready this week."; return; }
  const from = page === "edit" ? active() : catalogCampaign;
  requests.unshift({ id: String(Date.now()), buyer, plant: plant.id, quantity, date: data.get("date") || "", source: from?.title || "Weekly catalog", sourceId: from?.id ?? null, received: "today", handled: false });
  writeDemoList(requestKey, requests);
  if (page === "catalog") updateCount(); else render();
  openDialog('<h2 id="modal-title">Request sent</h2><p>' + count.format(quantity) + ' × ' + safe(plant.name) + ' for ' + safe(buyer) + '. Fytagora will be in touch to confirm.</p>'
    + '<p class="fine">In the studio, this request now waits for Eleni under Buyer requests.</p>'
    + '<div class="actions">' + button("Keep browsing", "close", "ghost") + button("See it in the studio", "show-requests", "primary") + '</div>');
  refocus('[data-action="show-requests"]');
});

modal.addEventListener("close", () => {
  if (lastRequestTrigger && (document.activeElement === document.body || !document.activeElement)) {
    document.querySelector('[data-action="request"][data-id="' + lastRequestTrigger + '"]')?.focus();
  }
});

hydrateIcons();
render();
