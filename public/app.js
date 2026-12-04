"use strict";
const plants=[
 {id:"lav",name:"French lavender",species:"Lavandula dentata",size:"2 L",qty:300,category:"Aromatics"},
 {id:"ros",name:"Upright rosemary",species:"Salvia rosmarinus",size:"2 L",qty:180,category:"Aromatics"},
 {id:"san",name:"Cotton lavender",species:"Santolina chamaecyparissus",size:"1 L",qty:240,category:"Aromatics"},
 {id:"cis",name:"Sage-leaved rockrose",species:"Cistus salviifolius",size:"2 L",qty:96,category:"Shrubs"},
 {id:"myr",name:"Common myrtle",species:"Myrtus communis",size:"3 L",qty:72,category:"Shrubs"},
 {id:"oli",name:"Olive",species:"Olea europaea",size:"5 L",qty:48,category:"Trees"}
];
const groups=[{name:"All wholesale buyers",count:84,description:"Buyers subscribed to wholesale updates."},{name:"Landscape contractors",count:39,description:"Project orders and larger matching quantities."},{name:"Garden centres",count:27,description:"Retail-ready plants and mixed orders."},{name:"Design studios",count:18,description:"Plant inspiration and sourcing for upcoming projects."}];
const templates={
 weekly:{label:"Weekly catalog",glyph:"▤",hint:"This week’s availability",title:"Ready this week",subject:"This week at Fytagora | Wholesale availability",intro:"See what’s ready for upcoming projects and retail orders. Reply to talk through quantities or delivery.",layout:"photo",ids:plants.map(p=>p.id)},
 offer:{label:"Quick offer",glyph:"✳",hint:"New arrivals and time-sensitive offers",title:"French lavender is ready",subject:"Fresh batch | French lavender in 2 L pots",intro:"This batch is ready for dispatch. Tell us how many you need and when you’d like them.",layout:"compact",ids:["lav"]},
 showcase:{label:"Plant showcase",glyph:"✿",hint:"Curated plants for a season or project",title:"Plants for a sunny border",subject:"Three plants for dry, sunny borders",intro:"Three textures for an exposed planting: purple lavender spikes, upright rosemary, and silvery santolina foliage.",layout:"photo",ids:["lav","ros","san"]}
};
function campaign(id,type,status,when,overrides={}){return {id,type,status,when,audience:groups[0].name,...structuredClone(templates[type]),...overrides}}
const sample=[campaign(1,"weekly","Prepared","7–11 Dec"),campaign(2,"offer","Draft","3 Dec"),campaign(3,"showcase","Sent","27 Nov"),campaign(4,"weekly","Sent","23 Nov",{title:"November availability",subject:"November wholesale availability"})];
function readDemoList(key, fallback) {
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    return Array.isArray(stored) ? stored : fallback;
  } catch {
    return fallback;
  }
}
function writeDemoList(key, items) {
  try { localStorage.setItem(key, JSON.stringify(items)); } catch {}
}
const campaignKey = "fytagora-campaigns-v1";
const requestKey = "fytagora-requests-v1";
const campaigns = readDemoList(campaignKey, sample);
const requests = readDemoList(requestKey, [
  { id: "sample", buyer: "Attica Garden Studio", plant: "lav", quantity: 60, date: "", source: "November availability", handled: false }
]);
const screen=document.querySelector("#screen");
const modal=document.querySelector("#modal");
const notice=document.querySelector("#notice");
const labels={home:"Overview",campaigns:"Campaigns",catalog:"Weekly catalog",buyers:"Buyer groups",requests:"Buyer requests",edit:"Campaign editor"};
let page="home",current=1,device="desktop",category="All",catalogCampaign=null,messageTimer;
function active(){return campaigns.find(item=>item.id===current)}
function save(){writeDemoList(campaignKey,campaigns)}
function safe(value){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char])}
function getPlant(id){return plants.find(plant=>plant.id===id)}
const euroPrice = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });
function plantOffer(campaign, id) {
  const plant = getPlant(id);
  const edits = campaign?.plantOffers?.[id];
  return { ...plant, quantity: edits?.quantity ?? plant.qty, priceCents: edits?.priceCents ?? null };
}
function priceText(priceCents) {
  return priceCents === null ? "Ask for price" : euroPrice.format(priceCents / 100);
}
function notify(message){notice.textContent=message;notice.hidden=false;clearTimeout(messageTimer);messageTimer=setTimeout(()=>notice.hidden=true,2900)}
function badge(status){const style=status==="Sent"||status==="Demo sent"?"sent":status==="Prepared"?"ready":"inactive";return '<span class="badge '+style+'">'+safe(status)+'</span>'}
function title(heading,description,action=""){return '<div class="page-title"><div><h1>'+heading+'</h1><p>'+description+'</p></div>'+action+'</div>'}
function button(text,action,kind="",id=""){return '<button type="button" class="btn '+kind+'" data-action="'+action+'" data-id="'+id+'">'+text+'</button>'}
function templateButtons(){return Object.entries(templates).map(([key,t])=>'<button type="button" class="template" data-action="create" data-id="'+key+'"><span class="tile-icon" aria-hidden="true">'+t.glyph+'</span><span><strong>'+t.label+'</strong><span>'+t.hint+'</span></span></button>').join("")}
function list(items){return '<div class="list">'+items.map(c=>'<div class="row"><div><h3>'+safe(c.title)+'</h3><p class="small">'+safe(templates[c.type].label)+' / '+safe(c.when)+'</p></div>'+badge(c.status)+button(c.status==="Sent"||c.status==="Demo sent"?"View":"Open","edit","text",c.id)+'</div>').join("")+'</div>'}
function home(){const weekly=campaigns.find(c=>c.type==="weekly"&&["Prepared","Draft"].includes(c.status));const heroButton=weekly?button("Review weekly catalog","edit","paper",weekly.id):button("Start weekly catalog","create","paper","weekly");return title("Campaign studio","Share what’s ready at the nursery.")+'<section class="hero"><div class="hero-copy">'+badge(weekly?"Prepared for review":"Weekly edition")+'<h2>The weekly catalog</h2><p>Start with your plant list, then add whatever buyers should see first.</p>'+heroButton+'</div><div class="hero-art photo" role="img" aria-label="Rows of potted lavender at a wholesale nursery"><span class="photo-label">Sample nursery photography</span></div></section><div class="dash-bottom"><section><div class="heading"><h2>Recent campaigns</h2>'+button("View all","campaigns","text")+'</div>'+list(campaigns.slice(0,3))+'</section><section class="launch"><h2>Start a campaign</h2>'+templateButtons()+'</section></div>'}
function catalog() {
  const ids = catalogCampaign?.ids ?? plants.map(plant => plant.id);
  const entries = ids.map(id => plantOffer(catalogCampaign, id));
  const shown = category === "All" ? entries : entries.filter(plant => plant.category === category);
  const filters = ["All", "Aromatics", "Shrubs", "Trees"].map(name =>
    '<button type="button" class="filter" aria-pressed="' + (name === category)
    + '" data-action="filter" data-id="' + name + '">' + name + '</button>').join("");
  const rows = shown.map(plant => '<tr><td><strong>' + plant.name + '</strong><i class="muted">'
    + plant.species + '</i></td><td>' + plant.size + '</td><td>' + priceText(plant.priceCents)
    + '</td><td>' + plant.quantity + '</td></tr>').join("");
  return '<section class="catalog-head"><h1>' + safe(catalogCampaign?.title || "Ready this week")
    + '</h1><p>Browse Fytagora’s wholesale plants and ask us about quantities or delivery.</p></section>'
    + '<div class="catalog-options"><div class="filters" aria-label="Plant category">' + filters + '</div>'
    + button("Request plants", "request", "outline") + '</div>'
    + '<div class="scroller"><table class="data-table"><thead><tr><th scope="col">Plant</th>'
    + '<th scope="col">Pot</th><th scope="col">Price per pot</th><th scope="col">Available</th></tr></thead>'
    + '<tbody>' + rows + '</tbody></table></div>';
}
function buyers(){return title("Buyer groups","Choose a saved audience when reviewing a campaign.")+'<div class="scroller"><table class="data-table"><thead><tr><th scope="col">Group</th><th scope="col">Subscribed buyers</th></tr></thead><tbody>'+groups.map(g=>'<tr><td><strong>'+g.name+'</strong><span class="small muted">'+g.description+'</span></td><td>'+g.count+'</td></tr>').join("")+'</tbody></table></div>'}
function renderedEmail(c) {
  const rows = c.ids.map(id => {
    const plant = plantOffer(c, id);
    const price = priceText(plant.priceCents) + (plant.priceCents === null ? "" : " per pot");
    return '<div><strong>' + plant.name + '</strong><span>' + plant.size + ' · ' + price
      + '<br>' + plant.quantity + ' available</span></div>';
  }).join("");
  return '<div class="email ' + (device === "mobile" ? "phone" : "") + '"><div class="email-top"><strong>Subject</strong> '
    + safe(c.subject) + '</div><div class="email-cover ' + (c.layout === "compact" ? "split" : "")
    + '"><div><div class="small">Fytagora Nursery</div><h2>' + safe(c.title) + '</h2></div></div>'
    + '<div class="email-body"><p>' + safe(c.intro) + '</p><div class="email-table">' + rows + '</div>'
    + (c.type === "weekly" ? button("View weekly catalog", "catalog") : button("Request plants", "request"))
    + '<p style="margin:12px 0 0" class="small">Questions about delivery? Reply to this email.</p></div></div>';
}
function featuredPlants(campaign) {
  const ids = [...campaign.ids, ...plants.map(plant => plant.id).filter(id => !campaign.ids.includes(id))];
  return ids.map(id => {
    const plant = plantOffer(campaign, id);
    const index = campaign.ids.indexOf(id);
    const priceValue = plant.priceCents === null ? "" : (plant.priceCents / 100).toFixed(2);
    const fields = index < 0 ? "" : '<div class="plant-offer-fields">'
      + '<label>Price per pot (€)<input type="text" inputmode="decimal" maxlength="10" data-offer="priceCents" data-id="' + id
      + '" aria-label="Price per pot in euros for ' + plant.name + '" placeholder="Ask for price" value="' + priceValue + '"></label>'
      + '<label>Available<input type="number" min="0" max="99999" step="1" required data-offer="quantity" data-id="' + id
      + '" aria-label="Available quantity for ' + plant.name + '" value="' + plant.quantity + '"></label></div>';
    const move = index > 0 ? '<button type="button" data-action="up" data-id="' + id
      + '" aria-label="Move ' + plant.name + ' earlier">↑</button>' : "";
    return '<div class="plant-offer-row"><div class="pick"><input id="plant-' + id + '" type="checkbox" data-plant="'
      + id + '" ' + (index >= 0 ? "checked" : "") + '><label for="plant-' + id + '">' + plant.name
      + ' <small class="muted">' + plant.size + '</small></label>' + move + '</div>' + fields + '</div>';
  }).join("");
}
function editor(){const c=active();const readonly=["Sent","Demo sent"].includes(c.status);return title(safe(templates[c.type].label),readonly?"Campaign preview":"Review the prepared content or make it your own.",readonly?badge(c.status):button("Review send","review"))+'<div class="editor"><section class="panel"><h2>Campaign details</h2>'+(readonly?'<p>This campaign was sent in the demo.</p><p class="small"><strong>Audience</strong> '+safe(c.audience)+'</p>':'<label class="field">Subject line<input maxlength="120" data-field="subject" value="'+safe(c.subject)+'"></label><label class="field">Headline<input maxlength="72" data-field="title" value="'+safe(c.title)+'"></label><label class="field">Introduction<textarea maxlength="420" rows="3" data-field="intro">'+safe(c.intro)+'</textarea></label><label class="field">Layout<select data-field="layout"><option value="photo" '+(c.layout==="photo"?"selected":"")+'>Full-photo cover</option><option value="compact" '+(c.layout==="compact"?"selected":"")+'>Tinted cover</option></select></label><div class="heading"><h3>Featured plants</h3></div>'+featuredPlants(c))+'</section><section class="preview"><div class="preview-head"><strong>Buyer email preview</strong><div class="seg" aria-label="Email preview size"><button data-action="device" data-id="desktop" aria-pressed="'+(device==="desktop")+'">Desktop</button><button data-action="device" data-id="mobile" aria-pressed="'+(device==="mobile")+'">Mobile</button></div></div><div id="email-preview">'+renderedEmail(c)+'</div></section></div>'}
function requestInbox() {
  const rows = requests.map(item => {
    const status = item.handled ? "Handled" : "Needs follow-up";
    return '<tr><td><strong>'+safe(item.buyer)+'</strong><span class="small muted">'+safe(item.source)+'</span></td>'
      + '<td>'+safe(item.quantity)+' × '+safe(getPlant(item.plant)?.name || "Plant")+'</td>'
      + '<td>'+safe(item.date || "Flexible")+'</td>'
      + '<td><span class="badge '+(item.handled ? "sent" : "ready")+'">'+status+'</span></td>'
      + '<td>'+button(item.handled ? "Reopen" : "Mark handled","toggle-request","outline",safe(item.id))+'</td></tr>';
  }).join("");
  return title("Buyer requests","Follow up on quantities requested through a campaign or the weekly catalog.")
    + '<div class="scroller"><table class="data-table"><thead><tr><th scope="col">Buyer</th>'
    + '<th scope="col">Request</th><th scope="col">Preferred date</th><th scope="col">Status</th>'
    + '<th scope="col">Action</th></tr></thead><tbody>'+rows+'</tbody></table></div>';
}
function render(){
 const count=document.querySelector("#request-count");
 const pending=requests.filter(item=>!item.handled).length;
 count.hidden=pending===0;
 count.textContent=pending;
 document.querySelector("#crumb").textContent=labels[page];
 document.querySelectorAll(".nav").forEach(el=>el.setAttribute("aria-current",el.dataset.page===(page==="edit"?"campaigns":page)?"page":"false"));
 const pages={home,campaigns:()=>title("Campaigns","Review drafts and past campaigns.",button("New campaign","new","outline"))+list(campaigns),catalog,buyers,requests:requestInbox,edit:editor};
 screen.innerHTML=pages[page]();
}
function go(next){page=next;render();window.scrollTo(0,0)}
function openDialog(content){modal.innerHTML=content;if(!modal.open)modal.showModal()}
function refreshPreview(){const preview=document.querySelector("#email-preview");if(preview)preview.innerHTML=renderedEmail(active())}
function review(){const invalid=screen.querySelector("[data-offer]:invalid");if(invalid){invalid.reportValidity();return}const c=active();if(!c.subject.trim()||!c.title.trim()||!c.ids.length){notify("Add a subject, a headline, and at least one plant.");return}openDialog('<h2 id="modal-title">Review campaign</h2><p>'+safe(c.subject)+'</p><label class="field">Send to<select data-field="audience">'+groups.map(g=>'<option '+(g.name===c.audience?"selected":"")+'>'+g.name+'</option>').join("")+'</select></label><p class="small" id="group-detail">'+groups.find(g=>g.name===c.audience).count+' sample buyers. Sending is simulated.</p><div class="actions">'+button("Cancel","close","outline")+button("Simulate send","send")+'</div>')}
function request(){
 const entries=(page==="edit"?active().ids:catalogCampaign?.ids)?.map(getPlant)??plants;
 if(!entries.length){notify("Add a plant to preview the request form.");return}
 openDialog('<form id="request-form"><h2 id="modal-title">Request plants</h2><p>Try the buyer form with a sample company.</p>'
  + '<label class="field">Company<input name="buyer" required maxlength="80" value="Attica Garden Studio"></label>'
  + '<label class="field">Plant<select name="plant">'+entries.map(p=>'<option value="'+p.id+'">'+p.name+' / '+p.size+'</option>').join("")+'</select></label>'
  + '<label class="field">Quantity<input name="quantity" required type="number" min="1" max="99999" value="24"></label>'
  + '<label class="field">Preferred date<input name="date" type="date"></label>'
  + '<p id="request-error" role="alert"></p><div class="actions">'+button("Cancel","close","outline")+'<button class="btn" type="submit">Submit demo request</button></div></form>');
}
document.addEventListener("click",event=>{
 const trigger=event.target.closest("button");if(!trigger)return;
 if(trigger.dataset.page){if(trigger.dataset.page==="catalog"){catalogCampaign=null;category="All"}go(trigger.dataset.page);return}
 const {action,id}=trigger.dataset;
 switch(action){
  case "campaigns":go(action);break;
  case "catalog":catalogCampaign=page==="edit"?active():null;category="All";go(action);break;
  case "new":openDialog('<h2 id="modal-title">New campaign</h2><div class="choices">'+templateButtons()+'</div>');break;
  case "create": {const item=campaign(Date.now(),id,"Draft","Just created");campaigns.unshift(item);save();if(modal.open)modal.close();current=item.id;device="desktop";go("edit");break}
  case "edit":current=Number(id);device="desktop";go("edit");break;
  case "device":device=id;document.querySelectorAll("[data-action=device]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.id===device)));refreshPreview();break;
  case "up": {const ids=active().ids;const pos=ids.indexOf(id);if(pos>0){[ids[pos-1],ids[pos]]=[ids[pos],ids[pos-1]];save();render();document.querySelector('[data-action="up"][data-id="'+id+'"]')?.focus()}break}
  case "filter":category=id;render();document.querySelector('[data-action="filter"][data-id="'+id+'"]')?.focus();break;
  case "review":review();break;
  case "close":modal.close();break;
  case "send":active().status="Demo sent";save();modal.close();go("campaigns");notify("Demo send recorded. No email was delivered.");break;
  case "request":request();break;
  case "show-requests":modal.close();go("requests");break;
  case "toggle-request": {
   const item=requests.find(entry=>entry.id===id);
   if(!item)break;
   item.handled=!item.handled;
   writeDemoList(requestKey,requests);
   render();
   [...document.querySelectorAll('[data-action="toggle-request"]')].find(el=>el.dataset.id===id)?.focus();
   break;
  }
 }
});
function editPlantOffer(input) {
  const campaign = active();
  const { offer, id } = input.dataset;
  const text = input.value.trim();
  let value = input.valueAsNumber;
  if (offer === "priceCents") {
    const parts = /^(\d{1,7})(?:[.,](\d{1,2}))?$/.exec(text);
    input.setCustomValidity(text && !parts ? "Enter a euro price with up to two decimal places, or leave it blank." : "");
    value = parts ? Number(parts[1]) * 100 + Number((parts[2] || "").padEnd(2, "0")) : null;
  }
  if (!input.validity.valid) return;
  campaign.plantOffers ??= {};
  campaign.plantOffers[id] ??= {};
  campaign.plantOffers[id][offer] = value;
  save();
  refreshPreview();
}
document.addEventListener("input",event=>{
 const el=event.target;const field=el.dataset.field;
 if(el.dataset.offer){editPlantOffer(el);return}
 if(field&&active()){active()[field]=el.value;save();if(field==="audience"){document.querySelector("#group-detail").textContent=groups.find(g=>g.name===el.value).count+" sample buyers. Sending is simulated."}else refreshPreview()}
 if(el.dataset.plant){const id=el.dataset.plant;const c=active();c.ids=el.checked?[...c.ids,id]:c.ids.filter(item=>item!==id);save();render();document.querySelector("#plant-"+id)?.focus()}
});
document.addEventListener("submit",event=>{
 if(event.target.id!=="request-form")return;
 event.preventDefault();
 const data=new FormData(event.target);
 const plant=getPlant(data.get("plant"));
 const buyer=String(data.get("buyer")||"").trim();
 const quantity=Number(data.get("quantity"));
 if(!buyer||!plant||!Number.isInteger(quantity)||quantity<1||quantity>99999){modal.querySelector("#request-error").textContent="Enter a company name and a valid quantity.";return}
 const source=(page==="edit"?active():catalogCampaign)?.title||"Weekly catalog";
 requests.unshift({ id:String(Date.now()), buyer, plant:plant.id, quantity, date:data.get("date")||"", source, handled:false });
 writeDemoList(requestKey,requests);
 render();
 openDialog('<h2 id="modal-title">Request received</h2><p>'+quantity+' × '+safe(plant.name)+' for '+safe(buyer)+'.</p>'
  + '<div class="actions">'+button("Back","close","outline")+button("View buyer requests","show-requests")+'</div>');
 modal.querySelector('[data-action="show-requests"]').focus();
});
render();
