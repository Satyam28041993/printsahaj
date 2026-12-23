{
/* Global Pack Machinery website, v6: light gradient theme in the logo's blue and red.
   Content comes from data/catalogue.js (the client's website.xlsx list). No prices are shown. */
const C = window.CATALOGUE, CO = window.COMPANY;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const CAT = Object.fromEntries(C.categories.map(c => [c.id, c]));
const P = Object.fromEntries(C.products.map(p => [p.id, p]));
const catProducts = c => c.products.map(id => P[id]).filter(Boolean);
const catImg = c => (catProducts(c).find(p => p.image && !p.ai) || catProducts(c).find(p => p.image) || {}).image;
const photoFirst = list => [...list].sort((a, b) => (b.image ? 1 : 0) - (a.image ? 1 : 0));
const FEAT_CATS = C.categories.filter(c => c.featured);
const PHONE_TXT = CO.phoneText;
const TEL = 'tel:' + CO.phone;
const WA = 'https://wa.me/' + CO.whatsapp;
const IG = 'https://www.instagram.com/' + CO.instagram + '/';
const waText = t => WA + '?text=' + encodeURIComponent(t);
const waFor = name => waText(`Hi, I am interested in the ${name}. Please share price and details.`);
const MAP_Q = CO.lat + ',' + CO.lng;
const DIRECTIONS = 'https://www.google.com/maps/dir/?api=1&destination=' + MAP_Q;
const LARGER = 'https://www.google.com/maps/search/?api=1&query=' + MAP_Q;
/* The Claude preview cannot load Google Maps; the live site can. */
const LIVE = !/claude|anthropic|localhost|^$/.test(location.hostname);
const BASE = 'https://printsahaj.com/demo/global-pack/';

/* ---------- icons ---------- */
const I = (d, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const UI = {
  sealing:'<rect x="3" y="9" width="18" height="6" rx="1.5"/><path d="M7 9V5M12 9V5M17 9V5M3 19h18"/>',
  shrink:'<path d="M3 18V10a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8"/><path d="M2 18h20M8 13h8"/>',
  filling:'<path d="M12 2v5M9 7h6"/><rect x="8" y="11" width="8" height="10" rx="1.5"/><path d="M10 11V9h4v2"/>',
  pouch:'<path d="M6 3h12l-1 4v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7z"/><path d="M7 7h10"/>',
  vacuum:'<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M12 13V3M9 6l3-3 3 3"/>',
  strapping:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10M7.5 5l9 4"/>',
  coding:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 9h10M7 13h6M8 21h8"/>',
  conveyor:'<rect x="2" y="8" width="20" height="5" rx="2.5"/><circle cx="6" cy="10.5" r="1"/><circle cx="18" cy="10.5" r="1"/><path d="M6 13v7M18 13v7M9 4h5v4H9z"/>',
  cup:'<path d="M6 8h12l-1.5 13h-9z"/><path d="M5 8h14M9 8l1-5h4"/>',
  phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  left:'<path d="M15 6l-6 6 6 6"/>',
  right:'<path d="M9 6l6 6-6 6"/>',
  down:'<path d="M6 9l6 6 6-6"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>',
  tune:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  wrench:'<path d="M14.5 5.5a4 4 0 0 0 4.9 4.9L21 12l-9 9-3-3 9-9-1.6-1.6a4 4 0 0 1-1.9-1.9z"/><path d="M3 21l3-3"/>',
  hand:'<path d="M3 12l4-4 4 2 3-3 4 1 3 4-5 5-3-1-3 3z"/><path d="M8 15l2 2"/>',
  factory:'<path d="M3 21V10l5 3V10l5 3V10l5 3V4h3v17z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
  food:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',
  grain:'<path d="M12 21V9"/><path d="M12 9c-3 0-5-2-5-5 3 0 5 2 5 5zM12 9c3 0 5-2 5-5-3 0-5 2-5 5zM12 15c-3 0-5-2-5-5 3 0 5 2 5 5zM12 15c3 0 5-2 5-5-3 0-5 2-5 5z"/>',
  pill:'<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M9.5 8.5l5 7"/>',
  flask:'<path d="M9 3h6M10 3v6L4.5 18a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/>',
  box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  nav:'<path d="M21 3L3 10.5l7.5 3 3 7.5z"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  insta:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>',
  camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  store:'<path d="M4 9l1.5-5h13L20 9M4 9h16v11H4zM4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9"/><path d="M9.5 20v-5h5v5"/>',
  map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  ruler:'<path d="M3 15L15 3l6 6L9 21z"/><path d="M7 11l2 2M10 8l3 3M13 5l2 2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  file:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
  zoom:'<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21M11 8v6M8 11h6"/>'
};
const ui = (k, cls = '') => I(UI[k] || UI.grid, cls);
const waIcon = (cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3z"/></svg>`;
/* The logo file sent by the client's designer (Dec 2026), white background removed. */
const LOGO = `<img class="gpm-logo" src="assets/img/logo/global-pack-logo-v2.webp" alt="" width="900" height="158">`;

/* ---------- picks (all from the client's own catalogue and listings) ---------- */
/* Banner: the client's own machine photos (23 Dec 2026). Only the background is removed, the machines are not redrawn or retouched. */
const SLIDES = [
  { img:'assets/img/hero/band-sealer.webp', type:'Band Sealing.', w:1365, h:1400 },
  { img:'assets/img/hero/shrink-wrapping.webp', type:'Shrink Wrapping.', w:1322, h:1053 },
  { img:'assets/img/hero/pouch-packing.webp', type:'Pouch Packing.', w:727, h:633 },
  { img:'assets/img/hero/flow-wrap.webp', type:'Flow Wrapping.', w:1154, h:837 }
];
const HOME_CATS = ['automatic-pouch-packaging-machine', 'continuous-band-sealer-machine', 'shrink-wrapping-machine', 'liquid-filling-machine', 'vacuum-packaging-machine', 'cup-sealing-machine', 'box-strapping-machine', 'batch-coding-machine'];
const FEATURED = ['vertical-band-sealer-machine', 'automatic-l-sealer-with-shrink-tunnel-machine', 'automatic-liquid-filling-machine', 'vffs-cup-filler-machine', 'vacuum-packaging-machine', 'automatic-cup-sealing-machine', 'semi-automatic-bottle-labelling-machine', 'hand-coder-machine'];
const WHY = [
  ['tune', 'Built to your specification', 'Each machine is set up for your product, pack size and output.'],
  ['wrench', 'Repair and maintenance support', 'Help with servicing and repairs after your machine is installed.'],
  ['hand', 'Transparent dealing', 'Clear quotes and straight answers on a call or on WhatsApp.'],
  ['factory', 'Made in Vasai since ' + CO.established, 'Built at our works in Shivam Industrial Estate, Vasai East.']
];
const INDUSTRIES = [
  ['food', 'Food and snacks', 'Pouch packing, band sealing, vacuum packing and tray sealing.', ['automatic-pouch-packaging-machine', 'continuous-band-sealer-machine', 'vacuum-packaging-machine', 'tray-sealer-machine']],
  ['grain', 'Spices and powders', 'Auger fillers, pouch packers and batch coders for dry products.', ['powder-filling-machine', 'automatic-pouch-packaging-machine', 'batch-coding-machine']],
  ['pill', 'Pharma and cosmetics', 'Tube sealing, paste filling, labelling and induction sealing.', ['tube-sealing-machine', 'paste-filling-machine', 'labelling-machine', 'induction-sealer-machine']],
  ['flask', 'Chemicals and lubricants', 'Liquid, drum and grease filling, capping and induction sealing.', ['liquid-filling-machine', 'paste-filling-machine', 'bottle-capping-machine', 'induction-sealer-machine']],
  ['cup', 'Dairy and beverages', 'Cup sealing, liquid filling, tray sealing and capping.', ['cup-sealing-machine', 'liquid-filling-machine', 'tray-sealer-machine', 'bottle-capping-machine']],
  ['box', 'Warehousing and logistics', 'Box strapping, pallet wrapping, shrink wrapping and conveyors.', ['box-strapping-machine', 'pallet-wrapping-machine', 'shrink-wrapping-machine', 'online-conveyor']]
];

/* ---------- saved in this browser only (later: send to the CRM) ---------- */
function store(key, item, cap = 200) {
  try { const a = JSON.parse(localStorage.getItem(key) || '[]'); a.push(item); localStorage.setItem(key, JSON.stringify(a.slice(-cap))); } catch (e) {}
}
function track(type, data = {}) { store('gpm_events', { type, ...data, at: new Date().toString() }); }
window.GPM = { track, data: C };

/* ---------- small building blocks ---------- */
const ph = (icon, big) => `<span class="ph${big ? ' big' : ''}">${ui(icon)}<small>${ui('camera')}Photo coming soon</small></span>`;
const pic = (p, cls = '') => p.image
  ? `<img class="${cls}" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" width="640" height="480">`
  : ph(CAT[p.category].icon);
const head = (kick, title, sub, cls = '') => `<div class="shead ${cls}"><span class="kick">${esc(kick)}</span><h2>${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div>`;
const card = p => `<article class="pcard"><a class="pc-img" href="#p-${esc(p.id)}" tabindex="-1" aria-hidden="true">${pic(p)}</a>
  <div class="pc-b"><small>${esc(CAT[p.category].name)}</small><h3><a href="#p-${esc(p.id)}">${esc(p.name)}</a></h3>
  <div class="pc-acts"><a class="btn btn-line sm" href="#p-${esc(p.id)}">View details</a><a class="btn btn-wa sm icon-only" href="${esc(waFor(p.name))}" target="_blank" rel="noopener" aria-label="WhatsApp about ${esc(p.name)}">${waIcon()}</a></div></div></article>`;
const catCard = c => { const img = catImg(c); return `<a class="ccard" href="#c-${esc(c.id)}"><span class="cc-img">${img ? `<img src="${esc(img)}" alt="" loading="lazy" width="640" height="480">` : `<span class="ph sm">${ui(c.icon)}</span>`}</span>
  <span class="cc-b"><b>${esc(c.name)}</b><small>${c.products.length} machine${c.products.length > 1 ? 's' : ''}</small></span>${ui('arrow', 'cc-ar')}</a>`; };
/* Featured machines: one spotlight card and three compact rows (Dec 2026) */
const FEAT_KEYS = {
  'vertical-band-sealer-machine': ['Capacity', 'Sealing Speed', 'Sealing Width'],
  'automatic-l-sealer-with-shrink-tunnel-machine': ['Sealing Length', 'Conveyor Speed'],
  'automatic-liquid-filling-machine': ['Filling Speed', 'Filling Range'],
  'vffs-cup-filler-machine': ['Hopper Capacity', 'Film Width']
};
const featSpecs = (p, n) => {
  const s = p.specs || {}, keys = (FEAT_KEYS[p.id] || Object.keys(s)).filter(k => k !== 'Model' && s[k]);
  return keys.slice(0, n).map(k => [k.replace(/^No\. of /, ''), s[k]]);
};
const firstLine = t => (t || '').split(/(?<=\.)\s/)[0];
function featured() {
  const list = FEATURED.map(id => P[id]).filter(Boolean).slice(0, 4);
  if (!list.length) return '';
  const [m, ...rest] = list, model = (m.specs || {}).Model;
  const main = `<article class="fm-main">
      <a class="fm-media" href="#p-${esc(m.id)}" tabindex="-1" aria-hidden="true"><span class="fm-badge">Best seller</span>${pic(m)}${model ? `<span class="fm-model">Model <b>${esc(model)}</b></span>` : ''}</a>
      <div class="fm-body">
        <small class="fm-cat">${esc(CAT[m.category].name)}</small>
        <h3><a href="#p-${esc(m.id)}">${esc(m.name)}</a></h3>
        ${m.about ? `<p>${esc(firstLine(m.about))}</p>` : ''}
        <dl class="fm-specs">${featSpecs(m, 3).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        <div class="fm-acts"><button class="btn fm-quote enq" type="button" data-product="${esc(m.id)}">Get a Quote ${ui('arrow')}</button><a class="btn btn-line" href="#p-${esc(m.id)}">View details</a><a class="btn btn-wa icon-only" href="${esc(waFor(m.name))}" target="_blank" rel="noopener" aria-label="WhatsApp about ${esc(m.name)}">${waIcon()}</a></div>
      </div></article>`;
  const rows = rest.map((p, i) => `<a class="fm-row" href="#p-${esc(p.id)}">
      <span class="fm-thumb">${pic(p)}</span>
      <span class="fm-info"><small><i>0${i + 2}</i>${esc(CAT[p.category].name)}</small><b>${esc(p.name)}</b>
        <span class="fm-chips">${featSpecs(p, 2).map(([k, v]) => `<span><em>${esc(k)}</em> ${esc(v)}</span>`).join('')}</span></span>
      <span class="fm-go" aria-hidden="true">${ui('arrow')}</span></a>`).join('');
  return `<section class="sec fm-sec"><div class="wrap">
    <div class="fm-head"><div><span class="fm-kick">Featured machines</span><h2>Machines buyers ask for most</h2></div>
      <a class="fm-all" href="#products">View all ${C.products.length} machines ${ui('arrow')}</a></div>
    <div class="fm-grid">${main}<div class="fm-side">${rows}</div></div>
  </div></section>`;
}
const crumbs = list => `<nav class="crumb" aria-label="Breadcrumb">${list.map(([h, t]) => h ? `<a href="${h}">${esc(t)}</a>${ui('right')}` : `<span aria-current="page">${esc(t)}</span>`).join('')}</nav>`;
const pageHead = (title, sub, list) => `<section class="phead"><div class="wrap">${crumbs(list)}<h1>${esc(title)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div></section>`;
const sideNav = active => `<aside class="side" aria-label="Product categories"><h4>${ui('grid')}Product categories</h4>
  <a href="#products" class="${active === 'all' ? 'on' : ''}">All machines<span>${C.products.length}</span></a>
  ${C.categories.map(c => `<a href="#c-${esc(c.id)}" class="${active === c.id ? 'on' : ''}">${esc(c.name)}<span>${c.products.length}</span></a>`).join('')}
  <div class="side-cta"><b>Not sure which machine?</b><p>Tell us what you pack and the team will suggest one.</p><a class="btn btn-wa sm wide" href="${esc(waText('Hi, please help me choose a packaging machine.'))}" target="_blank" rel="noopener">${waIcon()} WhatsApp us</a></div></aside>`;
const chips = active => `<div class="chips" role="navigation" aria-label="Product categories"><a href="#products" class="${active === 'all' ? 'on' : ''}">All</a>${C.categories.map(c => `<a href="#c-${esc(c.id)}" class="${active === c.id ? 'on' : ''}">${esc(c.name.replace(/ Machine$/, ''))}</a>`).join('')}</div>`;
const starRow = score => `<span class="stars5" style="--w:${(parseFloat(score) / 5 * 100).toFixed(0)}%" aria-label="${esc(score)} out of 5"><i>${'&#9733;'.repeat(5)}</i><i>${'&#9733;'.repeat(5)}</i></span>`;
const [gR, iR] = CO.ratings;

const contactList = () => `<ul class="clist">
  <li><span class="ci">${ui('mail')}</span><span><b>Email</b><a href="mailto:${esc(CO.email)}">${esc(CO.email)}</a></span></li>
  <li><span class="ci">${ui('pin')}</span><span><b>Factory and office</b>${CO.address.map(esc).join(', ')}<a href="${DIRECTIONS}" target="_blank" rel="noopener" class="sub">Get directions</a></span></li>
  <li><span class="ci">${ui('clock')}</span><span><b>Working hours</b>${esc(CO.hours)}</span></li></ul>`;

/* Preview only: a drawn map in Google Maps colours. The live site loads the real Google map. */
const gmArt = () => `<svg class="gm-art" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="800" height="520" fill="#f2efe9"/><path d="M0 360 C120 330 180 420 300 400 S520 300 800 340 V520 H0z" fill="#e3eedd"/><path d="M560 0 C600 80 700 120 800 110 V0z" fill="#aadaff"/>
  <g fill="#e8e6e0"><rect x="70" y="60" width="120" height="80" rx="4"/><rect x="230" y="40" width="90" height="110" rx="4"/><rect x="470" y="150" width="110" height="70" rx="4"/><rect x="610" y="190" width="120" height="90" rx="4"/><rect x="90" y="220" width="140" height="70" rx="4"/></g>
  <g fill="none" stroke="#fff" stroke-linecap="round"><path d="M0 190 H800" stroke-width="14"/><path d="M380 0 V520" stroke-width="12"/><path d="M0 440 C200 420 300 470 800 430" stroke-width="10"/><path d="M200 0 C220 160 160 320 210 520" stroke-width="8"/><path d="M380 300 H800" stroke-width="8"/></g>
  <path d="M0 110 C240 140 480 70 800 90" fill="none" stroke="#fde293" stroke-width="16" stroke-linecap="round"/></svg>
  <span class="gm-pin" aria-hidden="true"><i></i></span><span class="gm-label">Global Pack Machinery</span>
  <a class="gm-card" href="${LARGER}" target="_blank" rel="noopener"><b>Global Pack Machinery</b><span>Shivam Industrial Estate, Vasai East</span><em>View larger map</em></a>`;
const mapBox = () => `<div class="map-box">${LIVE
  ? `<iframe title="Global Pack Machinery on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${MAP_Q}&z=16&output=embed"></iframe>`
  : gmArt()}</div>`;

/* ---------- enquiry form: opens WhatsApp with the details filled in, the visitor presses send there ---------- */
function formHTML(pid, title) {
  return `<form class="eform" novalidate><h3>${esc(title)}</h3>
    <div class="fgrid">
      <label>Your name *<input name="name" autocomplete="name" required></label>
      <label>Mobile number *<input name="mobile" type="tel" inputmode="tel" autocomplete="tel" required></label>
      <label>Company<input name="company" autocomplete="organization"></label>
      <label>City<input name="city" autocomplete="address-level2"></label>
      <label class="full">Machine
        <select name="product"><option value="">Not sure yet, please suggest</option>${C.categories.map(c => `<optgroup label="${esc(c.name)}">${catProducts(c).map(x => `<option value="${esc(x.id)}"${x.id === pid ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <label class="full">Your requirement<textarea name="msg" rows="3" placeholder="Product to pack, pack size, output per hour"></textarea></label>
      <label class="hp" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label>
    </div>
    <p class="err" aria-live="polite"></p>
    <button class="btn btn-pri wide" type="submit">${ui('send')} Send enquiry</button>
    <p class="note">WhatsApp opens with your details filled in. Press send there to reach our team.</p>
  </form>`;
}
document.addEventListener('submit', e => {
  const f = e.target.closest('.eform'); if (!f) return;
  e.preventDefault();
  const d = Object.fromEntries(new FormData(f));
  const err = $('.err', f);
  if (d.website) return; /* spam trap */
  if (!d.name.trim()) { err.textContent = 'Please enter your name.'; f.name.focus(); return; }
  if ((d.mobile.match(/\d/g) || []).length < 10) { err.textContent = 'Please enter a 10 digit mobile number.'; f.mobile.focus(); return; }
  const prod = P[d.product];
  delete d.website;
  store('gpm_inquiries', { ...d, productName: prod ? prod.name : '', page: location.hash || '#home', at: new Date().toString() });
  track('inquiry', { product: d.product });
  const lines = [['Name', d.name], ['Mobile', d.mobile], ['Company', d.company], ['City', d.city], ['Machine', prod ? prod.name : 'Not sure yet, please suggest'], ['Requirement', d.msg]]
    .filter(([, v]) => v && v.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
  const link = waText(`Hi, I would like a quote.\n${lines.join('\n')}`);
  window.open(link, '_blank', 'noopener');
  f.outerHTML = `<div class="eform"><div class="done"><span class="tick">${ui('check')}</span><h3>One last step, ${esc(d.name.trim())}</h3>
    <p>Press send in WhatsApp and your enquiry${prod ? ` for <b>${esc(prod.name)}</b>` : ''} reaches our team.</p>
    <a class="btn btn-wa" href="${esc(link)}" target="_blank" rel="noopener">${waIcon()} Open WhatsApp again</a>
    <p class="note">No WhatsApp? Call us on <a href="${TEL}">${esc(PHONE_TXT)}</a>.</p></div></div>`;
});
const modal = $('#modal'), mBody = $('#mBody');
let lastFocus = null;
function openEnquiry(pid) {
  lastFocus = document.activeElement;
  mBody.innerHTML = formHTML(pid, pid && P[pid] ? 'Get a quote: ' + P[pid].name : 'Get a quote');
  $('h3', mBody).id = 'mTitle';
  modal.hidden = false; document.body.classList.add('lock');
  setTimeout(() => { const i = $('input', mBody); if (i) i.focus(); }, 30);
  track('enquiry_open', { product: pid || '' });
}
function closeEnquiry() { modal.hidden = true; document.body.classList.remove('lock'); if (lastFocus) lastFocus.focus(); }
document.addEventListener('click', e => {
  const b = e.target.closest('.enq'); if (!b) return;
  e.preventDefault(); closeDrawer(); openEnquiry(b.dataset.product || '');
});
$('#mClose').addEventListener('click', closeEnquiry);
modal.addEventListener('click', e => { if (e.target === modal) closeEnquiry(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!modal.hidden) closeEnquiry(); closeDrawer(); hideResults(); } });

/* ---------- header ---------- */
$('#hdrCall').href = TEL; $('#hdrWa').href = WA;
$('#mCall').href = TEL; $('#mWa').href = WA;
const cols = 4, per = Math.ceil(C.categories.length / cols);
$('#menu').innerHTML = `<div class="wrap mega"><div class="mg-cols">${[...Array(cols)].map((_, k) => `<div>${C.categories.slice(k * per, k * per + per).map(c => `<a href="#c-${esc(c.id)}"><span class="mi">${ui(c.icon)}</span><span>${esc(c.name)}<small>${c.products.length} machines</small></span></a>`).join('')}</div>`).join('')}</div>
  <div class="mg-side"><b>Need help choosing?</b><p>Share your product and pack size. The team will suggest the right machine.</p>
  <a class="btn btn-blue sm" href="#products">View all ${C.products.length} machines</a><a class="btn btn-wa sm" href="${esc(waText('Hi, please help me choose a packaging machine.'))}" target="_blank" rel="noopener">${waIcon()} WhatsApp</a></div></div>`;
const dd = $('#dd'), ddBtn = $('#ddBtn');
const setDD = open => { dd.classList.toggle('open', open); ddBtn.setAttribute('aria-expanded', String(open)); };
ddBtn.addEventListener('click', e => { e.preventDefault(); setDD(!dd.classList.contains('open')); });
dd.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches) setDD(true); });
dd.addEventListener('mouseleave', () => setDD(false));
document.addEventListener('click', e => { if (!e.target.closest('#dd')) setDD(false); if (e.target.closest('#menu a')) setDD(false); });

const drawer = $('#drawer'), burger = $('#burger');
drawer.innerHTML = `<div class="dr-in"><div class="dr-top">${LOGO}<button class="icon-btn" type="button" id="drClose" aria-label="Close menu">${ui('close')}</button></div>
  <nav aria-label="Mobile"><a href="#home">Home</a><a href="#about">About Us</a>
  <details><summary>Products<span>${ui('down')}</span></summary><div class="dr-cats"><a href="#products" class="all">All ${C.products.length} machines</a>${C.categories.map(c => `<a href="#c-${esc(c.id)}">${ui(c.icon)}${esc(c.name)}</a>`).join('')}</div></details>
  <a href="#industries">Industries</a><a href="#contact">Contact</a></nav>
  <div class="dr-cta"><a class="btn btn-blue wide" href="${TEL}">${ui('phone')} Call ${esc(PHONE_TXT)}</a><a class="btn btn-wa wide" href="${WA}" target="_blank" rel="noopener">${waIcon()} WhatsApp us</a></div></div>`;
function closeDrawer() { drawer.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('dlock'); }
burger.addEventListener('click', () => { drawer.classList.add('open'); burger.setAttribute('aria-expanded', 'true'); document.body.classList.add('dlock'); });
drawer.addEventListener('click', e => { if (e.target === drawer || e.target.closest('#drClose') || e.target.closest('.dr-in nav a')) closeDrawer(); });

/* search: one index of categories and machines */
const INDEX = [...C.categories.map(c => ({ t: c.name, h: '#c-' + c.id, k: 'Category', img: catImg(c), i: c.icon })),
  ...C.products.map(p => ({ t: p.name, h: '#p-' + p.id, k: CAT[p.category].name, img: p.image, i: CAT[p.category].icon }))];
/* common spellings of the same word, so "labeling" and "vaccum" still find the machine */
const norm = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/label+ing/g, 'labelling').replace(/vac+u+m/g, 'vacuum');
const find = text => { const w = norm(text).split(/\s+/).filter(Boolean); return w.length ? INDEX.filter(x => w.every(v => norm(x.t + ' ' + x.k).includes(v))) : []; };
const q = $('#q'), sres = $('#sres'), sform = $('#sform');
function hideResults() { sres.hidden = true; sres.innerHTML = ''; }
q.addEventListener('input', () => {
  const hits = find(q.value).slice(0, 7);
  if (!q.value.trim()) return hideResults();
  sres.hidden = false;
  sres.innerHTML = hits.length ? hits.map(x => `<a href="${esc(x.h)}"><span class="mt">${x.img ? `<img src="${esc(x.img)}" alt="">` : ui(x.i)}</span><span><b>${esc(x.t)}</b><small>${esc(x.k)}</small></span></a>`).join('')
    : `<p class="none">No machine found. Try a shorter word, or <button class="lnk enq" type="button">send your requirement</button>.</p>`;
});
sform.addEventListener('submit', e => { e.preventDefault(); const v = q.value.trim(); hideResults(); q.blur(); closeSearch();
  const apply = () => { const f = $('#pfilter'); if (f) { f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); } };
  /* the page is drawn on hashchange, so filter after that */
  if (location.hash === '#products') apply(); else { window.addEventListener('hashchange', apply, { once: true }); location.hash = 'products'; } });
document.addEventListener('click', e => { if (e.target.closest('#sres a')) { hideResults(); q.value = ''; closeSearch(); } else if (!e.target.closest('#sform')) hideResults(); });
const sBtn = $('#sBtn');
function closeSearch() { document.body.classList.remove('sopen'); sBtn.setAttribute('aria-expanded', 'false'); }
sBtn.addEventListener('click', () => { const o = !document.body.classList.contains('sopen'); document.body.classList.toggle('sopen', o); sBtn.setAttribute('aria-expanded', String(o)); if (o) setTimeout(() => q.focus(), 20); });
window.addEventListener('scroll', () => $('#hdr').classList.toggle('scrolled', window.scrollY > 8), { passive: true });

/* ---------- pages ---------- */
const V = {};
const trustStrip = () => `<ul class="tstrip">
  <li>${ui('calendar')}<span>Since <b>${CO.established}</b></span></li>
  <li>${ui('star')}<span>Google <b>${esc(gR.score)}&#9733;</b></span></li>
  <li>${ui('store')}<span>IndiaMART <b>${esc(iR.score)}&#9733;</b></span></li>
  <li>${ui('globe')}<span>Exports to <b>${CO.exports.length} countries</b></span></li></ul>`;

const ratingsBand = () => `<section class="sec ratings"><div class="wrap">
  ${head('Buyer trust', 'Rated well by buyers on Google and IndiaMART', 'Machines from Vasai are working with buyers across India and in ' + CO.exports.length + ' countries abroad.')}
  <div class="rt-grid">
    ${CO.ratings.map((r, k) => `<div class="rt-card"><span class="rt-src">${ui(k ? 'store' : 'map')}${esc(r.where.replace(' rating', ''))}</span><b class="rt-score">${esc(r.score)}<small>/5</small></b>${starRow(r.score)}<small class="rt-cnt">${esc(r.count)}</small></div>`).join('')}
    <div class="rt-reach"><h3>${ui('pin')}Buyer cities in India</h3><div class="tags">${CO.buyerCities.map(c => `<span>${esc(c)}</span>`).join('')}</div>
      <h3>${ui('globe')}Export countries</h3><div class="tags ex">${CO.exports.map(c => `<span>${esc(c)}</span>`).join('')}</div></div>
  </div><p class="note">Ratings as shown on Google and IndiaMART in ${esc(CO.ratingsAsOf)}.</p></div></section>`;

const enquiryBand = (pid = '') => `<section class="sec enq-band" id="enquire"><div class="wrap eb-in">
  ${formHTML(pid, 'Get a quote')}
  <div class="eb-r">${head("Let's talk", 'Tell us what you pack', 'Share your product, pack size and output. The team will suggest the right machine and send a quote.', 'left')}
    <div class="eb-acts"><a class="btn btn-blue" href="${TEL}">${ui('phone')} ${esc(PHONE_TXT)}</a><a class="btn btn-wa" href="${esc(waText('Hi, I would like a quote for a packaging machine.'))}" target="_blank" rel="noopener">${waIcon()} WhatsApp us</a></div>
    ${contactList()}</div></div></section>`;

/* Popular categories: four design options shown one under another, for the client to pick one (Dec 2026). */
const OPT_CATS = () => HOME_CATS.map(id => CAT[id]).filter(Boolean);
const shortName = n => n.replace(/ Machine$/, '');
const mCount = c => `${c.products.length} machine${c.products.length > 1 ? 's' : ''}`;
const optBack = (c, k) => { const list = catProducts(c).slice(0, k), more = c.products.length - list.length;
  return `<div class="op-face op-back"><button type="button" class="op-x" data-flip aria-label="Flip back">${ui('close')}</button>
    <b class="op-bn">${esc(c.name)}</b><ul class="op-list${k > 4 ? ' two' : ''}">${list.map(p => `<li>${esc(shortName(p.name))}</li>`).join('')}</ul>
    <small>${more > 0 ? `+ ${more} more machine${more > 1 ? 's' : ''}` : 'All machines listed'}</small>
    <a class="btn op-view" href="#c-${esc(c.id)}">View range ${ui('arrow')}</a></div>`; };
const optImg = (c, cls = '') => { const img = catImg(c); return img ? `<img class="${cls}" src="${esc(img)}" alt="${esc(c.name)}" loading="lazy" width="640" height="480">` : `<span class="ph sm">${ui(c.icon)}</span>`; };
const tileSize = i => i === 0 ? ' big' : i === 1 ? ' wide' : '';
function catOptions() {
  const cats = OPT_CATS();
  const o1 = cats.map((c, i) => `<div class="op-flip op-tile${tileSize(i)}"><div class="op-in">
    <div class="op-face op-front"><div class="op-pic">${i === 0 ? '<span class="op-badge">Most popular</span>' : ''}${optImg(c)}
      <button type="button" class="op-mbtn" data-flip aria-label="See ${esc(c.name)} models"><span>Machines</span>${ui('right')}</button></div>
      <div class="op-txt"><b>${esc(c.name)}</b><small>${mCount(c)}</small></div></div>
    ${optBack(c, i === 0 ? 6 : i === 1 ? 4 : 2)}</div></div>`).join('');
  return `<section class="sec op-sec"><div class="wrap"><div class="op-head"><div><span class="kick">Our product range</span><h2>Popular machine categories</h2></div><a class="tlink" href="#products">See all ${C.categories.length} categories ${ui('arrow')}</a></div><div class="op-bento">${o1}</div></div></section>`;}
document.addEventListener('click', e => { const b = e.target.closest('[data-flip]') || e.target.closest('.op-flip .op-front'); if (!b) return; e.preventDefault(); const f = b.closest('.op-flip'); const on = !f.classList.contains('on'); $$('.op-flip.on').forEach(x => x.classList.remove('on')); f.classList.toggle('on', on); });


/* ---------- home sections v20 ---------- */
const statsBand = () => { const yrs = new Date().getFullYear() - CO.established;
  const st = [[yrs + '+', 'Years building machines', 'Since ' + CO.established + ' in Vasai East'], [String(C.products.length), 'Machines in the range', C.categories.length + ' categories'], [gR.score + '/5', 'Google rating', gR.count.replace(' on Google Maps', '')], [String(CO.exports.length), 'Export countries', CO.exports.slice(0, 2).join(', ') + ' and more']];
  return `<section class="hm-stats" aria-label="Global Pack Machinery in numbers"><div class="wrap hm-st">${st.map(([n, t, d]) => `<div><b>${esc(n)}</b><span>${esc(t)}</span><small>${esc(d)}</small></div>`).join('')}</div></section>`; };
const industriesHome = () => `<section class="sec tint hm-ind-sec"><div class="wrap">
  <div class="fm-head"><div><span class="fm-kick">Industries we serve</span><h2>Machines for what you pack</h2></div><a class="fm-all" href="#industries">See all industries ${ui('arrow')}</a></div>
  <div class="hm-ind">${INDUSTRIES.map(([i, t, d, cats]) => `<article class="hm-ic"><span class="hm-ii">${ui(i)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p>
    <div class="hm-il">${cats.map(id => CAT[id]).filter(Boolean).map(c => `<a href="#c-${esc(c.id)}">${esc(shortName(c.name))}</a>`).join('')}</div></article>`).join('')}</div></div></section>`;
const howHome = () => `<section class="sec hm-how"><div class="wrap">
  <div class="fm-head"><div><span class="fm-kick">How we work</span><h2>From your requirement to a running machine</h2></div><a class="fm-all" href="#enquire" data-scroll>Start with a quote ${ui('arrow')}</a></div>
  ${steps('home')}</div></section>`;
const HOME_FAQ = [
  ['Which packaging machine is right for my product?', `Tell us what you pack, the pack size and the output per hour. The team suggests a model from the ${C.products.length} machines in ${C.categories.length} categories.`],
  ['Can the machine be made for my pack size?', 'Yes. Each machine is set up for your product, pack size and output before dispatch.'],
  ['How do I get a price?', 'Prices depend on the model and options. Use Get a Quote or send your requirement on WhatsApp, and the team sends a quote.'],
  ['Do you supply outside Maharashtra and abroad?', `Yes. Machines go to buyers across India and are exported to ${CO.exports.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`],
  ['Do you offer service after purchase?', 'Yes. Global Pack Machinery offers repair and maintenance support after your machine is installed.'],
  ['Where is your factory?', `Our works is at Shivam Industrial Estate, Vasai East, Palghar. Call ${PHONE_TXT} to plan a visit.`]
];
const faqHome = () => `<section class="sec hm-faq"><div class="wrap pv-fq">
  <div>${head('FAQ', 'Questions buyers ask us', '', 'left')}<div class="pv-ask"><b>Need help choosing?</b><p>Send a photo of your product or pack on WhatsApp and the team will suggest a machine.</p><a class="btn btn-wa" href="${esc(waText('Hi, please help me choose a packaging machine.'))}" target="_blank" rel="noopener">${waIcon()} WhatsApp us</a></div></div>
  ${faqList(HOME_FAQ)}</div></section>`;


/* Clients row (v20b): logos cut from the client's own "Trusted by leading clients" graphic. One row, scrolls on its own, pauses on hover. */
const CLIENTS = [['capital-foods','Capital Foods'],['amul','Amul'],['pg','P&G'],['itc','ITC Limited'],['haldirams',"Haldiram's"],['nestle','Nestle'],['alkem','Alkem'],['cipla','Cipla'],['macleods','Macleods'],['cadila','Cadila Pharmaceuticals'],['intas','Intas'],['zydus-wellness','Zydus Wellness'],['aashirvaad','Aashirvaad'],['pidilite','Pidilite'],['hul','Hindustan Unilever'],['acg','ACG Worldwide'],['asian-paints','Asian Paints'],['allana','Allana'],['emami','Emami'],['everest','Everest'],['vital','Vital'],['mahyco','Mahyco'],['tree','Client'],['national','National'],['nataraj','Nataraj'],['apsara','Apsara'],['emerson','Emerson'],['perfect','Perfect'],['rcf','RCF'],['iffco','IFFCO'],['novozymes','Novozymes'],['godrej','Godrej'],['joyo','Joyo'],['saint-gobain','Saint-Gobain'],['kitchen-essentials','Kitchen Essentials'],['neelam','Neelam'],['mangalam','Mangalam'],['ashtang','Ashtang Ayurveda'],['camlin','Camlin'],['kaya','Kaya Clinic'],['nandi','Nandi International'],['pedigree','Pedigree'],['hem','HEM Incense'],['dhanuka','Dhanuka Group'],['hettich','Hettich'],['bikaners',"Bikaner's"],['patanjali','Patanjali']];
const clientsRow = () => { const one = (aria) => CLIENTS.map(([f, n]) => `<li><img src="assets/img/clients/${f}.webp" alt="${aria ? '' : esc(n)}" loading="lazy" decoding="async" width="160" height="70"></li>`).join('');
  return `<section class="sec cl-sec" aria-label="Our clients"><div class="wrap">
  <div class="cl-head"><span class="fm-kick">Trusted by leading clients</span><h2>Brands across India pack with our machines</h2><p>Food, pharma, FMCG, chemicals and more.</p></div></div>
  <div class="cl-mq"><ul class="cl-track">${one(false)}</ul><ul class="cl-track" aria-hidden="true">${one(true)}</ul></div></section>`; };

V.home = () => `
  <section class="hero hero-classic" aria-label="Global Pack Machinery">
    <div class="hc-bg" aria-hidden="true"><span class="hc-glow"></span>${SLIDES.map((x, i) => `<img class="hc-img${i ? '' : ' on'}" src="${x.img}" alt="" width="${x.w}" height="${x.h}"${i ? ' loading="lazy"' : ' fetchpriority="high"'}>`).join('')}<span class="hc-veil"></span></div>
    <div class="wrap hero-in">
      <div class="hero-t">
        <h1><span class="hc-sr">Packaging machines for band sealing, shrink wrapping, pouch packing and flow wrapping</span><span class="hc-l1" aria-hidden="true">Packaging Machines for</span><span class="hc-type" aria-hidden="true"><b>${esc(SLIDES[0].type)}</b><i class="hc-caret"></i></span></h1>
          <p class="hc-since">Made in Vasai since ${CO.established}, built to your product and pack size.</p>
          <div class="ctas"><a class="btn btn-pri lg" href="#enquire" data-scroll>Get a Quote ${ui('arrow')}</a><a class="btn btn-wa lg" href="${esc(waText('Hi, I would like details of your packaging machines.'))}" target="_blank" rel="noopener">${waIcon()} WhatsApp Us</a></div>
      </div>
    </div>
  </section>

  ${catOptions()}

  ${featured()}

  ${statsBand()}

  ${clientsRow()}

  ${industriesHome()}

  ${howHome()}

  <section class="sec tint who"><div class="wrap who-in">
    <div class="who-t">${head('Who we are', 'Packaging machines, made in Vasai since ' + CO.established, '', 'left')}
      <p class="lead">Global Pack Machinery is a manufacturer, trader, exporter and supplier of packaging machinery, run by its proprietor ${esc(CO.proprietor)} from Shivam Industrial Estate, Vasai East.</p>
      <a class="tlink" href="#about">More about us ${ui('arrow')}</a></div>
    <div class="why why-sm">${WHY.map(([i, t, d]) => `<div><span class="wi">${ui(i)}</span><b>${esc(t)}</b><p>${esc(d)}</p></div>`).join('')}</div></div></section>

  ${ratingsBand()}

  ${faqHome()}

  ${enquiryBand()}`;

V.products = () => pageHead('All Packaging Machines', `${C.products.length} machines in ${C.categories.length} categories. Search by name, or pick a category.`, [['#home', 'Home'], ['', 'Products']]) +
  `<div class="wrap clay">${sideNav('all')}<div class="cmain">${chips('all')}
    <div class="pbar"><label class="pf">${ui('search')}<input id="pfilter" type="search" placeholder="Search machines, e.g. band sealer" aria-label="Search machines" autocomplete="off"></label><span id="pcount">${C.products.length} machines</span></div>
    <div id="plist">${C.categories.map(c => `<section class="pgroup" data-cat="${esc(c.id)}"><div class="pg-h"><h2><a href="#c-${esc(c.id)}">${esc(c.name)}</a></h2><a class="tlink" href="#c-${esc(c.id)}">View category ${ui('arrow')}</a></div>
      <div class="pgrid">${photoFirst(catProducts(c)).map(p => card(p).replace('<article class="pcard"', `<article class="pcard" data-n="${esc(norm(p.name + ' ' + c.name))}"`)).join('')}</div></section>`).join('')}
      <div class="empty" id="pempty" hidden><b>No machine found</b><p>Try a shorter word, or send us your requirement.</p><button class="btn btn-pri enq" type="button">Send requirement</button></div></div>
  </div></div>`;
document.addEventListener('input', e => {
  if (e.target.id !== 'pfilter') return;
  const w = norm(e.target.value).split(/\s+/).filter(Boolean);
  let n = 0;
  $$('#plist .pgroup').forEach(g => {
    let k = 0;
    $$('.pcard', g).forEach(c => { const ok = w.every(v => c.dataset.n.includes(v)); c.hidden = !ok; if (ok) k++; });
    g.hidden = !k; n += k;
  });
  $('#pcount').textContent = n + ' machine' + (n === 1 ? '' : 's');
  $('#pempty').hidden = n > 0;
});

V.c = cid => {
  const c = CAT[cid]; if (!c) return V.notfound();
  const list = photoFirst(catProducts(c));
  return pageHead(c.name, c.intro, [['#home', 'Home'], ['#products', 'Products'], ['', c.name]]) +
    `<div class="wrap clay">${sideNav(cid)}<div class="cmain">${chips(cid)}
    <div class="pbar"><b>${list.length} machine${list.length > 1 ? 's' : ''}</b><button class="btn btn-pri sm enq" type="button">Get a Quote</button></div>
    <div class="pgrid">${list.map(card).join('')}</div>
    <div class="cat-cta"><div><b>Need a ${esc(c.name.toLowerCase())} for your product?</b><p>Tell us the product, pack size and output you need.</p></div>
      <div class="cta-acts"><button class="btn btn-pri enq" type="button">${ui('send')} Get a Quote</button><a class="btn btn-wa" href="${esc(waText(`Hi, I need a ${c.name}. Please share models and prices.`))}" target="_blank" rel="noopener">${waIcon()} WhatsApp</a></div></div>
  </div></div>`;
};

/* ---------- product page template ----------
   Optional product fields (all 91 machines can adopt them one by one):
   model, images[] (images[0] = main photo, keep "image" equal to it), description[] (paragraphs),
   optionalFeatures[], applications[], specs{}. A product without them renders as before. */
const WM = 'assets/img/logo/global-pack-logo-v2.webp';
const wmark = cls => `<img class="${cls}" src="${WM}" alt="" aria-hidden="true" width="900" height="158" draggable="false">`;
const pImages = p => p.images && p.images.length ? p.images : (p.image ? [p.image] : []);
const pSummary = p => { const t = p.description && p.description[0]; return !t ? (p.about || CAT[p.category].intro) : t.length > 160 ? t.slice(0, t.lastIndexOf(' ', 157)) + '...' : t; };
const photoAlt = (p, i, n) => n > 1 ? `${p.name} photo ${i + 1} of ${n}` : p.name;
const gallery = p => {
  const imgs = pImages(p), n = imgs.length;
  return `<div class="pd-gal" data-gal="${esc(p.id)}">
    <div class="pd-img"><button type="button" class="pd-open" aria-label="Enlarge photo: ${esc(photoAlt(p, 0, n))}">
      <img class="pd-main" src="${esc(imgs[0])}" alt="${esc(photoAlt(p, 0, n))}" width="640" height="480" fetchpriority="high">
      <span class="pd-hint">${ui('zoom')}<span class="h-mouse">Click to enlarge</span><span class="h-touch">Tap to enlarge</span></span>
      ${p.ai ? '' : wmark('pd-wm')}${n > 1 ? `<span class="pd-count"><b>1</b> / ${n}</span>` : ''}</button></div>
    ${n > 1 ? `<div class="pd-thumbs" style="--cols:${Math.max(4, Math.min(n, 6))}" aria-label="Photos of ${esc(p.name)}">${imgs.map((src, i) => `<button type="button" class="pd-th${i ? '' : ' on'}" data-i="${i}" aria-current="${i ? 'false' : 'true'}" aria-label="Show ${esc(photoAlt(p, i, n))}"><img src="${esc(src)}" alt="${esc(photoAlt(p, i, n))}" loading="lazy" width="160" height="120"></button>`).join('')}</div>` : ''}
  </div>`;
};
/* ---------- product page v23: mobile first ----------
   Top: photo, name, type chips, key figures, four actions.
   Then one stack of panels (<details>): on phones they work as an accordion, on desktop all start open
   next to a sticky quote form. After that: compare table, FAQ, related machines.
   Everything is read from the catalogue. A machine without specs shows what the buyer can ask for.
   Optional product fields: highlights[] ([icon, title]), process[] (steps), materials[] (chips). */
const SPEC_GROUPS = [
  ['Build', /body|frame|jaw|head|construction|mounting|drive|motor/i],
  ['Performance', /speed|capacity|output|accuracy|temperature|seal|fill|range|stroke/i],
  ['Size and utilities', /power|phase|voltage|air|conveyor|load|weight|dimension|length|height/i],
  ['Pack and material', /pouch|material|film|bag|bottle|container|pack|cup|tube/i]
];
const KEY_SPECS = [/speed|output/i, /capacity|range|width|length/i, /power/i, /weight|conveyor length|dimension/i];
const specList = p => Object.entries(p.specs || {}).filter(([k]) => !/^model$/i.test(k));
const keyFigs = p => {
  const s = specList(p), out = [];
  KEY_SPECS.forEach(rx => { const f = s.find(([k]) => rx.test(k) && !out.some(o => o[0] === k)); if (f) out.push(f); });
  s.forEach(f => { if (out.length < 4 && !out.some(o => o[0] === f[0])) out.push(f); });
  return out.slice(0, 4);
};
const specGroups = p => {
  const s = specList(p);
  if (s.length <= 6) return [['', s]];
  const g = SPEC_GROUPS.map(([t]) => [t, []]);
  s.forEach(([k, v]) => { const i = SPEC_GROUPS.findIndex(([, rx]) => rx.test(k)); g[i < 0 ? 1 : i][1].push([k, v]); });
  const order = ['Performance', 'Pack and material', 'Build', 'Size and utilities'];
  return order.map(t => g.find(x => x[0] === t)).filter(x => x[1].length);
};
const STEPS = [
  ['chat', 'Share your requirement', 'Tell us the product, pack size and output you need, on a call, WhatsApp or the form.'],
  ['tune', 'Get model advice and a quote', 'The team suggests the right model and options and sends a clear quote.'],
  ['factory', 'Machine set up for your pack', 'The machine is built and set up at our Vasai works for your product and pack size.'],
  ['globe', 'Dispatch and support', 'Supplied across India and abroad, with repair and maintenance support after installation.']
];
const steps = cls => `<ol class="pv-steps ${cls || ''}">${STEPS.map(([i, t, d], k) => `<li><span class="pv-sn">${String(k + 1).padStart(2, '0')}</span><span class="pv-si">${ui(i)}</span><b>${esc(t)}</b><p>${esc(d)}</p></li>`).join('')}</ol>`;
const faqList = items => `<div class="pv-faq">${items.map(([q, a], k) => `<details${k ? '' : ' open'}><summary>${esc(q)}<span>${ui('plus')}</span></summary><p>${esc(a)}</p></details>`).join('')}</div>`;
const pFaq = (p, feats) => [
  [`What is the price of the ${p.name}?`, `The price depends on the model, your ${/band|seal/i.test(p.name) ? 'pouch size' : 'pack size'} and the options you pick${feats.length ? ', such as ' + feats.slice(0, 2).map(x => x.replace(/\.$/, '').toLowerCase()).join(' or ') : ''}. Share your requirement and the team sends a quote.`],
  ['Will it work with my product and pack?', 'Share what you pack, the pack material and size, or send a photo of your pack on WhatsApp. The team confirms the fit before quoting.'],
  ['Do you supply outside Maharashtra and abroad?', `Yes. Machines go to buyers across India and are exported to ${CO.exports.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`],
  ['Is service available after purchase?', 'Yes. Global Pack Machinery offers repair and maintenance support after your machine is installed.']
];
const TABS = [['pv-spec', 'Specifications'], ['pv-over', 'Overview'], ['pv-opts', 'Options'], ['pv-apps', 'Applications'], ['pv-buy', 'How to buy'], ['pv-cmp', 'Compare'], ['pv-faq', 'FAQ']];

/* type chips under the name: short facts that are not already in the key figures */
const CHIP_KEYS = /^(automation|no\. of heads|container type|mounting|operation type|bottle type|chamber type|machine type|system type|sealer type|sealing type)/i;
const typeChips = (p, figs) => specList(p).filter(([k, v]) => CHIP_KEYS.test(k) && v.length < 26 && !figs.some(f => f[0] === k)).slice(0, 2).map(([, v]) => v);
const figIcon = k => /speed|output/i.test(k) ? 'clock' : /power|voltage|phase|supply/i.test(k) ? 'bolt' : /range|width|length|area|size|dimension/i.test(k) ? 'ruler' : /capacity|load|weight/i.test(k) ? 'box' : 'tune';
/* what the machine works with, only when the catalogue says so */
const worksWith = p => p.materials || (specList(p).filter(([k]) => /^(suitable for|product type|film|film material|container type|tube material|supported surface|strap material)$/i.test(k)).map(([, v]) => v)[0] || '').split(', ').filter(Boolean);
const catIndustries = c => INDUSTRIES.filter(x => x[3].includes(c.id));

/* compare table: rows this machine shares with others in its category */
const CMP_ROWS = [
  ['Automation', /^automation/i], ['Heads', /^(no\. of|filling) heads$/i], ['Filling range', /^filling range$/i],
  ['Speed', /^(filling|sealing|packing|packaging|production|labelling|line) speed$|^sealing output$/i],
  ['Seal area', /^max seal area$/i], ['Seal length', /^(max seal|sealing) length$/i], ['Seal width', /^seal(ing)? width$/i],
  ['Pouch load', /^max\. pouch load$/i], ['Capacity', /^capacity$/i], ['Tunnel size', /^tunnel size$/i], ['Film', /^film( material)?$/i],
  ['Bottle size', /^bottle size$/i], ['Tube diameter', /^tube diameter$/i], ['Conveyor speed', /^conveyor speed$/i],
  ['Container', /^container type$/i], ['Material', /^(body )?material( grade)?$/i], ['Power', /^(power|power supply|voltage)$/i]
];
const cmpVal = (p, rx) => (specList(p).find(([k]) => rx.test(k)) || [])[1];
const compareSet = p => {
  const sibs = catProducts(CAT[p.category]).filter(x => x.id !== p.id && specList(x).length);
  const own = CMP_ROWS.filter(([, rx]) => cmpVal(p, rx));
  const shared = x => own.filter(([, rx]) => cmpVal(x, rx)).length;
  const others = sibs.filter(x => shared(x) > 1).sort((a, b) => shared(b) - shared(a)).slice(0, 3);
  const rows = own.filter(([, rx]) => others.some(x => cmpVal(x, rx))).slice(0, 6);
  return others.length && rows.length > 1 ? { list: [p, ...others], rows } : null;
};
const compareTable = ({ list, rows }) => `<div class="cmp-w" tabindex="0" role="region" aria-label="Compare machines, scroll sideways for more"><table class="cmp"><thead><tr><td></td>${list.map((x, i) => `<th scope="col"${i ? '' : ' class="me"'}>${i ? `<a href="#p-${esc(x.id)}">${pic(x)}<span>${esc(x.name)}</span></a>` : `${pic(x)}<span>${esc(x.name)}</span><small>You are viewing</small>`}</th>`).join('')}</tr></thead>
  <tbody>${rows.map(([t, rx]) => `<tr><th scope="row">${esc(t)}</th>${list.map((x, i) => `<td${i ? '' : ' class="me"'}>${esc(cmpVal(x, rx) || 'On request')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/* for a machine without listed specs: the points its category is usually specified by */
const askPoints = p => {
  const n = {};
  catProducts(CAT[p.category]).forEach(x => specList(x).forEach(([k]) => { n[k] = (n[k] || 0) + 1; }));
  const keys = Object.keys(n).sort((a, b) => n[b] - n[a]).slice(0, 6);
  return keys.length > 3 ? keys : ['Output per hour', 'Pack size range', 'Power supply', 'Machine size', 'Body material', 'Price and delivery'];
};
const relCard = p => {
  const f = keyFigs(p).slice(0, 2);
  return `<a class="rc" href="#p-${esc(p.id)}"><span class="pc-img">${pic(p)}</span><span class="rc-b"><b>${esc(p.name)}</b>${f.length ? `<span class="rc-f">${f.map(([k, v]) => `<span><i>${esc(k)}</i>${esc(v)}</span>`).join('')}</span>` : ''}<span class="rc-go">View machine ${ui('arrow')}</span></span></a>`;
};
const quickForm = p => `<form class="qf" data-product="${esc(p.id)}"><h2>Tell us what you pack</h2><p>Three short answers. They open as a ready WhatsApp message.</p>
  <label>Product to pack<input name="pack" placeholder="Name of your product"></label>
  <div class="qf-2"><label>Pack size<input name="size" placeholder="In g, kg or ml"></label><label>Output needed<input name="output" placeholder="Per hour or day"></label></div>
  <button class="btn btn-wa lg wide" type="submit">${waIcon()} Send on WhatsApp</button>
  <button class="qf-alt enq" type="button" data-product="${esc(p.id)}">Or fill the enquiry form</button></form>`;

V.p = pid => {
  const p = P[pid]; if (!p) return V.notfound();
  const c = CAT[p.category];
  const specs = specList(p), groups = specGroups(p), figs = keyFigs(p), chipsT = typeChips(p, figs);
  const desc = p.description && p.description.length ? p.description : null;
  const feats = p.optionalFeatures || [], apps = p.applications || [];
  const hl = p.highlights || [], proc = p.process || [], works = worksWith(p), inds = catIndustries(c);
  const cmp = compareSet(p);
  const others = photoFirst(catProducts(c).filter(x => x.id !== pid)), notCmp = others.filter(x => !cmp || !cmp.list.includes(x));
  const rel = (notCmp.length > 1 ? notCmp : others).slice(0, 4);
  const plain = x => esc(x.replace(/\.$/, ''));
  const wide = pvWide.matches;
  /* [id, icon, title, short note, html, open on phones]; an empty html drops the panel */
  const panels = [
    ['pv-spec', 'layers', 'Specifications', '', specs.length
      ? groups.map(([t, rows]) => `<div class="pv-tbl">${t ? `<h3>${esc(t)}</h3>` : ''}<table class="spec"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>`).join('')
        + '<p class="note">Specifications as listed by Global Pack Machinery. They can change with your requirement and the options you pick.</p>'
      : `<p>Specifications for this machine are shared on request, matched to your product and output. You can ask the team for:</p><ul class="pp-tags">${askPoints(p).map(k => `<li>${esc(k)}</li>`).join('')}</ul>
        <a class="btn btn-wa pp-btn" href="${esc(waText(`Hi, please share the specifications of the ${p.name}: ${askPoints(p).join(', ')}.`))}" target="_blank" rel="noopener">${waIcon()} Ask for specifications</a>`, true],
    ['pv-over', 'file', desc ? 'Overview' : 'Where it fits', '', (desc ? `<div class="pd-desc">${desc.map(t => `<p>${esc(t)}</p>`).join('')}</div>` : '')
      + (hl.length ? `<h3>Built with</h3><ul class="pp-hl">${hl.map(([i, t]) => `<li>${ui(i)}${esc(t)}</li>`).join('')}</ul>` : '')
      + (proc.length ? `<h3>How it works</h3><ol class="pp-num">${proc.map(t => `<li><span>${esc(t)}</span></li>`).join('')}</ol>` : '')
      + (works.length > 1 ? `<h3>Works with</h3><ul class="pp-tags">${works.map(m => `<li>${esc(m)}</li>`).join('')}</ul>` : '')
      + (inds.length ? `<h3>Industries that use ${esc(shortName(c.name).toLowerCase())} machines</h3><ul class="pp-hl">${inds.map(([i, t]) => `<li>${ui(i)}${esc(t)}</li>`).join('')}</ul>` : ''), false],
    ['pv-opts', 'plus', 'Options you can add', String(feats.length), feats.length ? `<ul class="pp-list">${feats.map(x => `<li>${ui('plus')}${plain(x)}</li>`).join('')}</ul>` : '', false],
    ['pv-apps', 'pouch', 'Used for packing', String(apps.length), apps.length ? `<ul class="pp-list two">${apps.map(x => `<li>${ui('check')}${plain(x)}</li>`).join('')}</ul>` : '', false],
    ['pv-buy', 'hand', 'How to buy', '4 steps', `<ol class="pp-num">${STEPS.map(([, t, d]) => `<li><span><b>${esc(t)}</b>${esc(d)}</span></li>`).join('')}</ol>`, false]
  ].filter(x => x[4]);
  const has = id => panels.some(x => x[0] === id) || id === 'pv-faq' || (id === 'pv-cmp' && !!cmp);
  track('product_view', { product: pid });
  return `<section class="phead slim"><div class="wrap">${crumbs([['#home', 'Home'], ['#products', 'Products'], ['#c-' + c.id, c.name], ['', p.name]])}<a class="pv-back" href="#c-${esc(c.id)}">${ui('left')}${esc(c.name)}</a></div></section>
  <section class="wrap pd pv-top">
    <div class="pv-print">${wmark('')}<span>Vasai East, Maharashtra<br>${esc(PHONE_TXT)}<br>${esc(CO.email)}</span></div>
    <div class="pd-media">${p.image ? gallery(p) + (p.ai ? '<p class="pd-rep">Representative image. The actual machine may differ.</p>' : '') : `<div class="pd-img">${ph(c.icon, true)}</div>`}</div>
    <div class="pd-t pv-buybox">
      <div class="pv-meta">${p.model ? `<span class="pv-chip">Model <b>${esc(p.model)}</b></span>` : ''}${chipsT.map(t => `<span class="pv-chip">${esc(t)}</span>`).join('')}<span class="pv-chip">${ui('factory')}Made in Vasai</span></div>
      <h1>${esc(p.name)}</h1>
      <p class="pv-sum">${esc(pSummary(p))}${desc ? ` <button type="button" class="pv-more" data-go="pv-over">Read more</button>` : ''}</p>
      ${figs.length ? `<dl class="pv-figs">${figs.map(([k, v]) => `<div>${ui(figIcon(k))}<dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
      <div class="pv-cta">
        <div class="pv-acts"><button class="btn pv-quote lg enq" type="button" data-product="${esc(p.id)}">Get a quote ${ui('arrow')}</button><a class="btn btn-wa lg" href="${esc(waFor(p.name))}" target="_blank" rel="noopener">${waIcon()} WhatsApp</a>
        <a class="btn btn-line" href="${TEL}">${ui('phone')} Call us</a>${specs.length ? `<button type="button" class="btn btn-line" data-print>${ui('file')} Spec sheet</button>` : `<button type="button" class="btn btn-line" data-go="pv-spec">${ui('layers')} Specifications</button>`}</div>
        <p class="pv-price"><b>Price on request.</b> Quoted for your product, pack size and options.</p>
      </div>
      <ul class="pv-assure"><li>${ui('tune')}Built to your pack size</li><li>${ui('wrench')}Repair and maintenance</li><li>${ui('globe')}India and export supply</li></ul>
    </div>
  </section>

  <nav class="pv-tabs" aria-label="Sections of this page"><div class="wrap pv-tabs-in">
    <div class="pv-tl">${TABS.filter(([id]) => has(id)).map(([id, t], k) => `<button type="button" data-go="${id}"${k ? '' : ' class="on"'}>${id === 'pv-over' && !desc ? 'Where it fits' : t}</button>`).join('')}</div>
    <div class="pv-tr"><b>${esc(p.name)}</b><button class="btn pv-quote sm enq" type="button" data-product="${esc(p.id)}">Get a quote</button></div>
  </div></nav>

  <section class="tint pv-body"><div class="wrap pv-grid">
    <div class="pv-panels">${panels.map(([id, icon, title, note, body, open]) => `<details class="pp" id="${id}"${open || wide ? ' open' : ''}><summary><span class="pp-i">${ui(icon)}</span><h2>${esc(title)}</h2>${note ? `<small>${esc(note)}</small>` : ''}${ui('down', 'pp-ch')}</summary><div class="pp-b">${body}</div></details>`).join('')}</div>
    <aside class="pv-form">${formHTML(p.id, 'Get a quote for this machine')}${quickForm(p)}</aside>
  </div></section>

  ${cmp ? `<section class="sec pv-cmp" id="pv-cmp"><div class="wrap">${head('Compare', 'Compare with similar machines', '', 'left')}${compareTable(cmp)}</div></section>` : ''}

  <section class="sec${cmp ? ' tint' : ''}" id="pv-faq"><div class="wrap pv-fq">
    <div>${head('FAQ', 'Questions buyers ask', '', 'left')}<div class="pv-ask"><b>Still have a question?</b><p>Ask the team on WhatsApp. Send a photo of your pack for a quicker answer.</p><a class="btn btn-wa" href="${esc(waFor(p.name))}" target="_blank" rel="noopener">${waIcon()} Ask on WhatsApp</a></div></div>
    ${faqList(pFaq(p, feats))}</div></section>

  ${rel.length ? `<section class="sec${cmp ? '' : ' tint'} pv-rel"><div class="wrap"><div class="rel-h">${head('Same category', 'Related machines', '', 'left')}<a class="tlink" href="#c-${esc(c.id)}">View all ${c.products.length} ${ui('arrow')}</a></div><div class="rel-row">${rel.map(relCard).join('')}</div></div></section>` : ''}`;
};
/* section bar: scroll to a section, highlight the one in view, print the spec sheet */
const hdrH = () => ($('#hdr') || {}).offsetHeight || 70;
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g) { const t = document.getElementById(g.dataset.go); if (t) { if (t.tagName === 'DETAILS') t.open = true; const bar = $('.pv-tabs'); window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - hdrH() - (bar ? bar.offsetHeight : 0) + 2, behavior: 'smooth' }); } return; }
  if (e.target.closest('[data-print]')) window.print();
});
/* panels: accordion on phones, all open on desktop and on the printed spec sheet */
const pvWide = matchMedia('(min-width:901px)');
const openPanels = () => $$('.pp').forEach(d => { d.open = true; });
pvWide.addEventListener('change', e => { if (e.matches) openPanels(); });
window.addEventListener('beforeprint', openPanels);
/* quick enquiry: three short answers become one WhatsApp message */
document.addEventListener('submit', e => {
  const f = e.target.closest('.qf'); if (!f) return;
  e.preventDefault();
  const rows = [['Product to pack', f.pack.value], ['Pack size', f.size.value], ['Output needed', f.output.value]].filter(([, v]) => v.trim());
  track('quick_enquiry', { product: f.dataset.product });
  window.open(waText(`Hi, I am interested in the ${P[f.dataset.product].name}.${rows.map(([k, v]) => `\n${k}: ${v.trim()}`).join('')}\nPlease share price and details.`), '_blank', 'noopener');
});
let pvObs = null;
function pvWatch() {
  if (pvObs) { pvObs.disconnect(); pvObs = null; }
  const bar = $('.pv-tabs'); if (!bar) return;
  document.documentElement.style.setProperty('--hh', hdrH() + 'px');
  const btns = $$('[data-go]', bar);
  pvObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) btns.forEach(b => b.classList.toggle('on', b.dataset.go === en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  btns.forEach(b => { const t = document.getElementById(b.dataset.go); if (t) pvObs.observe(t); });
}

/* ---------- product gallery and lightbox ----------
   One lightbox for the whole site, built once. The gallery uses delegated listeners on document,
   so re-rendering on hashchange adds no new listeners. */
const lb = document.createElement('div');
lb.className = 'lb'; lb.id = 'lb'; lb.hidden = true;
lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer');
lb.innerHTML = `<button type="button" class="lb-x" aria-label="Close photo viewer">${ui('close')}</button>
  <button type="button" class="lb-nav prev" data-d="-1" aria-label="Previous photo">${ui('left')}</button>
  <figure class="lb-fig"><span class="lb-frame"><img class="lb-img" alt="">${wmark('lb-wm')}</span><figcaption class="lb-cap" aria-live="polite"></figcaption></figure>
  <button type="button" class="lb-nav next" data-d="1" aria-label="Next photo">${ui('right')}</button>`;
document.body.appendChild(lb);
const lbImg = $('.lb-img', lb), lbCap = $('.lb-cap', lb);
const LB = { p: null, i: 0 };
const galOf = el => el && el.closest('[data-gal]');
function galShow(g, i) {
  const p = P[g.dataset.gal], imgs = pImages(p), n = imgs.length;
  i = (i + n) % n; g.dataset.i = i;
  const m = $('.pd-main', g); m.src = imgs[i]; m.alt = photoAlt(p, i, n);
  const ct = $('.pd-count b', g); if (ct) ct.textContent = i + 1;
  $('.pd-open', g).setAttribute('aria-label', 'Enlarge photo: ' + photoAlt(p, i, n));
  $$('.pd-th', g).forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-current', String(k === i)); });
}
function lbShow(i) {
  const imgs = pImages(LB.p), n = imgs.length;
  LB.i = (i + n) % n;
  lbImg.src = imgs[LB.i]; lbImg.alt = photoAlt(LB.p, LB.i, n);
  lbCap.textContent = n > 1 ? `${LB.p.name} \u00b7 ${LB.i + 1} / ${n}` : LB.p.name;
  lb.classList.toggle('single', n < 2);
  lb.classList.toggle('rep', !!LB.p.ai);
}
function lbOpen(g) {
  LB.p = P[g.dataset.gal]; LB.g = g;
  lbShow(+(g.dataset.i || 0));
  lb.hidden = false; document.body.classList.add('lock');
  $('.lb-x', lb).focus();
  track('photo_zoom', { product: LB.p.id });
}
function lbClose(refocus = true) {
  if (lb.hidden) return;
  lb.hidden = true; document.body.classList.remove('lock');
  const g = LB.g; LB.g = null;
  if (g && document.contains(g)) { galShow(g, LB.i); if (refocus) $('.pd-open', g).focus(); }
}
let swiped = false;
document.addEventListener('click', e => {
  const th = e.target.closest('.pd-th');
  if (th) { galShow(galOf(th), +th.dataset.i); return; }
  const o = e.target.closest('.pd-open');
  if (o) { if (swiped) { swiped = false; return; } lbOpen(galOf(o)); }
});
lb.addEventListener('click', e => {
  const nv = e.target.closest('.lb-nav');
  if (nv) { lbShow(LB.i + +nv.dataset.d); return; }
  if (e.target.closest('.lb-x') || !e.target.closest('.lb-frame')) lbClose();
});
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') { e.stopImmediatePropagation(); lbClose(); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); lbShow(LB.i - 1); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); lbShow(LB.i + 1); }
  else if (e.key === 'Tab') { /* keep focus inside the viewer */
    const f = $$('button', lb).filter(b => b.offsetParent !== null), k = f.indexOf(document.activeElement);
    e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  }
}, true);
/* swipe: in the lightbox it changes photo; on the main image it swaps the photo too */
let tx = null, ty = null;
const tStart = e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; };
const tEnd = (e, go) => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1); };
lb.addEventListener('touchstart', tStart, { passive: true });
lb.addEventListener('touchend', e => tEnd(e, d => lbShow(LB.i + d)), { passive: true });
document.addEventListener('touchstart', e => { swiped = false; if (e.target.closest('.pd-open')) tStart(e); }, { passive: true });
document.addEventListener('touchend', e => { const o = e.target.closest('.pd-open'); if (o) tEnd(e, d => { const g = galOf(o); if (pImages(P[g.dataset.gal]).length > 1) { swiped = true; galShow(g, +(g.dataset.i || 0) + d); } }); }, { passive: true });

/* ---------- Industries (v28). Text comes from INDUSTRIES and the catalogue; photos are the client's own machines. ---------- */
/* one photo per industry, in the order of INDUSTRIES: a machine id, or [file, caption, link, width, height] for a banner photo */
const IND_PHOTOS = [
  ['assets/img/hero/pouch-packing.webp', 'Pouch packing machine', '#c-automatic-pouch-packaging-machine', 727, 633],
  'vffs-cup-filler-machine', 'semi-automatic-bottle-labelling-machine', 'automatic-liquid-filling-machine', 'automatic-cup-sealing-machine', 'box-strapping-machine'
];
const indPhoto = x => Array.isArray(x) ? x : [P[x].image, P[x].name, '#p-' + x, 500, 500];
V.industries = () => {
  const listed = new Set(INDUSTRIES.flatMap(x => x[3])), rest = C.categories.filter(c => !listed.has(c.id));
  const rows = INDUSTRIES.map(([i, t, d, cats], k) => {
    const [src, cap, href, w, h] = indPhoto(IND_PHOTOS[k]);
    return `<section class="in-sec${k % 2 ? ' tint flip' : ''}" id="in-${k}" aria-labelledby="in-h${k}"><div class="wrap in-g">
      <figure class="in-ph"><a href="${esc(href)}"><img src="${esc(src)}" alt="${esc(cap)}" loading="lazy" width="${w}" height="${h}"></a><figcaption><a href="${esc(href)}">${esc(cap)}</a></figcaption></figure>
      <div class="in-t"><h2 id="in-h${k}">${esc(t)}</h2><p class="in-d">${esc(d)}</p>
        <ul class="in-l">${cats.map(id => CAT[id]).filter(Boolean).map(c => `<li><a href="#c-${esc(c.id)}"><span><b>${esc(shortName(c.name))}</b><small>${esc(c.intro)}</small></span><em>${mCount(c)}</em>${ui('arrow')}</a></li>`).join('')}</ul>
        <a class="btn btn-wa" href="${esc(waText(`Hi, I need a packaging machine for ${t.toLowerCase()}. Please suggest one.`))}" target="_blank" rel="noopener">${waIcon()} Ask about ${esc(t.toLowerCase())}</a></div></div></section>`; }).join('');
  return `<section class="au-hero in-hero"><div class="wrap au-hin">
    <div class="au-ht">${crumbs([['#home', 'Home'], ['', 'Industries']])}
      <h1>Find the right machine for what you pack.</h1>
      <p>Pick your industry to see the machine types that suit it, from filling and sealing to dispatch.</p>
      <div class="au-acts"><a class="btn btn-pri lg" href="#enquire" data-scroll>Get a Quote ${ui('arrow')}</a><a class="btn btn-line lg" href="#products">See all ${C.products.length} machines</a></div></div>
    <div class="au-hp"><img src="assets/img/hero/shrink-wrapping.webp" alt="Shrink wrapping machine with tunnel" width="1322" height="1053" fetchpriority="high"></div>
  </div></section>
  <nav class="in-nav" aria-label="Industries on this page"><div class="wrap">${INDUSTRIES.map(([i, t], k) => `<a href="#in-${k}" data-scroll>${ui(i)}<span>${esc(t)}</span></a>`).join('')}</div></nav>
  ${rows}
  <section class="in-more"><div class="wrap"><h2>Pack something else?</h2>
    <p>Each machine is set up for your product and pack size, so tell us what it is. These machine types are also in the range:</p>
    <div class="in-ml">${rest.map(c => `<a href="#c-${esc(c.id)}">${esc(shortName(c.name))}</a>`).join('')}</div></div></section>
  ${clientsRow()}
  ${enquiryBand()}`;
};

/* ---------- About Us (v26). Every fact comes from COMPANY and CATALOGUE; photos are the client's own machines. ---------- */
const ABOUT_RANGE = [
  ['Fill', 'automatic-liquid-filling-machine', ['liquid-filling-machine', 'paste-filling-machine', 'powder-filling-machine']],
  ['Pouch and vacuum pack', 'vffs-cup-filler-machine', ['automatic-pouch-packaging-machine', 'pouch-feeder-machine', 'vacuum-packaging-machine']],
  ['Seal', 'automatic-cup-sealing-machine', ['continuous-band-sealer-machine', 'pneumatic-sealing-machine', 'foot-sealing-machine', 'induction-sealer-machine', 'tray-sealer-machine', 'cup-sealing-machine', 'tube-sealing-machine']],
  ['Wrap and strap', 'automatic-l-sealer-with-shrink-tunnel-machine', ['shrink-wrapping-machine', 'pallet-wrapping-machine', 'box-strapping-machine']],
  ['Cap, label and code', 'semi-automatic-bottle-labelling-machine', ['bottle-capping-machine', 'labelling-machine', 'batch-coding-machine']],
  ['Move', 'ss-online-conveyor', ['online-conveyor']]
];
const listAnd = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a.join('');
V.about = () => {
  const facts = [['Nature of business', CO.business], ['Established', CO.established], ['Proprietor', CO.proprietor], ['Legal status', CO.legal], ['Employees', CO.employees], ['GST number', CO.gst], ['IEC code', CO.iec], ['Udyam registration', CO.udyam]];
  const range = ABOUT_RANGE.map(([t, pid, ids]) => {
    const cats = ids.map(id => CAT[id]).filter(Boolean), n = cats.reduce((k, c) => k + c.products.length, 0), p = P[pid];
    return `<li class="au-row"><div class="au-rt"><h3>${esc(t)}</h3><small>${n} machines</small></div>
      <div class="au-rl">${cats.map(c => `<a href="#c-${esc(c.id)}">${esc(shortName(c.name))}</a>`).join('')}</div>
      <span class="au-ri">${p && p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" width="640" height="480">` : ''}</span></li>`; }).join('');
  return `<section class="au-hero"><div class="wrap au-hin">
    <div class="au-ht">${crumbs([['#home', 'Home'], ['', 'About Us']])}
      <h1>Built in Vasai. Packing across India and in ${CO.exports.length} countries abroad.</h1>
      <p>Global Pack Machinery has made packaging machines since ${CO.established}, for food, pharma, chemical and FMCG lines.</p>
      <div class="au-acts"><a class="btn btn-pri lg" href="#products">See our machines ${ui('arrow')}</a><a class="btn btn-line lg" href="#au-visit" data-scroll>Visit our works</a></div></div>
    <div class="au-hp"><img src="assets/img/hero/band-sealer.webp" alt="Global Pack band sealer with conveyor" width="1365" height="1400" fetchpriority="high"></div>
  </div></section>

  <section class="sec au-story"><div class="wrap au-sg">
    <figure class="au-close"><span><img src="assets/img/hero/band-sealer.webp" alt="Control panel of a band sealer, with the Global Pack name plate" loading="lazy" width="1365" height="1400"></span><figcaption>Control panel of our band sealer</figcaption></figure>
    <div class="au-st"><span class="fm-kick">Who we are</span>
      <h2>No two products pack the same way</h2>
      <p class="au-lead">A snack maker, a pharma unit and a warehouse each need something different from a machine. So every machine we supply is set up for the buyer's product, pack size and output before it leaves Vasai.</p>
      <p>Global Pack Machinery is a manufacturer, trader, exporter and supplier of packaging machines, working from Shivam Industrial Estate, Vasai East. After installation, the same team helps with repairs and maintenance.</p>
      <div class="au-by"><div><b>${esc(CO.proprietor)}</b><small>Proprietor, Global Pack Machinery</small></div><a class="tlink" href="${TEL}">${ui('phone')} ${esc(PHONE_TXT)}</a></div>
    </div></div></section>

  <section class="sec tint au-range"><div class="wrap">
    <div class="fm-head"><div><span class="fm-kick">What we make</span><h2>${C.products.length} machines, from filling to dispatch</h2></div><a class="fm-all" href="#products">View all machines ${ui('arrow')}</a></div>
    <ul class="au-rows">${range}</ul></div></section>

  <section class="sec au-why"><div class="wrap au-wg">
    <div class="au-wl"><span class="fm-kick">How we work</span><h2>What you can expect from us</h2>
      <img src="assets/img/hero/flow-wrap.webp" alt="Flow wrap machine" loading="lazy" width="1154" height="837"></div>
    <ul class="au-wr">${WHY.map(([i, t, d]) => `<li>${ui(i)}<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ul></div></section>

  <section class="au-reach"><div class="wrap au-rg">
    <div><h2>Where our machines are at work</h2>
      <h3>In India</h3><p class="au-places">${esc(listAnd(CO.buyerCities))}</p>
      <h3>Exported to</h3><p class="au-places">${esc(CO.exports.join(', '))}</p></div>
    <div class="au-rate">${CO.ratings.map(r => `<div><b>${esc(r.score)}<small>/5</small></b>${starRow(r.score)}<span>${esc(r.count)}</span></div>`).join('')}
      <p>As shown in ${esc(CO.ratingsAsOf)}.</p></div></div></section>

  ${clientsRow()}

  <section class="sec tint au-visit" id="au-visit"><div class="wrap">
    <div class="au-vg"><div class="au-vt"><h2>Come and see the machines</h2>
      <p>${CO.address.map(esc).join(', ')}</p><p>Open ${esc(CO.hours)}. Please call before you visit.</p>
      <div class="au-acts"><button class="btn btn-pri lg enq" type="button">Get a Quote ${ui('arrow')}</button><a class="btn btn-blue lg" href="${DIRECTIONS}" target="_blank" rel="noopener">${ui('nav')} Get directions</a></div></div>
      ${mapBox()}</div>
    <div class="au-reg"><h3>Company registration</h3><dl>${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
  </div></section>`;
};

/* ---------- Contact (v28) ---------- */
const TELL_US = [
  ['What you pack', 'The product, and whether it is a liquid, paste, powder, granule or solid.'],
  ['Your pack', 'Pouch, bottle, cup, tray, tube or box, with its size or weight.'],
  ['Your output', 'How many packs you need in an hour or in a day.']
];
V.contact = () => `<section class="ct-hero"><div class="wrap ct-g">
    <div class="ct-t">${crumbs([['#home', 'Home'], ['', 'Contact']])}
      <h1>Talk to us about your machine.</h1>
      <p class="ct-sub">Call, WhatsApp or send your requirement. The team will suggest a machine and send a quote.</p>
      <a class="ct-tel" href="${TEL}"><small>Call ${esc(CO.proprietor)}, Proprietor</small><b>${esc(PHONE_TXT)}</b></a>
      <div class="au-acts"><a class="btn btn-wa lg" href="${esc(waText('Hi, I would like a quote for a packaging machine.'))}" target="_blank" rel="noopener">${waIcon()} WhatsApp us</a><a class="btn btn-line lg" href="#ct-visit" data-scroll>${ui('pin')} Visit our works</a></div>
      <dl class="ct-dl"><div><dt>Email</dt><dd><a href="mailto:${esc(CO.email)}">${esc(CO.email)}</a></dd></div>
        <div><dt>Working hours</dt><dd>${esc(CO.hours)}</dd></div>
        <div><dt>Instagram</dt><dd><a href="${IG}" target="_blank" rel="noopener">@${esc(CO.instagram)}</a></dd></div></dl></div>
    <div class="ct-f">${formHTML('', 'Send your requirement')}</div>
  </div></section>

  <section class="sec ct-tell"><div class="wrap"><h2>Three details help us suggest the right machine</h2>
    <div class="ct-tg">${TELL_US.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
    <p class="ct-ph">${ui('camera')}<span>Not sure how to describe it? <a class="lnk" href="${esc(waText('Hi, I am sending a photo of my product. Please suggest a machine.'))}" target="_blank" rel="noopener">Send a photo of your pack on WhatsApp</a>.</span></p></div></section>

  <section class="ct-visit" id="ct-visit"><div class="wrap">
    <div class="ct-map">${mapBox()}</div>
    <div class="ct-card"><span class="fm-kick">Visit us</span><h2>Our works in Vasai East</h2>
      <address>${CO.address.map(esc).join(', ')}</address>
      <p>Open ${esc(CO.hours)}. Please call before you visit.</p>
      <a class="btn btn-blue lg wide" href="${DIRECTIONS}" target="_blank" rel="noopener">${ui('nav')} Get directions</a></div>
  </div></section>

  ${faqHome()}`;

V.notfound = () => `<div class="wrap empty-page"><h1>Page not found</h1><p>This page does not exist.</p><a class="btn btn-pri" href="#home">Go to home</a></div>`;

/* ---------- footer ---------- */
const TOP = FEAT_CATS.slice(0, 8);
$('#foot').innerHTML = `<div class="wrap ft">
  <div class="ft-a"><a class="logo light" href="#home" aria-label="Global Pack Machinery home">${LOGO}</a>
    <p>Manufacturer, trader, exporter and supplier of packaging machines in Vasai East since ${CO.established}.</p>
    <div class="ft-soc"><a href="${WA}" target="_blank" rel="noopener" aria-label="WhatsApp">${waIcon()}</a><a href="${IG}" target="_blank" rel="noopener" aria-label="Instagram">${ui('insta')}</a><a href="mailto:${esc(CO.email)}" aria-label="Email">${ui('mail')}</a></div></div>
  <div class="ft-c"><h4>Top categories</h4><div class="ft-cats">${TOP.map(c => `<a href="#c-${esc(c.id)}">${esc(c.name)}</a>`).join('')}</div></div>
  <div class="ft-q"><h4>Quick links</h4><a href="#home">Home</a><a href="#about">About Us</a><a href="#products">All Machines</a><a href="#industries">Industries</a><a href="#contact">Contact</a></div>
</div><div class="wrap ft-con"><h4>Contact</h4><ul>
  <li>${ui('pin')}<span>${CO.address.map(esc).join(', ')}</span></li>
  <li><a href="${TEL}">${ui('phone')}${esc(PHONE_TXT)}</a></li>
  <li><a href="${WA}" target="_blank" rel="noopener">${waIcon()}WhatsApp</a></li>
  <li><a href="mailto:${esc(CO.email)}">${ui('mail')}${esc(CO.email)}</a></li>
  <li>${ui('clock')}<span>${esc(CO.hours)}</span></li></ul></div><div class="fbot"><div class="wrap"><span>&copy; 2026 Global Pack Machinery</span><span class="credit">Website by <a href="https://printsahaj.com/" target="_blank" rel="noopener">PrintSahaj</a></span></div></div>`;

let timer = null;
function startSlider() {
  clearTimeout(timer);
  const imgs = $$('.hc-img'), el = $('.hc-type b'); if (!imgs.length) return;
  const words = SLIDES.map(x => x.type), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const show = k => imgs.forEach((m, j) => m.classList.toggle('on', j === k % imgs.length));
  let i = 0, n = words[0].length, del = true;
  if (el) el.textContent = words[0];
  show(0);
  const step = () => {
    if (!el || still) { i = (i + 1) % words.length; if (el) el.textContent = words[i]; show(i); timer = setTimeout(step, 4500); return; }
    const w = words[i];
    if (!del && n < w.length) { n++; el.textContent = w.slice(0, n); timer = setTimeout(step, 80); return; }
    if (!del) { del = true; timer = setTimeout(step, 2400); return; }
    if (n > 0) { n--; el.textContent = w.slice(0, n); timer = setTimeout(step, 35); return; }
    del = false; i = (i + 1) % words.length; show(i); timer = setTimeout(step, 300);
  };
  timer = setTimeout(step, still ? 4500 : 2600);
}
document.addEventListener('click', e => { const a = e.target.closest('[data-scroll]'); if (!a) return; e.preventDefault(); const t = $(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth' }); });

/* ---------- page titles, descriptions and structured data ---------- */
const META = {
  home: ['Packaging Machines Manufacturer in Vasai | Global Pack Machinery', `Global Pack Machinery, Vasai East: band sealers, pouch packing, liquid and powder fillers, shrink wrapping and conveyors. ${C.products.length} machines in ${C.categories.length} categories.`],
  products: ['All Packaging Machines | Global Pack Machinery', `Browse ${C.products.length} packaging machines in ${C.categories.length} categories from Global Pack Machinery, Vasai East.`],
  about: ['About Us | Global Pack Machinery, Vasai', `Global Pack Machinery has built packaging machines in Vasai East since ${CO.established}: ${C.products.length} machines for food, pharma, chemical and FMCG lines, supplied across India and abroad.`],
  industries: ['Industries We Serve | Global Pack Machinery', 'Packaging machines for food and snacks, spices, pharma and cosmetics, chemicals, dairy and logistics, from Global Pack Machinery, Vasai East.'],
  contact: ['Contact Us | Global Pack Machinery, Vasai East', `Call or WhatsApp ${PHONE_TXT}. Shivam Industrial Estate, Vasai East 401208.`]
};
function setMeta(title, desc, ld) {
  document.title = title;
  $('meta[name=description]').setAttribute('content', desc);
  $('meta[property="og:title"]').setAttribute('content', title);
  $('meta[property="og:description"]').setAttribute('content', desc);
  const old = $('#ldPage'); if (old) old.remove();
  if (ld) { const s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'ldPage'; s.textContent = JSON.stringify(ld); document.head.appendChild(s); }
}
const bc = list => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([h, t], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: BASE + h })) });

/* ---------- router ---------- */
const main = $('#main');
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'home';
  if (h === 'enquire') { location.hash = 'home'; return; }
  let html, nav = h;
  if (V[h] && !['c', 'p'].includes(h)) { html = V[h](); const m = META[h]; if (m) setMeta(m[0], m[1]); }
  else if (h.startsWith('c-')) {
    nav = 'products'; html = V.c(h.slice(2)); const c = CAT[h.slice(2)];
    if (c) setMeta(`${c.name} | Global Pack Machinery, Vasai`, c.intro, bc([['#home', 'Home'], ['#products', 'Products'], ['#c-' + c.id, c.name]]));
  } else if (h.startsWith('p-')) {
    nav = 'products'; html = V.p(h.slice(2)); const p = P[h.slice(2)];
    if (p) { const c = CAT[p.category], imgs = pImages(p); setMeta(`${p.name}${p.model ? ' ' + p.model : ''} | Global Pack Machinery`, pSummary(p) + ' Price on request.',
      [{ '@context': 'https://schema.org', '@type': 'Product', name: p.name, category: c.name, description: p.description ? p.description.join(' ') : (p.about || c.intro), brand: { '@type': 'Brand', name: 'Global Pack Machinery' }, ...(p.model ? { model: p.model, mpn: p.model } : {}), ...(imgs.length ? { image: imgs.length > 1 ? imgs.map(x => BASE + x) : BASE + imgs[0] } : {}) },
       bc([['#home', 'Home'], ['#products', 'Products'], ['#c-' + c.id, c.name], ['#p-' + p.id, p.name]])]); }
  } else html = V.notfound();
  lbClose(false);
  main.innerHTML = html;
  document.body.classList.toggle('pg-p', h.startsWith('p-'));
  $$('.nav [data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === nav));
  $$('.dd > button').forEach(a => a.classList.toggle('on', nav === 'products'));
  closeDrawer(); setDD(false);
  window.scrollTo(0, 0);
  if (h === 'home') startSlider(); else clearTimeout(timer);
  pvWatch();
  const mq = $('.mbar .enq'); if (mq) { if (h.startsWith('p-') && P[h.slice(2)]) mq.dataset.product = h.slice(2); else delete mq.dataset.product; }
}
window.addEventListener('hashchange', route);
route();
}
