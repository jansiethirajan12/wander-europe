/* Wander Europe: app logic. Loads after data/months.js. */
{

/* Countries. city/lat/lon/tz are used for daylight. day = mid-range € per person per day (draft).
   tags drive "Help me choose" (draft). note: personal note for the country. */
const REGIONS = {north:"Northern Europe",west:"Western Europe",central:"Central Europe",south:"Southern Europe",east:"Eastern Europe",balkans:"Southeastern Europe and the Balkans"};
const C = {
 no:{n:"Norway",r:"north",city:"Tromsø",lat:69.65,lon:18.96,tz:1,day:230,cur:"Norwegian krone",sch:1,eu:0,plug:"C, F",tags:["snow","nature"],cities:["Bergen","Lofoten","Tromsø"]},
 fi:{n:"Finland",r:"north",city:"Rovaniemi",lat:66.5,lon:25.73,tz:2,day:170,cur:"Euro",sch:1,eu:1,plug:"C, F",tags:["snow","nature"],cities:["Helsinki","Rovaniemi"]},
 is:{n:"Iceland",r:"north",city:"Reykjavík",lat:64.15,lon:-21.94,tz:0,dst:0,day:250,cur:"Icelandic króna",sch:1,eu:0,plug:"C, F",tags:["snow","nature","spa"],cities:["Reykjavík","South Coast","Golden Circle"]},
 ee:{n:"Estonia",r:"north",city:"Tallinn",lat:59.44,lon:24.75,tz:2,day:110,cur:"Euro",sch:1,eu:1,plug:"C, F",tags:["city","festival"],cities:["Tallinn"]},
 fr:{n:"France",r:"west",city:"Paris",lat:48.86,lon:2.35,tz:1,day:160,cur:"Euro",sch:1,eu:1,plug:"C, E",tags:["city","beach","wine","snow","festival"],cities:["Paris","Provence","Nice"]},
 nl:{n:"Netherlands",r:"west",city:"Amsterdam",lat:52.37,lon:4.9,tz:1,day:170,cur:"Euro",sch:1,eu:1,plug:"C, F",tags:["city","nature"],cities:["Amsterdam","Keukenhof area"]},
 uk:{n:"United Kingdom (Scotland)",r:"west",city:"Edinburgh",lat:55.95,lon:-3.19,tz:0,day:180,cur:"Pound sterling",sch:0,eu:0,plug:"G",tags:["city","nature","festival"],cities:["Edinburgh","Scottish Highlands"]},
 de:{n:"Germany",r:"central",city:"Munich",lat:48.14,lon:11.58,tz:1,day:150,cur:"Euro",sch:1,eu:1,plug:"C, F",tags:["city","festival","nature","spa"],cities:["Munich","Black Forest","Berlin"],
     note:"In January, the best places to visit in Germany depend on whether you want snowy alpine sports, cozy thermal spas, or quieter city sightseeing, since Christmas markets wrap up in late December and winter brings cold weather, shorter days, and smaller crowds."},
 ch:{n:"Switzerland",r:"central",city:"Interlaken",lat:46.69,lon:7.86,tz:1,day:260,cur:"Swiss franc",sch:1,eu:0,plug:"J, C",tags:["snow","nature"],cities:["Interlaken","Zermatt","Lucerne"]},
 at:{n:"Austria",r:"central",city:"Salzburg",lat:47.8,lon:13.04,tz:1,day:160,cur:"Euro",sch:1,eu:1,plug:"C, F",tags:["snow","city","festival","nature"],cities:["Vienna","Salzburg","Innsbruck"]},
 cz:{n:"Czechia",r:"central",city:"Prague",lat:50.08,lon:14.44,tz:1,day:100,cur:"Czech koruna",sch:1,eu:1,plug:"C, E",tags:["city","festival"],cities:["Prague","Český Krumlov"]},
 it:{n:"Italy",r:"south",city:"Rome",lat:41.9,lon:12.5,tz:1,day:150,cur:"Euro",sch:1,eu:1,plug:"C, F, L",tags:["city","beach","wine","nature","festival"],cities:["Rome","Florence","Amalfi Coast"]},
 es:{n:"Spain",r:"south",city:"Seville",lat:37.39,lon:-5.98,tz:1,day:120,cur:"Euro",sch:1,eu:1,plug:"C, F",tags:["city","beach","sun"],cities:["Seville","Barcelona","Valencia"]},
 pt:{n:"Portugal",r:"south",city:"Lisbon",lat:38.72,lon:-9.14,tz:0,day:110,cur:"Euro",sch:1,eu:1,plug:"C, F",tags:["city","beach","sun","wine","nature"],cities:["Lisbon","Porto","Algarve"]},
 gr:{n:"Greece",r:"south",city:"Athens",lat:37.98,lon:23.73,tz:2,day:115,cur:"Euro",sch:1,eu:1,plug:"C, F",tags:["beach","sun","city"],cities:["Athens","Crete","Naxos"]},
 mt:{n:"Malta",r:"south",city:"Valletta",lat:35.9,lon:14.51,tz:1,day:120,cur:"Euro",sch:1,eu:1,plug:"G",tags:["beach","sun","city"],cities:["Valletta","Gozo"]},
 cy:{n:"Cyprus",r:"south",city:"Paphos",lat:34.77,lon:32.42,tz:2,day:120,cur:"Euro",sch:0,eu:1,plug:"G",tags:["beach","sun"],cities:["Paphos","Limassol"]},
 hu:{n:"Hungary",r:"east",city:"Budapest",lat:47.5,lon:19.04,tz:1,day:90,cur:"Hungarian forint",sch:1,eu:1,plug:"C, F",tags:["city","spa"],cities:["Budapest"]},
 ro:{n:"Romania",r:"east",city:"Brașov",lat:45.65,lon:25.6,tz:2,day:70,cur:"Romanian leu",sch:1,eu:1,plug:"C, F",tags:["nature","city"],cities:["Brașov","Sibiu","Sighișoara"]},
 hr:{n:"Croatia",r:"balkans",city:"Split",lat:43.51,lon:16.44,tz:1,day:120,cur:"Euro",sch:1,eu:1,plug:"C, F",tags:["beach","nature","city"],cities:["Split","Dubrovnik","Hvar"]},
 si:{n:"Slovenia",r:"balkans",city:"Bled",lat:46.37,lon:14.11,tz:1,day:110,cur:"Euro",sch:1,eu:1,plug:"C, F",tags:["nature"],cities:["Lake Bled","Ljubljana","Triglav"]},
 me:{n:"Montenegro",r:"balkans",city:"Kotor",lat:42.42,lon:18.77,tz:1,day:90,cur:"Euro (used without EU membership)",sch:0,eu:0,plug:"C, F",tags:["beach","nature"],cities:["Kotor","Budva"]},
 al:{n:"Albania",r:"balkans",city:"Sarandë",lat:39.88,lon:20.0,tz:1,day:70,cur:"Albanian lek",sch:0,eu:0,plug:"C, F",tags:["beach","sun"],cities:["Albanian Riviera","Sarandë"]},
 tr:{n:"Türkiye (Istanbul)",r:"balkans",city:"Istanbul",lat:41.01,lon:28.98,tz:3,dst:0,day:80,cur:"Turkish lira",sch:0,eu:0,plug:"C, F",tags:["city","spa"],cities:["Istanbul"]}
};
/* Emergency numbers. 112 works across the EU, the UK and the countries below; these are local alternatives (draft). */
const EM = {
 uk:[["Police, ambulance, fire","999"]],
 ch:[["Police","117"],["Ambulance","144"],["Fire","118"]],
 no:[["Police","112"],["Ambulance","113"],["Fire","110"]],
 al:[["Police","129"],["Ambulance","127"],["Fire","128"]],
 me:[["Police","122"],["Ambulance","124"],["Fire","123"]],
 is:[["Everything","112"]],
 tr:[["Everything","112"]]
};
/* Approximate EUR exchange rates (draft, check before paying). Viewers can edit the rate. */
const RATES = {USD:[1.17,"US dollar"],GBP:[0.87,"British pound"],INR:[103,"Indian rupee"],AUD:[1.78,"Australian dollar"],CAD:[1.62,"Canadian dollar"],JPY:[175,"Japanese yen"],CNY:[8.3,"Chinese yuan"],AED:[4.3,"UAE dirham"],SGD:[1.51,"Singapore dollar"],CHF:[0.93,"Swiss franc"],NOK:[11.7,"Norwegian krone"],SEK:[11.0,"Swedish krona"],ZAR:[20.5,"South African rand"],BRL:[6.4,"Brazilian real"]};
/* How well each country suits families, solo travellers and step-free travel, 1 to 3 (draft). */
const FIT = {no:[2,3,2],fi:[3,3,2],is:[2,3,1],ee:[2,3,2],fr:[2,2,2],nl:[3,3,3],uk:[3,3,3],de:[3,3,3],ch:[3,3,2],at:[3,3,2],cz:[2,3,1],it:[2,2,1],es:[3,3,2],pt:[2,3,1],gr:[3,2,1],mt:[3,2,1],cy:[3,2,2],hu:[2,3,2],ro:[2,2,1],hr:[3,2,1],si:[3,3,2],me:[2,2,1],al:[2,2,1],tr:[2,2,1]};
const MODES = {
 solo:{n:"Solo",tips:["Hostels and guesthouses with single rooms keep costs down.","Free walking tours are an easy way to meet people on day one.","Share your itinerary with someone at home and save 112 in your phone.","Rail passes (Eurail for visitors, Interrail for residents) suit flexible solo trips."]},
 couple:{n:"Couple or friends",tips:[]},
 family:{n:"Family with children",tips:["Plan at most two sights a day and keep evenings free.","Many rail operators let young children travel free or cheaply with a paying adult; check each operator.","Book family rooms or apartments early in school holidays.","A child travelling with one parent may need a consent letter from the other."]},
};
const ACC_TIPS = ["Book rail assistance ahead with each operator; at least a day before is safest.","Old towns are often cobbled and hilly; check step-free routes and lift status before you go.","In Germany, Austria and Switzerland the Euro Key opens many accessible toilets.","Check each museum's step-free entrance and free carer tickets on its official site."];
const HUBS = [["London",51.51,-0.13],["Paris",48.86,2.35],["Amsterdam",52.37,4.9],["Brussels",50.85,4.35],["Frankfurt",50.11,8.68],["Berlin",52.52,13.4],["Munich",48.14,11.58],["Zurich",47.38,8.54],["Vienna",48.21,16.37],["Prague",50.08,14.44],["Warsaw",52.23,21.01],["Copenhagen",55.68,12.57],["Stockholm",59.33,18.07],["Oslo",59.91,10.75],["Dublin",53.35,-6.26],["Madrid",40.42,-3.7],["Barcelona",41.39,2.17],["Lisbon",38.72,-9.14],["Rome",41.9,12.5],["Milan",45.46,9.19],["Athens",37.98,23.73],["Budapest",47.5,19.04],["Istanbul",41.01,28.98]];
const ISLAND = {is:1,mt:1,cy:1};
/* Official entry information and well-known booking sites (draft: check each link). */
const ENTRY = {
 schengen:[["Schengen visas (European Commission)","https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en"],["ETIAS travel authorisation (official EU site)","https://travel-europe.europa.eu/etias_en"],["Entry/Exit System (official EU site)","https://travel-europe.europa.eu/ees_en"]],
 uk:[["Check if you need a UK visa (GOV.UK)","https://www.gov.uk/check-uk-visa"],["UK Electronic Travel Authorisation (GOV.UK)","https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta"]],
 tr:[["Türkiye e-Visa (official)","https://www.evisa.gov.tr/en/"]],
 resident:[["Your Europe: travel documents and rights","https://europa.eu/youreurope/citizens/travel/index_en.htm"],["European Health Insurance Card (Your Europe)","https://europa.eu/youreurope/citizens/health/unplanned-healthcare/temporary-stays/index_en.htm"]]
};
const BOOK = [
 ["Rail passes",[["Eurail (for visitors)","https://www.eurail.com"],["Interrail (for residents)","https://www.interrail.eu"]]],
 ["Trains and coaches",[["Deutsche Bahn","https://www.bahn.com"],["SNCF Connect (France)","https://www.sncf-connect.com"],["Trenitalia (Italy)","https://www.trenitalia.com"],["SBB (Switzerland)","https://www.sbb.ch"],["ÖBB (Austria)","https://www.oebb.at"],["Renfe (Spain)","https://www.renfe.com"],["Eurostar","https://www.eurostar.com"],["FlixBus","https://www.flixbus.com"]]],
 ["Places to stay",[["Booking.com","https://www.booking.com"],["Hostelworld","https://www.hostelworld.com"],["Airbnb","https://www.airbnb.com"]]],
 ["Flights",[["Google Flights","https://www.google.com/travel/flights"],["Skyscanner","https://www.skyscanner.net"]]],
 ["Tours and tickets",[["GetYourGuide","https://www.getyourguide.com"]]]
];
const entryFor = k => k==="uk"?ENTRY.uk : k==="tr"?ENTRY.tr : C[k].sch?ENTRY.schengen : [];
const linkList = arr => `<ul class="links">${arr.map(([l,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${esc(l)} <span aria-hidden="true">↗</span><span class="sr"> (opens another site)</span></a></li>`).join("")}</ul>`;
const CATS = ["Stay","Food","Transport","Sights","Other"];
const INTERESTS = [["snow","Snow and skiing"],["beach","Beaches and islands"],["city","Cities and museums"],["nature","Nature and hiking"],["festival","Festivals and markets"],["spa","Thermal spas"],["wine","Wine and food"],["sun","Winter sun"]];
const KEYS = {snow:/ski|snow|northern lights|winter/i,beach:/beach|island|swim|coast|sail/i,city:/city|museum|historic|caf/i,nature:/hik|nature|lake|fjord|mountain|foliage|road trip|walk|camp/i,festival:/festival|carnival|christmas|oktoberfest|market/i,spa:/spa|thermal/i,wine:/wine|vineyard|culinary|food/i,sun:/sun/i};
const SEASONC = {win:"var(--win)",spr:"var(--spr)",sum:"var(--sum)",aut:"var(--aut)"};
const STYLE = {budget:[.6,"Low budget"],mid:[1,"Mid-range"],lux:[2,"Comfort"]};
const ctryOptions = sel => Object.keys(REGIONS).map(r=>`<optgroup label="${REGIONS[r]}">${Object.entries(C).filter(([,v])=>v.r===r).map(([k,v])=>`<option value="${k}" ${k===sel?"selected":""}>${esc(v.n)}</option>`).join("")}</optgroup>`).join("");
/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tag = (t="Draft") => `<span class="tag">${t}</span>`;
let who = "visitor";
try { who = localStorage.getItem("eu-who") || "visitor"; } catch(e) {}
const ls = {get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}, set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let cur = ls.get("eu-cur",{code:"USD",rates:{}});
const rate = () => +(cur.rates[cur.code] ?? RATES[cur.code][0]);
const conv = eur => `${Math.round(eur*rate()).toLocaleString("en")} ${cur.code}`;
const pad = n => String(n).padStart(2,"0");
const today = () => { const d=new Date(); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; };
function emHtml(k){
  const loc = EM[k];
  return `<div class="basics"><div><b>Emergency (all services)</b><span class="em">112</span></div>${loc?loc.filter(x=>x[1]!=="112"||x[0]!=="Everything").map(([w,n])=>`<div><b>${esc(w)}</b><span class="em">${esc(n)}</span>${tag()}</div>`).join(""):""}</div>`;
}
let planText = ls.get("eu-plan","");
let theme = ls.get("eu-theme","auto");
function applyTheme(){ const r=document.documentElement; r.classList.toggle("tl",theme==="light"); r.classList.toggle("td",theme==="dark"); const b=document.getElementById("thm"); if(b){ b.setAttribute("aria-label","Colour theme: "+theme); b.title="Theme: "+theme; } }
applyTheme();
const wa = t => `https://wa.me/?text=${encodeURIComponent(t.slice(0,1800))}`;
const fitTxt = k => { const f=FIT[k]||[2,2,2], w=["","basic","good","great"]; return `<div class="fit"><span>Families: ${w[f[0]]}</span><span>Solo: ${w[f[1]]}</span><span>Step-free: ${w[f[2]]}</span>${tag()}</div>`; };
const planBtns = () => `<div class="row"><button type="button" class="btn pri" id="pcopy">Copy plan</button><button type="button" class="btn" id="psave">Save as text</button><button type="button" class="btn" id="ppdf">Save as PDF</button><a class="btn" id="pwa" href="${planText?wa(planText):"#choose"}" target="_blank" rel="noopener">Share on WhatsApp</a><a class="btn" id="pmail" href="${planText?mail(planText.split("\n")[0],planText):"#choose"}">Share by email</a>${lastPlan?`<button type="button" class="btn" id="ptrip">Save to My trips</button>${editingTrip?`<button type="button" class="btn" id="ptripu">Update saved trip</button>`:""}`:""}</div>`;
const mail = (sub, body) => `mailto:?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body.slice(0,1500))}`;

/* Daylight for the 15th of month m (0-11) at a country's main city. */
function sun(c, m){
  const n = Math.round(15 + m*30.44);
  const decl = 23.44*Math.sin(2*Math.PI*(284+n)/365)*Math.PI/180;
  const lat = c.lat*Math.PI/180, h0 = -0.833*Math.PI/180;
  let cosH = (Math.sin(h0)-Math.sin(lat)*Math.sin(decl))/(Math.cos(lat)*Math.cos(decl));
  const H = cosH<=-1 ? 24 : cosH>=1 ? 0 : 2*Math.acos(cosH)*180/Math.PI/15;
  const dst = (c.dst===0) ? 0 : (m>=3 && m<=9 ? 1 : 0);
  const noon = 12 + c.tz + dst - c.lon/15;
  return {H, rise: noon-H/2, set: noon+H/2, noon};
}
const hm = t => { t=((t%24)+24)%24; let h=Math.floor(t), mi=Math.round((t-h)*60/5)*5; if(mi===60){h++;mi=0} return `${String(h%24).padStart(2,"0")}:${String(mi).padStart(2,"0")}`; };
const hrs = H => H>=23.9 ? "24 h (midnight sun)" : H<=0.1 ? "0 h (polar night)" : `${Math.floor(H)} h ${Math.round((H%1)*60)} min`;
const featured = key => MONTHS.map((m,i)=>m.picks.some(p=>p[0]===key)?i:-1).filter(i=>i>=0);
const vmLevel = s => /high/i.test(s)?3:/medium/i.test(s)?2:1;
const dots = k => "●".repeat(k)+"○".repeat(3-k);

/* A daylight-aware day: outdoor plans inside daylight, indoor after dark. */
function dayPlan(c, m, place, focus){
  const s = sun(c, m), out = [];
  if(s.H<=0.1){
    out.push([hm(s.noon-1.5), `Blue-hour twilight walk in ${place}; the sun stays below the horizon.`,1]);
    out.push([hm(s.noon+1), `Museum, sauna or café while it's dark.`,1]);
    out.push(["20:00", "Northern Lights tour away from city lights, if skies are clear.",1]);
    return {s,out};
  }
  if(s.H>=23.9){
    out.push(["10:00", `${focus} around ${place}.`]);
    out.push(["15:00", "Long hike, kayak or boat trip; no rush, the sun won't set."]);
    out.push(["22:00", "Midnight-sun walk or late dinner outdoors."]);
    return {s,out};
  }
  const r = s.rise, st = s.set;
  out.push([hm(Math.max(r,8)), `${focus} in ${place}, starting at first light.`]);
  if(s.H < 9){
    out.push([hm(s.noon), "Lunch, then the main outdoor sight while it's still light."]);
    out.push([hm(st-0.5), `Sunset at ${hm(st)}: catch it from a viewpoint.`]);
    out.push([hm(st+0.75), "After dark: museum, thermal bath or market.",1]);
  } else if(s.H < 14){
    out.push(["12:30", "Lunch, then a walking tour or second sight."]);
    out.push([hm(st-0.75), `Golden hour before sunset at ${hm(st)}.`]);
    out.push([hm(Math.max(st+0.5,19.5)), "Dinner in the old town.",1]);
  } else {
    out.push(["13:00", "Long lunch in the shade; skip outdoor climbs in midday heat."]);
    out.push(["17:00", "Second outing: beach, hike or boat trip in the cooler late afternoon."]);
    out.push([hm(st-0.25), `Sunset at ${hm(st)}, then dinner outside.`]);
  }
  return {s,out};
}
function basics(c){
  if(who==="visitor"){
    return `<div class="basics">
      <div><b>Entry</b>${c.sch?"Schengen area: one 90-in-180-day allowance covers all Schengen countries together.":"Not in the Schengen area: separate entry rules and days."}${tag()}</div>
      <div><b>Arrival checks</b>${c.sch?"Non-EU visitors are registered in the EU Entry/Exit System at the border; ETIAS pre-travel authorisation is due to start for visa-free visitors.":"Check this country's own visa or e-visa rules before booking."}${tag()}</div>
      <div><b>Money</b>${esc(c.cur)}</div>
      <div><b>Plugs</b>Type ${esc(c.plug)}${tag()}</div>
      <div><b>Rail pass</b>Eurail, the pass for people living outside Europe.</div>
    </div>`;
  }
  return `<div class="basics">
      <div><b>Getting there</b>Night trains, regional rail or low-cost flights from your home base.</div>
      <div><b>Rail pass</b>Interrail, the pass for people living in Europe.</div>
      <div><b>Health cover</b>${c.eu?"Bring your European Health Insurance Card (EHIC) if you have one.":"Check whether your EHIC or travel insurance covers you here."}${tag()}</div>
      <div><b>Money</b>${esc(c.cur)}</div>
      <div><b>Long weekends</b>Line trips up with public holidays at home; see Closures and holidays for each month.</div>
    </div>`;
}

function noteBox(text, what){
  return text
    ? `<div class="pnote filled"><h3 style="margin-bottom:8px">Personal note</h3><p style="margin:0">${esc(text)}</p></div>`
    : `<div class="pnote"><h3 style="margin-bottom:8px">Personal note</h3><p class="note" style="margin:0">Space for your own tip about ${esc(what)}: a favourite place, a mistake to avoid, or a story from your trip.</p></div>`;
}
function renderDay(i){
  const sel = document.getElementById("dayc"); if(!sel) return;
  const k = sel.value, c = C[k], m = MONTHS[i];
  const pick = m.picks.find(p=>p[0]===k);
  const place = c.city;
  const {s,out} = dayPlan(c, i, place, "Main sightseeing");
  const L = Math.max(0,s.rise)/24*100, W = Math.min(24,s.H)/24*100;
  document.getElementById("dayout").innerHTML = `
    <p style="margin:12px 0 0"><b>${esc(c.city)}, mid-${m.name}:</b> ${hrs(s.H)} of daylight${s.H>0.1&&s.H<23.9?`, sunrise about ${hm(s.rise)}, sunset about ${hm(s.set)}`:""}.</p>
    <div class="timeline" role="img" aria-label="Daylight from ${hm(s.rise)} to ${hm(s.set)}"><div class="sun" style="left:${s.H>=23.9?0:L}%;width:${W}%"></div></div>
    <div class="timeline hrs" style="height:auto;background:none;margin:0"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
    <ol class="plan">${out.map(o=>`<li><time>${o[0]}</time><span class="${o[2]?"dark":""}">${esc(o[1])}</span></li>`).join("")}</ol>
    <p class="note" style="margin-top:8px">Times are local and approximate. ${pick?esc(pick[1])+".":""}</p>`;
}

function viewCountry(k){
  const c = C[k];
  const f = featured(k);
  const ds = MONTHS.map((_,j)=>sun(c,j));
  const opts = Object.keys(REGIONS).map(r=>`<optgroup label="${REGIONS[r]}">${Object.entries(C).filter(([,v])=>v.r===r).map(([kk,v])=>`<option value="${kk}" ${kk===k?"selected":""}>${esc(v.n)}</option>`).join("")}</optgroup>`).join("");
  return `
  <section class="band"><div class="wrap two" style="align-items:center">
    <div>
      <div class="kicker">${REGIONS[c.r]}</div>
      <h2>When to go to ${esc(c.n)}</h2>
      <p class="lead">${f.length?`Featured in ${f.length} month${f.length>1?"s":""} of the calendar: ${f.map(j=>`<a href="#${MONTHS[j].id}">${MONTHS[j].name}</a>`).join(", ")}.`:"Not featured in the monthly calendar yet."}</p>
      <label for="pickc">Choose another country</label>
      <select id="pickc">${opts}</select>
      ${fitTxt(k)}
      <p class="note" style="margin-top:12px">Mid-range budget about <b>€${c.day}</b> (about ${conv(c.day)}) per person per day ${tag()}</p>
    </div>
    <div>
      <h3 style="margin-bottom:4px">${esc(c.city)} across the year</h3>
      <p class="note" style="margin:0">Bar height is daylight hours. Red marks the months the calendar recommends.</p>
      <div class="vrow" style="height:200px">${ds.map((s,j)=>`<a href="#${MONTHS[j].id}" class="${f.includes(j)?"on":""}" title="${MONTHS[j].name}: ${hrs(s.H)}"><i style="height:${Math.max(2,s.H/24*170)}px"></i>${MONTHS[j].name[0]}</a>`).join("")}</div>
    </div>
  </div></section>

  <section class="band alt"><div class="wrap">
    <h2>Compare ${esc(c.n)} month by month</h2>
    ${(()=>{ const sc = MONTHS.map((m,j)=>suit(k,j)), b = sc.indexOf(Math.max(...sc)), cm = homeM, better = sc[cm] < sc[b]-8; return `<p class="lead" style="margin-bottom:6px">Best month for ${esc(c.n)}: <b>${MONTHS[b].name}</b> (${sc[b]}/100) ${tag()}</p>${better?`<p>Going in ${MONTHS[cm].name}? It scores ${sc[cm]}/100. <a href="#${MONTHS[b].id}">${MONTHS[b].name}</a> scores higher because ${MONTHS[b].picks.some(p=>p[0]===k)?`it's in the calendar for ${esc(MONTHS[b].picks.find(p=>p[0]===k)[1])}`:"it has longer days and better value"}.</p>`:""}<p class="note">Suitability blends whether the calendar features ${esc(c.n)} that month, daylight in ${esc(c.city)} and Europe-wide value for money. It doesn't yet include weather data, crowds or opening hours.</p>`; })()}
    <div class="scroll"><table>
      <thead><tr><th>Month</th><th>Suitability</th><th>In the calendar</th><th>Daylight in ${esc(c.city)}</th><th>Europe-wide value</th></tr></thead>
      <tbody>${MONTHS.map((m,j)=>{const p=m.picks.filter(x=>x[0]===k).map(x=>x[1]).join("; ");return `<tr class="${p?"cur":""}"><td><a href="#${m.id}">${m.name}</a></td><td><b>${suit(k,j)}</b>/100</td><td>${p?esc(p):"–"}</td><td>${hrs(ds[j].H)}</td><td>${esc(m.vm)}</td></tr>`}).join("")}</tbody>
    </table></div>
  </div></section>

  <section class="band"><div class="wrap">
    <h2>${who==="visitor"?"Basics for visitors":"Basics for people living in Europe"}</h2>
    ${basics(c)}
    <h2 style="margin-top:28px">Entry and booking links ${tag()}</h2>
    ${who==="visitor" ? (entryFor(k).length ? linkList(entryFor(k)) : `<p>Check this country's own foreign ministry or embassy site for visa rules.</p>`) : linkList(ENTRY.resident)}
    ${linkList(BOOK.flatMap(b=>b[1]).slice(0,8))}
    <h2 style="margin-top:28px">Emergency numbers</h2>
    ${emHtml(k)}
    <p class="note" style="margin-top:10px">112 works across the EU and the UK. Where local numbers are listed, use those if 112 doesn't connect. Save your embassy's number before you go.</p>
  </div></section>

  <section class="band alt"><div class="wrap two">
    <div>
      <h2>Find things nearby</h2>
      <p>Opens a map search for what's around each place. Results are live from the map service, not from this planner.</p>
      ${c.cities.map(city=>`<h3 style="margin-top:14px">${esc(city)}</h3><div class="near">${[["Restaurants","restaurants"],["Attractions","tourist attractions"],["Pharmacies","pharmacy"],["Cash machines","atm"],["Accessible toilets","accessible toilet"]].map(([l,q])=>`<a class="chip" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(q+" near "+city+", "+c.n)}">${l}</a>`).join("")}</div>`).join("")}
      <p class="note" style="margin-top:12px">Already there? <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/restaurants/">Search near your current location</a>.</p>
    </div>
    <div>${noteBox(c.note, c.n)}</div>
  </div></section>
  <section class="band"><div class="wrap two">
    <div>
      <h2>Traveller reviews</h2>
      <div id="revlist" data-k="${k}"><p class="note">Loading reviews…</p></div>
    </div>
    <form id="revf" data-k="${k}">
      <h3 style="margin-bottom:10px">Share your experience of ${esc(c.n)}</h3>
      <div class="row">
        <div><label for="rstar">Rating</label><select id="rstar">${[5,4,3,2,1].map(n=>`<option value="${n}">${"★".repeat(n)} ${n}</option>`).join("")}</select></div>
        <div><label for="rmon">Month you went</label><select id="rmon">${MONTHS.map(m=>`<option>${m.name}</option>`).join("")}</select></div>
      </div>
      <label for="rtext" style="margin-top:10px">Your review</label>
      <textarea id="rtext" maxlength="600" rows="4" style="width:100%;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit" required></textarea>
      <div class="row" style="margin-top:10px"><button class="btn pri" type="submit">Post review</button></div>
      <p class="status" id="rstat">Reviews can be posted by people with Contributor access to this page. Everyone who opens it can read them.</p>
    </form>
  </div></section>`;
}
const TB = {
  countdown: () => { const dep = ls.get("eu-dep",{date:"",what:""}); return `    <div class="tool">
      <h2>Travel countdown</h2>
      <div class="row"><div><label for="depd">Departure date</label><input type="date" id="depd" value="${esc(dep.date)}"></div>
      <div><label for="depw">Trip name</label><input type="text" id="depw" value="${esc(dep.what)}" placeholder="Alps in January"></div></div>
      <p class="big" id="cdout" style="margin-top:16px"></p>
    </div>`; },
  currency: () => { const dep = ls.get("eu-dep",{date:"",what:""}); return `    <div class="tool">
      <h2>Currency converter</h2>
      <div class="row">
        <div><label for="ceur">Euros</label><input type="number" id="ceur" value="100" min="0" step="any"></div>
        <div><label for="ccode">Your currency</label><select id="ccode">${Object.entries(RATES).map(([k,v])=>`<option value="${k}" ${k===cur.code?"selected":""}>${k}: ${v[1]}</option>`).join("")}</select></div>
        <div><label for="cval">In your currency</label><input type="number" id="cval" min="0" step="any"></div>
      </div>
      <div class="row" style="margin-top:10px"><div><label for="crate">Rate: 1 EUR =</label><input type="number" id="crate" step="any" value="${rate()}"></div><div style="flex:0 0 auto"><button type="button" class="btn" id="creset">Reset rate</button></div></div>
      <p class="status">Rates are approximate, not live ${tag()}. Type today's rate from your bank to be exact; it's remembered on this device and used across the planner.</p>
    </div>`; },
  expenses: () => { const dep = ls.get("eu-dep",{date:"",what:""}); return `    <div class="tool wide">
      <h2>Expense tracker</h2>
      <form class="row" id="ef">
        <div><label for="edate">Date</label><input type="date" id="edate" value="${today()}"></div>
        <div style="flex:2 1 180px"><label for="ewhat">What</label><input type="text" id="ewhat" placeholder="Train to Salzburg" required></div>
        <div><label for="ecat">Type</label><select id="ecat">${CATS.map(c=>`<option>${c}</option>`).join("")}</select></div>
        <div><label for="eamt">Amount</label><input type="number" id="eamt" min="0" step="any" required></div>
        <div><label for="ecur">Paid in</label><select id="ecur"><option value="EUR">EUR</option><option value="LOCAL">${cur.code}</option></select></div>
        <div style="flex:0 0 auto"><button class="btn pri" type="submit">Add</button></div>
      </form>
      <div class="two" style="margin-top:14px">
        <div><ul class="exp" id="elist"></ul><p class="status" id="estat"></p></div>
        <div>
          <label for="ebud">Trip budget in euros</label><input type="number" id="ebud" min="0" value="${esc(ls.get("eu-bud",""))}">
          <p class="big" id="etot" style="margin-top:14px"></p><p id="eleft" class="note"></p>
          <div class="bars" id="ebars"></div>
        </div>
      </div>
    </div>`; },
  voting: () => { const dep = ls.get("eu-dep",{date:"",what:""}); return `    <div class="tool wide">
      <h2>Group trip voting</h2>
      <p>Pick up to three countries you'd like to go to. Everyone who opens this page sees the tally.</p>
      <div class="vote" id="vpick">${Object.entries(C).map(([k,v])=>`<label><input type="checkbox" name="vote" value="${k}">${esc(v.n)}</label>`).join("")}</div>
      <button type="button" class="btn pri" id="vsave">Save my vote</button>
      <p class="status" id="vstat">Connecting…</p>
      <div class="bars" id="vres"></div>
    </div>`; },
  compare: () => { const dep = ls.get("eu-dep",{date:"",what:""}); return `    <div class="tool wide">
      <h2>Compare destinations</h2>
      <div class="row">
        <div><label for="cmpm">Month</label><select id="cmpm">${MONTHS.map((m,j)=>`<option value="${j}" ${j===new Date().getMonth()?"selected":""}>${m.name}</option>`).join("")}</select></div>
        ${[0,1,2].map(n=>`<div><label for="cmp${n}">Destination ${n+1}</label><select id="cmp${n}">${ctryOptions(ls.get("eu-cmp",["it","es","pt"])[n])}</select></div>`).join("")}
      </div>
      <div class="scroll" id="cmpout" style="margin-top:14px"></div>
    </div>`; },
  packing: () => { const dep = ls.get("eu-dep",{date:"",what:""}); return `    <div class="tool">
      <h2>Smart packing list</h2>
      <div class="row">
        <div><label for="pkc">Country</label><select id="pkc">${ctryOptions(ls.get("eu-pk",{c:"de"}).c)}</select></div>
        <div><label for="pkm">Month</label><select id="pkm">${MONTHS.map((m,j)=>`<option value="${j}" ${j===(ls.get("eu-pk",{}).m ?? new Date().getMonth())?"selected":""}>${m.name}</option>`).join("")}</select></div>
        <div><label for="pkmode">Travelling as</label><select id="pkmode">${Object.entries(MODES).map(([k,v])=>`<option value="${k}" ${k===(ls.get("eu-pk",{}).mode||"couple")?"selected":""}>${v.n}</option>`).join("")}</select></div>
      </div>
      <div class="ints" style="margin-top:10px">${INTERESTS.map(([k,l])=>`<label><input type="checkbox" name="pki" value="${k}" ${(ls.get("eu-pk",{}).ints||[]).includes(k)?"checked":""}>${l}</label>`).join("")}<label><input type="checkbox" id="pkacc" ${ls.get("eu-pk",{}).acc?"checked":""}>Step-free</label></div>
      <div id="pkout"></div>
      <p class="status">Ticks are remembered on this device.</p>
    </div>`; },
  carbon: () => { const dep = ls.get("eu-dep",{date:"",what:""}); return `    <div class="tool">
      <h2>Carbon footprint</h2>
      <div class="row">
        <div><label for="cofrom">From</label><select id="cofrom">${HUBS.map(h=>`<option ${h[0]===ls.get("eu-co",{}).f?"selected":""}>${esc(h[0])}</option>`).join("")}</select></div>
        <div><label for="coto">To</label><select id="coto">${ctryOptions(ls.get("eu-co",{}).t||"at")}</select></div>
      </div>
      <div id="coout"></div>
      <p class="status">Return trip, one person. Rough averages per passenger-km: plane 0.25 kg (including high-altitude effects), car with two people 0.09 kg, train 0.035 kg, coach 0.03 kg ${tag()}</p>
    </div>`; },
  journal: () => { const dep = ls.get("eu-dep",{date:"",what:""}); return `    <div class="tool wide">
      <h2>Photo journal</h2>
      <form class="row" id="jf">
        <div><label for="jc">Place</label><select id="jc">${ctryOptions("de")}</select></div>
        <div><label for="jd">Date</label><input type="date" id="jd" value="${today()}"></div>
        <div style="flex:2 1 220px"><label for="jt">Memory</label><input type="text" id="jt" maxlength="300" placeholder="Sunrise over the Alps"></div>
        <div><label for="jp">Photo</label><input type="file" id="jp" accept="image/*" style="min-height:44px"></div>
        <div style="flex:0 0 auto"><button class="btn pri" type="submit">Save</button></div>
      </form>
      <p class="status" id="jstat"></p>
      <div class="jgrid" id="jlist"></div>
    </div>`; },
  hub: () => { const dep = ls.get("eu-dep",{date:"",what:""}); return `    <div class="tool wide">
      <h2>Visa and booking hub ${tag()}</h2>
      <p>Official sources for entry rules, and well-known booking sites. Links open outside the planner; always confirm rules on the official site before you book.</p>
      <h3 style="margin-top:12px">${who==="visitor"?"Entry rules for visitors":"Documents for people living in Europe"}</h3>
      ${who==="visitor" ? linkList([...ENTRY.schengen, ...ENTRY.uk, ...ENTRY.tr]) : linkList(ENTRY.resident)}
      ${BOOK.map(([h,l])=>`<h3 style="margin-top:14px">${h}</h3>${linkList(l)}`).join("")}
      <p class="status">The planner has no affiliate deals with these sites.</p>
    </div>`; },
  emergency: () => { const dep = ls.get("eu-dep",{date:"",what:""}); return `    <div class="tool">
      <h2>Emergency numbers</h2>
      <label for="emc">Country</label><select id="emc">${ctryOptions(ls.get("eu-emk","de"))}</select>
      <div id="emout" style="margin-top:14px"></div>
      <p class="status">About 112 from the <a href="https://digital-strategy.ec.europa.eu/en/policies/112">European Commission</a>. Note your embassy's number before you go.</p>
    </div>`; },
  offline: () => { const dep = ls.get("eu-dep",{date:"",what:""}); return `    <div class="tool">
      <h2>Your plan, offline</h2>
      <p id="pinfo"></p>
      ${planBtns()}
      <p class="status" id="pstat">This page needs internet to open. To have your plan with no signal, copy it into your notes app or save the text file before you leave.</p>
    </div>`; },
};
function renderCountdown(){
  const dep = ls.get("eu-dep",{date:"",what:""});
  const chip = document.getElementById("cdchip");
  let txt = "";
  if(dep.date){
    const [y,mo,d] = dep.date.split("-").map(Number);
    const t = new Date();
    const days = Math.round((new Date(y,mo-1,d) - new Date(t.getFullYear(),t.getMonth(),t.getDate()))/864e5);
    txt = days>1 ? `${days} days to go` : days===1 ? "1 day to go" : days===0 ? "Departure day" : "Trip under way";
  }
  if(chip){ chip.textContent = txt + (txt && dep.what ? `: ${dep.what}` : ""); chip.style.display = txt ? "" : "none"; }
  const o = document.getElementById("cdout");
  if(o) o.textContent = txt || "Pick a date to start the countdown.";
}

/* Expenses: private to each person in the page's database when signed in, otherwise on this device. */
let exps = ls.get("eu-exp",[]), expMode = "local", expCol = null, dbRef = null, userRef = null, uid = null;
function renderExp(){
  const l = document.getElementById("elist"); if(!l) return;
  const sorted = [...exps].sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));
  l.innerHTML = sorted.length ? sorted.map(e=>`<li><span>${esc(e.what)}<br><small>${esc(e.date)} · ${esc(e.cat)}${e.cur!=="EUR"?` · ${esc(e.amt)} ${esc(e.cur)}`:""}</small></span><b>€${(+e.eur||0).toFixed(2)}</b><button class="x" type="button" data-del="${esc(e.id)}" aria-label="Delete ${esc(e.what)}">×</button></li>`).join("") : `<li><span class="note">No expenses yet. Add your first one above.</span></li>`;
  const tot = exps.reduce((s,e)=>s+(+e.eur||0),0);
  document.getElementById("etot").textContent = `€${tot.toFixed(2)} spent`;
  const bud = +document.getElementById("ebud").value;
  document.getElementById("eleft").textContent = `About ${conv(tot)}.` + (bud ? (tot<=bud ? ` €${(bud-tot).toFixed(2)} left of your €${bud} budget.` : ` €${(tot-bud).toFixed(2)} over your €${bud} budget.`) : "");
  const by = CATS.map(c=>[c, exps.filter(e=>e.cat===c).reduce((s,e)=>s+(+e.eur||0),0)]);
  const mx = Math.max(1,...by.map(b=>b[1]));
  document.getElementById("ebars").innerHTML = by.map(([c,v])=>`<div><span>${c}</span><i style="width:${v/mx*100}%"></i><span>€${Math.round(v)}</span></div>`).join("");
  document.getElementById("estat").textContent = expMode==="db" ? "Saved to your account: private to you, on any device where you're signed in." : "Saved on this device only.";
}
async function addExp(){
  const amt = +document.getElementById("eamt").value; if(!(amt>0)) return;
  const c = document.getElementById("ecur").value==="EUR" ? "EUR" : cur.code;
  const item = {id:"e"+Date.now().toString(36)+Math.random().toString(36).slice(2,6), date:document.getElementById("edate").value||today(), what:document.getElementById("ewhat").value.trim().slice(0,120), cat:document.getElementById("ecat").value, amt, cur:c, eur: c==="EUR"?amt:amt/rate()};
  document.getElementById("ewhat").value=""; document.getElementById("eamt").value="";
  if(expMode==="db"){
    try { await expCol.doc(item.id).set(item); return; }
    catch(err){ expMode="local"; exps = ls.get("eu-exp",[]); }
  }
  exps.push(item); ls.set("eu-exp",exps); renderExp();
}
async function delExp(id){
  if(expMode==="db"){ try{ await expCol.doc(id).delete(); }catch(e){} return; }
  exps = exps.filter(x=>x.id!==id); ls.set("eu-exp",exps); renderExp();
}

/* Votes: everyone reads the tally, each person writes only their own vote. */
let votes = [], voteState = "loading", voteTouched = false;
async function renderVotes(){
  const st = document.getElementById("vstat"); if(!st) return;
  const mine = votes.find(v=>v.id===uid);
  if(!voteTouched) document.querySelectorAll('#vpick input').forEach(i=>{ i.checked = Array.isArray(mine?.picks) && mine.picks.includes(i.value); });
  document.getElementById("vsave").disabled = voteState==="off";
  st.textContent = voteState==="off" ? "Voting works for people signed in with Contributor access to this page. The owner can give friends that from Share."
    : voteState==="loading" ? "Loading votes…" : voteState==="slow" ? "Votes can't be reached yet."
    : `${votes.length} ${votes.length===1?"person has":"people have"} voted.${mine?" Your vote is saved; change it any time.":""}`;
  const tally = {};
  votes.forEach(v=>(Array.isArray(v.picks)?v.picks:[]).slice(0,3).forEach(k=>{ if(C[k]) (tally[k] ||= []).push(v.id); }));
  const rows = Object.entries(tally).sort((a,b)=>b[1].length-a[1].length);
  let names = {};
  if(userRef && rows.length){ try{ names = await userRef.profiles(votes.map(v=>v.id)) || {}; }catch(e){} }
  const box = document.getElementById("vres"); if(!box) return;
  const mx = Math.max(1,...rows.map(r=>r[1].length));
  box.innerHTML = rows.map(([k,ids])=>`<div style="grid-template-columns:minmax(0,150px) minmax(0,1fr) 40px"><span>${esc(C[k].n)}</span><i style="width:${ids.length/mx*100}%;background:var(--red)" title="${esc(ids.map(id=>names[id]?.name||"Someone").join(", "))}"></i><span>${ids.length}</span></div>`).join("");
}
async function saveVote(){
  const picks = [...document.querySelectorAll('#vpick input:checked')].map(i=>i.value);
  const st = document.getElementById("vstat");
  if(picks.length>3){ st.textContent = "Pick at most three countries."; return; }
  try { await dbRef.doc("votes/"+uid).set({picks, at:Date.now()}); voteTouched=false; st.textContent = "Vote saved."; }
  catch(e){ voteState="off"; renderVotes(); }
}

async function copyPlan(){
  const st = document.getElementById("pstat");
  if(!planText){ st.textContent = "Make a plan in Help me choose first."; return; }
  try { await navigator.clipboard.writeText(planText); st.textContent = "Copied. Paste it into your notes app to have it offline."; }
  catch(e){ st.textContent = "Your browser blocked copying. Select the plan and copy it by hand."; }
}
async function savePlan(){
  const st = document.getElementById("pstat");
  if(!planText){ st.textContent = "Make a plan in Help me choose first."; return; }
  let dl = null;
  try { dl = window.claude?.use ? await window.claude.use("downloads") : null; } catch(e) {}
  if(!dl){ st.textContent = "Saving files isn't available here. Use Copy plan instead."; return; }
  try { await dl.save({filename:"europe-trip-plan.txt", data:planText}); st.textContent = "Saved."; }
  catch(e){ st.textContent = "The file wasn't saved. Use Copy plan instead."; }
}

function initTools(){
  renderCountdown();
  document.getElementById("cval").value = (document.getElementById("ceur").value*rate()).toFixed(2);
  document.getElementById("emout").innerHTML = emHtml(document.getElementById("emc").value);
  document.getElementById("pinfo").textContent = planText ? `Your last plan: ${planText.split("\n")[0]}` : "No plan yet. Make one in Help me choose and it's kept here.";
  renderExp(); renderVotes(); renderCompare(); renderPack(); renderCarbon(); renderJournal();
}
async function boot(){
  if(!window.claude?.use){ voteState="off"; revState="off"; renderVotes(); renderReviews(); return; }
  const slow = setTimeout(()=>{ if(voteState==="loading"){ voteState="slow"; renderVotes(); } }, 10000);
  try {
    [dbRef, userRef] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
    uid = userRef ? await userRef.id() : null;
  } catch(e) {}
  if(!dbRef || !uid){ clearTimeout(slow); voteState="off"; revState="off"; renderVotes(); renderReviews(); return; }
  expCol = dbRef.collection("data/users/"+uid);
  expCol.onSnapshot(s=>{
    if(s.metadata.fromCache && !s.size) return;
    expMode = "db";
    exps = s.docs.map(d=>({...d.data(), id:d.id}));
    const local = ls.get("eu-exp",[]);
    if(local.length && !s.metadata.fromCache){ ls.set("eu-exp",[]); (async()=>{ for(const it of local){ try{ await expCol.doc(it.id).set(it); }catch(e){} } })(); }
    renderExp(); renderDash();
  }, ()=>{ expMode="local"; exps=ls.get("eu-exp",[]); renderExp(); });
  favDoc = dbRef.doc("data/users/"+uid+"/lists/prefs/favs");
  favDoc.onSnapshot(s=>{ if(!s.exists){ if(!s.metadata.fromCache && favs.length) favDoc.set({favs}).catch(()=>{}); return; } const f = s.data().favs; if(Array.isArray(f)){ favs = f.filter(k=>C[k]); ls.set("eu-favs",favs); document.querySelectorAll("[data-fav]").forEach(x=>x.setAttribute("aria-pressed", favs.includes(x.dataset.fav))); renderFavs(); } }, ()=>{});
  jCol = dbRef.collection("data/users/"+uid+"/lists/journal");
  jCol.onSnapshot(s=>{
    if(s.metadata.fromCache && !s.size) return;
    jMode = "db"; journal = s.docs.map(d=>({...d.data(), id:d.id}));
    const local = ls.get("eu-jrn",[]);
    if(local.length && !s.metadata.fromCache){ ls.set("eu-jrn",[]); (async()=>{ for(const it of local){ try{ await jCol.doc(it.id).set(it); }catch(e){} } })(); }
    renderJournal();
  }, ()=>{ jMode="local"; journal=ls.get("eu-jrn",[]); renderJournal(); });
  tCol = dbRef.collection("data/users/"+uid+"/lists/trips");
  tCol.onSnapshot(s=>{
    if(s.metadata.fromCache && !s.size) return;
    tMode = "db"; trips = s.docs.map(d=>({...d.data(), id:d.id}));
    const local = ls.get("eu-trips",[]);
    if(local.length && !s.metadata.fromCache){ ls.set("eu-trips",[]); (async()=>{ for(const it of local){ try{ await tCol.doc(it.id).set(it); }catch(e){} } })(); }
    renderTrips();
  }, ()=>{ tMode="local"; trips=ls.get("eu-trips",[]); renderTrips(); });
  dbRef.collection("reviews").onSnapshot(s=>{ reviews = s.docs.map(d=>({...d.data(), id:d.id})); revState="on"; renderReviews(); }, ()=>{ revState="off"; renderReviews(); });
  dbRef.collection("votes").onSnapshot(s=>{
    clearTimeout(slow);
    votes = s.docs.map(d=>({...d.data(), id:d.id}));
    voteState = "on"; renderVotes();
  }, ()=>{ clearTimeout(slow); voteState="off"; renderVotes(); });
}
/* ---------- comparison, packing, carbon, journal, reviews, pdf ---------- */
function renderCompare(){
  const o = document.getElementById("cmpout"); if(!o) return;
  const mi = +document.getElementById("cmpm").value, ks = [0,1,2].map(n=>document.getElementById("cmp"+n).value);
  ls.set("eu-cmp", ks);
  const w=["","basic","good","great"], m=MONTHS[mi];
  const rows = [
    ["In the "+m.name+" calendar", k=>{const p=m.picks.filter(x=>x[0]===k).map(x=>x[1]).join("; ");return p?esc(p):"–"}],
    ["Daylight", k=>hrs(sun(C[k],mi).H)],
    ["Mid-range per day", k=>`€${C[k].day} (${conv(C[k].day)}) ${tag()}`],
    ["Families", k=>w[(FIT[k]||[2])[0]]], ["Solo", k=>w[(FIT[k]||[2,2])[1]]], ["Step-free", k=>w[(FIT[k]||[2,2,2])[2]]],
    ["Currency", k=>esc(C[k].cur)], ["Schengen", k=>C[k].sch?"Yes":"No"], ["Plugs", k=>"Type "+esc(C[k].plug)],
    ["Emergency", k=>"112"+(EM[k]&&EM[k][0][1]!=="112"?", "+EM[k].map(e=>e[1]).join(", "):"")],
    ["Best months", k=>featured(k).map(j=>MONTHS[j].name.slice(0,3)).join(", ")||"–"]
  ];
  o.innerHTML = `<table><thead><tr><th></th>${ks.map(k=>`<th><a href="#country-${k}">${esc(C[k].n)}</a></th>`).join("")}</tr></thead><tbody>${rows.map(([l,f])=>`<tr><th>${l}</th>${ks.map(k=>`<td>${f(k)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

function packList(k, mi, mode, ints, acc){
  const c = C[k], s = sun(c,mi), m = MONTHS[mi], south = c.r==="south"||k==="cy"||k==="mt";
  const cold = (m.season==="win" && !south) || s.H<9, hot = m.season==="sum" && (south || c.r==="balkans");
  const g = {"Documents and money":[who==="visitor"?"Passport, plus visa or travel authorisation if you need one":"ID card or passport","European Health Insurance Card or travel insurance","Bank card that works abroad, plus a little cash in "+c.cur,"Booking confirmations, saved offline"],
    "Tech":["Plug adaptor for type "+c.plug,"Phone charger and power bank","Offline maps downloaded"],
    "Clothes":[]," Health":["Any regular medicines, in hand luggage","Small first-aid kit"],"For the activities":[]};
  const cl = g["Clothes"];
  if(cold) cl.push("Thermal base layers","Warm waterproof coat","Hat, gloves and scarf","Waterproof boots with grip","Lip balm and hand cream");
  else if(hot) cl.push("Light, breathable clothes","Sun hat and sunglasses","Sunscreen","Sandals and comfortable walking shoes");
  else cl.push("Layers for changing weather","Light rain jacket","Compact umbrella","Comfortable walking shoes");
  if(m.season==="sum" && !hot) cl.push("Light jacket for cool evenings");
  if(s.H>18) cl.push("Eye mask for the bright nights");
  if(s.H<4) cl.push("Head torch for the dark days");
  const a = g["For the activities"];
  if(ints.includes("snow")) a.push("Ski socks, goggles and waterproof gloves");
  if(ints.includes("beach")) a.push("Swimsuit, beach towel and flip-flops","Reef-safe sunscreen");
  if(ints.includes("spa")) a.push("Swimsuit and flip-flops for the thermal baths");
  if(ints.includes("nature")) a.push("Broken-in hiking shoes","Blister plasters","Reusable water bottle");
  if(ints.includes("festival")) a.push("Earplugs","Small cross-body bag");
  if(ints.includes("city")) a.push("One smarter outfit for evenings");
  if(mode==="family") g["For the children"]=["Snacks and a refillable bottle","Wet wipes","Games or tablet for train journeys","Children's medicines","Consent letter if one parent travels alone"];
  if(mode==="solo") g["Solo extras"]=["Padlock for hostel lockers","Itinerary shared with someone at home"];
  if(acc) g["Access"]=["Rail assistance booking confirmations","Charger and adaptor for mobility aids","Euro Key, if you have one","Copies of prescriptions"];
  return Object.entries(g).filter(([,v])=>v.length);
}
function renderPack(){
  const o = document.getElementById("pkout"); if(!o) return;
  const st = {c:document.getElementById("pkc").value, m:+document.getElementById("pkm").value, mode:document.getElementById("pkmode").value, ints:[...document.querySelectorAll("input[name=pki]:checked")].map(x=>x.value), acc:document.getElementById("pkacc").checked};
  ls.set("eu-pk", st);
  const done = ls.get("eu-pkd",{});
  o.innerHTML = `<ul class="pack">${packList(st.c,st.m,st.mode,st.ints,st.acc).map(([h,items])=>`<li><h4>${esc(h.trim())}</h4></li>${items.map(it=>`<li><label><input type="checkbox" data-pk="${esc(it)}" ${done[it]?"checked":""}>${esc(it)}</label></li>`).join("")}`).join("")}</ul>`;
}

function km(a,b){ const R=6371, r=Math.PI/180, dl=(b[1]-a[1])*r, dn=(b[2]-a[2])*r; const x=Math.sin(dl/2)**2+Math.cos(a[1]*r)*Math.cos(b[1]*r)*Math.sin(dn/2)**2; return 2*R*Math.asin(Math.sqrt(x)); }
function renderCarbon(){
  const o = document.getElementById("coout"); if(!o) return;
  const f = HUBS.find(h=>h[0]===document.getElementById("cofrom").value), k = document.getElementById("coto").value, c = C[k];
  ls.set("eu-co",{f:f[0],t:k});
  const gc = km(f,[c.city,c.lat,c.lon]), ground = gc*1.3*2, air = (gc+95)*2;
  const noGround = ISLAND[k] || (f[0]==="Dublin");
  const modes = [["Plane",air*0.25],["Car (2 people)",noGround?null:ground*0.09],["Train",noGround?null:ground*0.035],["Coach",noGround?null:ground*0.03]];
  const mx = Math.max(...modes.map(x=>x[1]||0));
  o.innerHTML = `<p style="margin:12px 0 4px"><b>${esc(f[0])} to ${esc(c.city)}</b>, about ${Math.round(gc)} km each way.</p><div class="bars carb">${modes.map(([l,v])=>`<div><span>${l}</span>${v==null?`<span class="note">not practical</span>`:`<i style="width:${v/mx*100}%;background:${l==="Plane"?"var(--red)":"var(--blue)"}"></i>`}<span>${v==null?"":Math.round(v)+" kg"}</span></div>`).join("")}</div>`;
}

let journal = ls.get("eu-jrn",[]), jMode = "local", jCol = null;
function renderJournal(){
  const o = document.getElementById("jlist"); if(!o) return;
  const ok = u => typeof u==="string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(u);
  const list = [...journal].sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  o.innerHTML = list.length ? list.map(j=>`<figure>${ok(j.img)?`<img src="${j.img}" alt="${esc(j.text||"Travel photo")}">`:""}<figcaption><b>${esc(C[j.c]?.n||"")}</b> · ${esc(j.date)}<br>${esc(j.text)}<br><button class="x" type="button" data-jdel="${esc(j.id)}" aria-label="Delete memory" style="min-height:32px">×</button></figcaption></figure>`).join("") : `<p class="note">No memories yet. Add a photo and a line about it.</p>`;
  document.getElementById("jstat").textContent = jMode==="db" ? "Private to you and saved to your account." : "Saved on this device only, which has room for a few photos. Sign in to keep more.";
}
function shrink(file){
  return new Promise((res,rej)=>{ const img=new Image(), url=URL.createObjectURL(file);
    img.onload=()=>{ const sc=Math.min(1,900/Math.max(img.width,img.height)), cv=document.createElement("canvas"); cv.width=Math.round(img.width*sc); cv.height=Math.round(img.height*sc); cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height); URL.revokeObjectURL(url); res(cv.toDataURL("image/jpeg",0.72)); };
    img.onerror=()=>{URL.revokeObjectURL(url); rej()}; img.src=url; });
}
async function addJournal(){
  const st = document.getElementById("jstat"), f = document.getElementById("jp").files[0];
  let img = "";
  if(f){ try{ img = await shrink(f); }catch(e){ st.textContent="That photo couldn't be read."; return; } }
  const item = {id:"j"+Date.now().toString(36), c:document.getElementById("jc").value, date:document.getElementById("jd").value||today(), text:document.getElementById("jt").value.trim().slice(0,300), img};
  if(!item.text && !img) return;
  document.getElementById("jt").value=""; document.getElementById("jp").value="";
  if(jMode==="db"){ try{ await jCol.doc(item.id).set(item); return; }catch(e){ st.textContent="Couldn't save to your account; saving on this device."; jMode="local"; journal=ls.get("eu-jrn",[]); } }
  journal.push(item);
  try{ localStorage.setItem("eu-jrn",JSON.stringify(journal)); }catch(e){ journal.pop(); st.textContent="This device is out of room for photos. Sign in to keep more."; return; }
  renderJournal();
}
async function delJournal(id){
  if(jMode==="db"){ try{ await jCol.doc(id).delete(); }catch(e){} return; }
  journal = journal.filter(j=>j.id!==id); ls.set("eu-jrn",journal); renderJournal();
}

let reviews = [], revState = "loading";
async function renderReviews(){
  const o = document.getElementById("revlist"); if(!o) return;
  const k = o.dataset.k;
  const list = reviews.filter(r=>r.items && r.items[k] && typeof r.items[k].text==="string").map(r=>({id:r.id, ...r.items[k]})).sort((a,b)=>(+b.at||0)-(+a.at||0));
  let names = {};
  if(userRef && list.length){ try{ names = await userRef.profiles(list.map(r=>r.id)) || {}; }catch(e){} }
  if(!document.getElementById("revlist")) return;
  const avg = list.length ? list.reduce((s,r)=>s+Math.min(5,Math.max(1,+r.stars||0)),0)/list.length : 0;
  o.innerHTML = revState==="off" && !list.length ? `<p class="note">Reviews appear here for signed-in viewers.</p>`
    : !list.length ? `<p class="note">No reviews of ${esc(C[k].n)} yet. Be the first.</p>`
    : `<p><span class="big">${avg.toFixed(1)}</span> <span class="stars">${"★".repeat(Math.round(avg))}</span> from ${list.length} ${list.length===1?"review":"reviews"}</p>` +
      list.map(r=>{const n=Math.min(5,Math.max(1,Math.round(+r.stars||0)));return `<div class="rev"><span class="stars">${"★".repeat(n)}${"☆".repeat(5-n)}</span> <b>${esc(names[r.id]?.name||"A traveller")}</b> · went in ${esc(r.month||"")}<p style="margin:6px 0 0">${esc(r.text)}</p></div>`}).join("");
  const mine = reviews.find(r=>r.id===uid)?.items?.[k];
  const t = document.getElementById("rtext");
  if(mine && t && !t.value){ t.value = mine.text; document.getElementById("rstar").value = mine.stars; document.getElementById("rmon").value = mine.month; }
}
async function postReview(k){
  const st = document.getElementById("rstat");
  if(!dbRef || !uid){ st.textContent = "Sign in with Contributor access to post a review."; return; }
  const text = document.getElementById("rtext").value.trim().slice(0,600); if(!text) return;
  const prev = reviews.find(r=>r.id===uid)?.items || {};
  const items = {...prev, [k]:{stars:+document.getElementById("rstar").value, month:document.getElementById("rmon").value, text, at:Date.now()}};
  try { await dbRef.doc("reviews/"+uid).set({items}); st.textContent = "Review posted. You can edit it any time."; }
  catch(e){ st.textContent = "Only people with Contributor access can post reviews. The page owner can give that from Share."; }
}

let pdfLib = null;
function loadPdf(){
  if(pdfLib) return pdfLib;
  pdfLib = new Promise((res,rej)=>{ const sc=document.createElement("script"); sc.src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"; sc.onload=()=>res(window.jspdf.jsPDF); sc.onerror=()=>{pdfLib=null;rej()}; document.head.appendChild(sc); });
  return pdfLib;
}
async function savePdf(){
  const st = document.getElementById("pstat");
  if(!planText){ st.textContent = "Make a plan in Help me choose first."; return; }
  let dl = null;
  try { dl = window.claude?.use ? await window.claude.use("downloads") : null; } catch(e) {}
  if(!dl){ st.textContent = "Saving files isn't available here. Use Copy plan instead."; return; }
  st.textContent = "Making the PDF…";
  try {
    const J = await loadPdf(), doc = new J({unit:"pt",format:"a4"});
    const clean = planText.replace(/→/g,"to").replace(/€/g,"EUR ").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^\x09\x0a\x20-\x7e -ÿ]/g,"");
    const lines = clean.split("\n"); let y = 56;
    doc.setFont("helvetica","bold"); doc.setFontSize(16);
    doc.splitTextToSize(lines.shift(),500).forEach(l=>{doc.text(l,48,y); y+=20;});
    doc.setFont("helvetica","normal"); doc.setFontSize(11); y+=6;
    for(const ln of lines){ for(const l of doc.splitTextToSize(ln||" ",500)){ if(y>800){doc.addPage(); y=56;} doc.setFont("helvetica", /^Day \d/.test(ln)?"bold":"normal"); doc.text(l,48,y); y+=15; } }
    await dl.save({filename:"europe-trip-plan.pdf", data:doc.output("blob")});
    st.textContent = "Saved.";
  } catch(e){ st.textContent = e && e.code==="declined" ? "Not saved." : "The PDF couldn't be made here. Use Copy plan instead."; }
}
/* ---------- my trips ---------- */
let trips = ls.get("eu-trips",[]), tMode = "local", tCol = null;
async function putTrip(t){
  if(tMode==="db"){ try{ await tCol.doc(t.id).set(t); return; }catch(e){ tMode="local"; trips=ls.get("eu-trips",[]); } }
  const i = trips.findIndex(x=>x.id===t.id); if(i>=0) trips[i]=t; else trips.push(t);
  ls.set("eu-trips",trips); renderTrips();
}
async function dropTrip(id){
  if(tMode==="db"){ try{ await tCol.doc(id).delete(); }catch(e){} return; }
  trips = trips.filter(t=>t.id!==id); ls.set("eu-trips",trips); renderTrips();
}
async function saveTrip(update){
  if(!lastPlan) return;
  const old = update && editingTrip && trips.find(t=>t.id===editingTrip);
  const t = {...(old||{}), id: old?old.id:"t"+Date.now().toString(36), name: old?old.name:`${C[lastPlan.k].n} in ${MONTHS[lastPlan.st.m].name}`, st:lastPlan.st, k:lastPlan.k, cost:lastPlan.cost, plan:planText, at:Date.now()};
  if(!old){ t.start=""; t.notes=""; }
  await putTrip(t);
  editingTrip = t.id;
  const st = document.getElementById("pstat"); if(st) st.textContent = `Saved to My trips as "${t.name}".`;
}
function viewTrips(){
  return `<section class="band"><div class="wrap">
    <div class="kicker">My trips</div>
    <h1>Your saved trips</h1>
    <p class="lead">Save plans from Help me choose, then rename them, add dates and notes, reopen them to change, or compare them side by side.</p>
    <p class="status" id="tstat"></p>
    <div id="tlist" class="cards" style="margin-top:16px"></div>
    <div class="row" style="margin-top:16px"><button type="button" class="btn pri" id="tcmp">Compare selected</button></div>
    <div class="scroll" id="tcmpout" style="margin-top:16px"></div>
  </div></section>`;
}
function renderTrips(){
  const o = document.getElementById("tlist"); if(!o) return;
  document.getElementById("tstat").textContent = tMode==="db" ? "Private to you and saved to your account." : "Saved on this device only.";
  const list = [...trips].sort((a,b)=>(+b.at||0)-(+a.at||0));
  o.innerHTML = list.length ? list.map(t=>{ const k = C[t.k]?t.k:"de"; return `<div class="card trip"><input type="checkbox" data-tsel="${esc(t.id)}" aria-label="Select ${esc(t.name)} to compare"><div>
      <label for="tn-${esc(t.id)}">Trip name</label><input type="text" id="tn-${esc(t.id)}" data-tf="name" data-tid="${esc(t.id)}" value="${esc(t.name)}" maxlength="80">
      <p class="vm">${esc(C[k].n)} · ${esc(MONTHS[+t.st?.m||0].name)} · ${esc(t.st?.days||"")} days · about €${esc(t.cost)} per person</p>
      <label for="ts-${esc(t.id)}" style="margin-top:8px">Start date</label><input type="date" id="ts-${esc(t.id)}" data-tf="start" data-tid="${esc(t.id)}" value="${esc(t.start||"")}">
      <label for="tt-${esc(t.id)}" style="margin-top:8px">Notes</label><input type="text" id="tt-${esc(t.id)}" data-tf="notes" data-tid="${esc(t.id)}" value="${esc(t.notes||"")}" maxlength="300">
      <div class="row" style="margin-top:10px"><button type="button" class="btn pri" data-topen="${esc(t.id)}">Open in planner</button><button type="button" class="btn" data-tdel="${esc(t.id)}">Delete</button></div>
    </div></div>`}).join("") : `<p class="note">No saved trips yet. Make a plan in <a href="#planner">Trip Planner</a> and press Save trip.</p>`;
  if(typeof renderDash==="function") renderDash();
}
function compareTrips(){
  const ids = [...document.querySelectorAll("[data-tsel]:checked")].map(x=>x.dataset.tsel);
  const sel = trips.filter(t=>ids.includes(t.id)).slice(0,4), o = document.getElementById("tcmpout");
  if(sel.length<2){ o.innerHTML = `<p class="note">Tick two to four trips to compare.</p>`; return; }
  const w=["","basic","good","great"];
  const rows = [["Country",t=>esc(C[t.k]?.n||"")],["Month",t=>esc(MONTHS[+t.st.m].name)],["Days",t=>esc(t.st.days)],["Budget style",t=>esc(STYLE[t.st.style]?.[1]||"")],["Estimated cost",t=>`€${esc(t.cost)} (${conv(+t.cost||0)}) ${tag()}`],["Per day",t=>`€${Math.round((+t.cost||0)/(+t.st.days||1))}`],["Daylight",t=>C[t.k]?hrs(sun(C[t.k],+t.st.m).H):""],["Value for money that month",t=>esc(MONTHS[+t.st.m].vm)],["Families / solo / step-free",t=>(FIT[t.k]||[2,2,2]).map(x=>w[x]).join(" / ")],["Start date",t=>esc(t.start||"–")]];
  o.innerHTML = `<table><thead><tr><th></th>${sel.map(t=>`<th>${esc(t.name)}</th>`).join("")}</tr></thead><tbody>${rows.map(([l,f])=>`<tr><th>${l}</th>${sel.map(t=>`<td>${f(t)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
/* ---------- AI assistant ---------- */
const EUROMATE_URL = "https://euromate.jansi-ethiraj12.workers.dev";
let chat = ls.get("eu-chat",[]), askCtl = null;
const LANGN = {en:"English",de:"German",fr:"French",es:"Spanish",it:"Italian"};
function plannerFacts(){
  return MONTHS.map(m=>`${m.name} (${m.label}): ${m.theme} Picks: ${m.picks.map(p=>C[p[0]].n+" - "+p[1]).join("; ")}. Experiences: ${m.exp}${m.mustSee?" Must-see: "+m.mustSee.join(", ")+".":""}${m.weather?" Weather: "+m.weather:""} Value for money: ${m.vm}. Budget: ${m.value}${m.tip?" Tip: "+m.tip:""}`).join("\n");
}
function countryFacts(){
  return Object.keys(C).filter(k=>C[k].cities).map(k=>`${C[k].n}: ${C[k].cities.join(", ")}; currency ${C[k].cur}; mid-range about €${C[k].day} per person per day; plugs ${C[k].plug}.`).join("\n");
}
function rules(){
  return `You are EuroMate, the friendly travel assistant of Wander Europe, a planner for travelling in Europe month by month. The person is ${who==="visitor"?"visiting Europe from abroad":"living in Europe"}. Reply in ${LANGN[lang]||"English"}, in plain text (no Markdown headings or tables), in under 200 words unless they ask for detail.
Use the planner's own calendar and country facts below first. Prices, visa rules, opening dates and event dates change: give rough figures only, say so, and point to official sources. Never invent bookings, phone numbers or links. In an emergency, tell them to call 112. Only help with travel questions.

Planner calendar:
${plannerFacts()}

Country facts:
${countryFacts()}
${planText?`\nTheir current plan:\n${planText.slice(0,3000)}`:""}
${trips.length?`\nTheir saved trips: ${trips.map(t=>t.name).join("; ")}`:""}`;
}
/* Backup answers from the planner's own data, used when the AI is off or busy. */
function localAnswer(q){
  const t = " "+q.toLowerCase().replace(/[^a-z0-9à-ÿ]+/g," ")+" ";
  const has = w => t.includes(" "+w);
  const m = MONTHS.find(x=>{ const n=x.name.toLowerCase(); return has(n) || t.includes(" "+n.slice(0,3)+" "); });
  const alias = {uk:"uk",scotland:"uk",britain:"uk",england:"uk",turkey:"tr",istanbul:"tr",czech:"cz",holland:"nl"};
  let k = Object.keys(alias).find(a=>has(a)); k = k ? alias[k] : null;
  if(!k) k = Object.keys(C).find(c=>C[c].cities && (has(C[c].n.split(" (")[0].toLowerCase()) || C[c].cities.some(ci=>has(ci.toLowerCase()))));
  const c = k ? C[k] : null;
  const inM = (mm,kk) => mm.picks.filter(p=>p[0]===kk);
  const months = kk => MONTHS.filter(mm=>inM(mm,kk).length).map(mm=>mm.name);
  const want = has("warm")||has("sun")||has("beach") ? ["sun","beach"] : has("snow")||has("ski") ? ["snow"] : has("cheap")||has("budget")||has("afford") ? "cheap" : null;
  let a;
  if(m && c){
    const p = inM(m,k);
    a = p.length ? `Yes, ${c.n} is one of our ${m.name} picks: ${p.map(x=>x[1]).join("; ")}. ${m.name} is about "${m.label}": ${m.theme}`
      : `${c.n} isn't one of our top picks for ${m.name}.${months(k).length?` We feature it in ${months(k).join(", ")}.`:""} In ${m.name} we suggest ${m.picks.map(x=>C[x[0]].n).filter((v,i,s)=>s.indexOf(v)===i).join(", ")}.`;
    a += ` Mid-range travel in ${c.n} costs about €${c.day} per person per day.`;
  } else if(m && want){
    const list = want==="cheap" ? m.picks.slice().sort((x,y)=>C[x[0]].day-C[y[0]].day).slice(0,3) : m.picks.filter(x=>want.some(w=>C[x[0]].tags.includes(w)) && !(want[0]==="sun" && /ski|alp|snow|chamonix|tyrol|lapland|arctic/i.test(x[1])));
    a = list.length ? `In ${m.name}, try ${list.map(x=>`${C[x[0]].n} (${x[1]}, about €${C[x[0]].day} a day)`).join("; ")}.${want==="cheap"?" "+m.value:""}`
      : `None of our ${m.name} picks is mainly about that. Our ${m.name} theme is: ${m.theme}`;
  } else if(m){
    a = `${m.name}: ${m.label}. ${m.theme} Our picks: ${m.picks.map(x=>`${C[x[0]].n} (${x[1]})`).join("; ")}. Budget: ${m.value}`;
  } else if(c){
    a = `${c.n}: ${c.cities.join(", ")}. ${months(k).length?`Best months in our calendar: ${months(k).join(", ")}.`:""} Mid-range about €${c.day} per person per day. Currency: ${c.cur}. Plugs: ${c.plug}.`;
  } else if(want){
    const hits = MONTHS.filter(mm=>want==="cheap" ? true : mm.picks.some(x=>want.some(w=>C[x[0]].tags.includes(w))));
    a = want==="cheap" ? `For lower prices, look at the "Value for money" line of each month. Name a month, like "cheap places in March", and I'll pick the most affordable ones.`
      : `Months in our calendar with picks for that: ${hits.map(mm=>mm.name).join(", ")}. Name a month, like "warm places in February", and I'll list them.`;
  } else {
    a = `I can answer from the Wander Europe calendar. Try naming a month or a country, for example "Where is warm in February?" or "Is Prague good in January?"`;
  }
  return a+"\n\n(Quick answer from the Wander Europe calendar. Prices are rough: check official sites.)";
}
function viewAsk(){
  return `<section class="band"><div class="wrap" style="max-width:900px">
    <div class="kicker">EuroMate</div>
    <h1>Ask anything about your trip</h1>
    <p class="lead">EuroMate knows this planner's calendar and your current plan. Answers come from a free AI service, so keep personal details out of your questions.</p>
    <div class="chips">${["Where is warm in February?","Is January a good time for Prague?","How can I make my plan cheaper?","What should I pack for Norway in December?"].map(q=>`<button type="button" class="chip" data-q="${esc(q)}" style="cursor:pointer">${esc(q)}</button>`).join("")}</div>
    <div class="chat" id="chatlog"></div>
    <form id="askf" class="row">
      <div style="flex:1 1 260px"><label for="askq">Your question</label><input type="text" id="askq" maxlength="800" required></div>
      <div style="flex:0 0 auto"><button class="btn pri" type="submit" id="asksend">Send</button></div>
      <div style="flex:0 0 auto"><button class="btn" type="button" id="askstop" disabled>Stop</button></div>
      <div style="flex:0 0 auto"><button class="btn" type="button" id="askclear">Clear chat</button></div>
    </form>
    <p class="status" id="askstat">Answers are a starting point: check prices, visa rules and dates on official sites.</p>
  </div></section>`;
}
function renderChat(liveText){
  const o = document.getElementById("chatlog"); if(!o) return;
  o.innerHTML = "";
  const items = chat.slice();
  if(liveText!==undefined) items.push({role:"assistant",content:liveText});
  items.forEach(m=>{ const d=document.createElement("div"); d.className="msg "+(m.role==="user"?"u":"a"); d.textContent=m.content; o.appendChild(d); });
}
async function ask(q){
  const st = document.getElementById("askstat");
  chat.push({role:"user",content:q}); chat = chat.slice(-16); renderChat("Thinking…");
  askCtl = new AbortController();
  document.getElementById("askstop").disabled = false; document.getElementById("asksend").disabled = true;
  let text = "";
  if(EUROMATE_URL){
    try {
      const r = await fetch(EUROMATE_URL, {method:"POST", headers:{"Content-Type":"application/json"}, signal:askCtl.signal,
        body: JSON.stringify({system:rules(), messages:chat.slice(-8)})});
      const j = await r.json().catch(()=>({}));
      if(r.ok && j.answer) text = j.answer;
    } catch(e) {
      if(e && e.name==="AbortError"){ chat.pop(); st.textContent = "Stopped."; }
    }
  }
  if(chat[chat.length-1]?.role==="user"){
    if(!text) text = localAnswer(q);
    chat.push({role:"assistant",content:text});
    st.textContent = "Answers are a starting point: check prices, visa rules and dates on official sites.";
  }
  ls.set("eu-chat",chat); renderChat();
  const s2=document.getElementById("askstop"), s3=document.getElementById("asksend"); if(s2) s2.disabled = true; if(s3) s3.disabled = false;
}

/* ---------- interface languages (machine-translated, draft) ---------- */
let lang = ls.get("eu-lang","en");
const I18N = [
["Where to go, when it's worth it, and how to plan the days","Wohin, wann es sich lohnt und wie man die Tage plant","Où aller, quand ça vaut le coup et comment organiser vos journées","Adónde ir, cuándo merece la pena y cómo planificar los días","Dove andare, quando conviene e come organizzare le giornate"],
["Visiting Europe","Zu Besuch in Europa","Je visite l'Europe","Visito Europa","Visito l'Europa"],
["Living in Europe","Ich lebe in Europa","Je vis en Europe","Vivo en Europa","Vivo in Europa"],
["By month","Nach Monat","Par mois","Por mes","Per mese"],["By country","Nach Land","Par pays","Por país","Per paese"],
["Help me choose","Hilf mir wählen","Aidez-moi à choisir","Ayúdame a elegir","Aiutami a scegliere"],["Trip tools","Reise-Tools","Outils de voyage","Herramientas","Strumenti di viaggio"],
["My trips","Meine Reisen","Mes voyages","Mis viajes","I miei viaggi"],["Ask","Fragen","Demander","Preguntar","Chiedi"],
["Where to go","Wohin","Où aller","Adónde ir","Dove andare"],["Value for money","Preis-Leistung","Rapport qualité-prix","Relación calidad-precio","Rapporto qualità-prezzo"],
["Last chance","Letzte Chance","Dernière chance","Última oportunidad","Ultima occasione"],["Coming soon","Demnächst","Bientôt","Próximamente","Prossimamente"],
["Closures and holidays","Schließungen und Feiertage","Fermetures et jours fériés","Cierres y festivos","Chiusure e festività"],
["Daylight day plan","Tagesplan nach Tageslicht","Journée selon la lumière","Plan según la luz del día","Giornata secondo la luce"],
["Daylight-aware day plan","Tagesplan nach Tageslicht","Journée selon la lumière du jour","Plan del día según la luz","Giornata secondo la luce del giorno"],
["Personal note","Persönliche Notiz","Note personnelle","Nota personal","Nota personale"],
["The whole year at a glance","Das ganze Jahr im Überblick","Toute l'année en un coup d'œil","Todo el año de un vistazo","Tutto l'anno a colpo d'occhio"],
["Find your trip","Finde deine Reise","Trouvez votre voyage","Encuentra tu viaje","Trova il tuo viaggio"],["Suggest a trip","Reise vorschlagen","Proposer un voyage","Sugerir un viaje","Suggerisci un viaggio"],
["Month","Monat","Mois","Mes","Mese"],["Days","Tage","Jours","Días","Giorni"],["Budget style","Budget","Style de budget","Tipo de presupuesto","Tipo di budget"],
["Interests","Interessen","Centres d'intérêt","Intereses","Interessi"],["Travelling as","Reise als","Je voyage","Viajo como","Viaggio come"],
["Step-free access needed","Barrierefreier Zugang nötig","Accès sans marches nécessaire","Necesito acceso sin escalones","Serve accesso senza gradini"],
["Snow and skiing","Schnee und Skifahren","Neige et ski","Nieve y esquí","Neve e sci"],["Beaches and islands","Strände und Inseln","Plages et îles","Playas e islas","Spiagge e isole"],
["Cities and museums","Städte und Museen","Villes et musées","Ciudades y museos","Città e musei"],["Nature and hiking","Natur und Wandern","Nature et randonnée","Naturaleza y senderismo","Natura ed escursioni"],
["Festivals and markets","Feste und Märkte","Fêtes et marchés","Fiestas y mercados","Feste e mercatini"],["Thermal spas","Thermalbäder","Thermes","Balnearios termales","Terme"],
["Wine and food","Wein und Essen","Vin et gastronomie","Vino y comida","Vino e cibo"],["Winter sun","Wintersonne","Soleil d'hiver","Sol de invierno","Sole d'inverno"],
["Low budget","Günstig","Petit budget","Económico","Economico"],["Budget","Budget","Budget","Presupuesto","Budget"],["Mid-range","Mittelklasse","Intermédiaire","Medio","Medio"],["Comfort","Komfort","Confort","Confort","Comfort"],
["Solo","Allein","Seul(e)","Solo","Da solo"],["Couple or friends","Paar oder Freunde","En couple ou entre amis","Pareja o amigos","Coppia o amici"],["Family with children","Familie mit Kindern","Famille avec enfants","Familia con niños","Famiglia con bambini"],
["Copy plan","Plan kopieren","Copier le plan","Copiar plan","Copia piano"],["Save as text","Als Text speichern","Enregistrer en texte","Guardar como texto","Salva come testo"],["Save as PDF","Als PDF speichern","Enregistrer en PDF","Guardar como PDF","Salva come PDF"],
["Share on WhatsApp","Per WhatsApp teilen","Partager sur WhatsApp","Compartir por WhatsApp","Condividi su WhatsApp"],["Share by email","Per E-Mail teilen","Partager par e-mail","Compartir por correo","Condividi via email"],
["Share this month on WhatsApp","Diesen Monat per WhatsApp teilen","Partager ce mois sur WhatsApp","Compartir este mes por WhatsApp","Condividi questo mese su WhatsApp"],
["Save to My trips","In Meine Reisen speichern","Enregistrer dans Mes voyages","Guardar en Mis viajes","Salva nei miei viaggi"],["Update saved trip","Gespeicherte Reise aktualisieren","Mettre à jour le voyage","Actualizar viaje guardado","Aggiorna viaggio salvato"],
["Best match","Beste Wahl","Meilleur choix","Mejor opción","Scelta migliore"],["Also good","Auch gut","Aussi bien","También bueno","Anche buono"],
["Travel countdown","Reise-Countdown","Compte à rebours","Cuenta atrás","Conto alla rovescia"],["Currency converter","Währungsrechner","Convertisseur de devises","Conversor de divisas","Convertitore di valuta"],
["Expense tracker","Ausgaben","Suivi des dépenses","Control de gastos","Spese di viaggio"],["Group trip voting","Gruppenabstimmung","Vote de groupe","Votación en grupo","Voto di gruppo"],
["Emergency numbers","Notrufnummern","Numéros d'urgence","Números de emergencia","Numeri di emergenza"],["Your plan, offline","Dein Plan offline","Votre plan hors ligne","Tu plan sin conexión","Il tuo piano offline"],
["Compare destinations","Reiseziele vergleichen","Comparer les destinations","Comparar destinos","Confronta destinazioni"],["Smart packing list","Packliste","Liste de bagages","Lista de equipaje","Lista bagagli"],
["Carbon footprint","CO₂-Fußabdruck","Empreinte carbone","Huella de carbono","Impronta di carbonio"],["Photo journal","Fototagebuch","Journal photo","Diario de fotos","Diario fotografico"],
["Traveller reviews","Reisebewertungen","Avis de voyageurs","Opiniones de viajeros","Recensioni dei viaggiatori"],["Find things nearby","In der Nähe finden","À proximité","Cerca de ti","Nelle vicinanze"],
["Add","Hinzufügen","Ajouter","Añadir","Aggiungi"],["Save","Speichern","Enregistrer","Guardar","Salva"],["Post review","Bewertung posten","Publier l'avis","Publicar opinión","Pubblica recensione"],
["Save my vote","Stimme speichern","Enregistrer mon vote","Guardar mi voto","Salva il mio voto"],["Draft","Entwurf","Brouillon","Borrador","Bozza"],
["Restaurants","Restaurants","Restaurants","Restaurantes","Ristoranti"],["Attractions","Sehenswürdigkeiten","Attractions","Atracciones","Attrazioni"],["Pharmacies","Apotheken","Pharmacies","Farmacias","Farmacie"],
["Cash machines","Geldautomaten","Distributeurs","Cajeros","Bancomat"],["Accessible toilets","Barrierefreie Toiletten","Toilettes accessibles","Baños accesibles","Bagni accessibili"],
["Departure date","Abreisedatum","Date de départ","Fecha de salida","Data di partenza"],["Trip name","Reisename","Nom du voyage","Nombre del viaje","Nome del viaggio"],
["Euros","Euro","Euros","Euros","Euro"],["Your currency","Deine Währung","Votre devise","Tu moneda","La tua valuta"],["In your currency","In deiner Währung","Dans votre devise","En tu moneda","Nella tua valuta"],
["Date","Datum","Date","Fecha","Data"],["What","Was","Quoi","Qué","Cosa"],["Type","Art","Type","Tipo","Tipo"],["Amount","Betrag","Montant","Importe","Importo"],["Paid in","Bezahlt in","Payé en","Pagado en","Pagato in"],
["Country","Land","Pays","País","Paese"],["Place","Ort","Lieu","Lugar","Luogo"],["Memory","Erinnerung","Souvenir","Recuerdo","Ricordo"],["Photo","Foto","Photo","Foto","Foto"],
["From","Von","De","Desde","Da"],["To","Nach","À","A","A"],["Rating","Bewertung","Note","Valoración","Voto"],["Month you went","Reisemonat","Mois du voyage","Mes del viaje","Mese del viaggio"],["Your review","Deine Bewertung","Votre avis","Tu opinión","La tua recensione"],
["Send","Senden","Envoyer","Enviar","Invia"],["Stop","Stopp","Arrêter","Parar","Ferma"],["Clear chat","Chat leeren","Effacer","Borrar chat","Cancella chat"],["Your question","Deine Frage","Votre question","Tu pregunta","La tua domanda"],
["Delete","Löschen","Supprimer","Eliminar","Elimina"],["Open in planner","Im Planer öffnen","Ouvrir dans le planificateur","Abrir en el planificador","Apri nel planner"],["Compare selected","Auswahl vergleichen","Comparer la sélection","Comparar seleccionados","Confronta selezionati"],
["Start date","Startdatum","Date de début","Fecha de inicio","Data di inizio"],["Notes","Notizen","Notes","Notas","Note"],["Your saved trips","Deine gespeicherten Reisen","Vos voyages enregistrés","Tus viajes guardados","I tuoi viaggi salvati"],
["Ask anything about your trip","Frag alles zu deiner Reise","Posez vos questions sur votre voyage","Pregunta lo que quieras sobre tu viaje","Chiedi qualsiasi cosa sul tuo viaggio"],
["Visa and booking hub","Visa und Buchung","Visas et réservations","Visados y reservas","Visti e prenotazioni"],["Entry and booking links","Einreise und Buchung","Entrée et réservations","Entrada y reservas","Ingresso e prenotazioni"],
["Get ready, then keep track","Vorbereiten und den Überblick behalten","Préparez-vous, puis gardez le cap","Prepárate y lleva el control","Preparati e tieni traccia"],
["Choose another country","Anderes Land wählen","Choisir un autre pays","Elegir otro país","Scegli un altro paese"],["Show","Zeigen","Afficher","Mostrar","Mostra"],["All picks","Alle Tipps","Toutes les idées","Todas las opciones","Tutte le proposte"],
["Good for families","Gut für Familien","Idéal en famille","Bueno para familias","Adatto alle famiglie"],["Good for solo travel","Gut für Alleinreisende","Idéal en solo","Bueno para viajar solo","Adatto a chi viaggia solo"],["Easier step-free travel","Leichter barrierefrei","Plus facile sans marches","Más fácil sin escalones","Più facile senza gradini"],
["Machine-translated interface (Draft). Travel content stays in English.","Maschinell übersetzte Oberfläche (Entwurf). Reiseinhalte bleiben auf Englisch.","Interface traduite automatiquement (brouillon). Le contenu de voyage reste en anglais.","Interfaz traducida automáticamente (borrador). El contenido de viaje sigue en inglés.","Interfaccia tradotta automaticamente (bozza). I contenuti di viaggio restano in inglese."],
["Explore by Month","Nach Monat entdecken","Explorer par mois","Explorar por mes","Esplora per mese"],
["Destinations","Reiseziele","Destinations","Destinos","Destinazioni"],
["Trip Planner","Reiseplaner","Planificateur","Planificador","Pianificatore"],
["Budget Planner","Budgetplaner","Budget","Presupuesto","Budget"],
["Events","Veranstaltungen","Événements","Eventos","Eventi"],
["Essentials","Wichtiges","L'essentiel","Lo esencial","Essenziali"],
["My Trips","Meine Reisen","Mes voyages","Mis viajes","I miei viaggi"],
["Home","Start","Accueil","Inicio","Home"],
["Explore","Entdecken","Explorer","Explorar","Esplora"],
["Saved","Gemerkt","Enregistrés","Guardados","Salvati"],
["Profile","Profil","Profil","Perfil","Profilo"],
["Overview","Überblick","Aperçu","Resumen","Panoramica"],
["Places","Orte","Lieux","Lugares","Luoghi"],
["Activities","Aktivitäten","Activités","Actividades","Attività"],
["Itinerary","Reiseroute","Itinéraire","Itinerario","Itinerario"],
["Travel Tips","Reisetipps","Conseils","Consejos","Consigli"],
["Next","Weiter","Suivant","Siguiente","Avanti"],
["Back","Zurück","Retour","Atrás","Indietro"],
["Save trip","Reise speichern","Enregistrer le voyage","Guardar viaje","Salva viaggio"],
["Basics for visitors","Grundlagen für Besucher","L'essentiel pour les visiteurs","Lo básico para visitantes","Informazioni base per visitatori"],["Basics for people living in Europe","Grundlagen für Menschen in Europa","L'essentiel pour les résidents","Lo básico para residentes","Informazioni base per residenti"]
];
const MN = {de:["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],fr:["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"],es:["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],it:["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"]};
const LI = {de:1,fr:2,es:3,it:4};
const DICT = {}; I18N.forEach(r=>{ DICT[r[0]] = r; });
const PAT = [
 [/^Europe in (\w+)$/, {de:"Europa im $1",fr:"L'Europe en $1",es:"Europa en $1",it:"L'Europa a $1"}],
 [/^Where to go in (\w+), by region$/, {de:"Wohin im $1, nach Region",fr:"Où aller en $1, par région",es:"Adónde ir en $1, por región",it:"Dove andare a $1, per regione"}],
 [/^(.+): when to go$/, {de:"$1: beste Reisezeit",fr:"$1 : quand partir",es:"$1: cuándo ir",it:"$1: quando andare"}],
 [/^When to go to (.+)$/, {de:"Beste Reisezeit für $1",fr:"Quand partir : $1",es:"Cuándo ir a $1",it:"Quando andare in $1"}],
 [/^Theme: (auto|light|dark)$/, {de:"Design: $1",fr:"Thème : $1",es:"Tema: $1",it:"Tema: $1"}]
];
const monthT = w => { const i = MONTHS.findIndex(m=>m.name===w); return i>=0 && MN[lang] ? MN[lang][i] : w; };
function tr(str){
  const t = str.trim(); if(!t || lang==="en") return null;
  if(DICT[t]) return str.replace(t, DICT[t][LI[lang]]);
  const mi = MONTHS.findIndex(m=>m.name===t); if(mi>=0) return str.replace(t, MN[lang][mi]);
  for(const [re,map] of PAT){ const m = t.match(re); if(m) return str.replace(t, map[lang].replace("$1", monthT(m[1]))); }
  return null;
}
function translate(root){
  if(lang==="en" || !root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode:n=>n.parentElement && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentElement.tagName) || n.parentElement?.closest(".msg,.rev,.pnote.filled,#elist,#jlist") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
  const nodes = []; while(w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(n=>{ const v = tr(n.nodeValue); if(v!==null && v!==n.nodeValue) n.nodeValue = v; });
  root.querySelectorAll?.("[placeholder],[aria-label]").forEach(el=>{ ["placeholder","aria-label"].forEach(a=>{ const v = el.getAttribute(a); const t = v && tr(v); if(t) el.setAttribute(a,t); }); });
}
const i18nObs = new MutationObserver(ms=>{ if(lang==="en") return; ms.forEach(m=>m.addedNodes.forEach(n=>{ if(n.nodeType===1) translate(n); else if(n.nodeType===3){ const v=tr(n.nodeValue); if(v!==null && v!==n.nodeValue) n.nodeValue=v; } })); });
function applyLang(){
  document.documentElement.lang = lang;
  const sel = document.getElementById("lang"); if(sel) sel.value = lang;
  document.getElementById("mtnote").style.display = lang==="en" ? "none" : "";
}
let last = null, lastPlan = null, editingTrip = null;

/* =====================================================================
   WANDER EUROPE: editorial extras (draft) and the new interface
===================================================================== */
const WEATHER = [
 ["Cold north and centre, mild south","0–15°C","snow"],["Cold, snow in the mountains","−2–16°C","snow"],["Cool, spring starts in the south","5–19°C","cloud"],
 ["Mild with showers","8–21°C","cloud"],["Warm and pleasant","12–25°C","sun"],["Warm, very long days","15–29°C","sun"],
 ["Hot south, warm north","17–33°C","sun"],["Hot south, warm north","17–33°C","sun"],["Warm, cooling in the north","13–27°C","sun"],
 ["Mild to cool, autumn colour","8–22°C","cloud"],["Cool and grey north, mild south","3–18°C","cloud"],["Cold, snow in the mountains","0–15°C","snow"]];
const GEMS = {no:["Reine","A red-cabin fishing village under sheer Lofoten peaks."],fi:["Porvoo","Wooden riverside warehouses an hour from Helsinki."],is:["Seyðisfjörður","A painted fjord town in the quiet east."],ee:["Haapsalu","A seaside spa town with a bishop's castle."],fr:["Annecy","Canals and a clear Alpine lake."],nl:["Giethoorn","A car-free village of canals and thatched farms."],uk:["Isle of Skye","Wild ridges and sea lochs in the Highlands."],de:["Bamberg","A UNESCO old town of bridges and smoked beer."],ch:["Gruyères","A hilltop castle village famous for cheese."],at:["Bad Ischl","Imperial spa town in the Salzkammergut lakes."],cz:["Telč","A square of pastel Renaissance houses."],it:["Matera","Ancient cave dwellings carved into a ravine."],es:["Ronda","A white town split by a deep gorge."],pt:["Óbidos","A walled medieval village near Lisbon."],gr:["Nafplio","Neoclassical lanes under a Venetian fortress."],mt:["Marsaxlokk","Bright fishing boats and a Sunday market."],cy:["Omodos","A stone wine village in the Troodos hills."],hu:["Eger","Baroque streets, a castle and thermal baths."],ro:["Viscri","A Saxon village with a fortified church."],hr:["Rovinj","A Venetian old town on the Istrian coast."],si:["Piran","A tiny Venetian port on the Adriatic."],me:["Perast","Baroque palaces on the Bay of Kotor."],al:["Berat","The town of a thousand windows."],tr:["Balat","Colourful streets on Istanbul's Golden Horn."]};
const STIPS = {
 win:["Pack layers and shoes with grip for icy cobbles.","Days are short: start early and save museums for the evening.","Check mountain passes, lifts and ferry timetables the day before."],
 spr:["Bring a light rain jacket; spring weather changes fast.","Easter and May holidays fill trains, so book ahead.","Gardens and blossoms peak in different weeks by region."],
 sum:["Book early: this is peak season for prices and crowds.","Avoid midday heat in the south; plan sights for morning and evening.","Carry water; many town fountains are drinkable."],
 aut:["Harvest festivals and wine fairs fill weekends.","Clocks go back at the end of October: evenings get dark early.","Beach resorts and mountain huts start closing for the season."]};
const SPLIT = {Stay:.42,Food:.25,Transport:.13,Sights:.12,Other:.08};
const PACKS = {win:"Thermal layers, waterproof boots, warm hat and gloves, lip balm, power bank (cold drains batteries).",spr:"Light layers, a packable rain jacket, comfortable walking shoes, sunglasses.",sum:"Breathable clothes, sun hat, high-SPF sunscreen, refillable water bottle, swimwear, light layer for evenings.",aut:"Warm mid-layer, rain jacket, waterproof shoes, scarf, a small umbrella."};
const VMS = v => /^High/.test(v) ? (v==="High"?14:11) : v==="Medium" ? 9 : 4;
function suit(k, j){ const c = C[k], H = sun(c, j).H, on = MONTHS[j].picks.some(p=>p[0]===k); return Math.min(98, Math.round((on?62:34) + Math.min(H,15)/15*20 + VMS(MONTHS[j].vm))); }
const SEASONS = [["win","Winter",[11,0,1],"Snowy Alps, Northern Lights and festive cities"],["spr","Spring",[2,3,4],"Blossom, tulips and quieter coasts"],["sum","Summer",[5,6,7],"Islands, lakes and long days"],["aut","Autumn",[8,9,10],"Harvests, colour and city breaks"]];
const PAGES = [["home","Home"],["explore","Explore by Month"],["destinations","Destinations"],["planner","Trip Planner"],["budget","Budget Planner"],["events","Events"],["essentials","Essentials"],["trips","My Trips"]];
const DOCS = ["Passport valid for at least three months after you leave","Visa or travel authorisation, if you need one","Travel insurance documents","Health insurance card (EHIC for residents)","Driving licence, if renting a car","Copies of bookings and tickets, saved offline","Emergency contacts and your embassy's number"];
const IC = {
 home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
 explore:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 plan:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
 saved:'<path d="M12 20s-7-4.3-9-8.4C1.6 8.4 3.6 5 7 5c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.4 0 5.4 3.4 4 6.6-2 4.1-9 8.4-9 8.4z"/>',
 profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="12" cy="15" r="1.5"/>',
 pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',
 wallet:'<path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1z"/><path d="M4 7l11-3v3"/><circle cx="16" cy="13.5" r="1.2"/>',
 ticket:'<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 0 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 1 0-4V6H3z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
 passport:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',
 suitcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M8 7v13M16 7v13"/>',
 shuffle:'<path d="M3 6h3c5 0 7 12 12 12h3M3 18h3c2 0 3.5-2 4.6-4.5M13.4 10.5C14.5 8 16 6 18 6h3"/><path d="M18 3l3 3-3 3M18 15l3 3-3 3"/>'};
const svgI = (n, extra="") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${IC[n]}</svg>`;
const $ = id => document.getElementById(id);
const reduce = () => !!window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
let view = "home";

/* ---------- illustrations: drawn scenes, not photographs ---------- */
function rng(seed){ let a=seed>>>0; return ()=>{ a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const PAL = {
 win:{s1:"#c9d8de",s2:"#f2f3ee",far:"#a9bcc0",mid:"#6f8c8e",near:"#173C35",cap:"#ffffff",gr:"#eef1ec",sun:"#f6e6cc"},
 spr:{s1:"#d8e5d3",s2:"#f8f7f2",far:"#bfcfb8",mid:"#8fa98c",near:"#4f7a5a",cap:"#f8f7f2",gr:"#a7b8a5",sun:"#f3d3b5"},
 sum:{s1:"#f0cfa9",s2:"#f9efe0",far:"#c9b48f",mid:"#6b9aa0",near:"#3e6b6f",cap:"#f8f7f2",gr:"#e9d8b6",sun:"#e7a777"},
 aut:{s1:"#e8cdad",s2:"#f6eee2",far:"#c9a47e",mid:"#a8693b",near:"#6e4528",cap:"#f6eee2",gr:"#c98a4f",sun:"#D99B6C"}};
let artN = 0;
function art(season, seed=1, label="Illustration"){
  const p = PAL[season]||PAL.spr, r = rng(seed*7919+13), id = "a"+(++artN);
  const sx = 60+r()*280, sy = 40+r()*40;
  let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.s1}"/><stop offset="1" stop-color="${p.s2}"/></linearGradient></defs><rect width="400" height="260" fill="url(#${id})"/><circle cx="${sx.toFixed(0)}" cy="${sy.toFixed(0)}" r="${(16+r()*10).toFixed(0)}" fill="${p.sun}" opacity=".9"/>`;
  const peaks = (base, amp, n, fill, caps) => { let d=`M-10 ${base}`, pts=[]; for(let i=0;i<=n;i++){ const x=-10+i*420/n+(r()-.5)*20, y=base-amp*(.45+r()*.55); const vx=x+210/n, vy=base-amp*(.1+r()*.2); d+=` L${x.toFixed(0)} ${y.toFixed(0)} L${vx.toFixed(0)} ${vy.toFixed(0)}`; pts.push([x,y]); } s+=`<path d="${d} L410 260 L-10 260Z" fill="${fill}"/>`; if(caps) pts.forEach(([x,y])=>{ s+=`<path d="M${(x-14).toFixed(0)} ${(y+16).toFixed(0)} L${x.toFixed(0)} ${y.toFixed(0)} L${(x+14).toFixed(0)} ${(y+16).toFixed(0)} L${(x+5).toFixed(0)} ${(y+12).toFixed(0)} L${(x-4).toFixed(0)} ${(y+17).toFixed(0)}Z" fill="${p.cap}"/>`; }); };
  const hills = (base, amp, fill) => { let d=`M-10 ${base}`; for(let i=0;i<4;i++){ const x0=-10+i*105; d+=` Q${(x0+52).toFixed(0)} ${(base-amp*(.5+r()*.6)).toFixed(0)} ${(x0+105).toFixed(0)} ${(base-(r()-.5)*amp*.3).toFixed(0)}`; } s+=`<path d="${d} L410 260 L-10 260Z" fill="${fill}"/>`; };
  const house = (x, y, w, roof, wall="#f8f7f2") => { s+=`<rect x="${x}" y="${y}" width="${w}" height="${(w*.8).toFixed(0)}" fill="${wall}"/><path d="M${x-3} ${y} L${x+w/2} ${y-w*.55} L${x+w+3} ${y}Z" fill="${roof}"/><rect x="${x+w*.38}" y="${y+w*.4}" width="${w*.24}" height="${w*.4}" fill="#173C35" opacity=".55"/>`; };
  if(season==="win"){
    peaks(150,80,4,p.far,true); peaks(185,70,5,p.mid,true);
    s+=`<path d="M-10 215 Q100 195 200 210 T410 205 L410 260 L-10 260Z" fill="${p.gr}"/>`;
    for(let i=0;i<9;i++){ const x=(i*47+r()*30)%400, h=26+r()*22, y=222-r()*14; s+=`<path d="M${x.toFixed(0)} ${(y-h).toFixed(0)} L${(x+11).toFixed(0)} ${y.toFixed(0)} L${(x-11).toFixed(0)} ${y.toFixed(0)}Z" fill="${p.near}"/>`; }
    house(250+r()*60|0, 200, 26, "#a8643a");
    for(let i=0;i<40;i++) s+=`<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*200).toFixed(0)}" r="${(1+r()*1.6).toFixed(1)}" fill="#fff" opacity=".8"/>`;
  } else if(season==="spr"){
    hills(170,60,p.far); hills(200,50,p.mid); hills(235,40,p.gr);
    const tx = 60+r()*80; s+=`<rect x="${tx}" y="178" width="5" height="40" fill="#6e4528"/>`; for(let i=0;i<26;i++) s+=`<circle cx="${(tx+2+(r()-.5)*56).toFixed(0)}" cy="${(170+(r()-.5)*36).toFixed(0)}" r="${(4+r()*5).toFixed(0)}" fill="${i%3?"#e8b2a2":"#f3d3c6"}"/>`;
    const hx = 220+r()*80|0; house(hx,192,22,"#c2724a"); house(hx+26,198,18,"#D99B6C"); s+=`<rect x="${hx+48}" y="168" width="10" height="44" fill="#f8f7f2"/><path d="M${hx+46} 168 L${hx+53} 150 L${hx+60} 168Z" fill="#173C35"/>`;
  } else if(season==="sum"){
    s+=`<path d="M-10 150 Q120 140 230 148 T410 144 L410 260 L-10 260Z" fill="${p.mid}"/><path d="M-10 190 Q140 182 260 192 T410 188 L410 260 L-10 260Z" fill="${p.near}" opacity=".85"/>`;
    for(let i=0;i<6;i++) s+=`<path d="M${(20+r()*360).toFixed(0)} ${(160+r()*80).toFixed(0)} h${(18+r()*30).toFixed(0)}" stroke="#f8f7f2" stroke-width="2" opacity=".5"/>`;
    const cx = 250+r()*60; s+=`<path d="M${cx.toFixed(0)} 260 Q${(cx+20).toFixed(0)} 150 ${(cx+90).toFixed(0)} 120 Q${(cx+140).toFixed(0)} 130 420 140 L420 260Z" fill="${p.gr}"/>`;
    for(let i=0;i<6;i++){ const x=cx+50+i*18+(r()*6), y=150+i*4+r()*16; s+=`<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="15" height="12" fill="#ffffff"/><rect x="${x.toFixed(0)}" y="${(y-3).toFixed(0)}" width="15" height="3" fill="${i%2?"#3e6b6f":"#D99B6C"}"/>`; }
    const bx = 60+r()*120; s+=`<path d="M${bx.toFixed(0)} 205 h40 l-6 8 h-28z" fill="#f8f7f2"/><path d="M${(bx+20).toFixed(0)} 203 V170 L${(bx+38).toFixed(0)} 200Z" fill="#f8f7f2"/>`;
  } else {
    hills(160,55,p.far); hills(195,50,p.mid);
    s+=`<path d="M-10 215 Q120 196 240 212 T410 206 L410 260 L-10 260Z" fill="${p.gr}"/>`;
    for(let i=0;i<9;i++) s+=`<path d="M${-10+i*50} 260 Q${30+i*50} 230 ${70+i*50} 214" stroke="${p.near}" stroke-width="3" fill="none" opacity=".55"/>`;
    for(let i=0;i<5;i++){ const x=30+r()*340, y=190+r()*20; s+=`<rect x="${(x-2).toFixed(0)}" y="${y.toFixed(0)}" width="4" height="16" fill="#5a3a22"/><circle cx="${x.toFixed(0)}" cy="${(y-6).toFixed(0)}" r="${(11+r()*6).toFixed(0)}" fill="${i%2?"#c8742f":"#e0a05a"}"/>`; }
    house(180+r()*100|0,186,26,"#8a3f24");
  }
  return `<svg class="art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(label)}">${s}</svg>`;
}
const CSEASON = {north:"win",west:"spr",central:"aut",south:"sum",east:"aut",balkans:"sum"};
const ckeys = Object.keys(C);
const cArt = (k, lbl) => art(CSEASON[C[k].r], ckeys.indexOf(k)+3, lbl || `Illustrated landscape for ${C[k].n}`);
const wIcon = t => t==="snow" ? `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="vertical-align:-3px"><path d="M12 2v20M4 7l16 10M20 7L4 17"/></svg>` : t==="sun" ? `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="vertical-align:-3px"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/></svg>` : `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="vertical-align:-3px"><path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 2A3 3 0 0 0 7 18z"/></svg>`;

/* ---------- favourites ---------- */
let favs = ls.get("eu-favs",[]), favDoc = null;
const favBtn = k => `<button type="button" class="fav" data-fav="${k}" aria-pressed="${favs.includes(k)}" aria-label="Save ${esc(C[k].n)} to favourites" data-tip="${favs.includes(k)?"Saved":"Save"}">${svgI("saved")}</button>`;
function toggleFav(k){
  favs = favs.includes(k) ? favs.filter(x=>x!==k) : [...favs, k];
  ls.set("eu-favs", favs);
  if(favDoc) favDoc.set({favs}).catch(()=>{});
  document.querySelectorAll(`[data-fav="${k}"]`).forEach(b=>{ b.setAttribute("aria-pressed", favs.includes(k)); if(b.dataset.tip) b.dataset.tip = favs.includes(k)?"Saved":"Save"; b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); });
  renderFavs();
}

/* ---------- cards ---------- */
function ctryCard(k, sub, extra=""){
  const c = C[k], f = featured(k);
  return `<article class="card" data-k="${k}" data-r="${c.r}" data-n="${esc((c.n+" "+c.cities.join(" ")).toLowerCase())}" ${extra}>
    <div class="ph">${cArt(k)}<span class="pill">${esc(REGIONS[c.r])}</span>${favBtn(k)}<div class="peek" aria-hidden="true"><b>Quick look</b><br>${esc(c.cities.join(" · "))}<br>Best: ${f.map(j=>MONTHS[j].name.slice(0,3)).join(", ")||"–"} · about €${c.day}/day</div></div>
    <div class="bd"><h3><a href="#country-${k}">${esc(c.n)}</a></h3>
    <div class="meta">${sub ? esc(sub) : esc(c.cities.join(" · "))}</div>
    <div class="meta">Best: ${f.map(j=>MONTHS[j].name.slice(0,3)).join(", ")||"–"} · mid-range about €${c.day}/day</div></div></article>`;
}
function monthCard(m, i){
  const w = WEATHER[i];
  return `<article class="card" data-season="${m.season}">
    <div class="ph">${art(m.season, i+1, `Illustrated ${m.name} landscape`)}<span class="pill">${wIcon(w[2])} ${esc(w[1])}</span></div>
    <div class="bd"><div class="kicker" style="margin:0">${esc(m.label)}</div><h3><a href="#${m.id}">${m.name}</a></h3>
    <p class="meta" style="margin:0">${esc(m.theme)}</p>
    <div class="meta">${m.picks.slice(0,3).map(p=>esc(C[p[0]].n)).join(" · ")}</div>
    <span class="btn" style="margin-top:auto;align-self:start" aria-hidden="true">Explore ${m.name}</span></div></article>`;
}
const skel = n => `<div class="grid">${Array.from({length:n},()=>`<div class="sk"></div>`).join("")}</div>`;
function countUp(el, to, fmt){
  if(!el) return;
  if(reduce()){ el.textContent = fmt(to); return; }
  const from = +el.dataset.v || 0, t0 = performance.now();
  el.dataset.v = to;
  const step = t => { const p = Math.min(1,(t-t0)/500), v = from+(to-from)*(1-(1-p)**3); el.textContent = fmt(v); if(p<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const eur = v => `€${Math.round(v).toLocaleString("en")}`;

/* ---------- map plot: true positions, no drawn borders ---------- */
function mapPlot(hl, route){
  const W=520, H=480, X=lon=>(lon+25)/61*W, Y=lat=>(71.5-lat)/38.5*H;
  const all = Object.entries(C).map(([k,c])=>{ const on = hl.includes(k); return `<a href="#country-${k}" aria-label="${esc(c.n)}" data-mk="${k}">${on?`<circle class="pulse" cx="${X(c.lon).toFixed(0)}" cy="${Y(c.lat).toFixed(0)}" r="9"/>`:""}<circle class="pin${on?" pinin":""}" style="--d:${on?(hl.indexOf(k)*.12).toFixed(2):0}s" cx="${X(c.lon).toFixed(0)}" cy="${Y(c.lat).toFixed(0)}" r="${on?9:4}" fill="${on?"var(--acc)":"var(--sec)"}" stroke="${on?"#14211E":"none"}" stroke-width="1.5"/>${on?`<text x="${(X(c.lon)+(c.lon>20?-12:12)).toFixed(0)}" y="${(Y(c.lat)+4).toFixed(0)}" text-anchor="${c.lon>20?"end":"start"}">${esc(c.city)}</text>`:""}</a>`; }).join("");
  const grid = [40,50,60,70].map(l=>`<line x1="0" x2="${W}" y1="${Y(l)}" y2="${Y(l)}" stroke="var(--line)" stroke-dasharray="3 5"/><text x="4" y="${Y(l)-4}" style="font-size:10px;fill:var(--soft);font-weight:700">${l}°N</text>`).join("");
  const rt = route ? `<path d="M${X(route[0][1]).toFixed(0)} ${Y(route[0][0]).toFixed(0)} Q${((X(route[0][1])+X(route[1][1]))/2).toFixed(0)} ${(Math.min(Y(route[0][0]),Y(route[1][0]))-50).toFixed(0)} ${X(route[1][1]).toFixed(0)} ${Y(route[1][0]).toFixed(0)}" fill="none" stroke="var(--pri)" stroke-width="3" class="rt" pathLength="1"/><circle class="pinin" cx="${X(route[0][1]).toFixed(0)}" cy="${Y(route[0][0]).toFixed(0)}" r="7" fill="var(--pri)"/><text x="${(X(route[0][1])+10).toFixed(0)}" y="${(Y(route[0][0])-8).toFixed(0)}">${esc(route[2])}</text>` : "";
  let multi = "";
  if(hl.length>1 && !route){ const pts = hl.filter(k=>C[k]).map(k=>[X(C[k].lon),Y(C[k].lat)]).sort((a,b)=>a[0]-b[0]); let d = `M${pts[0][0].toFixed(0)} ${pts[0][1].toFixed(0)}`; for(let i=1;i<pts.length;i++){ const [x0,y0]=pts[i-1],[x1,y1]=pts[i]; d += ` Q${((x0+x1)/2).toFixed(0)} ${(Math.min(y0,y1)-30).toFixed(0)} ${x1.toFixed(0)} ${y1.toFixed(0)}`; } multi = `<path d="${d}" fill="none" stroke="var(--pri)" stroke-width="2.5" class="rt" pathLength="1" opacity=".75"/>`; }
  return `<div class="mapbox"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Positions of the places, plotted by latitude and longitude">${grid}${rt}${multi}${all}</svg><div class="maptip" aria-hidden="true"></div><p class="note" style="margin:6px 4px 0">Dots are plotted at true latitude and longitude; select one to open that country.</p></div>`;
}

/* ---------- views ---------- */
let homeM = new Date().getMonth();
function viewHome(){
  const m = MONTHS[homeM];
  return `
  <section class="hero" data-season="${m.season}"><div class="hart" id="hart">${art(m.season, 50+homeM, `Illustrated ${m.name} landscape`)}</div><div class="in">
    <div class="kicker">Wander Europe</div>
    <h1>Every month tells a different European story.</h1>
    <p class="lead">Pick a month to see where Europe shines, or search for a place.</p>
    <div class="bigsearch" role="search">${svgI("search")}<input type="text" id="hsearch" placeholder="Where do you want to go?" autocomplete="off" aria-label="Where do you want to go?" aria-controls="hsugg"><ul class="sugg" id="hsugg" hidden></ul></div>
    <div class="msel" role="group" aria-label="Choose a month">${MONTHS.map((x,j)=>`<button type="button" data-hm="${j}" aria-pressed="${j===homeM}" style="--sd:var(--${x.season})">${x.name.slice(0,3)}<span class="sd" aria-hidden="true"></span></button>`).join("")}</div>
  </div></section>
  <div id="hmon">${homeMonth()}</div>
  <nav class="qlinks" aria-label="Main pages"><div class="wrap">${HOMETEASE.map(([h,n,d,ic])=>`<a href="#${h}" title="${d}">${svgI(ic)}<span>${n}</span></a>`).join("")}</div></nav>`;
}
const HOMETEASE = [["explore","Explore by Month","All 12 months, each with its own guide.","cal"],["destinations","Destinations","24 countries by region, with hidden gems.","pin"],["planner","Trip Planner","Six steps to a day-by-day itinerary.","route"],["budget","Budget Planner","Estimate a trip and track spending.","wallet"],["events","Events","Festivals, holidays and closures by month.","ticket"],["essentials","Essentials","Visas, packing, bookings and emergency numbers.","passport"],["trips","My Trips","Your saved trips, favourites and countdown.","suitcase"]];
const COLLS = [["win","Winter wonderlands","Snow, northern lights and alpine villages.",["no","fi","ch","at"]],["sum","Mediterranean summers","Islands, warm seas and long evenings.",["gr","hr","it","mt"]],["aut","Slow city breaks","Cafés, museums and markets.",["cz","hu","pt","de"]]];
let discI = 0;
function discHtml(){
  const m = MONTHS[homeM], ks = [...new Set(m.picks.map(p=>p[0]))], k = ks[discI % ks.length], c = C[k], why = m.picks.find(p=>p[0]===k)[1];
  return `<div class="disc"><div class="ph">${cArt(k)}</div><div class="txt swap"><div class="kicker">${m.name} pick ${discI % ks.length + 1} of ${ks.length}</div><h3 style="font-size:28px">${esc(c.n)}</h3><p class="lead" style="margin:8px 0">${esc(why)}</p><p class="meta" style="margin:0 0 14px">${esc(c.cities.join(" · "))} · about €${c.day}/day ${tag()}</p><div class="row" style="align-items:center"><a class="btn pri" href="#country-${k}">See ${esc(c.n)}</a><button type="button" class="btn" id="dshuf" data-tip="Show another idea" aria-label="Another idea">${svgI("shuffle","width=\"18\" height=\"18\"")} Another idea</button>${favBtn(k).replace('class="fav"','class="fav" style="position:static"')}</div></div></div>`;
}
function homeMonth(){
  const m = MONTHS[homeM], ks = [...new Set(m.picks.map(p=>p[0]))];
  return `<section class="band fade hstrip"><div class="wrap">
    <div><div class="kicker" style="margin:0">${m.name}</div><h2 style="margin:2px 0 4px">${esc(m.label)}</h2><p class="meta" style="margin:0">Top picks: ${ks.slice(0,4).map(k=>`<a href="#country-${k}">${esc(C[k].n)}</a>`).join(", ")}</p></div>
    <a href="#${m.id}" class="btn pri">Open the ${m.name} guide</a>
  </div></section>`;
}
function setHomeMonth(j){
  homeM = j;
  document.querySelectorAll("[data-hm]").forEach(b=>b.setAttribute("aria-pressed", +b.dataset.hm===j));
  $("hart").innerHTML = art(MONTHS[j].season, 50+j, `Illustrated ${MONTHS[j].name} landscape`);
  $("hmon").innerHTML = `<div class="band"><div class="wrap">${skel(4)}</div></div>`;
  const na = $("hart").querySelector(".art"); if(na) na.classList.add("swap");
  const hs = document.querySelector(".hero[data-season]"); if(hs){ hs.dataset.season = MONTHS[j].season; heroFx(hs); }
  discI = 0; if($("disc")) $("disc").innerHTML = discHtml();
  setTimeout(()=>{ if($("hmon")){ $("hmon").innerHTML = homeMonth(); enhance($("hmon")); } }, reduce()?0:220);
}

function viewExplore(){
  return `<section class="band"><div class="wrap">
    <div class="kicker">Explore by Month</div><h1>Twelve months, twelve journeys</h1>
    <p class="lead">Every card opens a full monthly guide: where to go, what it costs, what's on and how to plan the days.</p>
    <div class="chips" style="margin:18px 0" role="group" aria-label="Filter by season"><button type="button" class="chip" data-sf="all" aria-pressed="true">All year</button>${SEASONS.map(([s,n])=>`<button type="button" class="chip" data-sf="${s}" aria-pressed="false">${n}</button>`).join("")}</div>
    <nav class="mtl" aria-label="Year at a glance">${MONTHS.map((x,j)=>`<a href="#${x.id}" style="--sc:var(--${x.season})"><span class="bar"></span><b>${x.name.slice(0,3)}</b><small>${esc(WEATHER[j][1])}</small></a>`).join("")}</nav>
    <div class="grid g3" id="mgrid">${MONTHS.map(monthCard).join("")}</div>
  </div></section>`;
}
function filterSeason(s){
  document.querySelectorAll("[data-sf]").forEach(b=>b.setAttribute("aria-pressed", b.dataset.sf===s));
  document.querySelectorAll("#mgrid .card").forEach(c=>{ c.style.display = s==="all"||c.dataset.season===s ? "" : "none"; });
}

function viewGuide(i){
  const m = MONTHS[i], w = WEATHER[i], ks = [...new Set(m.picks.map(p=>p[0]))];
  const byRegion = {}; m.picks.forEach(([k,t])=>{ (byRegion[C[k].r] ||= []).push([k,t]); });
  const exps = m.exp.replace(/\.$/,"").split(/, | and /).map(x=>x.trim()).filter(Boolean);
  const prev = MONTHS[(i+11)%12], next = MONTHS[(i+1)%12];
  return `
  <section class="hero" data-season="${m.season}" style="min-height:clamp(380px,52vh,540px)"><div class="hart">${art(m.season, i+1, `Illustrated ${m.name} landscape`)}</div><div class="in">
    <div class="kicker">${esc(m.label)}</div><h1>Europe in ${m.name}</h1><p class="lead">${esc(m.theme)}</p>
    <nav class="msel" aria-label="Months">${MONTHS.map((x,j)=>`<a href="#${x.id}" aria-current="${j===i}" style="background:rgba(20,33,30,.55);border-color:rgba(255,255,255,.55);color:#fff">${x.name.slice(0,3)}</a>`).join("")}</nav>
  </div></section>
  <nav class="secnav" aria-label="Guide sections"><div class="in">${[["g-overview","Overview"],["g-places","Places"],["g-activities","Activities"],["g-budget","Budget"],["g-itinerary","Itinerary"],["g-tips","Travel Tips"]].map(([id,l])=>`<a href="#${id}" data-sec="${id}">${l}</a>`).join("")}</div></nav>

  <section class="band" id="g-overview"><div class="wrap two">
    <div>
      <h2>${m.name} at a glance</h2>
      <p class="lead">${esc(m.exp)}</p>
      <div class="basics" style="margin:16px 0">
        <div><b>Weather ${tag()}</b>${wIcon(w[2])} ${esc(w[0])}<span class="em" style="font-size:26px">${esc(w[1])}</span></div>
        <div><b>Value for money</b><span class="em" style="font-size:26px">${esc(m.vm)}</span>${esc(m.bestFor)}</div>
      </div>
      <p>${esc(m.value)}</p>
      <div class="vrow" style="height:110px">${MONTHS.map((x,j)=>`<a href="#${x.id}" class="${j===i?"on":""}" title="${x.name}: ${esc(x.vm)}"><i style="height:${vmLevel(x.vm)*26}px"></i>${x.name[0]}</a>`).join("")}</div>
      <p class="note">Value for money through the year; taller is better value.</p>
    </div>
    <div>${mapPlot(ks)}</div>
  </div>
  <div class="wrap two" style="margin-top:24px">
    <div class="lc last"><b>Last chance</b>${esc(m.last)} ${tag()}</div>
    <div class="lc soon"><b>Coming soon</b>${esc(m.soon)} ${tag()}</div>
  </div>
  <div class="wrap" style="margin-top:24px">${noteBox(m.note, m.name)}</div></section>

  <section class="band alt" id="g-places"><div class="wrap">
    <h2>Where to go in ${m.name}, by region</h2>
    <div class="row" style="margin-bottom:18px;align-items:center">
      <div style="flex:0 1 260px"><label for="mf">Show</label><select id="mf"><option value="all">All picks</option><option value="0">Good for families</option><option value="1">Good for solo travel</option><option value="2">Easier step-free travel</option></select></div>
      <a class="btn" target="_blank" rel="noopener" href="${wa(`Europe in ${m.name}: ${m.label}. ${m.theme} Where to go: ${m.picks.map(p=>C[p[0]].n+" ("+p[1]+")").join("; ")}.`)}">Share on WhatsApp</a>
      <a class="btn" href="${mail(`Europe in ${m.name}: ${m.label}`, `${m.theme}\n\nWhere to go:\n${m.picks.map(p=>"- "+C[p[0]].n+": "+p[1]).join("\n")}\n\nBest experiences: ${m.exp}`)}">Share by email</a>
    </div>
    <div id="s-where">${Object.keys(REGIONS).filter(r=>byRegion[r]).map(r=>`<div class="region" data-region style="margin-bottom:26px"><h3 style="margin-bottom:12px">${REGIONS[r]}</h3><div class="grid">
      ${byRegion[r].map(([k,t])=>ctryCard(k, t, `data-fit="${(FIT[k]||[2,2,2]).join("")}"`).replace('</div></article>', `${fitTxt(k)}<div class="meta">About ${hrs(sun(C[k],i).H)} of daylight in ${esc(C[k].city)}</div></div></article>`)).join("")}
    </div></div>`).join("")}</div>
  </div></section>

  <section class="band" id="g-activities"><div class="wrap">
    <h2>Activities and events</h2>
    <div class="chips" style="margin-bottom:22px">${exps.map(x=>`<span class="chip">${esc(x[0].toUpperCase()+x.slice(1))}</span>`).join("")}</div>
    <div class="two">
      <div><h3 style="margin-bottom:8px">Events, closures and holidays ${tag()}</h3><ul class="list">${m.closures.map(c=>`<li><b>${esc(c[0])}</b> · ${esc(c[1])}</li>`).join("")}</ul><p class="note" style="margin-top:8px">Dates with a year change every year.</p></div>
      <div><h3 style="margin-bottom:8px">Hidden gems ${tag()}</h3><ul class="list">${ks.map(k=>`<li><a href="#country-${k}"><b style="color:inherit">${esc(GEMS[k][0])}</b></a>, ${esc(C[k].n)} · ${esc(GEMS[k][1])}</li>`).join("")}</ul></div>
    </div>
  </div></section>

  <section class="band alt" id="g-budget"><div class="wrap">
    <h2>Budget estimator</h2>
    <div class="row" style="max-width:640px"><div><label for="gbd">Days</label><input type="number" id="gbd" min="1" max="30" value="5"></div><div><label for="gbs">Style</label><select id="gbs">${Object.entries(STYLE).map(([k,v])=>`<option value="${k}" ${k==="mid"?"selected":""}>${v[1]}</option>`).join("")}</select></div><div><label for="gbt">Travellers</label><input type="number" id="gbt" min="1" max="12" value="2"></div></div>
    <div class="bars" id="gbout" style="margin-top:18px"></div>
    <p class="note" style="margin-top:8px">Total for the group, excluding ${who==="visitor"?"flights to Europe":"travel from home"} ${tag()}</p>
  </div></section>

  <section class="band" id="g-itinerary"><div class="wrap two">
    <div>
      <h2>A day in ${m.name}, timed to the light</h2>
      <label for="dayc">Plan a day in</label>
      <select id="dayc">${ks.map(k=>`<option value="${k}">${esc(C[k].n)}: ${esc(C[k].city)}</option>`).join("")}</select>
      <div id="dayout"></div>
    </div>
    <div class="plain" style="align-self:start">
      <div class="kicker">Recommended itineraries</div>
      <h3 style="margin-bottom:8px">Build a full ${m.name} trip</h3>
      <p>The Trip Planner turns this guide into a day-by-day plan with costs, a route and daylight-aware timings.</p>
      <div class="row">${[3,5,7].map(d=>`<button type="button" class="btn ${d===5?"pri":""}" data-plan="${i}:${d}">${d} days</button>`).join("")}</div>
    </div>
  </div></section>

  <section class="band alt" id="g-tips"><div class="wrap">
    <h2>Travel tips for ${m.name} ${tag()}</h2>
    <div class="grid">${STIPS[m.season].map(t=>`<div class="plain"><p style="margin:0">${esc(t)}</p></div>`).join("")}<div class="plain"><h3 style="font-size:18px;margin-bottom:6px">What to pack ${tag()}</h3><p style="margin:0">${PACKS[m.season]} <a href="#essentials">Full packing list</a></p></div></div>
    <h3 style="margin:28px 0 12px">Related months</h3>
    <div class="grid">${monthCard(prev,(i+11)%12)}${monthCard(next,(i+1)%12)}</div>
  </div></section>`;
}
function renderGuideBudget(i){
  const o = $("gbout"); if(!o) return;
  const d = Math.max(1,+$("gbd").value||1), t = Math.max(1,+$("gbt").value||1), mult = STYLE[$("gbs").value][0];
  const ks = [...new Set(MONTHS[i].picks.map(p=>p[0]))], tot = ks.map(k=>[k, C[k].day*mult*d*t]).sort((a,b)=>a[1]-b[1]), mx = Math.max(...tot.map(x=>x[1]));
  o.innerHTML = tot.map(([k,v])=>`<div style="grid-template-columns:minmax(0,150px) minmax(0,1fr) minmax(0,150px)"><span>${esc(C[k].n)}</span><i style="width:0" data-w="${v/mx*100}"></i><span><b>${eur(v)}</b> · ${conv(v)}</span></div>`).join("");
  requestAnimationFrame(()=>o.querySelectorAll("i[data-w]").forEach(x=>x.style.width = x.dataset.w+"%"));
}

function viewDestinations(){
  return `<section class="band"><div class="wrap">
    <div class="kicker">Destinations</div><h1>Countries, cities and hidden gems</h1>
    <p class="lead">${Object.keys(C).length} countries grouped by region. Save the ones you love with the heart.</p>
    <div class="row" style="margin:18px 0"><div style="flex:1 1 280px"><label for="dq">Filter</label><input type="text" id="dq" placeholder="Country or city" autocomplete="off"></div></div>
    <div class="chips" style="margin-bottom:18px" role="group" aria-label="Filter by region"><button type="button" class="chip" data-rf="all" aria-pressed="true">All regions</button>${Object.entries(REGIONS).map(([r,n])=>`<button type="button" class="chip" data-rf="${r}" aria-pressed="false">${n}</button>`).join("")}</div>
    <div class="grid" id="dgrid">${Object.keys(C).map(k=>ctryCard(k)).join("")}</div>
    <p class="note" id="dnone" style="display:none">No destinations match that filter.</p>
  </div></section>
  <section class="band"><div class="wrap">
    <div class="kicker">Discovery</div><h2>Where should you go next?</h2>
    <div id="disc">${discHtml()}</div>
  </div></section>
  <section class="band alt"><div class="wrap">
    <div class="kicker">Collections</div><h2>Journeys for every mood</h2>
    <div class="colls">${COLLS.map(([s,n,d,ks],j)=>`<a class="coll" href="#destinations" aria-label="${n}: ${d}">${art(s, 300+j, `${n} illustration`)}<div class="ct"><h3>${n}</h3><p>${d}</p><div class="chips">${ks.map(k=>`<span class="chip">${esc(C[k].n)}</span>`).join("")}</div></div></a>`).join("")}</div>
  </div></section>
  <section class="band alt"><div class="wrap tools">${TB.compare()}</div></section>`;
}
let drf = "all";
function filterDest(){
  const q = ($("dq")?.value||"").trim().toLowerCase(); let n = 0;
  document.querySelectorAll("#dgrid .card").forEach(c=>{ const ok = (drf==="all"||c.dataset.r===drf) && (!q||c.dataset.n.includes(q)); c.style.display = ok?"":"none"; if(ok) n++; });
  $("dnone").style.display = n ? "none" : "";
}

function viewCountryPage(k){
  const c = C[k];
  return `<section class="hero" data-season="${CSEASON[C[k].r]}" style="min-height:clamp(320px,44vh,460px)"><div class="hart">${cArt(k)}</div><div class="in">
    <div class="kicker">${REGIONS[c.r]}</div><h1>${esc(c.n)}</h1><p class="lead">${esc(c.cities.join(" · "))} · Hidden gem: ${esc(GEMS[k][0])} ${tag()}</p>
    <button type="button" class="btn acc" data-favbig="${k}">${favs.includes(k)?"Saved to favourites":"Save to favourites"}</button>
  </div></section>${viewCountry(k)}`;
}

/* ---------- trip planner (stepper) ---------- */
let pst = ls.get("eu-pst", {m:new Date().getMonth(), date:"", days:5, trav:2, from:"London", dest:"auto", style:"mid", mode:"couple", acc:false, ints:["city"]}), pstep = 0, pendingGen = false;
const STEPS = ["When","How long","Where","Budget","Style","Review"];
function viewPlanner(){
  return `<section class="band"><div class="wrap">
    <div class="kicker">Trip Planner</div><h1>Build your European trip</h1>
    <p class="lead">Six quick steps. You get a day-by-day plan timed to the daylight, a route, and the total budget.</p>
    <div class="plain" id="pwiz" style="margin-top:22px">
      <ol class="steps">${STEPS.map((s,j)=>`<li data-st="${j}"><i>${j+1}</i>${s}</li>`).join("")}</ol>
      <div class="prog"><i id="pprog"></i></div>
      <div class="stepp" data-p="0"><h3 style="margin-bottom:12px">When are you travelling?</h3><div class="row"><div><label for="cm">Month</label><select id="cm">${MONTHS.map((m,j)=>`<option value="${j}" ${j==pst.m?"selected":""}>${m.name}</option>`).join("")}</select></div><div><label for="pdate">Start date (optional)</label><input type="date" id="pdate" value="${esc(pst.date||"")}"></div></div></div>
      <div class="stepp" data-p="1"><h3 style="margin-bottom:12px">How long, and how many of you?</h3><div class="row"><div><label for="cd">Days</label><input id="cd" type="number" min="2" max="14" value="${pst.days}"></div><div><label for="ptrav">Travellers</label><input id="ptrav" type="number" min="1" max="12" value="${pst.trav}"></div></div></div>
      <div class="stepp" data-p="2"><h3 style="margin-bottom:12px">Where from, and where to?</h3><div class="row"><div><label for="pfrom">Starting city</label><select id="pfrom">${HUBS.map(h=>`<option ${h[0]===pst.from?"selected":""}>${esc(h[0])}</option>`).join("")}</select></div><div><label for="pdest">Destination</label><select id="pdest"><option value="auto">Suggest the best match for me</option>${ctryOptions(pst.dest)}</select></div></div></div>
      <div class="stepp" data-p="3"><h3 style="margin-bottom:12px">What's your budget style?</h3><div class="ints" role="radiogroup" aria-label="Budget style">${Object.entries(STYLE).map(([k,v])=>`<label><input type="radio" name="cs" value="${k}" ${k===pst.style?"checked":""}>${v[1]}</label>`).join("")}</div></div>
      <div class="stepp" data-p="4"><h3 style="margin-bottom:12px">How do you like to travel?</h3><div class="row"><div><label for="cmode">Travelling as</label><select id="cmode">${Object.entries(MODES).map(([k,v])=>`<option value="${k}" ${k===pst.mode?"selected":""}>${v.n}</option>`).join("")}</select></div></div>
        <div class="ints" style="margin-top:12px"><label><input type="checkbox" id="cacc" ${pst.acc?"checked":""}>Step-free access needed</label></div>
        <p style="margin:14px 0 6px;font-weight:700;font-size:14px">Interests</p><div class="ints">${INTERESTS.map(([k,l])=>`<label><input type="checkbox" name="int" value="${k}" ${pst.ints.includes(k)?"checked":""}>${l}</label>`).join("")}</div></div>
      <div class="stepp" data-p="5"><h3 style="margin-bottom:12px">Ready to plan</h3><div id="psum"></div></div>
      <div class="row" style="margin-top:20px;justify-content:space-between"><button type="button" class="btn" id="pback">Back</button><button type="button" class="btn pri" id="pnext">Next</button></div>
    </div>
    <div id="res" style="margin-top:28px"></div>
  </div></section>`;
}
function readWiz(){
  if(!$("cm")) return;
  pst = {m:+$("cm").value, date:$("pdate").value, days:Math.min(14,Math.max(2,+$("cd").value||5)), trav:Math.min(12,Math.max(1,+$("ptrav").value||1)), from:$("pfrom").value, dest:$("pdest").value,
    style:(document.querySelector("input[name=cs]:checked")||{}).value||"mid", mode:$("cmode").value, acc:$("cacc").checked, ints:[...document.querySelectorAll("input[name=int]:checked")].map(x=>x.value)};
  ls.set("eu-pst", pst);
}
function showStep(n){
  pstep = Math.max(0, Math.min(5, n));
  document.querySelectorAll(".stepp").forEach(p=>p.classList.toggle("on", +p.dataset.p===pstep));
  document.querySelectorAll(".steps li").forEach(l=>{ const j=+l.dataset.st; l.className = j===pstep?"on":j<pstep?"done":""; });
  $("pprog").style.width = ((pstep+1)/6*100)+"%";
  $("pback").disabled = pstep===0;
  $("pnext").textContent = pstep===5 ? "Generate itinerary" : "Next";
  if(pstep===5){ readWiz(); $("psum").innerHTML = `<ul class="list">${[["When",MONTHS[pst.m].name+(pst.date?`, from ${pst.date}`:"")],["How long",`${pst.days} days · ${pst.trav} traveller${pst.trav>1?"s":""}`],["Where",`From ${pst.from} to ${pst.dest==="auto"?"the best match":C[pst.dest].n}`],["Budget",STYLE[pst.style][1]],["Style",MODES[pst.mode].n+(pst.acc?", step-free":"")+(pst.ints.length?" · "+pst.ints.map(t=>INTERESTS.find(x=>x[0]===t)[1]).join(", "):"")]].map(([a,b])=>`<li><b>${a}</b> · ${esc(b)}</li>`).join("")}</ul>`; }
}

function suggest(st){
  last = st;
  const m = MONTHS[st.m];
  const scoreOf = ([k,c])=>{
    const pick = m.picks.find(p=>p[0]===k);
    let sc = pick ? 6 : 0, why = [];
    if(pick) why.push(`in the ${m.name} guide`);
    st.ints.forEach(t=>{ if(c.tags.includes(t)){sc+=2; why.push(INTERESTS.find(x=>x[0]===t)[1].toLowerCase());} if(KEYS[t].test(m.exp)) sc+=1; });
    if(st.style==="budget") sc += c.day<=110?3:c.day>=180?-3:0;
    if(st.style==="lux") sc += c.day>=150?1:0;
    const f = FIT[k]||[2,2,2];
    if(st.mode==="family"){ sc += (f[0]-2)*2; if(f[0]===3) why.push("family-friendly"); }
    if(st.mode==="solo"){ sc += (f[1]-2)*2; if(f[1]===3) why.push("easy solo travel"); }
    if(st.acc){ sc += (f[2]-2)*3; if(f[2]===3) why.push("easier step-free travel"); }
    if(st.ints.includes("beach") && (st.m<4||st.m>9) && c.r!=="south") sc-=3;
    if(st.ints.includes("sun") && c.r==="south" && (st.m<3||st.m>9)) sc+=2;
    return {k,c,sc,why,pick,H:sun(c,st.m).H};
  };
  let scored = Object.entries(C).map(scoreOf).sort((a,b)=>b.sc-a.sc);
  if(st.dest && st.dest!=="auto" && C[st.dest]){ const f = scored.find(x=>x.k===st.dest); scored = [f, ...scored.filter(x=>x.k!==st.dest)]; }
  scored = scored.slice(0,3);
  const top = scored[0], mult = STYLE[st.style][0], trav = st.trav||1;
  const pp = Math.round(top.c.day*mult*st.days/10)*10;
  lastPlan = {st:{...st}, k:top.k, cost:pp};
  const cities = top.pick ? top.pick[1].replace(/\(.*?\)/g,"").split(/,| and /).map(x=>x.trim()).filter(x=>x && !/for |'s |escape|sunshine|scenery|hiking|baths|atmosphere|landscapes|road trips/i.test(x)) : [];
  const stops = cities.length ? cities : top.c.cities;
  const per = Math.max(1, Math.ceil(st.days / stops.length));
  const focus = m.exp.split(/,| and /)[0].trim();
  const hub = HUBS.find(h=>h[0]===st.from) || HUBS[0];
  const txt = [`${st.days} days in ${top.c.n}, ${m.name} (draft plan from Wander Europe)`, `From ${hub[0]} · ${trav} traveller${trav>1?"s":""} · about €${pp*trav} in total`, `Emergency: 112${EM[top.k]&&EM[top.k][0][1]!=="112"?" · "+EM[top.k].map(e=>e[0]+" "+e[1]).join(" · "):""}`, ""];
  const days = Array.from({length:st.days},(_,d)=>{
    const place = stops[Math.min(stops.length-1, Math.floor(d/per))];
    const prev = d>0 ? stops[Math.min(stops.length-1, Math.floor((d-1)/per))] : null;
    const travel = d===0 ? `Arrive from ${hub[0]}` : prev!==place ? `Travel ${prev} → ${place}` : place;
    let {out} = dayPlan(top.c, st.m, place, d===0?"Settle in and explore":(d%2?focus:"Sightseeing"));
    if(st.mode==="family") out = out.filter(o=>!o[2]).concat([["19:00","Early dinner, then rest.",1]]);
    if(st.acc && d>0 && prev!==place) out = [["Before","Confirm your rail assistance booking for this journey."]].concat(out);
    let date = "";
    if(st.date){ const [y,mo,dd] = st.date.split("-").map(Number); const dt = new Date(y,mo-1,dd+d); date = dt.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"}); }
    txt.push(`Day ${d+1}${date?" ("+date+")":""}: ${travel}`, ...out.map(o=>`  ${o[0]}  ${o[1]}`), "");
    return `<details class="day" ${d<2?"open":""}><summary><span class="n">${d+1}</span><span>${esc(travel)}${date?`<br><small class="note">${esc(date)}</small>`:""}</span></summary>
      <ol class="plan">${out.map(o=>`<li><time>${o[0]}</time><span class="${o[2]?"dark":""}">${esc(o[1])}</span></li>`).join("")}</ol></details>`;
  }).join("");
  const tips = [...(MODES[st.mode]?.tips||[]), ...(st.acc?ACC_TIPS:[])];
  if(tips.length) txt.splice(3,0,"Tips:",...tips.map(t=>"- "+t));
  planText = txt.join("\n"); ls.set("eu-plan", planText);
  const dist = km(hub,[top.c.city,top.c.lat,top.c.lon]), ground = dist*1.3*2, air = (dist+95)*2, island = ISLAND[top.k] || hub[0]==="Dublin";
  $("res").innerHTML = `<div class="res fade">
    <div>
      <div class="kicker">Your itinerary ${tag("Auto-drafted")}</div>
      <h2>${st.days} days in ${esc(top.c.n)}, ${m.name}</h2>
      <p class="lead">${top.pick?esc(top.pick[1])+". ":""}Why: ${esc(top.why.join(", ")||"closest fit")}.</p>
      ${tips.length?`<div class="plain" style="margin-bottom:14px"><h3 style="margin-bottom:6px">${st.mode==="family"?"Family":st.mode==="solo"?"Solo":"Trip"} tips${st.acc?" and step-free travel":""} ${tag()}</h3><ul style="margin:0;padding-left:20px">${tips.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>`:""}
      ${days}
      <h3 style="margin:22px 0 10px">Also worth a look</h3>
      <div class="grid">${scored.slice(1).map(x=>ctryCard(x.k, x.pick?x.pick[1]:"Fits your interests")).join("")}</div>
    </div>
    <aside>
      ${mapPlot([top.k], [[hub[1],hub[2]],[top.c.lat,top.c.lon],hub[0]])}
      <div class="plain">
        <div class="kicker">Estimated total ${tag()}</div>
        <span class="big" id="ptot">€0</span>
        <p class="note" style="margin:4px 0 10px">${trav} traveller${trav>1?"s":""} · about ${conv(pp*trav)} · ${STYLE[st.style][1]} · excludes ${who==="visitor"?"flights to Europe":"travel from home"}</p>
        <div class="bars">${Object.entries(SPLIT).map(([k,v])=>`<div><span>${k}</span><i style="width:0" data-w="${v/.42*100}"></i><span>${eur(pp*trav*v)}</span></div>`).join("")}</div>
        <p class="note" style="margin-top:10px">Return trip from ${esc(hub[0])}, per person: plane about ${Math.round(air*0.25)} kg CO₂e${island?"":`, train about ${Math.round(ground*0.035)} kg`} ${tag()}</p>
      </div>
      <div class="plain">
        <div class="row">
          <button type="button" class="btn" id="pedit">Edit</button>
          <button type="button" class="btn pri" id="ptrip">Save</button>
          ${editingTrip?`<button type="button" class="btn" id="ptripu">Update saved trip</button>`:""}
          <button type="button" class="btn" id="ppdf">Download PDF</button>
          <a class="btn acc" href="#essentials" data-go="e-book">Book</a>
        </div>
        <p style="margin:14px 0 6px;font-weight:700;font-size:14px">Share</p>
        <div class="row"><a class="btn" id="pwa" target="_blank" rel="noopener" href="${wa(planText)}">WhatsApp</a><a class="btn" id="pmail" href="${mail(planText.split("\n")[0],planText)}">Email</a><button type="button" class="btn" id="pcopy">Copy</button><button type="button" class="btn" id="psave">Text file</button></div>
        <p class="status" id="pstat">A copied or saved plan works with no internet. If your email app doesn't open, use Copy.</p>
      </div>
    </aside></div>`;
  countUp($("ptot"), pp*trav, eur);
  requestAnimationFrame(()=>document.querySelectorAll("#res .bars i[data-w]").forEach(x=>x.style.width = x.dataset.w+"%"));
}

/* ---------- budget ---------- */
function viewBudget(){
  const b = ls.get("eu-best",{k:"it",d:5,t:2,s:"mid"});
  return `<section class="band"><div class="wrap">
    <div class="kicker">Budget Planner</div><h1>What will the trip cost?</h1>
    <p class="lead">Estimate a trip, convert it into your currency, then track what you actually spend.</p>
  </div></section>
  <section class="band alt"><div class="wrap tools">
    <div class="tool wide">
      <h2>Trip estimate ${tag()}</h2>
      <div class="row"><div><label for="bc">Country</label><select id="bc">${ctryOptions(b.k)}</select></div><div><label for="bd">Days</label><input type="number" id="bd" min="1" max="30" value="${b.d}"></div><div><label for="bt">Travellers</label><input type="number" id="bt" min="1" max="12" value="${b.t}"></div><div><label for="bs">Style</label><select id="bs">${Object.entries(STYLE).map(([k,v])=>`<option value="${k}" ${k===b.s?"selected":""}>${v[1]}</option>`).join("")}</select></div></div>
      <div class="two" style="margin-top:18px;align-items:center">
        <div><span class="big" id="btot">€0</span><p class="note" id="bconv" style="margin-top:6px"></p></div>
        <div class="bars" id="bbars"></div>
      </div>
      <p class="note" style="margin-top:10px">Mid-range daily rates per country, scaled by style; split into stay, food, transport, sights and other costs. Excludes ${who==="visitor"?"flights to Europe":"travel from home"}.</p>
    </div>
    ${TB.currency()}
    ${TB.expenses()}
  </div></section>`;
}
function renderBudget(){
  if(!$("btot")) return;
  const k = $("bc").value, d = Math.max(1,+$("bd").value||1), t = Math.max(1,+$("bt").value||1), s = $("bs").value;
  ls.set("eu-best",{k,d,t,s});
  const tot = C[k].day*STYLE[s][0]*d*t;
  countUp($("btot"), tot, eur);
  $("bconv").textContent = `About ${conv(tot)} · ${eur(tot/t)} per person · ${eur(tot/t/d)} per person per day`;
  $("bbars").innerHTML = Object.entries(SPLIT).map(([c,v])=>`<div><span>${c}</span><i style="width:0" data-w="${v/.42*100}"></i><span>${eur(tot*v)}</span></div>`).join("");
  requestAnimationFrame(()=>document.querySelectorAll("#bbars i[data-w]").forEach(x=>x.style.width = x.dataset.w+"%"));
}

/* ---------- events ---------- */
function viewEvents(){
  return `<section class="band"><div class="wrap">
    <div class="kicker">Events</div><h1>Festivals, holidays and seasonal moments</h1>
    <p class="lead">What's on, what closes and what's about to end, month by month. Dates with a year change every year ${tag()}</p>
    <div class="msel" style="margin-top:16px" role="group" aria-label="Jump to month">${MONTHS.map((m,j)=>`<a href="#ev-${m.id}">${m.name.slice(0,3)}</a>`).join("")}</div>
  </div></section>
  <section class="band alt" style="padding-top:0"><div class="wrap" style="display:grid;gap:18px;padding-top:28px">
    ${MONTHS.map((m,j)=>`<article class="plain" id="ev-${m.id}" style="display:grid;grid-template-columns:minmax(0,180px) minmax(0,1fr);gap:20px">
      <div><div class="kicker" style="margin:0">${esc(m.label)}</div><h3><a href="#${m.id}" style="color:inherit">${m.name}</a></h3><p class="note">${wIcon(WEATHER[j][2])} ${esc(WEATHER[j][1])}</p></div>
      <ul class="list">${m.closures.map(c=>`<li><b>${esc(c[0])}</b> · ${esc(c[1])}</li>`).join("")}<li><b>Last chance</b> · ${esc(m.last)}</li><li><b>Coming soon</b> · ${esc(m.soon)}</li></ul>
    </article>`).join("")}
  </div></section>`;
}

/* ---------- essentials ---------- */
function viewEssentials(){
  const ext = l => linkList(l);
  return `<section class="band"><div class="wrap">
    <div class="kicker">Travel Essentials</div><h1>Everything to sort before you go</h1>
    <p class="lead">Official visa sources, insurance, bookings, packing, documents and emergency numbers. Links marked ↗ open another site.</p>
    <div class="chips" style="margin-top:16px">${[["e-visa","Visa information"],["e-apply","Official links"],["e-ins","Insurance"],["e-book","Flights and stays"],["e-rail","Train tickets"],["e-pack","Packing"],["e-docs","Documents"],["e-sos","Emergency"]].map(([id,l])=>`<a class="chip" href="#${id}" data-go="${id}">${l}</a>`).join("")}</div>
  </div></section>
  <section class="band alt"><div class="wrap tools">
    <div class="tool" id="e-visa"><h2>Visa information ${tag()}</h2>${who==="visitor"?`<p>Most of the countries here are in the Schengen area: one 90-in-180-day allowance covers them all together. Non-EU visitors are registered in the EU Entry/Exit System at the border, and visa-free visitors will need an ETIAS travel authorisation once it starts.</p><p>The UK, Türkiye, Albania, Montenegro and Cyprus have their own rules.</p>`:`<p>EU and Schengen residents can usually travel with a national ID card within the area. Check passport rules for the UK, Türkiye, Albania and Montenegro.</p>`}</div>
    <div class="tool" id="e-apply"><h2>Official application links ${tag()}</h2>${ext(who==="visitor"?[...ENTRY.schengen,...ENTRY.uk,...ENTRY.tr]:ENTRY.resident)}<p class="note" style="margin-top:8px">For Albania, Montenegro and Cyprus, check that country's foreign ministry site.</p></div>
    <div class="tool" id="e-ins"><h2>Travel insurance</h2><p>Choose cover that includes medical treatment and repatriation, cancellation, and any winter sports you plan. ${who==="visitor"?"Some Schengen visas require medical cover of at least €30,000.":"An EHIC covers state healthcare but not repatriation or cancellations."} ${tag()}</p>${ext(ENTRY.resident.slice(1))}</div>
    <div class="tool wide" id="e-book"><h2>Flights and accommodation ${tag()}</h2><div class="two">${BOOK.filter(b=>/Flights|stay|Tours/.test(b[0])).map(([h,l])=>`<div><h3 style="margin-bottom:4px">${h}</h3>${ext(l)}</div>`).join("")}</div><p class="note" style="margin-top:8px">Wander Europe has no affiliate deals with these sites.</p></div>
    <div class="tool wide" id="e-rail"><h2>Train tickets ${tag()}</h2><div class="two">${BOOK.filter(b=>/Rail|Trains/.test(b[0])).map(([h,l])=>`<div><h3 style="margin-bottom:4px">${h}</h3>${ext(l)}</div>`).join("")}</div></div>
    ${TB.packing().replace('<div class="tool">','<div class="tool" id="e-pack">')}
    <div class="tool" id="e-docs"><h2>Travel documents</h2><ul class="pack" style="columns:1">${DOCS.map(d=>`<li><label><input type="checkbox" data-doc="${esc(d)}" ${ls.get("eu-docs",{})[d]?"checked":""}>${esc(d)}</label></li>`).join("")}</ul><p class="status">Ticks are remembered on this device.</p></div>
    ${TB.emergency().replace('<div class="tool">','<div class="tool" id="e-sos">')}
    ${TB.carbon()}
  </div></section>`;
}

/* ---------- my trips dashboard ---------- */
function viewDash(){
  return `<section class="band"><div class="wrap">
    <div class="kicker">My Trips</div><h1>Your travel dashboard</h1>
    <p class="lead">Upcoming trips, saved destinations, budget, checklist and shared plans in one place.</p>
  </div></section>
  <section class="band alt"><div class="wrap tools">
    ${TB.countdown()}
    <div class="tool"><h2>Upcoming trips</h2><div id="dup"><div class="sk" style="min-height:90px"></div></div></div>
    <div class="tool wide"><h2>Saved destinations</h2><div id="favlist" class="grid"></div></div>
    <div class="tool"><h2>Budget tracker</h2><div id="dbud"></div><a class="btn" href="#budget" style="margin-top:10px">Open Budget</a></div>
    <div class="tool"><h2>Travel checklist</h2><div id="dchk"></div><a class="btn" href="#essentials" data-go="e-pack" style="margin-top:10px">Open Essentials</a></div>
    <div class="tool"><h2>Travel history</h2><div id="dhist"></div></div>
    <div class="tool wide"><h2>All saved trips</h2><p class="status" id="tstat"></p><div id="tlist" class="grid" style="margin-top:12px"><div class="sk"></div><div class="sk"></div></div>
      <div class="row" style="margin-top:14px"><button type="button" class="btn pri" id="tcmp">Compare selected</button><a class="btn" href="#planner">Plan a new trip</a></div><div class="scroll" id="tcmpout" style="margin-top:14px"></div></div>
    ${TB.offline().replace("Your plan, offline","Share your latest plan")}
    ${TB.voting().replace("Group trip voting","Shared itineraries: group vote")}
    ${TB.journal()}
  </div></section>`;
}
function renderFavs(){
  const o = $("favlist"); if(!o) return;
  o.innerHTML = favs.length ? favs.filter(k=>C[k]).map(k=>ctryCard(k)).join("") : `<p class="note">Tap the heart on any destination to save it here.</p>`;
}
function renderDash(){
  if(!$("dup")) return;
  const t0 = today();
  const up = trips.filter(t=>t.start && t.start>=t0).sort((a,b)=>a.start.localeCompare(b.start));
  const past = trips.filter(t=>t.start && t.start<t0).sort((a,b)=>b.start.localeCompare(a.start));
  const dd = s => { const [y,m,d]=s.split("-").map(Number); const n=new Date(); return Math.round((new Date(y,m-1,d)-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5); };
  $("dup").innerHTML = up.length ? `<ul class="list">${up.map(t=>`<li><b style="color:inherit">${esc(t.name)}</b><br><span class="note">${esc(t.start)} · ${dd(t.start)} days to go</span></li>`).join("")}</ul>` : `<p class="note">No upcoming trips with a start date. Add one to a saved trip below.</p>`;
  $("dhist").innerHTML = past.length ? `<ul class="list">${past.map(t=>`<li>${esc(t.name)} <span class="note">· ${esc(t.start)}</span></li>`).join("")}</ul>` : `<p class="note">Trips whose start date has passed appear here.</p>`;
  const tot = exps.reduce((s,e)=>s+(+e.eur||0),0), bud = +ls.get("eu-bud",0)||0;
  $("dbud").innerHTML = `<span class="big">${eur(tot)}</span><p class="note" style="margin-top:6px">spent so far${bud?` of your €${bud} budget`:""} · about ${conv(tot)}</p>${bud?`<div class="bars"><div><span>Used</span><i style="width:${Math.min(100,tot/bud*100)}%"></i><span>${Math.round(tot/bud*100)}%</span></div></div>`:""}`;
  const pk = ls.get("eu-pk",{c:"de",m:new Date().getMonth(),mode:"couple",ints:[],acc:false}), items = packList(pk.c||"de", +pk.m||0, pk.mode||"couple", pk.ints||[], !!pk.acc).flatMap(g=>g[1]), done = ls.get("eu-pkd",{}), dn = items.filter(i=>done[i]).length;
  const docs = ls.get("eu-docs",{}), dc = DOCS.filter(d=>docs[d]).length;
  $("dchk").innerHTML = `<div class="bars"><div><span>Packing</span><i style="width:${dn/items.length*100}%"></i><span>${dn}/${items.length}</span></div><div><span>Documents</span><i style="width:${dc/DOCS.length*100}%"></i><span>${dc}/${DOCS.length}</span></div></div>`;
}

/* ---------- profile & search ---------- */
function viewProfile(){
  return `<section class="band"><div class="wrap" style="max-width:760px">
    <div class="kicker">Profile</div><h1>Your settings</h1>
    <div class="plain" style="margin-top:20px;display:grid;gap:18px">
      <div><label>I am</label><div class="who chips" role="group" aria-label="I am"><button type="button" class="chip" data-who="visitor" aria-pressed="${who==="visitor"}">Visiting Europe</button><button type="button" class="chip" data-who="resident" aria-pressed="${who==="resident"}">Living in Europe</button></div></div>
      <div class="row"><div><label for="lang2">Language</label><select id="lang2">${[["en","English"],["de","Deutsch"],["fr","Français"],["es","Español"],["it","Italiano"]].map(([v,n])=>`<option value="${v}" ${v===lang?"selected":""}>${n}</option>`).join("")}</select></div>
      <div><label for="hcur2">Currency</label><select id="hcur2">${curOpts()}</select></div>
      <div><label for="thm2">Theme</label><select id="thm2">${["auto","light","dark"].map(t=>`<option value="${t}" ${t===theme?"selected":""}>${t[0].toUpperCase()+t.slice(1)}</option>`).join("")}</select></div></div>
      <p class="note" style="margin:0">Settings are remembered on this device. Saved trips, expenses and your photo journal are kept in your account when you're signed in.</p>
    </div>
    <div class="grid" style="margin-top:20px">${[["trips","My Trips","Saved trips and dashboard"],["budget","Budget Planner","Estimates and expenses"],["essentials","Essentials","Visas, packing, emergency"],["events","Events","Festivals and holidays"]].map(([h,n,d])=>`<a class="plain" href="#${h}" style="text-decoration:none;color:inherit"><h3>${n}</h3><p class="note" style="margin:4px 0 0">${d}</p></a>`).join("")}</div>
  </div></section>`;
}
function viewSearch(){
  return `<section class="band"><div class="wrap" style="max-width:760px">
    <h1 style="font-size:32px;margin-bottom:14px">Search</h1>
    <div class="search" style="flex:none">${svgI("search")}<input type="text" id="msearch" placeholder="Where do you want to go?" autocomplete="off" aria-label="Search destinations or months" aria-controls="msugg" style="min-height:52px;font-size:17px"></div>
    <ul class="sugg" id="msugg" style="position:static;margin-top:10px;box-shadow:none"></ul>
    <h3 style="margin:22px 0 10px">Popular</h3><div class="chips">${["Norway","Italy","Portugal","December","Croatia","Switzerland"].map(q=>`<button type="button" class="chip" data-sq="${q}">${q}</button>`).join("")}</div>
  </div></section>`;
}
const curOpts = () => Object.entries(RATES).map(([k,v])=>`<option value="${k}" ${k===cur.code?"selected":""}>${k} · ${v[1]}</option>`).join("");
function searchIdx(q){
  q = q.trim().toLowerCase(); if(!q) return [];
  const r = [];
  MONTHS.forEach(m=>{ if(m.name.toLowerCase().startsWith(q)||m.label.toLowerCase().includes(q)) r.push([`#${m.id}`, m.name, m.label]); });
  Object.entries(C).forEach(([k,c])=>{ if(c.n.toLowerCase().includes(q)) r.push([`#country-${k}`, c.n, REGIONS[c.r]]); else { const city = c.cities.find(x=>x.toLowerCase().includes(q)) || (c.city.toLowerCase().includes(q)?c.city:"") || (GEMS[k][0].toLowerCase().includes(q)?GEMS[k][0]:""); if(city) r.push([`#country-${k}`, city, c.n]); } });
  MONTHS.forEach(m=>m.picks.forEach(([k,t])=>{ if(t.toLowerCase().includes(q) && r.length<12) r.push([`#${m.id}`, t, `${C[k].n} · ${m.name}`]); }));
  PAGES.forEach(([h,n])=>{ if(n.toLowerCase().includes(q)) r.push([`#${h}`, n, "Page"]); });
  return r.slice(0,8);
}
function showSugg(input){
  const list = $(input.getAttribute("aria-controls")); if(!list) return;
  const res = searchIdx(input.value);
  list.hidden = !res.length && input.id!=="msearch";
  list.innerHTML = res.length ? res.map(([h,t,s],j)=>`<li><a href="${h}" class="${j===0?"on":""}"><span>${esc(t)}</span><small>${esc(s)}</small></a></li>`).join("") : (input.value.trim()?`<li class="note" style="padding:10px 12px">No matches. Try a country, city or month.</li>`:"");
}

/* ---------- router ---------- */
function setNav(){
  const top = view==="guide"?"explore":view==="country"?"destinations":view;
  $("nav").innerHTML = PAGES.map(([h,n])=>`<a href="#${h}" aria-current="${top===h}">${n}</a>`).join("");
  const bm = {home:"home",explore:"explore",guide:"explore",destinations:"explore",country:"explore",events:"explore",planner:"plan",budget:"plan",essentials:"plan",trips:"saved",profile:"profile",search:"home"}[view];
  $("bnav").innerHTML = [["home","Home","home"],["explore","Explore","explore"],["planner","Plan","plan"],["trips","Saved","saved"],["profile","Profile","profile"]].map(([h,n,ic])=>`<a href="#${h}" aria-current="${bm===ic}">${svgI(ic)}<span>${n}</span></a>`).join("");
}
let secObs = null;
function route(){
  const h = location.hash.slice(1);
  const mi = MONTHS.findIndex(m=>m.id===h);
  if(h==="ask" || h==="choose"){ if(h==="ask") openEM(true); history.replaceState(null,"",h==="choose"?"#planner":"#home"); }
  const hh = location.hash.slice(1);
  view = mi>=0 ? "guide" : hh.startsWith("country-") && C[hh.slice(8)] ? "country" : ["explore","destinations","planner","budget","events","essentials","trips","profile","search"].includes(hh) ? hh : (hh==="tools" ? "trips" : "home");
  const main = $("main");
  main.classList.remove("fade"); void main.offsetWidth; main.classList.add("fade");
  if(view==="home") main.innerHTML = viewHome();
  else if(view==="explore") main.innerHTML = viewExplore();
  else if(view==="guide"){ main.innerHTML = viewGuide(mi); renderDay(mi); renderGuideBudget(mi); }
  else if(view==="destinations"){ main.innerHTML = viewDestinations(); drf="all"; }
  else if(view==="country"){ main.innerHTML = viewCountryPage(hh.slice(8)); renderReviews(); }
  else if(view==="planner"){ main.innerHTML = viewPlanner(); showStep(pendingGen?5:0); if(pendingGen || (last && $("res"))){ if(pendingGen) readWiz(); suggest(pendingGen?pst:last); pendingGen=false; } }
  else if(view==="budget"){ main.innerHTML = viewBudget(); renderBudget(); }
  else if(view==="events") main.innerHTML = viewEvents();
  else if(view==="essentials") main.innerHTML = viewEssentials();
  else if(view==="trips"){ main.innerHTML = viewDash(); renderTrips(); renderFavs(); }
  else if(view==="profile") main.innerHTML = viewProfile();
  else if(view==="search"){ main.innerHTML = viewSearch(); setTimeout(()=>$("msearch")?.focus(),50); }
  initPage(); setNav(); applyTheme(); applyLang(); pbar(); enhance(main);
  if(lang!=="en") translate(document.body);
  if(secObs){ secObs.disconnect(); secObs = null; }
  const secs = document.querySelectorAll("[data-sec]");
  if(secs.length && "IntersectionObserver" in window){
    secObs = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) secs.forEach(a=>a.classList.toggle("on", a.dataset.sec===e.target.id)); }),{rootMargin:"-40% 0px -55% 0px"});
    secs.forEach(a=>{ const t=$(a.dataset.sec); if(t) secObs.observe(t); });
  }
}
/* ---------- motion engine ---------- */
let rvObs = null;
function heroFx(h){
  h.querySelectorAll(".fx,.fg").forEach(x=>x.remove());
  if(reduce()) return;
  const se = h.dataset.season || "spr", n = se==="win"?22:se==="sum"?10:12, r = rng(7);
  let ps = se==="sum" ? `<span class="ray"></span>` : "";
  for(let i=0;i<n;i++){ const sz = se==="win" ? 2+r()*6 : se==="sum" ? 3+r()*5 : 7+r()*9; ps += `<i style="left:${(r()*100).toFixed(1)}%;--sz:${sz.toFixed(1)}px;--t:${(8+r()*12).toFixed(1)}s;--dl:-${(r()*20).toFixed(1)}s;--dx:${((r()-.5)*120).toFixed(0)}px;opacity:${(.5+r()*.5).toFixed(2)}"></i>`; }
  const fg = `<div class="fg"><svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70 Q60 40 120 62 T240 58 T400 50 V100 H0Z" fill="rgba(20,33,30,.35)"/><path d="M0 86 Q90 66 180 82 T400 76 V100 H0Z" fill="rgba(20,33,30,.55)"/></svg></div>`;
  h.querySelector(".hart").insertAdjacentHTML("afterend", `<div class="fx ${se}" aria-hidden="true">${ps}</div>${fg}`);
}
function enhance(root){
  root = root || document;
  root.querySelectorAll(".hero[data-season]").forEach(heroFx);
  if(reduce() || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("rvon");
  if(!rvObs) rvObs = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); rvObs.unobserve(e.target); const c = e.target.querySelectorAll ? e.target.querySelectorAll("[data-count]") : []; c.forEach(el=>countUp(el, +el.dataset.count, v=>Math.round(v))); } }),{rootMargin:"0px 0px -8% 0px"});
  const groups = new Map();
  root.querySelectorAll("main .band h1, main .band h2, main .card, main .plain, main .mapbox, main details.day, main .coll, main .disc, main .mtl, .hero .stats").forEach(el=>{
    if(el.classList.contains("rv")) return;
    const p = el.parentElement; const i = groups.get(p)||0; groups.set(p,i+1);
    el.classList.add("rv"); el.style.setProperty("--d", Math.min(i,8)*70+"ms"); rvObs.observe(el);
  });
}
let pTick = false;
addEventListener("scroll", ()=>{ if(pTick || reduce()) return; pTick = true; requestAnimationFrame(()=>{ pTick = false; const y = scrollY; const h = document.querySelector(".hero"); if(h && y < h.offsetHeight + 200){ const a=h.querySelector(".hart"), f=h.querySelector(".fg"); if(a) a.style.transform = `translate3d(0,${(y*.35).toFixed(1)}px,0)`; if(f) f.style.transform = `translate3d(0,${(y*.12).toFixed(1)}px,0)`; } }); }, {passive:true});
const fine = () => !!window.matchMedia && matchMedia("(hover:hover) and (pointer:fine)").matches;
document.addEventListener("pointermove", e=>{
  if(reduce() || !fine()) return;
  const c = e.target.closest && e.target.closest("main .card:not(.tcard)");
  document.querySelectorAll(".card.tilting").forEach(x=>{ if(x!==c){ x.classList.remove("tilting"); x.style.removeProperty("--rx"); x.style.removeProperty("--ry"); } });
  if(c){ const b = c.getBoundingClientRect(), px = (e.clientX-b.left)/b.width-.5, py = (e.clientY-b.top)/b.height-.5; c.classList.add("tilting"); c.style.setProperty("--ry", (px*7).toFixed(2)+"deg"); c.style.setProperty("--rx", (-py*7).toFixed(2)+"deg"); }
}, {passive:true});
document.addEventListener("pointerover", e=>{
  const a = e.target.closest && e.target.closest(".mapbox a[data-mk]"); if(!a) return;
  const box = a.closest(".mapbox"), tip = box.querySelector(".maptip"), k = a.dataset.mk, c = C[k]; if(!tip||!c) return;
  const f = featured(k);
  tip.innerHTML = `<b>${esc(c.n)}</b>${esc(c.cities.join(" · "))}<br>Best: ${f.map(j=>MONTHS[j].name.slice(0,3)).join(", ")||"–"}<br>About €${c.day}/day · select to open`;
  const bb = box.getBoundingClientRect(), pb = a.getBoundingClientRect();
  let x = pb.left - bb.left + pb.width/2 + 12, y = pb.top - bb.top - 10;
  if(x > bb.width - 240) x = Math.max(8, x - 260);
  tip.style.left = x+"px"; tip.style.top = Math.max(8,y)+"px"; tip.classList.add("on");
});
document.addEventListener("pointerout", e=>{ const a = e.target.closest && e.target.closest(".mapbox a[data-mk]"); if(a){ const t=a.closest(".mapbox").querySelector(".maptip"); if(t) t.classList.remove("on"); } });
document.addEventListener("focusin", e=>{ const a = e.target.closest && e.target.closest(".mapbox a[data-mk]"); if(a) a.dispatchEvent(new Event("pointerover",{bubbles:true})); });
function pbar(){ const b = $("pbar"); if(!b || reduce()) return; b.className = "pbar"; void b.offsetWidth; b.classList.add("go"); setTimeout(()=>{ b.classList.add("done"); }, 380); }
function initPage(){
  renderCountdown();
  if($("cval")) $("cval").value = ((+$("ceur").value||0)*rate()).toFixed(2);
  if($("emc")) $("emout").innerHTML = emHtml($("emc").value);
  if($("pinfo")) $("pinfo").textContent = planText ? `Your latest plan: ${planText.split("\n")[0]}` : "No plan yet. Make one in the Trip Planner and it's kept here.";
  renderExp(); renderVotes(); renderCompare(); renderPack(); renderCarbon(); renderJournal();
}
function openEM(on){
  const p = $("empanel"), b = $("emopen");
  p.classList.toggle("open", on); b.style.display = on ? "none" : ""; b.setAttribute("aria-expanded", on);
  if(on){ renderChat(); setTimeout(()=>$("askq").focus(),50); } else b.focus();
}
function refreshCurrency(){ ls.set("eu-cur",cur); if($("hcur")) $("hcur").value = cur.code; route(); }

/* ---------- events ---------- */
document.addEventListener("change", e=>{
  const id = e.target.id, t = e.target;
  if(id==="dayc"){ const i = MONTHS.findIndex(m=>m.id===location.hash.slice(1)); renderDay(i<0?new Date().getMonth():i); }
  if(id==="pickc"){ location.hash = "country-"+t.value; }
  if(id==="depd"||id==="depw"){ ls.set("eu-dep",{date:$("depd").value, what:$("depw").value.slice(0,60)}); renderCountdown(); }
  if(id==="ccode"){ cur.code = t.value; ls.set("eu-cur",cur); $("crate").value = rate(); $("cval").value=((+$("ceur").value||0)*rate()).toFixed(2); const o=document.querySelector('#ecur option[value=LOCAL]'); if(o) o.textContent = cur.code; if($("hcur")) $("hcur").value=cur.code; renderExp(); }
  if(id==="crate"){ const r=+t.value; if(r>0){ cur.rates[cur.code]=r; ls.set("eu-cur",cur); $("cval").value=((+$("ceur").value||0)*r).toFixed(2); renderExp(); } }
  if(id==="hcur"||id==="hcur2"){ cur.code = t.value; refreshCurrency(); }
  if(id==="ebud"){ ls.set("eu-bud", t.value); renderExp(); }
  if(id==="emc"){ ls.set("eu-emk", t.value); $("emout").innerHTML = emHtml(t.value); }
  if(t.name==="vote") voteTouched = true;
  if(id==="mf"){ const v=t.value; document.querySelectorAll("#s-where .card").forEach(cd=>{ const f=cd.dataset.fit||"222"; cd.style.display = v==="all"||+f[+v]>=(v==="2"?2:3) ? "" : "none"; }); document.querySelectorAll("#s-where [data-region]").forEach(r=>{ r.style.display=[...r.querySelectorAll(".card")].some(cd=>cd.style.display!=="none")?"":"none"; }); }
  if(/^cmp/.test(id)) renderCompare();
  if(/^pk/.test(id) || t.name==="pki") { renderPack(); renderDash(); }
  if(t.dataset && t.dataset.pk!==undefined){ const d=ls.get("eu-pkd",{}); if(t.checked) d[t.dataset.pk]=1; else delete d[t.dataset.pk]; ls.set("eu-pkd",d); }
  if(t.dataset && t.dataset.doc!==undefined){ const d=ls.get("eu-docs",{}); if(t.checked) d[t.dataset.doc]=1; else delete d[t.dataset.doc]; ls.set("eu-docs",d); }
  if(id==="cofrom"||id==="coto") renderCarbon();
  if(id==="lang"||id==="lang2"){ lang = t.value; ls.set("eu-lang",lang); if($("lang")) $("lang").value = lang; route(); }
  if(id==="thm2"){ theme = t.value; ls.set("eu-theme",theme); applyTheme(); }
  if(["gbd","gbs","gbt"].includes(id)){ renderGuideBudget(MONTHS.findIndex(m=>m.id===location.hash.slice(1))); }
  if(["bc","bd","bt","bs"].includes(id)) renderBudget();
  if(t.dataset && t.dataset.tf){ const tp = trips.find(x=>x.id===t.dataset.tid); if(tp) putTrip({...tp, [t.dataset.tf]: t.value.slice(0,300)}); }
});
document.addEventListener("input", e=>{
  const id = e.target.id;
  if(id==="ceur") $("cval").value = ((+e.target.value||0)*rate()).toFixed(2);
  if(id==="cval") $("ceur").value = ((+e.target.value||0)/rate()).toFixed(2);
  if(id==="gsearch"||id==="hsearch"||id==="msearch") showSugg(e.target);
  if(id==="dq") filterDest();
  if(["gbd","gbt"].includes(id)) renderGuideBudget(MONTHS.findIndex(m=>m.id===location.hash.slice(1)));
  if(["bd","bt"].includes(id)) renderBudget();
});
document.addEventListener("keydown", e=>{
  const id = e.target.id;
  if(id==="gsearch"||id==="hsearch"||id==="msearch"){
    const list = $(e.target.getAttribute("aria-controls")), items = list ? [...list.querySelectorAll("a")] : [];
    let i = items.findIndex(a=>a.classList.contains("on"));
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){ e.preventDefault(); if(!items.length) return; i = (i + (e.key==="ArrowDown"?1:-1) + items.length) % items.length; items.forEach((a,j)=>a.classList.toggle("on", j===i)); }
    else if(e.key==="Enter"){ e.preventDefault(); const a = items[Math.max(0,i)]; if(a){ location.hash = a.getAttribute("href").slice(1); e.target.value=""; if(list.id!=="msugg") list.hidden = true; } }
    else if(e.key==="Escape"){ if(list) list.hidden = true; }
  }
  if(e.key==="Escape" && $("empanel").classList.contains("open")) openEM(false);
});
document.addEventListener("focusout", e=>{ if(e.target.id==="gsearch"||e.target.id==="hsearch") setTimeout(()=>{ const l=$(e.target.getAttribute("aria-controls")); if(l) l.hidden = true; }, 180); });
document.addEventListener("submit", e=>{
  const id = e.target.id;
  if(id==="ef"){ e.preventDefault(); addExp().then(renderDash); return; }
  if(id==="jf"){ e.preventDefault(); addJournal(); return; }
  if(id==="askf"){ e.preventDefault(); const q=$("askq"); const v=q.value.trim(); if(v){ q.value=""; ask(v); } return; }
  if(id==="revf"){ e.preventDefault(); postReview(e.target.dataset.k); return; }
});
document.addEventListener("click", e=>{
  const fb = e.target.closest("[data-fav]"); if(fb){ e.preventDefault(); e.stopPropagation(); toggleFav(fb.dataset.fav); return; }
  const fbb = e.target.closest("[data-favbig]"); if(fbb){ toggleFav(fbb.dataset.favbig); fbb.textContent = favs.includes(fbb.dataset.favbig)?"Saved to favourites":"Save to favourites"; return; }
  const w = e.target.closest(".who [data-who]"); if(w){ who = w.dataset.who; try{localStorage.setItem("eu-who",who)}catch(err){} route(); return; }
  const a = e.target.closest(".secnav a, a[data-go]");
  if(a){ const tid = a.dataset.go || a.getAttribute("href").slice(1); const tgt = $(tid); if(tgt){ e.preventDefault(); tgt.scrollIntoView({behavior:reduce()?"auto":"smooth"}); } else if(a.dataset.go){ e.preventDefault(); location.hash = a.getAttribute("href").slice(1); setTimeout(()=>$(a.dataset.go)?.scrollIntoView(), 80); } return; }
  const sl = e.target.closest("[data-season-link]"); if(sl){ e.preventDefault(); location.hash = "explore"; setTimeout(()=>filterSeason(sl.dataset.seasonLink), 30); return; }
  const t = e.target.closest("button"); if(!t) return;
  if(t.dataset.hm!==undefined) setHomeMonth(+t.dataset.hm);
  else if(t.dataset.sf) filterSeason(t.dataset.sf);
  else if(t.dataset.rf){ drf = t.dataset.rf; document.querySelectorAll("[data-rf]").forEach(b=>b.setAttribute("aria-pressed", b.dataset.rf===drf)); filterDest(); }
  else if(t.dataset.sq){ const i=$("msearch"); i.value=t.dataset.sq; showSugg(i); }
  else if(t.dataset.plan){ const [mi,d] = t.dataset.plan.split(":").map(Number); pst = {...pst, m:mi, days:d, dest:"auto"}; ls.set("eu-pst",pst); pendingGen = true; location.hash = "planner"; }
  else if(t.id==="pnext"){ if(pstep<5){ readWiz(); showStep(pstep+1); } else { readWiz(); suggest(pst); $("res").scrollIntoView({behavior:reduce()?"auto":"smooth"}); } }
  else if(t.id==="pback") showStep(pstep-1);
  else if(t.id==="pedit"){ showStep(0); $("pwiz").scrollIntoView({behavior:reduce()?"auto":"smooth"}); }
  else if(t.id==="pcopy") copyPlan();
  else if(t.id==="psave") savePlan();
  else if(t.id==="ppdf") savePdf();
  else if(t.id==="ptrip") saveTrip(false);
  else if(t.id==="ptripu") saveTrip(true);
  else if(t.id==="vsave") saveVote();
  else if(t.id==="creset"){ delete cur.rates[cur.code]; ls.set("eu-cur",cur); $("crate").value = rate(); $("cval").value=((+$("ceur").value||0)*rate()).toFixed(2); renderExp(); }
  else if(t.dataset.del) delExp(t.dataset.del).then(renderDash);
  else if(t.dataset.jdel) delJournal(t.dataset.jdel);
  else if(t.id==="tcmp") compareTrips();
  else if(t.dataset.tdel) dropTrip(t.dataset.tdel);
  else if(t.dataset.topen){ const tp = trips.find(x=>x.id===t.dataset.topen); if(tp){ editingTrip = tp.id; pst = {...pst, ...tp.st, dest:tp.k}; ls.set("eu-pst",pst); pendingGen = true; location.hash = "planner"; } }
  else if(t.id==="emopen") openEM(true);
  else if(t.id==="emclose") openEM(false);
  else if(t.id==="askstop") askCtl?.abort();
  else if(t.id==="askclear"){ chat=[]; ls.set("eu-chat",chat); renderChat(); }
  else if(t.dataset.q){ ask(t.dataset.q); }
  else if(t.id==="thm"){ theme = {auto:"light",light:"dark",dark:"auto"}[theme]; ls.set("eu-theme",theme); const r=document.documentElement; if(!reduce()){ r.classList.add("theming"); setTimeout(()=>r.classList.remove("theming"), 500); } applyTheme(); }
  else if(t.id==="dshuf"){ discI++; $("disc").innerHTML = discHtml(); }
});
addEventListener("hashchange", ()=>{ const h=location.hash.slice(1); if(/^(g-|e-|ev-)/.test(h)) return; route(); scrollTo(0,0); });
$("hcur").innerHTML = curOpts();
$("lang").value = lang;
i18nObs.observe(document.body,{childList:true,subtree:true});
route();
boot();
(async()=>{ let s=null; try{ s = window.claude?.use ? await window.claude.use("sample") : null; }catch(e){} $("emstate").textContent = s ? "AI travel companion · Online" : "AI travel companion · Unavailable here"; $("emdot").style.background = s ? "#8fd19e" : "#c9b48f"; })();

}
