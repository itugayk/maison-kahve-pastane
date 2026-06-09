// Maison Kahve & Pastane — temsilî SVG görsel üreticisi
// Sıcak kahve/krem/karamel paletinde tutarlı, düz illüstrasyon stili.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUB = join(__dirname, '..', 'public');

const C = {
  coffee950: '#2a1c12',
  coffee900: '#3a2819',
  coffee800: '#4d3522',
  coffee700: '#6f4e37',
  coffee500: '#9c7558',
  coffee300: '#d2b59f',
  caramel400: '#d4a017',
  caramel300: '#e6bb55',
  caramel200: '#efd28a',
  cream50: '#faf6f0',
  cream100: '#f3ece2',
  cream200: '#ebe0d0',
  cream300: '#ddccb6',
  sage: '#7d9b6a',
  choco: '#4a2c1a',
  raspberry: '#b03a5b',
  avocado: '#8aa86a',
  egg: '#f4c430',
};

function write(rel, body) {
  const full = join(PUB, rel);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, body.trim() + '\n');
  console.log('✓', rel);
}

// Ortak: yumuşak grenli/dokulu arka plan
function bg(id, top, bottom) {
  return `
  <defs>
    <linearGradient id="bg-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${top}"/>
      <stop offset="1" stop-color="${bottom}"/>
    </linearGradient>
    <radialGradient id="glow-${id}" cx="0.5" cy="0.42" r="0.65">
      <stop offset="0" stop-color="${C.caramel200}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${C.caramel200}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg-${id})"/>
  <rect width="100%" height="100%" fill="url(#glow-${id})"/>`;
}

// Buhar dalgaları
function steam(cx, y) {
  return `
  <g stroke="${C.cream200}" stroke-width="5" fill="none" opacity="0.5" stroke-linecap="round">
    <path d="M${cx - 26} ${y} q-12 -26 0 -52 q12 -26 0 -52"/>
    <path d="M${cx} ${y} q-12 -26 0 -52 q12 -26 0 -52"/>
    <path d="M${cx + 26} ${y} q-12 -26 0 -52 q12 -26 0 -52"/>
  </g>`;
}

// ---- Ürün karoları (800x600) ----
const PW = 800;
const PH = 600;
function product(id, inner, top = C.cream100, bottom = C.cream200) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PW} ${PH}" width="${PW}" height="${PH}" role="img">
  ${bg(id, top, bottom)}
  <ellipse cx="400" cy="500" rx="250" ry="34" fill="${C.coffee950}" opacity="0.12"/>
  ${inner}
</svg>`;
}

// Kahve fincanı (flat white / cappuccino)
function cupArt(latteArt = true) {
  return `
  ${steam(400, 250)}
  <g transform="translate(400 320)">
    <ellipse cx="0" cy="0" rx="150" ry="44" fill="${C.cream50}"/>
    <path d="M-150 0 a150 44 0 0 0 300 0 v8 a150 60 0 0 1 -300 0 Z" fill="${C.cream200}"/>
    <path d="M-150 0 a150 44 0 0 0 300 0 l-6 96 a144 40 0 0 1 -288 0 Z" fill="${C.cream50}"/>
    <ellipse cx="0" cy="0" rx="132" ry="36" fill="${C.coffee700}"/>
    <ellipse cx="0" cy="0" rx="132" ry="36" fill="none" stroke="${C.coffee500}" stroke-width="3" opacity="0.5"/>
    ${latteArt ? `<path d="M0 -22 C-30 -10 -30 18 0 26 C30 18 30 -10 0 -22 Z M0 -8 C-14 -2 -14 12 0 16 C14 12 14 -2 0 -8 Z" fill="${C.cream100}" opacity="0.92"/>` : ''}
    <path d="M150 26 q70 6 70 60 q0 54 -70 60 l0 -22 q44 -4 44 -38 q0 -34 -44 -38 Z" fill="${C.cream50}"/>
  </g>
  <ellipse cx="400" cy="468" rx="190" ry="30" fill="${C.cream300}"/>`;
}

// V60 / filtre demleme
function pourArt() {
  return `
  ${steam(400, 220)}
  <g transform="translate(400 300)">
    <path d="M-90 -30 L90 -30 L40 70 L-40 70 Z" fill="${C.cream50}"/>
    <path d="M-90 -30 L90 -30 L70 8 L-70 8 Z" fill="${C.coffee300}"/>
    <ellipse cx="0" cy="-30" rx="90" ry="20" fill="${C.coffee700}"/>
    <rect x="-14" y="70" width="28" height="40" fill="${C.cream200}"/>
    <ellipse cx="0" cy="150" rx="120" ry="30" fill="${C.cream50}"/>
    <path d="M-120 150 a120 30 0 0 0 240 0 l-16 34 a104 24 0 0 1 -208 0 Z" fill="${C.cream200}"/>
    <ellipse cx="0" cy="150" rx="100" ry="22" fill="${C.coffee700}"/>
  </g>`;
}

// Cold brew (uzun bardak)
function coldBrewArt() {
  return `
  <g transform="translate(400 230)">
    <rect x="-70" y="0" width="140" height="240" rx="16" fill="${C.cream50}" opacity="0.55"/>
    <rect x="-70" y="70" width="140" height="170" rx="16" fill="${C.coffee700}"/>
    <rect x="-70" y="70" width="140" height="40" fill="${C.coffee500}" opacity="0.6"/>
    <rect x="-58" y="20" width="36" height="36" rx="6" fill="${C.cream100}" opacity="0.7"/>
    <rect x="6" y="40" width="34" height="34" rx="6" fill="${C.cream100}" opacity="0.55"/>
    <rect x="-20" y="100" width="30" height="30" rx="6" fill="${C.cream100}" opacity="0.45"/>
    <rect x="48" y="-40" width="14" height="150" rx="7" fill="${C.caramel300}"/>
  </g>`;
}

// Türk kahvesi (cezve + fincan)
function turkishArt() {
  return `
  ${steam(360, 250)}
  <g transform="translate(330 320)">
    <ellipse cx="0" cy="0" rx="70" ry="20" fill="${C.cream50}"/>
    <path d="M-70 0 a70 20 0 0 0 140 0 l-8 66 a62 16 0 0 1 -124 0 Z" fill="${C.cream100}"/>
    <ellipse cx="0" cy="0" rx="56" ry="14" fill="${C.coffee900}"/>
  </g>
  <g transform="translate(500 300)">
    <path d="M-40 -60 L40 -60 L28 40 L-28 40 Z" fill="${C.caramel400}"/>
    <path d="M-40 -60 L40 -60 L36 -34 L-36 -34 Z" fill="${C.caramel300}"/>
    <path d="M28 -40 q50 0 46 44 q-4 40 -40 40 l-6 -18 q22 -2 24 -24 q2 -22 -22 -24 Z" fill="${C.caramel400}"/>
    <rect x="-50" y="40" width="100" height="14" rx="6" fill="${C.coffee700}"/>
  </g>`;
}

// Yuvarlak cheesecake / dilim üstü
function cheesecakeArt(topColor = C.caramel300) {
  return `
  <g transform="translate(400 330)">
    <ellipse cx="0" cy="40" rx="180" ry="46" fill="${C.cream50}"/>
    <path d="M-180 40 a180 46 0 0 0 360 0 v-44 a180 46 0 0 1 -360 0 Z" fill="${C.coffee300}"/>
    <ellipse cx="0" cy="-4" rx="180" ry="46" fill="${C.caramel200}"/>
    <ellipse cx="0" cy="-10" rx="172" ry="42" fill="${topColor}"/>
    <ellipse cx="0" cy="-10" rx="172" ry="42" fill="none" stroke="${C.caramel400}" stroke-width="3" opacity="0.6"/>
    <path d="M-60 -20 q60 -26 120 0" stroke="${C.coffee950}" stroke-width="4" fill="none" opacity="0.25"/>
  </g>`;
}

// Tiramisu / kaşık tatlısı (kâse)
function tiramisuArt() {
  return `
  <g transform="translate(400 320)">
    <path d="M-150 -10 a150 40 0 0 0 300 0 l-10 90 a140 36 0 0 1 -280 0 Z" fill="${C.cream50}"/>
    <ellipse cx="0" cy="-10" rx="150" ry="40" fill="${C.coffee800}"/>
    <ellipse cx="0" cy="-12" rx="140" ry="36" fill="${C.cream200}"/>
    <ellipse cx="0" cy="-12" rx="140" ry="36" fill="${C.coffee700}" opacity="0.25"/>
    <g fill="${C.choco}" opacity="0.55">
      <circle cx="-60" cy="-18" r="3"/><circle cx="-20" cy="-6" r="3"/><circle cx="40" cy="-20" r="3"/>
      <circle cx="80" cy="-4" r="3"/><circle cx="10" cy="-22" r="3"/><circle cx="-90" cy="-2" r="3"/>
    </g>
  </g>`;
}

// Brownie / sufle (kare dilim + dondurma)
function brownieArt() {
  return `
  <g transform="translate(380 330)">
    <path d="M-120 -30 L40 -60 L120 0 L-40 30 Z" fill="${C.choco}"/>
    <path d="M-120 -30 L-40 30 L-40 80 L-120 20 Z" fill="${C.coffee900}"/>
    <path d="M-40 30 L120 0 L120 50 L-40 80 Z" fill="${C.coffee950}"/>
    <path d="M-110 -28 L34 -54" stroke="${C.caramel300}" stroke-width="4" opacity="0.5"/>
  </g>
  <g transform="translate(470 270)">
    <circle cx="0" cy="0" r="46" fill="${C.cream50}"/>
    <circle cx="0" cy="0" r="46" fill="${C.cream200}" opacity="0.5"/>
    <path d="M-30 0 a30 16 0 0 0 60 0" stroke="${C.caramel400}" stroke-width="5" fill="none" opacity="0.6"/>
  </g>`;
}

// Katlı pasta dilimi (çikolata / red velvet)
function sliceArt(spongeA = C.choco, spongeB = C.coffee800, cream = C.cream100) {
  return `
  <g transform="translate(400 300)">
    <path d="M0 -120 L150 60 L-150 60 Z" fill="${spongeA}"/>
    <path d="M0 -120 L40 -72 L-40 -72 Z" fill="${spongeB}"/>
    <path d="M-110 8 L110 8 L96 30 L-96 30 Z" fill="${cream}"/>
    <path d="M-72 -50 L72 -50 L58 -28 L-58 -28 Z" fill="${cream}"/>
    <ellipse cx="0" cy="-118" rx="10" ry="10" fill="${C.raspberry}"/>
    <path d="M-150 60 L150 60 L150 92 L-150 92 Z" fill="${C.cream50}"/>
  </g>`;
}

// Havuçlu kek dilimi
function carrotArt() {
  return sliceArt('#c8843e', '#b9742f', C.cream50);
}

// Limonlu tart
function tartArt() {
  return `
  <g transform="translate(400 330)">
    <ellipse cx="0" cy="20" rx="170" ry="44" fill="${C.coffee300}"/>
    <path d="M-170 20 a170 44 0 0 0 340 0 v-20 a170 44 0 0 1 -340 0 Z" fill="${C.coffee500}"/>
    <ellipse cx="0" cy="0" rx="170" ry="44" fill="${C.caramel300}"/>
    <ellipse cx="0" cy="-2" rx="150" ry="36" fill="${C.egg}"/>
    <g fill="${C.cream50}" opacity="0.9">
      <path d="M-90 -6 q20 -22 40 0 q-20 14 -40 0Z"/>
      <path d="M-10 -10 q20 -22 40 0 q-20 14 -40 0Z"/>
      <path d="M60 -4 q20 -22 40 0 q-20 14 -40 0Z"/>
    </g>
  </g>`;
}

// Serpme brunch tabağı (kuş bakışı)
function brunchArt() {
  return `
  <g transform="translate(400 300)">
    <circle cx="0" cy="0" r="200" fill="${C.cream50}"/>
    <circle cx="0" cy="0" r="200" fill="none" stroke="${C.cream300}" stroke-width="6"/>
    <circle cx="-80" cy="-70" r="46" fill="${C.egg}"/><circle cx="-80" cy="-70" r="20" fill="#fff"/>
    <circle cx="60" cy="-90" r="40" fill="${C.sage}"/>
    <rect x="20" y="20" width="120" height="60" rx="10" fill="${C.cream200}"/>
    <circle cx="-110" cy="40" r="38" fill="${C.raspberry}" opacity="0.85"/>
    <circle cx="-30" cy="90" r="34" fill="${C.caramel400}"/>
    <circle cx="110" cy="-10" r="30" fill="${C.choco}"/>
    <circle cx="40" cy="-20" r="14" fill="${C.coffee500}"/>
  </g>`;
}

// Avokado tost
function toastArt() {
  return `
  <g transform="translate(400 320)">
    <path d="M-160 0 q0 -70 80 -70 q80 0 160 0 q70 0 70 60 q0 50 -70 50 l-180 0 q-60 0 -60 -40 Z" fill="${C.caramel300}"/>
    <path d="M-150 -6 q0 -54 70 -54 q70 0 150 0 q56 0 56 46 q0 40 -56 40 l-170 0 q-50 0 -50 -32 Z" fill="${C.coffee300}"/>
    <g fill="${C.avocado}">
      <ellipse cx="-60" cy="-14" rx="42" ry="26"/>
      <ellipse cx="40" cy="-10" rx="46" ry="26"/>
      <ellipse cx="120" cy="-8" rx="30" ry="22"/>
    </g>
    <circle cx="-30" cy="-30" r="22" fill="${C.egg}"/>
    <circle cx="-30" cy="-30" r="9" fill="#fff"/>
    <g fill="${C.raspberry}" opacity="0.6">
      <circle cx="60" cy="-26" r="4"/><circle cx="90" cy="-8" r="4"/><circle cx="0" cy="0" r="4"/>
    </g>
  </g>`;
}

// Menemen (tava)
function menemenArt() {
  return `
  <g transform="translate(400 300)">
    <circle cx="0" cy="0" r="170" fill="${C.coffee900}"/>
    <circle cx="0" cy="0" r="148" fill="#c0492f"/>
    <circle cx="0" cy="0" r="148" fill="${C.raspberry}" opacity="0.2"/>
    <circle cx="-40" cy="-20" r="40" fill="${C.egg}"/>
    <circle cx="50" cy="30" r="36" fill="${C.egg}"/>
    <g fill="${C.sage}"><ellipse cx="60" cy="-50" rx="30" ry="12"/><ellipse cx="-70" cy="50" rx="26" ry="10"/></g>
    <rect x="168" y="-12" width="120" height="24" rx="12" fill="${C.coffee900}"/>
  </g>`;
}

// Pancake kulesi
function pancakeArt() {
  return `
  <g transform="translate(400 340)">
    ${[0, -34, -68, -102].map((dy, i) => `<ellipse cx="0" cy="${dy}" rx="${130 - i * 6}" ry="26" fill="${i % 2 ? C.coffee300 : C.caramel300}"/>`).join('')}
    <path d="M-120 -110 q60 -30 120 0 q-10 26 -60 26 q-50 0 -60 -26 Z" fill="${C.caramel400}"/>
    <circle cx="-30" cy="-128" r="12" fill="${C.raspberry}"/>
    <circle cx="20" cy="-122" r="12" fill="${C.raspberry}"/>
    <circle cx="-2" cy="-140" r="11" fill="${C.raspberry}"/>
    <path d="M-130 -8 q130 40 260 0 l0 18 q-130 40 -260 0 Z" fill="${C.caramel400}" opacity="0.5"/>
  </g>`;
}

// ---- Atmosfer / iç mekân sahneleri (geniş) ----
function scene(id, w, h, inner, top = C.coffee900, bottom = C.coffee950) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
  ${bg(id, top, bottom)}
  ${inner}
</svg>`;
}

function interiorInner(w, h) {
  return `
  <rect x="0" y="${h * 0.7}" width="${w}" height="${h * 0.3}" fill="${C.coffee800}"/>
  <rect x="0" y="${h * 0.68}" width="${w}" height="14" fill="${C.caramel400}" opacity="0.5"/>
  <!-- pencereler -->
  ${[0.08, 0.32, 0.56, 0.8].map((x) => `
    <rect x="${w * x}" y="${h * 0.16}" width="${w * 0.14}" height="${h * 0.4}" rx="8" fill="${C.caramel200}" opacity="0.18"/>
    <rect x="${w * x}" y="${h * 0.16}" width="${w * 0.14}" height="${h * 0.4}" rx="8" fill="none" stroke="${C.caramel300}" stroke-width="2" opacity="0.3"/>`).join('')}
  <!-- sarkıt lambalar -->
  ${[0.2, 0.5, 0.8].map((x) => `
    <line x1="${w * x}" y1="0" x2="${w * x}" y2="${h * 0.22}" stroke="${C.coffee700}" stroke-width="3"/>
    <path d="M${w * x - 26} ${h * 0.22} h52 l-12 28 h-28 Z" fill="${C.caramel400}"/>
    <circle cx="${w * x}" cy="${h * 0.27}" r="22" fill="${C.caramel200}" opacity="0.5"/>`).join('')}
  <!-- tezgah & fincanlar -->
  <rect x="${w * 0.3}" y="${h * 0.6}" width="${w * 0.4}" height="${h * 0.12}" rx="10" fill="${C.coffee700}"/>
  <g fill="${C.cream100}">
    <circle cx="${w * 0.4}" cy="${h * 0.6}" r="14"/>
    <circle cx="${w * 0.5}" cy="${h * 0.6}" r="14"/>
    <circle cx="${w * 0.6}" cy="${h * 0.6}" r="14"/>
  </g>`;
}

function counterInner(w, h) {
  return `
  <rect x="0" y="${h * 0.62}" width="${w}" height="${h * 0.38}" fill="${C.coffee800}"/>
  <rect x="0" y="${h * 0.6}" width="${w}" height="12" fill="${C.caramel300}" opacity="0.6"/>
  <!-- espresso makinesi -->
  <rect x="${w * 0.36}" y="${h * 0.3}" width="${w * 0.28}" height="${h * 0.32}" rx="12" fill="${C.coffee700}"/>
  <rect x="${w * 0.4}" y="${h * 0.36}" width="${w * 0.2}" height="${h * 0.1}" rx="6" fill="${C.caramel400}" opacity="0.5"/>
  <circle cx="${w * 0.43}" cy="${h * 0.55}" r="8" fill="${C.cream200}"/>
  <circle cx="${w * 0.57}" cy="${h * 0.55}" r="8" fill="${C.cream200}"/>
  ${steam(w * 0.5, h * 0.3).replace(/stroke-width="5"/, 'stroke-width="3"')}
  <!-- fincan kuleleri -->
  <g fill="${C.cream100}">
    <rect x="${w * 0.12}" y="${h * 0.5}" width="40" height="20" rx="4"/>
    <rect x="${w * 0.12}" y="${h * 0.46}" width="40" height="20" rx="4"/>
    <rect x="${w * 0.78}" y="${h * 0.5}" width="40" height="20" rx="4"/>
  </g>`;
}

function vitrinInner(w, h) {
  return `
  <rect x="${w * 0.06}" y="${h * 0.3}" width="${w * 0.88}" height="${h * 0.5}" rx="14" fill="${C.cream50}" opacity="0.12"/>
  <rect x="${w * 0.06}" y="${h * 0.3}" width="${w * 0.88}" height="${h * 0.5}" rx="14" fill="none" stroke="${C.caramel300}" stroke-width="2" opacity="0.4"/>
  <line x1="${w * 0.06}" y1="${h * 0.55}" x2="${w * 0.94}" y2="${h * 0.55}" stroke="${C.caramel300}" stroke-width="2" opacity="0.3"/>
  ${[0.16, 0.34, 0.52, 0.7].map((x, i) => `
    <g transform="translate(${w * x} ${h * 0.46})">
      <path d="M0 -40 L46 18 L-46 18 Z" fill="${[C.choco, C.caramel400, C.raspberry, '#c8843e'][i]}"/>
      <path d="M-40 6 L40 6 L34 18 L-34 18 Z" fill="${C.cream100}"/>
    </g>`).join('')}
  ${[0.2, 0.4, 0.6, 0.78].map((x) => `<circle cx="${w * x}" cy="${h * 0.68}" r="22" fill="${C.caramel200}"/>`).join('')}`;
}

function gardenInner(w, h) {
  return `
  <rect x="0" y="${h * 0.72}" width="${w}" height="${h * 0.28}" fill="${C.coffee800}"/>
  <g fill="${C.sage}" opacity="0.85">
    ${[0.1, 0.25, 0.5, 0.72, 0.9].map((x, i) => `
      <circle cx="${w * x}" cy="${h * (0.28 + (i % 2) * 0.08)}" r="${50 - i * 4}"/>
      <circle cx="${w * x + 30}" cy="${h * (0.34 + (i % 2) * 0.06)}" r="${40 - i * 3}"/>`).join('')}
  </g>
  <!-- masa + sandalye silüeti -->
  <rect x="${w * 0.42}" y="${h * 0.6}" width="${w * 0.16}" height="10" rx="5" fill="${C.coffee950}"/>
  <rect x="${w * 0.49}" y="${h * 0.6}" width="8" height="${h * 0.12}" fill="${C.coffee950}"/>
  <circle cx="${w * 0.5}" cy="${h * 0.58}" r="12" fill="${C.cream100}"/>`;
}

// ---- Hero (geniş sinematik) ----
function heroInner(w, h) {
  return `
  <g opacity="0.5">${counterInner(w, h)}</g>
  <g transform="translate(${w * 0.5} ${h * 0.52}) scale(1.4)">
    ${steam(0, -60).replace(/translate\([^)]*\)/, '')}
  </g>
  <g transform="translate(${w * 0.5} ${h * 0.5})">
    <ellipse cx="0" cy="60" rx="150" ry="36" fill="${C.coffee950}" opacity="0.4"/>
    <ellipse cx="0" cy="0" rx="120" ry="34" fill="${C.cream50}"/>
    <path d="M-120 0 a120 34 0 0 0 240 0 l-8 78 a112 30 0 0 1 -224 0 Z" fill="${C.cream100}"/>
    <ellipse cx="0" cy="0" rx="104" ry="28" fill="${C.coffee700}"/>
    <path d="M0 -16 C-22 -8 -22 14 0 20 C22 14 22 -8 0 -16Z" fill="${C.cream100}" opacity="0.92"/>
    <path d="M120 20 q56 4 56 50 q0 44 -56 50 l0 -18 q34 -2 34 -32 q0 -30 -34 -32Z" fill="${C.cream50}"/>
  </g>`;
}

// ============ ÜRET ============

// Hero & genel görseller
write('img/hero.svg', scene('hero', 1600, 900, heroInner(1600, 900)));
write('img/story-1.svg', scene('s1', 1000, 1200, counterInner(1000, 1200), C.coffee800, C.coffee950));
write('img/story-2.svg', scene('s2', 1000, 800, vitrinInner(1000, 800), C.coffee700, C.coffee900));
write('img/interior.svg', scene('int', 1600, 1000, interiorInner(1600, 1000)));

// Menü ürünleri
write('menu/flat-white.svg', product('fw', cupArt(true)));
write('menu/v60.svg', product('v60', pourArt()));
write('menu/karamel-latte.svg', product('kl', cupArt(true), C.cream100, C.caramel200));
write('menu/cold-brew.svg', product('cb', coldBrewArt()));
write('menu/turk-kahvesi.svg', product('tk', turkishArt()));
write('menu/cheesecake.svg', product('cc', cheesecakeArt(C.caramel300)));
write('menu/tiramisu.svg', product('ti', tiramisuArt()));
write('menu/brownie.svg', product('br', brownieArt()));
write('menu/cikolatali-pasta.svg', product('cp', sliceArt()));
write('menu/havuclu-kek.svg', product('hk', carrotArt()));
write('menu/limonlu-tart.svg', product('lt', tartArt()));
write('menu/serpme-brunch.svg', product('sb', brunchArt()));
write('menu/avokado-tost.svg', product('at', toastArt()));
write('menu/menemen.svg', product('mn', menemenArt()));
write('menu/pancake.svg', product('pc', pancakeArt()));

// Galeri — atmosfer + ürün
write('gallery/atmosfer-1.svg', scene('g1', 1200, 800, counterInner(1200, 800)));
write('gallery/atmosfer-2.svg', scene('g2', 800, 800, interiorInner(800, 800)));
write('gallery/atmosfer-3.svg', scene('g3', 1200, 800, vitrinInner(1200, 800)));
write('gallery/atmosfer-4.svg', scene('g4', 800, 800, gardenInner(800, 800)));
write('gallery/urun-cheesecake.svg', product('gcc', cheesecakeArt(C.caramel300)));
write('gallery/urun-latte.svg', product('gl', cupArt(true)));
write('gallery/urun-brunch.svg', product('gb', brunchArt()));
write('gallery/urun-pasta.svg', product('gp', sliceArt()));

// OG görseli
write(
  'og.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img">
  ${bg('og', C.coffee900, C.coffee950)}
  ${steam(860, 230)}
  <g transform="translate(860 315)">
    <ellipse cx="0" cy="60" rx="150" ry="36" fill="${C.coffee950}" opacity="0.4"/>
    <ellipse cx="0" cy="0" rx="120" ry="34" fill="${C.cream50}"/>
    <path d="M-120 0 a120 34 0 0 0 240 0 l-8 78 a112 30 0 0 1 -224 0 Z" fill="${C.cream100}"/>
    <ellipse cx="0" cy="0" rx="104" ry="28" fill="${C.coffee700}"/>
    <path d="M0 -16 C-22 -8 -22 14 0 20 C22 14 22 -8 0 -16Z" fill="${C.cream100}" opacity="0.92"/>
  </g>
  <text x="90" y="270" font-family="Georgia, serif" font-size="78" fill="${C.cream50}" font-weight="600">Maison</text>
  <text x="92" y="330" font-family="Inter, sans-serif" font-size="30" letter-spacing="8" fill="${C.caramel300}">KAHVE &amp; PASTANE</text>
  <text x="92" y="400" font-family="Inter, sans-serif" font-size="26" fill="${C.cream200}">Üçüncü nesil kahve · ev yapımı pastalar · brunch</text>
  <rect x="92" y="440" width="120" height="5" fill="${C.caramel400}"/>
</svg>`,
);

// Favicon
write(
  'favicon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="16" fill="${C.coffee900}"/>
  <path d="M16 24h26v10a11 11 0 0 1-11 11h-4a11 11 0 0 1-11-11V24Z" fill="none" stroke="${C.caramel400}" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M42 27h5a5 5 0 0 1 0 10h-5" fill="none" stroke="${C.caramel400}" stroke-width="3.4"/>
  <path d="M24 14c0 2-2 3-2 5s2 3 2 5M34 14c0 2-2 3-2 5s2 3 2 5" fill="none" stroke="${C.cream100}" stroke-width="3" stroke-linecap="round"/>
</svg>`,
);

// robots.txt
write(
  'robots.txt',
  `User-agent: *\nAllow: /\n\nSitemap: https://kafe.demo.dijifa.com/sitemap-index.xml`,
);

console.log('\nTüm görseller üretildi.');
