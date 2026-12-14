{
/* Global Pack Machinery demo site, v4 (Shalom Print style theme: cyan and magenta).
   All content comes from data/catalogue.js. No prices are shown anywhere. */
const C = window.CATALOGUE, CO = window.COMPANY;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const G = Object.fromEntries(C.groups.map(g => [g.id, g]));
const CAT = Object.fromEntries(C.categories.map(c => [c.id, c]));
const P = Object.fromEntries(C.products.map(p => [p.id, p]));
const catProducts = c => c.products.map(id => P[id]).filter(Boolean);
const groupProducts = g => g.categories.flatMap(id => catProducts(CAT[id]));
const catImg = c => (catProducts(c).find(p => p.image) || {}).image;
const withPhotoFirst = list => [...list].sort((a, b) => (b.image ? 1 : 0) - (a.image ? 1 : 0));
const PHONE_TXT = CO.phoneText;
const WA = 'https://wa.me/' + CO.whatsapp;
const IG = 'https://www.instagram.com/' + CO.instagram + '/';
const waText = t => WA + '?text=' + encodeURIComponent(t);
const MAP_Q = CO.lat + ',' + CO.lng;
const DIRECTIONS = 'https://www.google.com/maps/dir/?api=1&destination=' + MAP_Q;
/* The preview cannot load Google Maps; the live site can. */
const LIVE = !/claude|anthropic|localhost|^$/.test(location.hostname);

/* ---------- icons ---------- */
const I = (d, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const GI = {
  sealing:'<rect x="3" y="9" width="18" height="6" rx="1.5"/><path d="M7 9V5M12 9V5M17 9V5M3 19h18"/>',
  shrink:'<path d="M3 18V10a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8"/><path d="M2 18h20M8 13h8"/>',
  filling:'<path d="M12 2v5M9 7h6"/><rect x="8" y="11" width="8" height="10" rx="1.5"/><path d="M10 11V9h4v2"/>',
  pouch:'<path d="M6 3h12l-1 4v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7z"/><path d="M7 7h10"/>',
  vacuum:'<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M12 13V3M9 6l3-3 3 3"/>',
  strapping:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10M7.5 5l9 4"/>',
  coding:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 9h10M7 13h6M8 21h8"/>',
  conveyor:'<rect x="2" y="8" width="20" height="5" rx="2.5"/><circle cx="6" cy="10.5" r="1"/><circle cx="18" cy="10.5" r="1"/><path d="M6 13v7M18 13v7M9 4h5v4H9z"/>'
};
const gIcon = (gid, cls) => I(GI[gid] || GI.sealing, cls);
const UI = {
  phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  left:'<path d="M15 6l-6 6 6 6"/>',
  right:'<path d="M9 6l6 6-6 6"/>',
  tune:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  truck:'<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  wrench:'<path d="M14.5 5.5a4 4 0 0 0 4.9 4.9L21 12l-9 9-3-3 9-9-1.6-1.6a4 4 0 0 1-1.9-1.9z"/><path d="M3 21l3-3"/>',
  hand:'<path d="M3 12l4-4 4 2 3-3 4 1 3 4-5 5-3-1-3 3z"/><path d="M8 15l2 2"/>',
  food:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',
  grain:'<path d="M12 21V9"/><path d="M12 9c-3 0-5-2-5-5 3 0 5 2 5 5zM12 9c3 0 5-2 5-5-3 0-5 2-5 5zM12 15c-3 0-5-2-5-5 3 0 5 2 5 5zM12 15c3 0 5-2 5-5-3 0-5 2-5 5z"/>',
  pill:'<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M9.5 8.5l5 7"/>',
  flask:'<path d="M9 3h6M10 3v6L4.5 18a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/>',
  cup:'<path d="M6 8h12l-1.5 13h-9z"/><path d="M5 8h14M9 8l1-5h4"/>',
  box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  insta:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>'
};
/* WhatsApp mark (filled) */
const waIcon = (cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3z"/></svg>`;
const ui = (k, cls) => I(UI[k], cls);
/* GPM's own logo, redrawn sharp from their IndiaMART logo: "Gl(o)bal" in blue with the red target "o", then "Pack / Machinery". */
const LOGO = `<span class="gpm-logo" aria-hidden="true"><b>Gl<i></i>bal</b><span><em>Pack</em><em>Machinery</em></span></span>`;
Object.assign(UI, {
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  store:'<path d="M4 9l1.5-5h13L20 9M4 9h16v11H4zM4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9"/><path d="M9.5 20v-5h5v5"/>',
  map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  nav:'<path d="M21 3L3 10.5l7.5 3 3 7.5z"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  factory:'<path d="M3 21V10l5 3V10l5 3V10l5 3V4h3v17z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  zoomout:'<path d="M5 12h14"/>',
  sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>'
});

/* ---------- picks (all from the client's own catalogue) ---------- */
const HERO = [
  { img:'assets/img/hero-1.jpg', g:'sealing', kick:'Sealing machines', l1:'Sealing machines', l2:'built to run all day', text:'Band sealers, impulse sealers and cup, tray and induction sealers for every pouch and bag.', wa:'Hi, I would like details of your sealing machines.' },
  { img:'assets/img/hero-2.jpg', g:'shrink', kick:'Shrink wrapping', l1:'Shrink wrapping', l2:'with a clean finish', text:'L sealers, shrink tunnels and web sealers that give every pack a tight, neat finish.', wa:'Hi, I would like details of your shrink wrapping machines.' },
  { img:'assets/img/hero-3.jpg', g:'filling', kick:'Filling machines', l1:'Precise filling', l2:'for every product', text:'Liquid, paste, oil, powder and tube filling machines, semi-automatic to fully automatic.', wa:'Hi, I would like details of your filling machines.' },
  { img:'assets/img/hero-4.jpg', g:'pouch', kick:'Packing and strapping', l1:'Pouch packing,', l2:'vacuum and strapping', text:'Form fill seal and pouch packing machines, vacuum packers and box strapping for dispatch.', wa:'Hi, I would like details of your packing machines.' }
];
const FEATURED = ['continuous-sealing-machine-gpm1001v','shrink-tunnel-with-l-sealer','automatic-liquid-filling-machine-4-head','automatic-form-fill-seal-machine','vacuum-packing-machine','box-strapping-machine'];
const GROUP_PIC = { sealing:'continuous-sealing-machine-gpm1001v', shrink:'shrink-tunnel-with-l-sealer', filling:'automatic-liquid-filling-machine-4-head', pouch:'collar-type-packing-machine', vacuum:'pharmaceutical-vacuum-packaging-machine', strapping:'pet-box-strapping-machine', coding:'semi-automatic-bottle-labeling-machine', conveyor:'bucket-conveyor-machine' };
const VALUES = [
  ['tune', 'Built to your specification'],
  ['shield', 'In-house quality testing'],
  ['wrench', 'Repair and maintenance support'],
  ['truck', 'On-time delivery'],
  ['hand', 'Transparent dealing']
];
const INDUSTRIES = [
  ['food','Food and snacks','Farsan, namkeen and snack pouches, sealing and flow wrapping.',['band-sealer-machine','snacks-packing-machine','pouch-packaging-machine','flow-wrap-machine']],
  ['grain','Spices, powders and grains','Auger, weigh and form fill seal machines for dry products.',['powder-packaging-machine','auger-filler-machine','form-fill-seal-machine','weigh-filler-machine']],
  ['pill','Pharma and cosmetics','Tube filling, vacuum packing, labelling and blister packing.',['tube-filling-and-sealing-machine','vacuum-packaging-machine','labelling-machines','blister-packaging-machine']],
  ['flask','Chemicals and lubricants','Liquid and oil fillers, induction sealers and heavy bag sealers.',['liquid-filling-machine','oil-filling-machine','induction-sealing-machine','heavy-duty-band-sealer-machine']],
  ['cup','Dairy and beverages','Cup filling and sealing, liquid pouch packing and bottle filling.',['cup-sealing-machine','cup-filling-and-sealing-machine','liquid-pouch-packing-machine','liquid-filling-machine']],
  ['box','Warehousing and dispatch','Box strapping, stretch and shrink wrapping, and conveyors.',['box-strapping-machine','stretch-wrapping-machine','shrink-tunnel-with-l-sealer-machine','conveyor-system']]
];

/* ---------- demo tracking hook (later: send to CRM) ---------- */
function store(key, item, cap = 200) {
  try { const a = JSON.parse(localStorage.getItem(key) || '[]'); a.push(item); localStorage.setItem(key, JSON.stringify(a.slice(-cap))); } catch (e) {}
}
function track(type, data = {}) { store('gpm_events', { type, ...data, at: new Date().toString() }); }
window.GPM = { track, data: C };

/* ---------- small building blocks ---------- */
const pic = (p, gid, cls = '') => p && p.image
  ? `<img class="${cls}" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">`
  : `<span class="ph ${cls}">${gIcon(gid)}<small>Photo coming soon</small></span>`;
const head = (kick, title, sub, light, icon) => `<div class="shead${light ? ' light' : ''}"><span class="kick">${icon ? ui(icon) : ''}${esc(kick)}</span><h2>${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div>`;
const tile = p => {
  const gid = CAT[p.category].group;
  return `<a class="tile" href="#p-${esc(p.id)}"><span class="tile-img">${pic(p, gid)}</span><span class="tile-cap"><b>${esc(p.name)}</b>${ui('arrow')}</span></a>`;
};
const catTile = c => {
  const img = catImg(c);
  return `<a class="tile" href="#c-${esc(c.id)}"><span class="tile-img">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : `<span class="ph">${gIcon(c.group)}</span>`}</span><span class="tile-cap"><b>${esc(c.name)}<small>${c.products.length} model${c.products.length > 1 ? 's' : ''}</small></b>${ui('arrow')}</span></a>`;
};
const banner = (title, crumbs) => `<section class="pban"><div class="wrap"><h1>${esc(title)}</h1><nav class="crumb" aria-label="Breadcrumb">${crumbs.map(([h, t]) => h ? `<a href="${h}">${esc(t)}</a><i>/</i>` : `<span>${esc(t)}</span>`).join('')}</nav></div></section>`;
const sideNav = (activeCat, openGroup) => `<aside class="side"><button class="side-tg" type="button" aria-expanded="false">${ui('grid')}<span>Browse categories</span>${ui('right', 'chev')}</button>
  <div class="side-in"><h4>Product categories</h4>${C.groups.map(g => `<details${g.id === openGroup ? ' open' : ''}><summary><a href="#g-${g.id}" class="${!activeCat && g.id === openGroup ? 'on' : ''}">${esc(g.name)}</a><span class="pm" aria-hidden="true"></span></summary>
  <div>${g.categories.map(id => `<a href="#c-${esc(id)}" class="${id === activeCat ? 'on' : ''}">${esc(CAT[id].name)}</a>`).join('')}</div></details>`).join('')}</div></aside>`;
const contactList = () => `<ul class="clist">
  <li><span class="ci">${ui('pin')}</span><span><b>Factory and office</b>${CO.address.map(esc).join('<br>')}<br><a href="https://www.google.com/maps/search/?api=1&query=${MAP_Q}" target="_blank" rel="noopener">Open in Google Maps</a></span></li>
  <li><span class="ci">${ui('phone')}</span><span><b>Call or WhatsApp</b><a href="tel:${esc(CO.phone)}">${esc(PHONE_TXT)}</a><br><a class="wa-l" href="${WA}" target="_blank" rel="noopener">${waIcon()} Chat on WhatsApp</a></span></li>
  <li><span class="ci">${ui('mail')}</span><span><b>Email</b><a href="mailto:${esc(CO.email)}">${esc(CO.email)}</a></span></li>
  <li><span class="ci">${ui('clock')}</span><span><b>Working hours</b>${esc(CO.hours)}</span></li>
  <li><span class="ci">${ui('user')}</span><span><b>Proprietor</b>${esc(CO.proprietor)}</span></li></ul>`;

/* Ratings as listed on Google and IndiaMART, and cities that IndiaMART buyer reviews come from.
   No client names are published on either listing, so none are shown. */
const starRow = score => `<span class="stars5" style="--w:${(parseFloat(score) / 5 * 100).toFixed(0)}%" aria-label="${esc(score)} out of 5"><i>${'&#9733;'.repeat(5)}</i><i>${'&#9733;'.repeat(5)}</i></span>`;
const trust = () => {
  const places = [...CO.buyerCities.map(c => ['pin', c]), ...CO.exports.map(c => ['globe', c])];
  const half = Math.ceil(places.length / 2);
  const chips = list => list.map(([i, c]) => `<span>${ui(i)}${esc(c)}</span>`).join('');
  return `<section class="sec trust"><div class="wrap">
  ${head('Buyer trust', 'Rated highly by buyers across India', 'What buyers say on Google and IndiaMART, and where Global Pack machines are working today.', false, 'star')}
  <div class="tr-grid">
    ${CO.ratings.map((r, k) => `<div class="score ${k ? 'im' : 'gg'}">
      <span class="src">${ui(k ? 'store' : 'map')}${esc(r.where.replace(' rating', ''))}</span>
      <div class="dial" style="--v:${(parseFloat(r.score) / 5 * 100).toFixed(0)}"><b>${esc(r.score)}</b><small>out of 5</small></div>
      ${starRow(r.score)}<small class="cnt">${esc(r.count)}</small></div>`).join('')}
    <div class="reach">
      <div class="reach-h"><div><b>${CO.buyerCities.length}</b><span>Indian cities in buyer reviews</span></div><div><b>${CO.exports.length}</b><span>Export countries</span></div></div>
      <div class="mq"><div class="mq-t">${chips(places.slice(0, half))}${chips(places.slice(0, half))}</div></div>
      <div class="mq rev"><div class="mq-t">${chips(places.slice(half))}${chips(places.slice(half))}</div></div>
    </div>
  </div>
  <p class="note">Ratings as shown on Google and IndiaMART in ${esc(CO.ratingsAsOf)}.</p>
</div></section>`;
};

const LARGER = 'https://www.google.com/maps/search/?api=1&query=' + MAP_Q;
const gRating = CO.ratings[0];
const placeCard = () => `<div class="gm-card"><div><b>Global Pack Machinery</b><span>${esc(CO.address.slice(0, 2).join(', '))}</span>
    <span class="gm-r">${esc(gRating.score)} ${starRow(gRating.score)} <em>(${esc(gRating.count.split(' ')[0])})</em></span>
    <a href="${LARGER}" target="_blank" rel="noopener">View larger map</a></div>
  <a class="gm-dir" href="${DIRECTIONS}" target="_blank" rel="noopener" aria-label="Directions">${ui('nav')}<small>Directions</small></a></div>`;
/* Preview only: a drawn map in Google Maps colours. The live site loads the real Google map. */
const gmArt = () => `<svg class="gm-art" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="800" height="520" fill="#f2efe9"/>
  <path d="M0 360 C120 330 180 420 300 400 S520 300 800 340 V520 H0z" fill="#e3eedd"/>
  <path d="M560 0 C600 80 700 120 800 110 V0z" fill="#aadaff"/>
  <g fill="#e8e6e0"><rect x="70" y="60" width="120" height="80" rx="4"/><rect x="230" y="40" width="90" height="110" rx="4"/><rect x="470" y="150" width="110" height="70" rx="4"/><rect x="610" y="190" width="120" height="90" rx="4"/><rect x="90" y="220" width="140" height="70" rx="4"/><rect x="250" y="250" width="70" height="60" rx="4"/></g>
  <g fill="none" stroke="#fff" stroke-linecap="round"><path d="M0 190 H800" stroke-width="14"/><path d="M380 0 V520" stroke-width="12"/><path d="M0 440 C200 420 300 470 800 430" stroke-width="10"/><path d="M200 0 C220 160 160 320 210 520" stroke-width="8"/><path d="M380 300 H800" stroke-width="8"/><path d="M600 190 V520" stroke-width="7"/><path d="M60 320 H380" stroke-width="6"/></g>
  <path d="M0 110 C240 140 480 70 800 90" fill="none" stroke="#fde293" stroke-width="16" stroke-linecap="round"/>
  <path d="M0 110 C240 140 480 70 800 90" fill="none" stroke="#f7ce46" stroke-width="2"/>
</svg><span class="gm-pin" aria-hidden="true"><i></i></span><span class="gm-label">Global Pack Machinery</span>
<div class="gm-zoom" aria-hidden="true"><span>${ui('plus')}</span><span>${ui('zoomout')}</span></div>`;
const mapBlock = () => `<section class="map-sec"><div class="wrap"><div class="map-wrap">
  <div class="map-box">${LIVE
    ? `<iframe title="Global Pack Machinery on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${MAP_Q}&z=16&output=embed"></iframe>`
    : `${gmArt()}${placeCard()}`}</div>
  <div class="map-info"><span class="kick">${ui('pin')}Find us</span><h3>Shivam Industrial Estate, Vasai East</h3>
    <ul class="mi-list"><li>${ui('factory')}<span>${CO.address.map(esc).join(', ')}</span></li><li>${ui('clock')}<span>${esc(CO.hours)}</span></li><li>${ui('phone')}<a href="tel:${esc(CO.phone)}">${esc(PHONE_TXT)}</a></li></ul>
    <div class="mi-acts"><a class="btn btn-pri" href="${DIRECTIONS}" target="_blank" rel="noopener">${ui('nav')} Get directions</a>
    <a class="btn btn-wa" href="${esc(waText('Hi, please share your factory location.'))}" target="_blank" rel="noopener">${waIcon()} Ask for location</a></div>
    ${LIVE ? '' : '<p class="note">Preview: the map here is a drawing. The live website shows the real Google map at the factory pin (19.41293, 72.85207).</p>'}</div>
</div></div></section>`;

/* ---------- enquiry form ---------- */
function formHTML(pid, title, dark) {
  return `<form class="eform${dark ? ' dark' : ''}" novalidate><h3>${esc(title)}</h3>
    <div class="fgrid">
      <label>Your name *<input name="name" autocomplete="name"></label>
      <label>Mobile number *<input name="mobile" inputmode="tel" autocomplete="tel"></label>
      <label>Company<input name="company" autocomplete="organization"></label>
      <label>City<input name="city" autocomplete="address-level2"></label>
      <label class="full">Email<input name="email" type="email" autocomplete="email"></label>
      <label class="full">Machine
        <select name="product"><option value="">Not sure yet, please suggest</option>${C.groups.map(g => `<optgroup label="${esc(g.name)}">${groupProducts(g).map(x => `<option value="${esc(x.id)}"${x.id === pid ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <label class="full">Your requirement<textarea name="msg" rows="3" placeholder="Product to pack, pack size, output per hour"></textarea></label>
    </div>
    <p class="err" aria-live="polite"></p>
    <button class="btn btn-pri wide" type="submit">Send enquiry</button>
    <p class="note">Demo preview: enquiries are saved in this browser only and are not sent anywhere.</p>
  </form>`;
}
document.addEventListener('submit', e => {
  const f = e.target.closest('.eform'); if (!f) return;
  e.preventDefault();
  const d = Object.fromEntries(new FormData(f));
  const err = $('.err', f);
  if (!d.name.trim()) { err.textContent = 'Please enter your name.'; f.name.focus(); return; }
  if ((d.mobile.match(/\d/g) || []).length < 10) { err.textContent = 'Please enter a 10 digit mobile number.'; f.mobile.focus(); return; }
  const prod = P[d.product];
  store('gpm_inquiries', { ...d, productName: prod ? prod.name : '', page: location.hash || '#home', at: new Date().toString() });
  track('inquiry', { product: d.product });
  f.outerHTML = `<div class="eform${f.classList.contains('dark') ? ' dark' : ''}"><div class="done"><span class="tick">${ui('check')}</span><h3>Thank you, ${esc(d.name.trim())}</h3>
    <p>Your enquiry${prod ? ` for <b>${esc(prod.name)}</b>` : ''} is noted in this preview.</p>
    <p class="note">Nothing was sent. On the live site it will reach the Global Pack team and show up in the CRM as a new enquiry.</p></div></div>`;
});
const modal = $('#modal'), mBody = $('#mBody');
let lastFocus = null;
function openEnquiry(pid) {
  lastFocus = document.activeElement;
  mBody.innerHTML = formHTML(pid, pid && P[pid] ? 'Enquire about ' + P[pid].name : 'Send an enquiry');
  $('h3', mBody).id = 'mTitle';
  modal.hidden = false; document.body.style.overflow = 'hidden';
  setTimeout(() => { const i = $('input', mBody); if (i) i.focus(); }, 30);
  track('enquiry_open', { product: pid || '' });
}
function closeEnquiry() { modal.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
document.addEventListener('click', e => {
  const b = e.target.closest('.enq'); if (!b) return;
  e.preventDefault(); closeDrawer(); openEnquiry(b.dataset.product);
});
$('#mClose').addEventListener('click', closeEnquiry);
modal.addEventListener('click', e => { if (e.target === modal) closeEnquiry(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeEnquiry(); });

/* ---------- header: products menu, drawer, search ---------- */
const menu = $('#menu'), dd = $('#dd');
function renderMenu() {
  menu.innerHTML = `<div class="mn"><div class="mn-g">${C.groups.map((g, i) => `<a href="#g-${g.id}" data-g="${g.id}" class="${i ? '' : 'on'}">${gIcon(g.id)}<span>${esc(g.name)}</span>${ui('right', 'chev')}</a>`).join('')}</div><div class="mn-c" id="mnC"></div></div>`;
  showMenuGroup(C.groups[0].id);
  $$('.mn-g a', menu).forEach(a => { a.addEventListener('mouseenter', () => showMenuGroup(a.dataset.g)); a.addEventListener('focus', () => showMenuGroup(a.dataset.g)); });
}
function showMenuGroup(gid) {
  const g = G[gid];
  $$('.mn-g a', menu).forEach(a => a.classList.toggle('on', a.dataset.g === gid));
  $('#mnC').innerHTML = `<div class="mn-h"><b>${esc(g.name)}</b><a href="#g-${g.id}">View all ${ui('arrow')}</a></div><div class="mn-list">${g.categories.map(id => { const c = CAT[id], img = catImg(c); return `<a href="#c-${esc(id)}"><span class="mt">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : gIcon(gid)}</span><span>${esc(c.name)}</span></a>`; }).join('')}</div>`;
}
const drawer = $('#drawer'), burger = $('#burger');
drawer.innerHTML = `<div class="dr-in"><div class="dr-logo">${LOGO}</div><nav aria-label="Mobile">
  <a href="#home">Home</a><a href="#about">About Us</a>
  <details><summary>Products<span class="pm" aria-hidden="true"></span></summary><div class="dr-groups"><a href="#products" class="all">All products</a>${C.groups.map(g => `<details><summary>${gIcon(g.id)}${esc(g.name)}<span class="pm" aria-hidden="true"></span></summary><div>${g.categories.map(id => `<a href="#c-${esc(id)}">${esc(CAT[id].name)}</a>`).join('')}</div></details>`).join('')}</div></details>
  <a href="#industries">Industries</a><a href="#contact">Contact Us</a></nav>
  <div class="dr-cta"><a class="btn btn-blue wide" href="tel:${esc(CO.phone)}">${ui('phone')} Call ${esc(PHONE_TXT)}</a><a class="btn btn-wa wide" href="${WA}" target="_blank" rel="noopener">${waIcon()} WhatsApp</a><button class="btn btn-pri wide enq" type="button" data-product="">Send enquiry</button></div></div>`;
function closeDrawer() { drawer.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('lock'); }
burger.addEventListener('click', () => {
  const open = !drawer.classList.contains('open');
  drawer.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('lock', open);
});
const sBtn = $('#sBtn'), spanel = $('#spanel'), q = $('#q'), sres = $('#sres');
sBtn.addEventListener('click', () => {
  const open = spanel.hidden; spanel.hidden = !open; sBtn.setAttribute('aria-expanded', String(open));
  if (open) { closeDrawer(); setTimeout(() => q.focus(), 20); }
});
const index = [...C.categories.map(c => ({ t: c.name, h: '#c-' + c.id, k: 'Category', img: catImg(c), g: c.group })), ...C.products.map(p => ({ t: p.name, h: '#p-' + p.id, k: CAT[p.category].name, img: p.image, g: CAT[p.category].group }))];
q.addEventListener('input', () => {
  const words = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) { sres.innerHTML = ''; return; }
  const hits = index.filter(x => words.every(w => x.t.toLowerCase().includes(w))).slice(0, 8);
  sres.innerHTML = hits.length ? hits.map(x => `<a href="${esc(x.h)}"><span class="mt">${x.img ? `<img src="${esc(x.img)}" alt="">` : gIcon(x.g)}</span><span><b>${esc(x.t)}</b><small>${esc(x.k)}</small></span></a>`).join('')
    : `<p class="none">No machine found. Try a shorter word, or <button class="lnk enq" type="button" data-product="">send us your requirement</button>.</p>`;
});
document.addEventListener('click', e => {
  if (e.target.closest('#sres a')) { spanel.hidden = true; sBtn.setAttribute('aria-expanded', 'false'); q.value = ''; sres.innerHTML = ''; }
  const tg = e.target.closest('.side-tg');
  if (tg) { const s = tg.closest('.side'); const o = !s.classList.contains('open'); s.classList.toggle('open', o); tg.setAttribute('aria-expanded', String(o)); }
  if (e.target.closest('.side summary a')) e.stopPropagation();
});
document.addEventListener('click', e => {
  const t = e.target.closest('[data-tabs] [role=tab]'); if (!t) return;
  const box = t.closest('[data-tabs]');
  $$('[role=tab]', box).forEach(b => b.setAttribute('aria-selected', String(b === t)));
  $$('[role=tabpanel]', box).forEach((p, i) => { p.hidden = i !== +t.dataset.t; });
});
window.addEventListener('scroll', () => $('#hdr').classList.toggle('scrolled', window.scrollY > 8), { passive: true });

/* ---------- views ---------- */
const V = {};
V.home = () => `
  <section class="hero" id="hero" aria-roledescription="carousel" aria-label="Highlights">
    <span class="blob b1" aria-hidden="true"></span><span class="blob b2" aria-hidden="true"></span>
    <div class="slides">${HERO.map((s, i) => `<div class="slide${i ? '' : ' on'}" aria-hidden="${i ? 'true' : 'false'}" aria-roledescription="slide" aria-label="${i + 1} of ${HERO.length}">
      <div class="wrap hero-in">
        <div class="hero-t">
          <span class="kick">${gIcon(s.g)}${esc(s.kick)}</span>
          <h1><span>${esc(s.l1)}</span> <span class="gtext">${esc(s.l2)}</span></h1>
          <p>${esc(s.text)}</p>
          <div class="ctas"><a class="btn btn-wa" href="${esc(waText(s.wa))}" target="_blank" rel="noopener">${waIcon()} WhatsApp us</a><a class="btn btn-ghost" href="#g-${s.g}">View range ${ui('arrow')}</a></div>
          <div class="hero-mini"><span>${ui('calendar')}<b>${CO.established}</b>Established</span><span>${ui('layers')}<b>${C.products.length}</b>Machine models</span><span>${ui('globe')}<b>${CO.exports.length}</b>Export countries</span></div>
        </div>
        <div class="hero-stage"><span class="ring" aria-hidden="true"></span><img src="${s.img}" alt="${esc(s.kick)} by Global Pack Machinery" ${i ? 'loading="lazy"' : ''}><a class="stage-tag" href="#g-${s.g}">${gIcon(s.g)}<span>${esc(G[s.g].name)}</span>${ui('arrow')}</a></div>
      </div></div>`).join('')}</div>
    <div class="hero-nav wrap"><button type="button" class="hn" data-d="-1" aria-label="Previous slide">${ui('left')}</button><div class="dots">${HERO.map((s, i) => `<button type="button" data-i="${i}" class="${i ? '' : 'on'}" aria-label="Slide ${i + 1}"></button>`).join('')}</div><button type="button" class="hn" data-d="1" aria-label="Next slide">${ui('right')}</button></div>
    <div class="hero-prog"><i></i></div>
  </section>

  <section class="sec who"><div class="wrap who-in">
    <div>${head('Who we are', 'Packaging machines, made in Vasai since ' + CO.established, '', false, 'factory')}
      <p class="lead">Global Pack Machinery is a manufacturer, trader, exporter and supplier of packaging machinery, run by its proprietor ${esc(CO.proprietor)} from Shivam Industrial Estate, Vasai.</p>
      <p>The range covers sealing, shrink wrapping, filling, pouch packing, vacuum packing, strapping, coding and conveyors. Every machine is customised to the client's product and pack size, and checked in our own quality testing unit before it ships.</p>
      <a class="more" href="#about">More about us ${ui('arrow')}</a></div>
    <div class="facts4">
      <div>${ui('calendar')}<b>${CO.established}</b><span>Established</span></div>
      <div>${ui('layers')}<b>${C.groups.length}</b><span>Product lines</span></div>
      <div>${ui('grid')}<b>${C.categories.length}</b><span>Machine categories</span></div>
      <div>${ui('globe')}<b>${CO.exports.length}</b><span>Export countries</span></div>
    </div></div></section>

  <section class="values"><div class="wrap vals">${VALUES.map(([i, t]) => `<div class="val"><span class="vi">${ui(i)}</span><b>${esc(t)}</b></div>`).join('')}</div></section>

  <section class="sec feat"><div class="wrap">${head('Featured products', 'Machines our clients ask for most', '', false, 'sparkle')}
    <div class="fcards">${FEATURED.map(id => P[id]).filter(Boolean).map(p => `<a class="fcard" href="#p-${esc(p.id)}"><span class="fimg"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"></span><span class="fb"><b>${esc(p.name)}</b><span>${esc(p.about || CAT[p.category].name)}</span><em>View details ${ui('arrow')}</em></span></a>`).join('')}</div>
    <div class="center"><a class="btn btn-pri" href="#products">View all products</a></div></div></section>

  ${trust()}

  <section class="sec"><div class="wrap">${head('Our product range', 'Eight product lines, one partner', 'From a counter-top band sealer to a fully automatic filling line.', false, 'layers')}
    <div class="range">${C.groups.map(g => { const p = P[GROUP_PIC[g.id]]; return `<a class="rg" href="#g-${g.id}"><span class="rg-img">${p ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : ''}</span><span class="rg-b"><b>${esc(g.name)}</b><small>${g.categories.length} categories</small></span></a>`; }).join('')}</div></div></section>

  <section class="sec alt"><div class="wrap">${head('Industries we work for', 'Machines for the products you pack', '', false, 'factory')}
    <div class="inds">${INDUSTRIES.map(([i, t]) => `<a class="ind" href="#industries"><span class="ic">${ui(i)}</span><b>${esc(t)}</b></a>`).join('')}</div></div></section>

  <section class="export"><div class="wrap ex-in"><div><span class="kick">${ui('globe')}Exports</span><h2>Shipped across India and abroad</h2></div>
    <div class="ex-list">${CO.exports.map(c => `<span>${ui('globe')}${esc(c)}</span>`).join('')}</div></div></section>

  <section class="sec connect"><div class="wrap con-in">
    <div class="con-l">${head("Let's connect", 'Tell us what you pack', 'Share your product, pack size and output. The team will suggest the right machine.', false, 'chat')}${contactList()}</div>
    ${formHTML('', 'Send an enquiry')}</div></section>`;

V.products = () => banner('Products', [['#home', 'Home'], ['', 'Products']]) +
  `<div class="wrap clay">${sideNav('', '')}<div class="cmain">
    <div class="tbar"><h2>All products</h2></div>
    <p class="intro">Global Pack Machinery builds ${C.groups.length} lines of packaging machines. Choose a line to see its categories and models.</p>
    <div class="tiles">${C.groups.map(g => { const p = P[GROUP_PIC[g.id]]; return `<a class="tile" href="#g-${g.id}"><span class="tile-img">${pic(p, g.id)}</span><span class="tile-cap"><b>${esc(g.name)}<small>${g.categories.length} categories</small></b>${ui('arrow')}</span></a>`; }).join('')}</div></div></div>`;

V.g = gid => {
  const g = G[gid]; if (!g) return V.notfound();
  return banner(g.name, [['#home', 'Home'], ['#products', 'Products'], ['', g.name]]) +
    `<div class="wrap clay">${sideNav('', gid)}<div class="cmain">
    <div class="tbar"><h2>${esc(g.name)}</h2></div><p class="intro">${esc(g.desc)}</p>
    <div class="tiles">${g.categories.map(id => catTile(CAT[id])).join('')}</div></div></div>`;
};

V.c = cid => {
  const c = CAT[cid]; if (!c) return V.notfound();
  const g = G[c.group];
  return banner(c.name, [['#home', 'Home'], ['#products', 'Products'], ['#g-' + g.id, g.name], ['', c.name]]) +
    `<div class="wrap clay">${sideNav(cid, g.id)}<div class="cmain">
    <div class="tbar"><h2>${esc(c.name)}</h2><button class="btn btn-pri sm enq" type="button" data-product="">Enquire</button></div>
    ${c.intro ? `<p class="intro">${esc(c.intro)}</p>` : ''}
    <div class="tiles">${withPhotoFirst(catProducts(c)).map(tile).join('')}</div></div></div>`;
};

const STEPS = [
  ['Share your need', 'Tell us the product, pack size and output on WhatsApp, a call or the form.'],
  ['Get the right model', 'The team suggests the model and options that fit, with a quote.'],
  ['Built and tested', 'Your machine is built at our Vasai works and checked in our quality testing unit.'],
  ['Dispatch and support', 'We dispatch across India and abroad, with repair and maintenance support after.']
];
const OPTS = [
  ['What you pack', ['Liquid', 'Paste or cream', 'Powder or granules', 'Solid items or packets', 'Something else']],
  ['Machines needed', ['1', '2', '3 to 5', 'More than 5']],
  ['When you need it', ['Within a month', 'In 1 to 3 months', 'Just exploring']]
];
const waProduct = (p, picks) => waText(`Hi, I am interested in the ${p.name}.` + (picks.length ? '\n' + picks.join('\n') : '') + '\nPlease share price and details.');
V.p = pid => {
  const p = P[pid]; if (!p) return V.notfound();
  const c = CAT[p.category], g = G[c.group];
  const specs = Object.entries(p.specs || {});
  const models = catProducts(c);
  const rel = withPhotoFirst([...models, ...groupProducts(g)].filter((x, i, a) => x.id !== pid && a.indexOf(x) === i)).slice(0, 4);
  const inds = INDUSTRIES.filter(x => x[3].includes(c.id));
  const pitch = p.about || c.intro || g.desc;
  const faq = [
    ['Can this machine be made for my product and pack size?', 'Yes. Global Pack customises each machine to the client\'s product and specification. Share your product and pack size and the team will suggest the right setup.'],
    ['How do I get the price?', 'The price depends on the model and options you need. Message us on WhatsApp, call ' + PHONE_TXT + ', or send the form, and the team will send a quote.'],
    ['Do you give service after the sale?', 'Yes. Global Pack offers repair and maintenance support for its machines.'],
    ['Do you supply outside Maharashtra and abroad?', 'Yes. Machines go to buyers across India, and are exported to ' + CO.exports.join(', ') + '.']
  ];
  track('product_view', { product: pid });
  return `<section class="page-band"><div class="wrap"><nav class="crumb" aria-label="Breadcrumb"><a href="#home">Home</a><i>/</i><a href="#products">Products</a><i>/</i><a href="#g-${g.id}">${esc(g.name)}</a><i>/</i><a href="#c-${esc(c.id)}">${esc(c.name)}</a><i>/</i><span>${esc(p.name)}</span></nav></div></section>
  <section class="wrap product-hero">
    <div class="gallery"><div class="g-main"><span class="pd-tag">${gIcon(g.id)}${esc(g.name)}</span>${pic(p, g.id)}</div>
      ${models.length > 1 ? `<div class="g-models"><small>Models in this range</small><div>${models.slice(0, 6).map(m => `<a href="#p-${esc(m.id)}" class="${m.id === pid ? 'on' : ''}" title="${esc(m.name)}">${m.image ? `<img src="${esc(m.image)}" alt="${esc(m.name)}" loading="lazy">` : gIcon(g.id)}</a>`).join('')}</div></div>` : ''}</div>
    <div class="buy">
      <a class="eyebrow" href="#c-${esc(c.id)}">${esc(c.name)}</a>
      <h1>${esc(p.name)}</h1>
      <p class="pitch">${esc(pitch)}</p>
      ${c.intro && c.intro !== pitch ? `<p class="desc">${esc(c.intro)}</p>` : ''}
      <div class="price-box"><div><b>Price on request</b><span>Quoted for your product and pack size</span></div><span class="pb-ic">${ui('chat')}</span></div>
      <div class="opt-grid" data-product="${esc(p.id)}">
        <label>Model<select data-k="Model">${models.map(m => `<option${m.id === pid ? ' selected' : ''}>${esc(m.name)}</option>`).join('')}</select></label>
        ${OPTS.map(([k, list]) => `<label>${esc(k)}<select data-k="${esc(k)}"><option value="">Choose</option>${list.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>`).join('')}
      </div>
      <div class="buy-acts"><a class="btn btn-hero-wa wa-build" href="${esc(waProduct(p, []))}" target="_blank" rel="noopener">${waIcon()} WhatsApp for price</a><button class="btn btn-ghost enq" type="button" data-product="${esc(p.id)}">${ui('send')} Get a quote</button></div>
      <div class="badge-row"><span>${ui('tune')}Customised</span><span>${ui('shield')}Quality tested</span><span>${ui('wrench')}Repair support</span><span>${ui('globe')}Exported</span></div>
    </div>
  </section>

  <section class="psec paper"><div class="wrap">${head('Key specifications', 'Built for steady, everyday output', '', false, 'tune')}
    ${specs.length ? `<div class="feature-grid">${specs.map(([k, v]) => `<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('')}</div>`
      : `<div class="ask"><span class="ask-ic">${ui('chat')}</span><p>Full specifications for this model are shared on request, matched to your product.</p><button class="btn btn-line enq" type="button" data-product="${esc(p.id)}">Ask for specifications</button></div>`}
  </div></section>

  ${inds.length ? `<section class="psec"><div class="wrap">${head('Where it fits', 'Industries this machine suits', '', false, 'factory')}
    <div class="use-list">${inds.map(([i, t, d]) => `<div><span class="ic">${ui(i)}</span><b>${esc(t)}</b><p>${esc(d)}</p></div>`).join('')}</div></div></section>` : ''}

  <section class="psec paper"><div class="wrap">${head('How to order', 'From first message to dispatch', '', false, 'truck')}
    <ol class="steps">${STEPS.map(([t, d], i) => `<li><span class="num">0${i + 1}</span><b>${esc(t)}</b><p>${esc(d)}</p></li>`).join('')}</ol></div></section>

  <section class="psec"><div class="wrap faq-wrap">${head('Questions', 'Common questions', '', false, 'chat')}
    <div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>

  ${rel.length ? `<section class="psec paper rel"><div class="wrap">${head('Related products', 'You may also need', '', false, 'layers')}<div class="tiles four">${rel.map(tile).join('')}</div></div></section>` : ''}

  <section class="cta-band"><div class="wrap cta-in"><div><h2>Ready to pack faster?</h2><p>Tell us what you pack and we will suggest the right machine.</p></div>
    <div class="cta-acts"><a class="btn btn-hero-wa" href="${esc(waProduct(p, []))}" target="_blank" rel="noopener">${waIcon()} WhatsApp us</a><a class="btn btn-ghost-d" href="tel:${esc(CO.phone)}">${ui('phone')} ${esc(PHONE_TXT)}</a></div></div></section>

  <div class="mbar"><div><small>Price on request</small><b>${esc(p.name)}</b></div><a class="btn btn-hero-wa wa-build" href="${esc(waProduct(p, []))}" target="_blank" rel="noopener">${waIcon()} WhatsApp</a></div>`;
};
document.addEventListener('change', e => {
  const sel = e.target.closest('.opt-grid select'); if (!sel) return;
  const grid = sel.closest('.opt-grid'), p = P[grid.dataset.product];
  const picks = $$('select', grid).filter(x => x.value).map(x => x.dataset.k + ': ' + x.value);
  const href = waProduct(p, picks);
  $$('.wa-build').forEach(a => { a.href = href; });
  track('product_options', { product: p.id });
});

V.industries = () => banner('Industries', [['#home', 'Home'], ['', 'Industries']]) +
  `<section class="sec"><div class="wrap">${head('Industries we work for', 'Machines matched to what you pack', 'Pick your industry to see the machine categories that fit it.', false, 'factory')}
  <div class="ilist">${INDUSTRIES.map(([i, t, d, cats]) => `<div class="irow"><div class="ir-h"><span class="ic">${ui(i)}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></div>
    <div class="ir-cats">${cats.filter(id => CAT[id]).map(id => `<a href="#c-${esc(id)}">${esc(CAT[id].name)}${ui('arrow')}</a>`).join('')}</div></div>`).join('')}</div></div></section>`;

V.about = () => {
  const facts = [['Nature of business', CO.business], ['Established', CO.established], ['Proprietor', CO.proprietor], ['Legal status', CO.legal], ['Employees', CO.employees], ['GST number', CO.gst], ['IEC code', CO.iec], ['Udyam registration', CO.udyam], ['Export markets', CO.exports.join(', ')]];
  return banner('About Us', [['#home', 'Home'], ['', 'About Us']]) +
  `<section class="sec"><div class="wrap ab">
    <div>${head('Company profile', 'Packaging machines, built and tested in Vasai', '', false, 'factory')}
      <ul class="ticks"><li>${ui('check')}${esc(CO.business)} of packaging machinery</li><li>${ui('check')}Established in ${CO.established} at Vasai, Maharashtra</li><li>${ui('check')}${C.groups.length} product lines, ${C.categories.length} machine categories</li><li>${ui('check')}In-house quality testing unit</li><li>${ui('check')}Exports to ${esc(CO.exports.join(', '))}</li></ul>
      <p>Global Pack Machinery (GPM) is run by its proprietor, ${esc(CO.proprietor)}, from its works at Shivam Industrial Estate, Vasai. The range covers band sealers, shrink wrapping and L sealers, liquid, paste and tube filling, pouch packing and form fill seal, vacuum packing, box strapping, labelling and coding, and conveyors.</p>
      <p>Machines are customised to each client's product and specification. A team of engineers, technicians and quality control staff builds and checks every machine, with a customer-first approach, transparent dealing and on-time delivery.</p>
    </div>
    <div class="ab-r"><div class="ab-pics">${['nitrogen-band-sealer-machine', 'automatic-tube-filling-machine', 'semi-automatic-cup-sealing-machine', 'automatic-pouch-packaging-machine'].map(id => `<span><img src="${esc(P[id].image)}" alt="${esc(P[id].name)}" loading="lazy"></span>`).join('')}</div>
      <table class="spec"><caption>Company facts</caption><tbody>${facts.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>
  </div></section>
  <section class="values"><div class="wrap vals">${VALUES.map(([i, t]) => `<div class="val"><span class="vi">${ui(i)}</span><b>${esc(t)}</b></div>`).join('')}</div></section>
  ${trust()}
  <section class="sec alt"><div class="wrap center">${head('Company video', 'See the factory and machines', '', false, 'play')}<a class="btn btn-blue" href="${esc(CO.video)}" target="_blank" rel="noopener">${ui('play')} Watch on the current website</a></div></section>`;
};

V.contact = () => banner('Contact Us', [['#home', 'Home'], ['', 'Contact Us']]) +
  `<section class="sec"><div class="wrap con-in">
    <div class="con-l">${head('Get in touch', 'Global Pack Machinery', 'Visit the factory in Vasai, call us, or send your requirement.', false, 'chat')}${contactList()}</div>
    ${formHTML('', 'Send your requirement')}</div></section>
  ${mapBlock()}`;

V.notfound = () => `<div class="wrap empty"><h2>Page not found</h2><p>This page does not exist in the preview.</p><a class="btn btn-blue" href="#home">Go to home</a></div>`;

/* ---------- footer ---------- */
$('#foot').innerHTML = `<div class="wrap ft">
  <div class="ft-about"><a class="logo light" href="#home" aria-label="Global Pack Machinery home">${LOGO}</a>
    <p>Manufacturer, trader, exporter and supplier of packaging machinery since ${CO.established}, Vasai, Maharashtra.</p></div>
  <div><h4>Products</h4><ul class="two">${C.groups.map(g => `<li><a href="#g-${g.id}">${esc(g.name)}</a></li>`).join('')}</ul></div>
  <div><h4>Company</h4><ul><li><a href="#about">About us</a></li><li><a href="#industries">Industries</a></li><li><a href="#contact">Contact us</a></li></ul></div>
  <div><h4>Contact</h4><p>${CO.address.map(esc).join('<br>')}</p><p><a href="tel:${esc(CO.phone)}">${esc(PHONE_TXT)}</a><br><a href="mailto:${esc(CO.email)}">${esc(CO.email)}</a><br>${esc(CO.hours)}</p>
    <div class="social"><a href="${WA}" target="_blank" rel="noopener" aria-label="WhatsApp">${waIcon()}</a><a href="${IG}" target="_blank" rel="noopener" aria-label="Instagram">${ui('insta')}</a><a href="mailto:${esc(CO.email)}" aria-label="Email">${ui('mail')}</a></div></div>
</div><a class="wa-float" href="${WA}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${waIcon()}<span>WhatsApp us</span></a><div class="fbot"><div class="wrap"><span>&copy; ${new Date().getFullYear()} Global Pack Machinery. All rights reserved.</span><span>Website preview</span></div></div>`;

/* ---------- hero slider: slides scroll sideways ---------- */
let timer = null;
function startSlider() {
  clearInterval(timer);
  const hero = $('#hero'); if (!hero || !hero.querySelectorAll) return;
  const track_ = $('.slides', hero), slides = $$('.slide', hero), dots = $$('.dots button', hero), bar = $('.hero-prog i', hero);
  if (!slides.length) return;
  const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = 0;
  const runBar = () => { if (!bar) return; bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run'); };
  const show = i => {
    cur = (i + slides.length) % slides.length;
    track_.style.transform = `translateX(-${cur * 100}%)`;
    slides.forEach((s, k) => { s.classList.toggle('on', k === cur); s.setAttribute('aria-hidden', k === cur ? 'false' : 'true'); });
    dots.forEach((d, k) => d.classList.toggle('on', k === cur));
    runBar();
  };
  const play = () => { clearInterval(timer); if (still) return; timer = setInterval(() => show(cur + 1), 6000); runBar(); };
  const pause = () => { clearInterval(timer); if (bar) bar.classList.remove('run'); };
  dots.forEach(d => d.addEventListener('click', () => { show(+d.dataset.i); play(); }));
  $$('.hn', hero).forEach(b => b.addEventListener('click', () => { show(cur + +b.dataset.d); play(); }));
  hero.addEventListener('mouseenter', pause);
  hero.addEventListener('mouseleave', play);
  hero.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { show(cur + 1); play(); } if (e.key === 'ArrowLeft') { show(cur - 1); play(); } });
  let x0 = null;
  hero.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { show(cur + (dx < 0 ? 1 : -1)); play(); } x0 = null; });
  play();
}

/* ---------- router ---------- */
const main = $('#main');
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'home';
  let html, nav = h;
  if (V[h] && !['g', 'c', 'p'].includes(h)) html = V[h]();
  else if (/^g-/.test(h)) { html = V.g(h.slice(2)); nav = 'products'; }
  else if (/^c-/.test(h)) { html = V.c(h.slice(2)); nav = 'products'; }
  else if (/^p-/.test(h)) { html = V.p(h.slice(2)); nav = 'products'; }
  else html = V.notfound();
  main.innerHTML = `<div class="fade">${html}</div>`;
  document.body.classList.toggle('has-mbar', !!$('.mbar', main));
  $$('.nav [data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === nav));
  closeDrawer();
  spanel.hidden = true; sBtn.setAttribute('aria-expanded', 'false');
  dd.classList.add('shut'); setTimeout(() => dd.classList.remove('shut'), 300);
  window.scrollTo(0, 0);
  const names = { home: '', products: 'Products', about: 'About Us', contact: 'Contact Us', industries: 'Industries' };
  const t = h in names ? names[h] : (/^p-/.test(h) && P[h.slice(2)] ? P[h.slice(2)].name : /^c-/.test(h) && CAT[h.slice(2)] ? CAT[h.slice(2)].name : /^g-/.test(h) && G[h.slice(2)] ? G[h.slice(2)].name : '');
  document.title = (t ? t + ' | ' : '') + 'Global Pack Machinery';
  track('page_view', { page: h });
  startSlider();
}
$('.hdr .logo').innerHTML = LOGO;
renderMenu();
window.addEventListener('hashchange', route);
route();
}
