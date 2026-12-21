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
  plus:'<path d="M12 5v14M5 12h14"/>',
  zoom:'<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21M11 8v6M8 11h6"/>'
};
const ui = (k, cls = '') => I(UI[k] || UI.grid, cls);
const waIcon = (cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3z"/></svg>`;
/* GPM's logo, redrawn sharp: "Gl(o)bal" in blue with the red target "o", then "Pack / Machinery". */
const LOGO = `<span class="gpm-logo" aria-hidden="true"><b>Gl<i></i>bal</b><span><em>Pack</em><em>Machinery</em></span></span>`;

/* ---------- picks (all from the client's own catalogue and listings) ---------- */
const SLIDES = [
  { img:'assets/img/hero/m1.webp', th:'assets/img/hero/t1.webp', label:'Band sealers', title:'Continuous band sealers', cat:'continuous-band-sealer-machine', w:760, h:682 },
  { img:'assets/img/hero/m2.webp', th:'assets/img/hero/t2.webp', label:'Liquid filling', title:'Liquid filling machines', cat:'liquid-filling-machine', w:760, h:526 },
  { img:'assets/img/hero/m3.webp', th:'assets/img/hero/t3.webp', label:'Pouch packing', title:'Pouch packaging machines', cat:'automatic-pouch-packaging-machine', w:381, h:760 },
  { img:'assets/img/hero/m4.webp', th:'assets/img/hero/t4.webp', label:'Shrink wrapping', title:'Shrink wrapping machines', cat:'shrink-wrapping-machine', w:760, h:541 }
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

/* ---------- enquiry form (saved in this browser only, as on the current demo) ---------- */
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
    <p class="note">Demo preview: enquiries are saved in this browser only and are not sent anywhere.</p>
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
  f.outerHTML = `<div class="eform"><div class="done"><span class="tick">${ui('check')}</span><h3>Thank you, ${esc(d.name.trim())}</h3>
    <p>Your enquiry${prod ? ` for <b>${esc(prod.name)}</b>` : ''} is noted in this preview.</p>
    <p class="note">Nothing was sent. On the live site it will reach the Global Pack team and show up in the CRM as a new enquiry.</p>
    <a class="btn btn-wa" href="${esc(prod ? waFor(prod.name) : WA)}" target="_blank" rel="noopener">${waIcon()} Continue on WhatsApp</a></div></div>`;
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
  <a class="btn btn-pri sm" href="#products">View all ${C.products.length} machines</a><a class="btn btn-wa sm" href="${esc(waText('Hi, please help me choose a packaging machine.'))}" target="_blank" rel="noopener">${waIcon()} WhatsApp</a></div></div>`;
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
  <div class="dr-cta"><a class="btn btn-pri wide" href="${TEL}">${ui('phone')} Call ${esc(PHONE_TXT)}</a><a class="btn btn-wa wide" href="${WA}" target="_blank" rel="noopener">${waIcon()} WhatsApp us</a></div></div>`;
function closeDrawer() { drawer.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('dlock'); }
burger.addEventListener('click', () => { drawer.classList.add('open'); burger.setAttribute('aria-expanded', 'true'); document.body.classList.add('dlock'); });
drawer.addEventListener('click', e => { if (e.target === drawer || e.target.closest('#drClose') || e.target.closest('.dr-in nav a')) closeDrawer(); });

/* search: one index of categories and machines */
const INDEX = [...C.categories.map(c => ({ t: c.name, h: '#c-' + c.id, k: 'Category', img: catImg(c), i: c.icon })),
  ...C.products.map(p => ({ t: p.name, h: '#p-' + p.id, k: CAT[p.category].name, img: p.image, i: CAT[p.category].icon }))];
const norm = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ');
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
sform.addEventListener('submit', e => { e.preventDefault(); const v = q.value.trim(); hideResults(); q.blur(); location.hash = 'products'; setTimeout(() => { const f = $('#pfilter'); if (f) { f.value = v; f.dispatchEvent(new Event('input')); } }, 0); closeSearch(); });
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
    <div class="eb-acts"><a class="btn btn-pri" href="${TEL}">${ui('phone')} ${esc(PHONE_TXT)}</a><a class="btn btn-wa" href="${esc(waText('Hi, I would like a quote for a packaging machine.'))}" target="_blank" rel="noopener">${waIcon()} WhatsApp us</a></div>
    ${contactList()}</div></div></section>`;

/* Popular categories: four design options shown one under another, for the client to pick one (Dec 2026). */
const OPT_CATS = () => HOME_CATS.map(id => CAT[id]).filter(Boolean);
const shortName = n => n.replace(/ Machine$/, '');
const mCount = c => `${c.products.length} machine${c.products.length > 1 ? 's' : ''}`;
const optHead = (n, name, about) => `<div class="op-tag"><span>Option ${n}</span><b>${esc(name)}</b><small>${esc(about)}</small></div>
  <div class="op-head"><div><span class="kick">Our product range</span><h2>Popular machine categories</h2></div><a class="tlink" href="#products">See all ${C.categories.length} categories ${ui('arrow')}</a></div>`;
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
  const o2 = cats.map((c, i) => `<a class="op-tile op-bt${tileSize(i)}" href="#c-${esc(c.id)}"><span class="op-pic">${i === 0 ? '<span class="op-badge">Most popular</span>' : ''}${optImg(c)}</span>
    <span class="op-txt row"><span><b>${esc(c.name)}</b><small>${mCount(c)}</small></span><span class="op-pill"><span>View range</span>${ui('arrow')}</span></span></a>`).join('');
  const o3 = cats.map(c => `<div class="op-flip op-card"><div class="op-in">
    <div class="op-face op-front"><div class="op-pic white">${optImg(c)}</div>
      <div class="op-txt"><b class="op-2l">${esc(c.name)}</b><small>${mCount(c)}</small><button type="button" class="btn btn-line sm op-see" data-flip>See machines</button></div></div>
    ${optBack(c, 3)}</div></div>`).join('');
  const o4 = cats.map(c => `<a class="op-fc" href="#c-${esc(c.id)}"><span class="op-pic sq">${optImg(c)}</span>
    <span class="op-txt row"><span><b>${esc(c.name)}</b><small>${mCount(c)}</small></span>${ui('arrow', 'op-ar')}</span></a>`).join('');
  return `<section class="sec op-sec"><div class="wrap">${optHead(1, 'Bento flip', 'Big bento tiles that flip over to show the machines in each category.')}<div class="op-bento">${o1}</div></div></section>
  <section class="sec op-sec tint"><div class="wrap">${optHead(2, 'Clean bento', 'Bento tiles with a View range button that opens on hover.')}<div class="op-bento">${o2}</div></div></section>
  <section class="sec op-sec"><div class="wrap">${optHead(3, 'Flip cards', 'Equal cards that flip over to show three machines from the range.')}<div class="op-grid">${o3}</div></div></section>
  <section class="sec op-sec tint"><div class="wrap">${optHead(4, 'Focus cards', 'The card under the mouse stands out and the others soften.')}<div class="op-grid op-focus">${o4}</div></div></section>`;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-flip]'); if (!b) return; e.preventDefault(); b.closest('.op-flip').classList.toggle('on'); });

V.home = () => `
  <section class="hero"><div class="wrap hero-in">
    <div class="hero-t">
      <span class="eyebrow">${ui('factory')}Packaging Machines Manufacturer in Vasai Since ${CO.established}</span>
      <h1>Industrial Packaging Machines for <span>Sealing, Filling &amp; Packing</span> Lines</h1>
      <p class="sub">Band sealers, pouch packing, liquid and powder fillers, shrink wrapping and conveyors, built to your product and pack size.</p>
      <div class="ctas"><a class="btn btn-pri lg" href="#enquire" data-scroll>Get a Quote ${ui('arrow')}</a><a class="btn btn-wa lg" href="${esc(waText('Hi, I would like details of your packaging machines.'))}" target="_blank" rel="noopener">${waIcon()} WhatsApp Us</a><a class="tlink" href="#products">View All Machines ${ui('arrow')}</a></div>
      ${trustStrip()}
    </div>
    <div class="hero-v" id="heroV" aria-roledescription="carousel" aria-label="Machine highlights">
      <div class="hv-stage">
        <span class="hv-glow" aria-hidden="true"></span>
        ${SLIDES.map((x, i) => `<a class="hv-slide${i ? '' : ' on'}" href="#c-${x.cat}" aria-hidden="${i ? 'true' : 'false'}" tabindex="${i ? -1 : 0}">
          <span class="hv-cap"><small>Made in Vasai</small><b>${esc(x.title)}</b><span class="hv-go">View range ${ui('arrow')}</span></span>
          <span class="hv-img"><img src="${x.img}" alt="${esc(x.title)} by Global Pack Machinery" width="${x.w}" height="${x.h}"${i ? ' loading="lazy"' : ' fetchpriority="high"'}></span></a>`).join('')}
        <button type="button" class="hn prev" data-d="-1" aria-label="Previous">${ui('left')}</button><button type="button" class="hn next" data-d="1" aria-label="Next">${ui('right')}</button>
      </div>
      <div class="hv-tabs" role="tablist">${SLIDES.map((x, i) => `<button type="button" class="hv-tab${i ? '' : ' on'}" data-i="${i}" role="tab" aria-selected="${i ? 'false' : 'true'}"><img src="${x.th}" alt="" width="110" height="80"><span>${esc(x.label)}</span><i></i></button>`).join('')}</div>
    </div>
  </div></section>

  ${catOptions()}

  <section class="sec tint"><div class="wrap">
    ${head('Featured machines', 'Machines buyers ask for most')}
    <div class="pgrid four">${FEATURED.slice(0, 4).map(id => P[id]).filter(Boolean).map(p => `<article class="pcard feat"><a class="pc-img" href="#p-${esc(p.id)}" tabindex="-1" aria-hidden="true">${pic(p)}</a>
      <div class="pc-b"><small>${esc(CAT[p.category].name)}</small><h3><a href="#p-${esc(p.id)}">${esc(p.name)}</a></h3>
      <div class="pc-acts"><a class="btn btn-line sm" href="#p-${esc(p.id)}">View Details</a><a class="btn btn-wa sm" href="${esc(waFor(p.name))}" target="_blank" rel="noopener">${waIcon()} WhatsApp</a></div></div></article>`).join('')}</div></div></section>

  <section class="sec who"><div class="wrap who-in">
    <div class="who-t">${head('Who we are', 'Packaging machines, made in Vasai since ' + CO.established, '', 'left')}
      <p class="lead">Global Pack Machinery is a manufacturer, trader, exporter and supplier of packaging machinery, run by its proprietor ${esc(CO.proprietor)} from Shivam Industrial Estate, Vasai East.</p>
      <a class="tlink" href="#about">More about us ${ui('arrow')}</a></div>
    <div class="why why-sm">${WHY.map(([i, t, d]) => `<div><span class="wi">${ui(i)}</span><b>${esc(t)}</b><p>${esc(d)}</p></div>`).join('')}</div></div></section>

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
const WM = 'assets/img/logo/global-pack-logo.webp';
const wmark = cls => `<img class="${cls}" src="${WM}" alt="" aria-hidden="true" width="600" height="110" draggable="false">`;
const pImages = p => p.images && p.images.length ? p.images : (p.image ? [p.image] : []);
const pSummary = p => { const t = p.description && p.description[0]; return !t ? (p.about || CAT[p.category].intro) : t.length > 160 ? t.slice(0, t.lastIndexOf(' ', 157)) + '...' : t; };
const photoAlt = (p, i, n) => n > 1 ? `${p.name} photo ${i + 1} of ${n}` : p.name;
const gallery = p => {
  const imgs = pImages(p), n = imgs.length;
  return `<div class="pd-gal" data-gal="${esc(p.id)}">
    <div class="pd-img"><button type="button" class="pd-open" aria-label="Enlarge photo: ${esc(photoAlt(p, 0, n))}">
      <img class="pd-main" src="${esc(imgs[0])}" alt="${esc(photoAlt(p, 0, n))}" width="640" height="480" fetchpriority="high">
      <span class="pd-hint">${ui('zoom')}<span class="h-mouse">Click to enlarge</span><span class="h-touch">Tap to enlarge</span></span>
      ${wmark('pd-wm')}</button></div>
    ${n > 1 ? `<div class="pd-thumbs" style="--cols:${Math.max(4, Math.min(n, 6))}" aria-label="Photos of ${esc(p.name)}">${imgs.map((src, i) => `<button type="button" class="pd-th${i ? '' : ' on'}" data-i="${i}" aria-current="${i ? 'false' : 'true'}" aria-label="Show ${esc(photoAlt(p, i, n))}"><img src="${esc(src)}" alt="${esc(photoAlt(p, i, n))}" loading="lazy" width="160" height="120"></button>`).join('')}</div>` : ''}
  </div>`;
};
const listCard = (title, icon, items, cls) => `<div class="pd-list ${cls}"><h2>${ui(icon)}${esc(title)}</h2><ul>${items.map(x => `<li>${ui('check')}<span>${esc(x)}</span></li>`).join('')}</ul></div>`;

V.p = pid => {
  const p = P[pid]; if (!p) return V.notfound();
  const c = CAT[p.category];
  const specs = Object.entries(p.specs || {});
  const rel = photoFirst(catProducts(c).filter(x => x.id !== pid)).slice(0, 4);
  const rich = !!(p.images && p.images.length);
  const desc = p.description && p.description.length ? p.description : null;
  const feats = p.optionalFeatures || [], apps = p.applications || [];
  track('product_view', { product: pid });
  return `<section class="phead slim"><div class="wrap">${crumbs([['#home', 'Home'], ['#products', 'Products'], ['#c-' + c.id, c.name], ['', p.name]])}</div></section>
  <section class="wrap pd">
    <div class="pd-media">${rich ? gallery(p) : `<div class="pd-img">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" width="640" height="480">` : ph(c.icon, true)}</div>`}${p.ai ? '<p class="pd-note">Representative image. The actual machine may differ.</p>' : ''}</div>
    <div class="pd-t">
      <a class="eyebrow" href="#c-${esc(c.id)}">${ui(c.icon)}${esc(c.name)}</a>
      <h1>${esc(p.name)}</h1>${p.model ? `<span class="pd-model">Model: <b>${esc(p.model)}</b></span>` : ''}
      ${desc ? `<div class="pd-desc">${desc.map(t => `<p>${esc(t)}</p>`).join('')}</div>` : `<p class="pd-about">${esc(p.about || c.intro)}</p>`}
      <p class="pd-price">${ui('chat')}<span><b>Price on request.</b> Quoted for your product and pack size.</span></p>
      <div class="pd-acts"><button class="btn btn-pri lg enq" type="button" data-product="${esc(p.id)}">Get Best Quote</button><a class="btn btn-wa lg" href="${esc(waFor(p.name))}" target="_blank" rel="noopener">${waIcon()} WhatsApp</a><a class="btn btn-line lg" href="${TEL}">${ui('phone')} Call</a></div>
      <ul class="pd-pts"><li>${ui('tune')}Set up for your product and pack size</li><li>${ui('wrench')}Repair and maintenance support</li><li>${ui('globe')}Supplied across India and exported</li></ul>
    </div>
  </section>
  <section class="sec tint pd-more"><div class="wrap pd-grid">
    <div class="pd-spec"><h2>${rich ? 'Technical details' : 'Key specifications'}</h2>
      ${specs.length ? `<table class="spec"><tbody>${specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table><p class="note">Specifications as listed by Global Pack Machinery. Options can change with your requirement.</p>`
        : `<div class="ask"><span class="ai">${ui('chat')}</span><div><b>Specifications on request</b><p>The team shares the full specifications for this model, matched to your product and output.</p><a class="btn btn-wa sm" href="${esc(waText(`Hi, please share the specifications of the ${p.name}.`))}" target="_blank" rel="noopener">${waIcon()} Ask on WhatsApp</a></div></div>`}
    </div>
    ${formHTML(p.id, 'Enquire about this machine')}
  </div></section>
  ${feats.length || apps.length ? `<section class="sec pd-extra"><div class="wrap pd-lists${feats.length && apps.length ? '' : ' one'}">
    ${feats.length ? listCard('Optional features', 'plus', feats, 'feat') : ''}${apps.length ? listCard('Applications', 'layers', apps, 'apps') : ''}</div></section>` : ''}
  ${rel.length ? `<section class="sec${feats.length || apps.length ? ' tint' : ''}"><div class="wrap">${head('Same category', 'Related machines')}<div class="pgrid four">${rel.map(card).join('')}</div></div></section>` : ''}`;
};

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
  $('.pd-open', g).setAttribute('aria-label', 'Enlarge photo: ' + photoAlt(p, i, n));
  $$('.pd-th', g).forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-current', String(k === i)); });
}
function lbShow(i) {
  const imgs = pImages(LB.p), n = imgs.length;
  LB.i = (i + n) % n;
  lbImg.src = imgs[LB.i]; lbImg.alt = photoAlt(LB.p, LB.i, n);
  lbCap.textContent = n > 1 ? `${LB.p.name} \u00b7 ${LB.i + 1} / ${n}` : LB.p.name;
  lb.classList.toggle('single', n < 2);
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

V.industries = () => pageHead('Industries We Serve', 'Pick your industry to see the machine categories that fit what you pack.', [['#home', 'Home'], ['', 'Industries']]) +
  `<section class="sec"><div class="wrap ilist">${INDUSTRIES.map(([i, t, d, cats]) => `<div class="irow"><div class="ir-h"><span class="ic">${ui(i)}</span><div><h2>${esc(t)}</h2><p>${esc(d)}</p></div></div>
    <div class="ir-cats">${cats.filter(id => CAT[id]).map(id => catCard(CAT[id])).join('')}</div></div>`).join('')}</div></section>${enquiryBand()}`;

V.about = () => {
  const facts = [['Nature of business', CO.business], ['Established', CO.established], ['Proprietor', CO.proprietor], ['Legal status', CO.legal], ['Employees', CO.employees], ['GST number', CO.gst], ['IEC code', CO.iec], ['Udyam registration', CO.udyam], ['Export markets', CO.exports.join(', ')]];
  const pics = ['vertical-band-sealer-machine', 'automatic-liquid-filling-machine', 'automatic-cup-sealing-machine', 'vffs-cup-filler-machine'].map(id => P[id]).filter(Boolean);
  return pageHead('About Global Pack Machinery', 'Packaging machines built in Vasai East since ' + CO.established + '.', [['#home', 'Home'], ['', 'About Us']]) +
  `<section class="sec"><div class="wrap ab">
    <div>${head('Company profile', 'Built in Vasai, working across India', '', 'left')}
      <p class="lead">Global Pack Machinery is run by its proprietor, ${esc(CO.proprietor)}, from its works at Shivam Industrial Estate, Vasai East.</p>
      <p>The range covers ${C.categories.length} categories and ${C.products.length} machines: band sealers and pneumatic sealers, shrink wrapping, liquid, paste and powder filling, pouch packing, vacuum packing, tray, cup and tube sealing, strapping and pallet wrapping, labelling, capping, coding and conveyors.</p>
      <p>Each machine is set up for the buyer's product and pack size, and the team supports buyers with repairs and maintenance after installation.</p>
      <div class="ab-pics">${pics.map(x => `<span><img src="${esc(x.image)}" alt="${esc(x.name)}" loading="lazy" width="640" height="480"></span>`).join('')}</div>
    </div>
    <div class="ab-r"><table class="spec"><caption>Company facts</caption><tbody>${facts.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>
  </div></section>
  <section class="sec tint"><div class="wrap"><div class="why">${WHY.map(([i, t, d]) => `<div><span class="wi">${ui(i)}</span><b>${esc(t)}</b><p>${esc(d)}</p></div>`).join('')}</div></div></section>
  ${ratingsBand()}`;
};

V.contact = () => pageHead('Contact Global Pack Machinery', 'Call, WhatsApp or visit our works in Vasai East.', [['#home', 'Home'], ['', 'Contact']]) +
  `<section class="sec"><div class="wrap con">
    <div class="con-l"><div class="eb-acts"><a class="btn btn-pri" href="${TEL}">${ui('phone')} ${esc(PHONE_TXT)}</a><a class="btn btn-wa" href="${WA}" target="_blank" rel="noopener">${waIcon()} WhatsApp us</a></div>${contactList()}
      <a class="insta" href="${IG}" target="_blank" rel="noopener">${ui('insta')}@${esc(CO.instagram)}</a></div>
    ${formHTML('', 'Send your requirement')}</div></section>
  <section class="sec tint map-sec"><div class="wrap">${head('Find us', 'Shivam Industrial Estate, Vasai East')}${mapBox()}
    <div class="center"><a class="btn btn-pri" href="${DIRECTIONS}" target="_blank" rel="noopener">${ui('nav')} Get directions</a></div></div></section>`;

V.notfound = () => `<div class="wrap empty-page"><h1>Page not found</h1><p>This page does not exist.</p><a class="btn btn-pri" href="#home">Go to home</a></div>`;

/* ---------- footer ---------- */
const TOP = FEAT_CATS.slice(0, 8);
$('#foot').innerHTML = `<div class="wrap ft">
  <div class="ft-a"><a class="logo light" href="#home" aria-label="Global Pack Machinery home">${LOGO}</a>
    <p>Manufacturer, trader, exporter and supplier of packaging machines in Vasai East since ${CO.established}.</p>
    <div class="ft-soc"><a href="${WA}" target="_blank" rel="noopener" aria-label="WhatsApp">${waIcon()}</a><a href="${IG}" target="_blank" rel="noopener" aria-label="Instagram">${ui('insta')}</a><a href="mailto:${esc(CO.email)}" aria-label="Email">${ui('mail')}</a></div></div>
  <div><h4>Top categories</h4>${TOP.map(c => `<a href="#c-${esc(c.id)}">${esc(c.name)}</a>`).join('')}</div>
  <div><h4>Quick links</h4><a href="#home">Home</a><a href="#about">About Us</a><a href="#products">All Machines</a><a href="#industries">Industries</a><a href="#contact">Contact</a></div>
  <div><h4>Contact</h4><p>${CO.address.map(esc).join('<br>')}</p><a href="${TEL}">${ui('phone')}${esc(PHONE_TXT)}</a><a href="${WA}" target="_blank" rel="noopener">${waIcon()}WhatsApp</a><a href="mailto:${esc(CO.email)}">${ui('mail')}${esc(CO.email)}</a><span>${ui('clock')}${esc(CO.hours)}</span></div>
</div><div class="fbot"><div class="wrap"><span>&copy; 2026 Global Pack Machinery</span><span class="credit">Website by <a href="https://printsahaj.com/" target="_blank" rel="noopener">PrintSahaj</a></span></div></div>`;

/* ---------- hero visual: 4 slides, 6s, pauses on hover, swipe on phones ---------- */
let timer = null, cur = 0;
function showSlide(i) {
  const s = $$('.hv-slide'); if (!s.length) return;
  cur = (i + s.length) % s.length;
  s.forEach((x, k) => { x.classList.toggle('on', k === cur); x.setAttribute('aria-hidden', String(k !== cur)); x.tabIndex = k === cur ? 0 : -1; });
  $$('.hv-tab').forEach((d, k) => { d.classList.toggle('on', k === cur); d.setAttribute('aria-selected', String(k === cur)); });
}
function startSlider() {
  clearInterval(timer);
  const v = $('#heroV'); if (!v) return;
  cur = 0;
  const run = () => { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => showSlide(cur + 1), 6000); };
  v.addEventListener('mouseenter', () => clearInterval(timer));
  v.addEventListener('mouseleave', run);
  v.addEventListener('click', e => { const d = e.target.closest('.hn'), t = e.target.closest('.hv-tab'); if (d) showSlide(cur + +d.dataset.d); if (t) showSlide(+t.dataset.i); if (d || t) run(); });
  let x0 = null;
  v.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  v.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { showSlide(cur + (dx < 0 ? 1 : -1)); run(); } x0 = null; });
  run();
}
document.addEventListener('click', e => { const a = e.target.closest('[data-scroll]'); if (!a) return; e.preventDefault(); const t = $(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth' }); });

/* ---------- page titles, descriptions and structured data ---------- */
const META = {
  home: ['Packaging Machines Manufacturer in Vasai | Global Pack Machinery', `Global Pack Machinery, Vasai East: band sealers, pouch packing, liquid and powder fillers, shrink wrapping and conveyors. ${C.products.length} machines in ${C.categories.length} categories.`],
  products: ['All Packaging Machines | Global Pack Machinery', `Browse ${C.products.length} packaging machines in ${C.categories.length} categories from Global Pack Machinery, Vasai East.`],
  about: ['About Us | Global Pack Machinery, Vasai', `Global Pack Machinery has built packaging machines in Vasai East since ${CO.established}. Proprietor ${CO.proprietor}.`],
  industries: ['Industries We Serve | Global Pack Machinery', 'Packaging machines for food, spices, pharma, chemicals, dairy and logistics.'],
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
  if (h === 'home') startSlider(); else clearInterval(timer);
}
window.addEventListener('hashchange', route);
route();
}
