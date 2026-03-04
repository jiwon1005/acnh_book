// =====================================================
//  모동숲 도감 — app.js
// =====================================================

const NOOKIPEDIA_API_KEY = '783df0fd-c1e6-4a49-9391-ffc2be42e22e';

// =====================================================
//  이미지 로딩 (카테고리별 전체 목록 1회 fetch)
// =====================================================
const nookImgMap = { fish: {}, bug: {}, sea: {}, art: {}, fossil: {} };
const nookLoaded = {};

async function loadNookImages(cat) {
  if (nookLoaded[cat]) return;
  nookLoaded[cat] = true;

  const urls = {
    fish:   'https://api.nookipedia.com/nh/fish',
    bug:    'https://api.nookipedia.com/nh/bugs',
    sea:    'https://api.nookipedia.com/nh/sea',
    art:    'https://api.nookipedia.com/nh/art',
    fossil: 'https://api.nookipedia.com/nh/fossils/individuals',
  };

  try {
    const res = await fetch(urls[cat], {
      headers: { 'X-API-KEY': NOOKIPEDIA_API_KEY, 'Accept-Version': '2.0.0' }
    });
    const list = await res.json();
    list.forEach(item => {
      const key = item.name?.toLowerCase();
      if (key) nookImgMap[cat][key] = item.image_url || item.icon_url || null;
    });
    // 이미지 로드 후 현재 보이는 카드 업데이트
    updateVisibleCardImages(cat);
  } catch(e) {
    console.warn('Nookipedia fetch failed:', cat, e);
  }
}

function getImg(cat, nameEn) {
  if (!nameEn) return null;
  return nookImgMap[cat]?.[nameEn.toLowerCase()] || null;
}

function updateVisibleCardImages(cat) {
  document.querySelectorAll(`.card-img-wrap[data-cat="${cat}"]`).forEach(wrap => {
    const id = parseInt(wrap.dataset.id);
    const item = ITEMS.find(x => x.id === id);
    if (!item?.nameEn) return;
    const url = getImg(cat, item.nameEn);
    if (!url) return;
    const img = wrap.querySelector('img');
    const em  = wrap.querySelector('.card-emoji');
    if (img) { img.src = url; img.style.display = 'block'; }
    if (em)  em.style.display = 'none';
  });
}

function updateModalImage(item) {
  const url = getImg(item.cat, item.nameEn);
  if (!url) return;
  const hero = document.querySelector('.modal-hero');
  if (!hero) return;
  let img = hero.querySelector('.modal-img');
  if (!img) {
    img = document.createElement('img');
    img.className = 'modal-img';
    hero.insertBefore(img, hero.firstChild);
  }
  img.src = url;
  img.style.display = 'block';
  const em = hero.querySelector('.modal-emoji');
  if (em) em.style.display = 'none';
}

// =====================================================
//  데이터 — 실제 ACNH 정확한 영문명 기준
// =====================================================
const ITEMS = [

  // ==========================================================
  //  물고기 (80종) — Nookipedia 기준 정확한 영문명
  // ==========================================================
  { id: 1,  cat:'fish', name:'쓴맛납줄갱이',    nameEn:'Bitterling',           emoji:'🐟', price:900,   months:[11,12,1,2,3],                   hours:'하루종일',       location:'강',       size:'아주 작다' },
  { id: 2,  cat:'fish', name:'납자루',           nameEn:'Pale chub',            emoji:'🐟', price:200,   months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'09:00-16:00',    location:'강',       size:'아주 작다' },
  { id: 3,  cat:'fish', name:'붕어',             nameEn:'Crucian carp',         emoji:'🐟', price:160,   months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',       location:'강',       size:'작다' },
  { id: 4,  cat:'fish', name:'황어',             nameEn:'Dace',                 emoji:'🐟', price:240,   months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'16:00-09:00',    location:'강',       size:'보통' },
  { id: 5,  cat:'fish', name:'잉어',             nameEn:'Carp',                 emoji:'🐟', price:300,   months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',       location:'연못',     size:'크다' },
  { id: 6,  cat:'fish', name:'비단잉어',         nameEn:'Koi',                  emoji:'🐠', price:4000,  months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'16:00-09:00',    location:'연못',     size:'크다' },
  { id: 7,  cat:'fish', name:'금붕어',           nameEn:'Goldfish',             emoji:'🐠', price:1300,  months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',       location:'연못',     size:'아주 작다' },
  { id: 8,  cat:'fish', name:'팝아이 금붕어',    nameEn:'Pop-eyed goldfish',    emoji:'🐠', price:1300,  months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'09:00-16:00',    location:'연못',     size:'아주 작다' },
  { id: 9,  cat:'fish', name:'란추 금붕어',      nameEn:'Ranchu goldfish',      emoji:'🐠', price:4500,  months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'09:00-16:00',    location:'연못',     size:'작다' },
  { id: 10, cat:'fish', name:'킬리피시',         nameEn:'Killifish',            emoji:'🐟', price:300,   months:[4,5,6,7,8],                     hours:'하루종일',       location:'연못',     size:'아주 작다' },
  { id: 11, cat:'fish', name:'가재',             nameEn:'Crawfish',             emoji:'🦞', price:200,   months:[4,5,6,7,8,9],                   hours:'하루종일',       location:'연못',     size:'작다' },
  { id: 12, cat:'fish', name:'자라',             nameEn:'Soft-shelled turtle',  emoji:'🐢', price:3750,  months:[8,9],                           hours:'16:00-09:00',    location:'강',       size:'크다' },
  { id: 13, cat:'fish', name:'악어거북',         nameEn:'Snapping turtle',      emoji:'🐢', price:5000,  months:[4,5,6,7,8,9,10],               hours:'21:00-04:00',    location:'강',       size:'크다' },
  { id: 14, cat:'fish', name:'올챙이',           nameEn:'Tadpole',              emoji:'🐟', price:100,   months:[3,4,5,6,7],                     hours:'하루종일',       location:'연못',     size:'아주 작다' },
  { id: 15, cat:'fish', name:'개구리',           nameEn:'Frog',                 emoji:'🐸', price:120,   months:[5,6,7,8],                       hours:'하루종일',       location:'연못',     size:'작다' },
  { id: 16, cat:'fish', name:'풀망둑',           nameEn:'Freshwater goby',      emoji:'🐟', price:400,   months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'16:00-09:00',    location:'강',       size:'작다' },
  { id: 17, cat:'fish', name:'미꾸라지',         nameEn:'Loach',                emoji:'🐟', price:400,   months:[3,4,5],                         hours:'하루종일',       location:'강',       size:'작다' },
  { id: 18, cat:'fish', name:'메기',             nameEn:'Catfish',              emoji:'🐟', price:800,   months:[5,6,7,8,9,10],                  hours:'16:00-09:00',    location:'연못',     size:'크다' },
  { id: 19, cat:'fish', name:'가물치',           nameEn:'Giant snakehead',      emoji:'🐟', price:5500,  months:[6,7,8],                         hours:'09:00-16:00',    location:'연못',     size:'매우 크다' },
  { id: 20, cat:'fish', name:'블루길',           nameEn:'Bluegill',             emoji:'🐟', price:180,   months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'09:00-16:00',    location:'강',       size:'작다' },
  { id: 21, cat:'fish', name:'옐로우 퍼치',      nameEn:'Yellow perch',         emoji:'🐟', price:300,   months:[10,11,12,1,2,3],                hours:'하루종일',       location:'강',       size:'보통' },
  { id: 22, cat:'fish', name:'블랙 배스',        nameEn:'Black bass',           emoji:'🐟', price:400,   months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',       location:'강',       size:'크다' },
  { id: 23, cat:'fish', name:'틸라피아',         nameEn:'Tilapia',              emoji:'🐟', price:800,   months:[6,7,8,9,10,11],                 hours:'하루종일',       location:'강',       size:'보통' },
  { id: 24, cat:'fish', name:'강꼬치고기',       nameEn:'Pike',                 emoji:'🐟', price:1800,  months:[9,10,11],                       hours:'하루종일',       location:'강',       size:'매우 크다' },
  { id: 25, cat:'fish', name:'빙어',             nameEn:'Pond smelt',           emoji:'🐟', price:400,   months:[12,1,2],                        hours:'하루종일',       location:'강',       size:'작다' },
  { id: 26, cat:'fish', name:'은어',             nameEn:'Sweetfish',            emoji:'🐟', price:900,   months:[7,8,9],                         hours:'하루종일',       location:'강',       size:'보통' },
  { id: 27, cat:'fish', name:'산천어',           nameEn:'Cherry salmon',        emoji:'🐟', price:1000,  months:[3,4,5,6,9,10,11],              hours:'16:00-09:00 / 하루종일(9-11월)', location:'강(언덕)', size:'보통' },
  { id: 28, cat:'fish', name:'곤들매기',         nameEn:'Char',                 emoji:'🐟', price:3800,  months:[3,4,5,6,9,10,11],              hours:'16:00-09:00 / 하루종일(9-11월)', location:'강(언덕)', size:'보통' },
  { id: 29, cat:'fish', name:'황금송어',         nameEn:'Golden trout',         emoji:'🐟', price:15000, months:[3,4,5,9,10,11],                hours:'04:00-21:00',    location:'강(언덕)', size:'보통' },
  { id: 30, cat:'fish', name:'연어',             nameEn:'Salmon',               emoji:'🐟', price:700,   months:[9],                             hours:'하루종일',       location:'강 하구',  size:'크다' },
  { id: 31, cat:'fish', name:'왕연어',           nameEn:'King salmon',          emoji:'🐟', price:1800,  months:[9],                             hours:'하루종일',       location:'강 하구',  size:'매우 크다' },
  { id: 32, cat:'fish', name:'철갑상어',         nameEn:'Sturgeon',             emoji:'🐟', price:10000, months:[9,10,11],                       hours:'16:00-09:00',    location:'강 하구',  size:'매우 크다' },
  { id: 33, cat:'fish', name:'빗살오팔눈물고기', nameEn:'Oarfish',              emoji:'🐟', price:9000,  months:[12,1,2,3,4,5],                  hours:'하루종일',       location:'부두',     size:'매우 크다' },
  { id: 34, cat:'fish', name:'실러캔스',         nameEn:'Coelacanth',           emoji:'🐟', price:15000, months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'16:00-09:00(비)',location:'바다',     size:'매우 크다' },
  { id: 35, cat:'fish', name:'도미',             nameEn:'Red snapper',          emoji:'🐡', price:3000,  months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',       location:'바다',     size:'크다' },
  { id: 36, cat:'fish', name:'농어',             nameEn:'Sea bass',             emoji:'🐡', price:400,   months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',       location:'바다',     size:'크다' },
  { id: 37, cat:'fish', name:'고등어',           nameEn:'Horse mackerel',       emoji:'🐟', price:150,   months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',       location:'바다',     size:'작다' },
  { id: 38, cat:'fish', name:'넙치',             nameEn:'Olive flounder',       emoji:'🐟', price:800,   months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',       location:'바다',     size:'보통' },
  { id: 39, cat:'fish', name:'가자미',           nameEn:'Dab',                  emoji:'🐟', price:300,   months:[10,11,12,1,2],                  hours:'하루종일',       location:'바다',     size:'보통' },
  { id: 40, cat:'fish', name:'복어',             nameEn:'Blowfish',             emoji:'🐡', price:5000,  months:[11,12,1,2],                     hours:'21:00-04:00',    location:'바다',     size:'보통' },
  { id: 41, cat:'fish', name:'쥐돔',             nameEn:'Surgeonfish',          emoji:'🐡', price:1000,  months:[4,5,6,7,8,9],                   hours:'하루종일',       location:'바다',     size:'작다' },
  { id: 42, cat:'fish', name:'나비고기',         nameEn:'Butterfly fish',       emoji:'🐠', price:1000,  months:[4,5,6,7,8,9],                   hours:'하루종일',       location:'바다',     size:'작다' },
  { id: 43, cat:'fish', name:'쏠베감펭',         nameEn:'Zebra turkeyfish',     emoji:'🐡', price:500,   months:[4,5,6,7,8,9,10,11],             hours:'하루종일',       location:'바다',     size:'작다' },
  { id: 44, cat:'fish', name:'해마',             nameEn:'Seahorse',             emoji:'🐡', price:1100,  months:[4,5,6,7,8,9,10,11],             hours:'하루종일',       location:'바다',     size:'아주 작다' },
  { id: 45, cat:'fish', name:'흰동가리',         nameEn:'Clown fish',           emoji:'🐠', price:650,   months:[4,5,6,7,8,9],                   hours:'하루종일',       location:'바다',     size:'아주 작다' },
  { id: 46, cat:'fish', name:'눈알고기',         nameEn:'Barreleye',            emoji:'🐟', price:15000, months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'21:00-04:00',    location:'바다',     size:'아주 작다' },
  { id: 47, cat:'fish', name:'개복치',           nameEn:'Ocean sunfish',        emoji:'🐡', price:4000,  months:[7,8,9],                         hours:'04:00-21:00',    location:'부두',     size:'매우 크다' },
  { id: 48, cat:'fish', name:'가오리',           nameEn:'Ray',                  emoji:'🐟', price:3000,  months:[8,9,10,11],                     hours:'04:00-21:00',    location:'바다',     size:'크다' },
  { id: 49, cat:'fish', name:'쥐가오리',         nameEn:'Manta ray',            emoji:'🐟', price:3000,  months:[8,9,10,11],                     hours:'04:00-21:00',    location:'부두',     size:'매우 크다' },
  { id: 50, cat:'fish', name:'오징어',           nameEn:'Squid',                emoji:'🦑', price:500,   months:[12,1,2,3,4,5,6,7,8],           hours:'하루종일',       location:'부두',     size:'보통' },
  { id: 51, cat:'fish', name:'낙지',             nameEn:'Moray eel',            emoji:'🐟', price:2000,  months:[8,9,10],                        hours:'하루종일',       location:'바다',     size:'보통' },
  { id: 52, cat:'fish', name:'리본장어',         nameEn:'Ribbon eel',           emoji:'🐟', price:600,   months:[6,7,8,9,10],                    hours:'하루종일',       location:'바다',     size:'보통' },
  { id: 53, cat:'fish', name:'참치',             nameEn:'Tuna',                 emoji:'🐟', price:7000,  months:[11,12,1,2,3,4],                 hours:'하루종일',       location:'부두',     size:'매우 크다' },
  { id: 54, cat:'fish', name:'청새치',           nameEn:'Blue marlin',          emoji:'🐟', price:10000, months:[7,8,9,11,12,1,2,3,4],           hours:'하루종일',       location:'부두',     size:'매우 크다' },
  { id: 55, cat:'fish', name:'만새기',           nameEn:'Mahi-mahi',            emoji:'🐟', price:6000,  months:[5,6,7,8,9,10],                  hours:'하루종일',       location:'부두',     size:'크다' },
  { id: 56, cat:'fish', name:'거대 전갱이',      nameEn:'Giant trevally',       emoji:'🐟', price:4500,  months:[5,6,7,8,9,10],                  hours:'하루종일',       location:'부두',     size:'매우 크다' },
  { id: 57, cat:'fish', name:'황새치',           nameEn:'Swordfish',            emoji:'🐟', price:10000, months:[7,8,9],                         hours:'하루종일',       location:'부두',     size:'매우 크다' },
  { id: 58, cat:'fish', name:'고래상어',         nameEn:'Whale shark',          emoji:'🦈', price:13000, months:[6,7,8,9],                       hours:'하루종일',       location:'부두',     size:'매우 크다' },
  { id: 59, cat:'fish', name:'빨판상어',         nameEn:'Suckerfish',           emoji:'🦈', price:1500,  months:[6,7,8,9],                       hours:'하루종일',       location:'부두',     size:'크다' },
  { id: 60, cat:'fish', name:'귀상어',           nameEn:'Hammerhead shark',     emoji:'🦈', price:8000,  months:[6,7,8,9],                       hours:'16:00-09:00',    location:'부두',     size:'크다' },
  { id: 61, cat:'fish', name:'백상아리',         nameEn:'Great white shark',    emoji:'🦈', price:15000, months:[6,7,8,9],                       hours:'16:00-09:00',    location:'부두',     size:'매우 크다' },
  { id: 62, cat:'fish', name:'톱상어',           nameEn:'Saw shark',            emoji:'🦈', price:12000, months:[6,7,8,9],                       hours:'16:00-09:00',    location:'부두',     size:'매우 크다' },
  { id: 63, cat:'fish', name:'전기가오리',       nameEn:'Betta',                emoji:'🐠', price:2500,  months:[5,6,7,8,9,10],                  hours:'09:00-16:00',    location:'연못',     size:'아주 작다' },
  { id: 64, cat:'fish', name:'열대어',           nameEn:'Neon tetra',           emoji:'🐠', price:500,   months:[4,5,6,7,8,9,10,11],             hours:'09:00-16:00',    location:'강',       size:'아주 작다' },
  { id: 65, cat:'fish', name:'무지개물고기',     nameEn:'Rainbowfish',          emoji:'🐠', price:800,   months:[5,6,7,8,9,10],                  hours:'09:00-16:00',    location:'강',       size:'아주 작다' },
  { id: 66, cat:'fish', name:'피라냐',           nameEn:'Piranha',              emoji:'🐟', price:2500,  months:[6,7,8,9],                       hours:'09:00-16:00 / 21:00-04:00', location:'강', size:'작다' },
  { id: 67, cat:'fish', name:'아로와나',         nameEn:'Arowana',              emoji:'🐟', price:10000, months:[6,7,8,9],                       hours:'16:00-09:00',    location:'강',       size:'크다' },
  { id: 68, cat:'fish', name:'도라도',           nameEn:'Dorado',               emoji:'🐟', price:15000, months:[6,7,8,9],                       hours:'04:00-21:00',    location:'강',       size:'크다' },
  { id: 69, cat:'fish', name:'가르',             nameEn:'Gar',                  emoji:'🐟', price:6000,  months:[6,7,8,9],                       hours:'16:00-09:00',    location:'연못',     size:'매우 크다' },
  { id: 70, cat:'fish', name:'피라루쿠',         nameEn:'Arapaima',             emoji:'🐟', price:10000, months:[6,7,8,9],                       hours:'16:00-09:00',    location:'강',       size:'매우 크다' },
  { id: 71, cat:'fish', name:'장님동굴고기',     nameEn:'Blind cave fish',      emoji:'🐟', price:500,   months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',       location:'동굴 속 강', size:'작다' },
  { id: 72, cat:'fish', name:'타이거피시',       nameEn:'Tigerfish',            emoji:'🐟', price:5000,  months:[7,8],                           hours:'하루종일',       location:'강',       size:'크다' },
  { id: 73, cat:'fish', name:'나일 퍼치',        nameEn:'Nile tilapia',         emoji:'🐟', price:10000, months:[6,7,8,9,10,11],                 hours:'하루종일',       location:'강',       size:'매우 크다' },
  { id: 74, cat:'fish', name:'강도치',           nameEn:'Snakehead',            emoji:'🐟', price:5500,  months:[6,7,8],                         hours:'09:00-16:00',    location:'연못',     size:'매우 크다' },
  { id: 75, cat:'fish', name:'악어',             nameEn:'Alligator',            emoji:'🐊', price:4000,  months:[6,7,8,9],                       hours:'16:00-09:00',    location:'강',       size:'매우 크다' },
  { id: 76, cat:'fish', name:'심해아귀',         nameEn:'Football fish',        emoji:'🐡', price:2500,  months:[11,12,1,2,3],                   hours:'16:00-09:00',    location:'바다',     size:'보통' },
  { id: 77, cat:'fish', name:'나폴레옹 피시',    nameEn:'Napoleon fish',        emoji:'🐡', price:10000, months:[7,8],                           hours:'04:00-21:00',    location:'바다',     size:'매우 크다' },
  { id: 78, cat:'fish', name:'산호초새우',       nameEn:'Anchovy',              emoji:'🐟', price:200,   months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',       location:'바다',     size:'아주 작다' },
  { id: 79, cat:'fish', name:'줄무늬새치',       nameEn:'Striped marlin',       emoji:'🐟', price:10000, months:[7,8,9],                         hours:'하루종일',       location:'부두',     size:'매우 크다' },
  { id: 80, cat:'fish', name:'자이언트 트레발리', nameEn:'Giant trevally',      emoji:'🐟', price:4500,  months:[5,6,7,8,9,10],                  hours:'하루종일',       location:'부두',     size:'매우 크다' },

  // ==========================================================
  //  곤충 (80종) — Nookipedia 기준 정확한 영문명
  // ==========================================================
  { id:101, cat:'bug', name:'흰나비',             nameEn:'Common butterfly',           emoji:'🦋', price:160,   months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'04:00-19:00', location:'꽃 주변' },
  { id:102, cat:'bug', name:'노랑나비',           nameEn:'Yellow butterfly',           emoji:'🦋', price:160,   months:[3,4,5,6,7,8,9],              hours:'04:00-19:00', location:'꽃 주변' },
  { id:103, cat:'bug', name:'호랑나비',           nameEn:'Tiger butterfly',            emoji:'🦋', price:240,   months:[3,4,5,6,7,8,9],              hours:'04:00-19:00', location:'꽃 주변' },
  { id:104, cat:'bug', name:'산호랑나비',         nameEn:'Peacock butterfly',          emoji:'🦋', price:2500,  months:[3,4,5,6],                    hours:'04:00-19:00', location:'꽃(검정/흰/노랑)' },
  { id:105, cat:'bug', name:'보라황제나비',       nameEn:'Great purple emperor',       emoji:'🦋', price:3000,  months:[4,5,6,7,8,9,10,11],          hours:'04:00-19:00', location:'꽃 주변' },
  { id:106, cat:'bug', name:'제왕나비',           nameEn:'Monarch butterfly',          emoji:'🦋', price:4000,  months:[9,10,11],                    hours:'04:00-17:00', location:'꽃 주변' },
  { id:107, cat:'bug', name:'남방제비나비',       nameEn:'Agrias butterfly',           emoji:'🦋', price:3000,  months:[4,5,6,7,8,9],               hours:'08:00-17:00', location:'꽃 주변' },
  { id:108, cat:'bug', name:'모르포나비',         nameEn:'Rajah Brooke\'s birdwing',   emoji:'🦋', price:2500,  months:[12,1,2,3,4,5,6,7,8,9],      hours:'08:00-19:00', location:'꽃 주변' },
  { id:109, cat:'bug', name:'여왕알렉산드라나비', nameEn:'Queen Alexandra\'s birdwing',emoji:'🦋', price:4000,  months:[4,5,6,7,8,9],               hours:'08:00-16:00', location:'꽃 주변' },
  { id:110, cat:'bug', name:'제비나비',           nameEn:'Paper kite butterfly',       emoji:'🦋', price:1000,  months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'08:00-19:00', location:'꽃 주변' },
  { id:111, cat:'bug', name:'흰줄표범나비',       nameEn:'Common bluebottle',          emoji:'🦋', price:300,   months:[3,4,5,6,7,8,9,10,11],        hours:'04:00-19:00', location:'꽃 주변' },
  { id:112, cat:'bug', name:'마다가스카르나방',   nameEn:'Madagascan sunset moth',     emoji:'🦋', price:2500,  months:[4,5,6,7,8,9],               hours:'08:00-16:00', location:'꽃 주변' },
  { id:113, cat:'bug', name:'나방',               nameEn:'Long locust',                emoji:'🦋', price:130,   months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'19:00-04:00', location:'풀밭/꽃 주변' },
  { id:114, cat:'bug', name:'아틀라스나방',       nameEn:'Atlas moth',                 emoji:'🦋', price:3000,  months:[4,5,6,7,8,9],               hours:'19:00-04:00', location:'나무' },
  { id:115, cat:'bug', name:'무당벌레',           nameEn:'Ladybug',                    emoji:'🐞', price:200,   months:[3,4,5,6,7,8,9,10],           hours:'08:00-17:00', location:'꽃' },
  { id:116, cat:'bug', name:'비단벌레',           nameEn:'Jewel beetle',               emoji:'🪲', price:2400,  months:[4,5,6,7,8],                  hours:'08:00-17:00', location:'나무 그루터기' },
  { id:117, cat:'bug', name:'장수풍뎅이',         nameEn:'Dynastid beetle',            emoji:'🪲', price:1350,  months:[7,8],                        hours:'23:00-08:00', location:'나무' },
  { id:118, cat:'bug', name:'코뿔소장수풍뎅이',  nameEn:'Horned dynastid',            emoji:'🪲', price:1350,  months:[7,8],                        hours:'23:00-08:00', location:'야자나무' },
  { id:119, cat:'bug', name:'아틀라스장수풍뎅이', nameEn:'Atlas beetle',               emoji:'🪲', price:8000,  months:[7,8],                        hours:'17:00-08:00', location:'야자나무' },
  { id:120, cat:'bug', name:'헤라클레스왕사슴벌레',nameEn:'Hercules beetle',           emoji:'🪲', price:12000, months:[7,8],                        hours:'17:00-08:00', location:'야자나무' },
  { id:121, cat:'bug', name:'사슴벌레',           nameEn:'Saw stag',                   emoji:'🪲', price:2000,  months:[7,8],                        hours:'23:00-08:00', location:'나무' },
  { id:122, cat:'bug', name:'미야마사슴벌레',     nameEn:'Miyama stag',                emoji:'🪲', price:1000,  months:[7,8],                        hours:'23:00-08:00', location:'나무' },
  { id:123, cat:'bug', name:'왕사슴벌레',         nameEn:'Giant stag',                 emoji:'🪲', price:10000, months:[7,8],                        hours:'23:00-08:00', location:'나무' },
  { id:124, cat:'bug', name:'기린사슴벌레',       nameEn:'Giraffe stag',               emoji:'🪲', price:12000, months:[7,8],                        hours:'17:00-08:00', location:'야자나무' },
  { id:125, cat:'bug', name:'황금사슴벌레',       nameEn:'Golden stag',                emoji:'🪲', price:12000, months:[7,8],                        hours:'23:00-08:00', location:'야자나무' },
  { id:126, cat:'bug', name:'사이클로마투스사슴벌레', nameEn:'Cyclommatus stag',       emoji:'🪲', price:8000,  months:[7,8],                        hours:'17:00-08:00', location:'야자나무' },
  { id:127, cat:'bug', name:'무지개사슴벌레',     nameEn:'Rainbow stag',               emoji:'🪲', price:10000, months:[6,7,8,9],                    hours:'19:00-08:00', location:'나무' },
  { id:128, cat:'bug', name:'꽃무지',             nameEn:'Flower beetle',              emoji:'🪲', price:2500,  months:[4,5,6,7,8,9],               hours:'08:00-17:00', location:'꽃' },
  { id:129, cat:'bug', name:'풍뎅이',             nameEn:'Scarab beetle',              emoji:'🪲', price:300,   months:[7,8],                        hours:'23:00-08:00', location:'나무' },
  { id:130, cat:'bug', name:'파란바구미',         nameEn:'Blue weevil beetle',         emoji:'🪲', price:800,   months:[5,6,7,8,9,10,11],            hours:'하루종일',    location:'나무' },
  { id:131, cat:'bug', name:'하늘소',             nameEn:'Rosalia batesi beetle',      emoji:'🪲', price:3000,  months:[5,6,7,8,9,10,11],            hours:'하루종일',    location:'나무 그루터기' },
  { id:132, cat:'bug', name:'바이올린딱정벌레',  nameEn:'Violin beetle',              emoji:'🪲', price:450,   months:[5,6,7,8,9,10,11],            hours:'하루종일',    location:'썩은 나무' },
  { id:133, cat:'bug', name:'인면노린재',         nameEn:'Man-faced stink bug',        emoji:'🪲', price:1000,  months:[3,4,5,6,7,8,9,10,11],        hours:'하루종일',    location:'꽃' },
  { id:134, cat:'bug', name:'비단하늘소',         nameEn:'Citrus long-horned beetle',  emoji:'🪲', price:350,   months:[3,4,5,6,7,8,9,10,11],        hours:'하루종일',    location:'과일 나무' },
  { id:135, cat:'bug', name:'방아벌레',           nameEn:'Click beetle',               emoji:'🪲', price:300,   months:[4,5,6,7,8,9],               hours:'23:00-16:00', location:'나무' },
  { id:136, cat:'bug', name:'꽃등에',             nameEn:'Drone beetle',               emoji:'🪲', price:200,   months:[4,5,6,7,8,9,10,11],          hours:'08:00-17:00', location:'꽃' },
  { id:137, cat:'bug', name:'반딧불이',           nameEn:'Firefly',                    emoji:'✨', price:300,   months:[6],                          hours:'19:00-04:00', location:'강 주변' },
  { id:138, cat:'bug', name:'말벌',               nameEn:'Wasp',                       emoji:'🐝', price:2500,  months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'하루종일',    location:'나무(벌집)' },
  { id:139, cat:'bug', name:'꿀벌',               nameEn:'Honeybee',                   emoji:'🐝', price:200,   months:[3,4,5,6,7,8,9,10,11,12],     hours:'08:00-17:00', location:'꽃' },
  { id:140, cat:'bug', name:'매미',               nameEn:'Robust cicada',              emoji:'🦟', price:500,   months:[7,8],                        hours:'08:00-17:00', location:'나무' },
  { id:141, cat:'bug', name:'큰매미',             nameEn:'Brown cicada',               emoji:'🦟', price:250,   months:[7,8],                        hours:'08:00-17:00', location:'나무' },
  { id:142, cat:'bug', name:'참매미',             nameEn:'Evening cicada',             emoji:'🦟', price:550,   months:[7,8],                        hours:'04:00-08:00 / 17:00-19:00', location:'나무' },
  { id:143, cat:'bug', name:'깽깽이매미',         nameEn:'Walker cicada',              emoji:'🦟', price:400,   months:[7,8,9],                      hours:'08:00-17:00', location:'나무' },
  { id:144, cat:'bug', name:'된장잠자리',         nameEn:'Darner dragonfly',           emoji:'🪲', price:230,   months:[4,5,6,7,8,9,10],             hours:'08:00-17:00', location:'풀밭' },
  { id:145, cat:'bug', name:'밀잠자리',           nameEn:'Banded dragonfly',           emoji:'🪲', price:4500,  months:[5,6,7,8,9,10],               hours:'08:00-17:00', location:'풀밭' },
  { id:146, cat:'bug', name:'물잠자리',           nameEn:'Damselfly',                  emoji:'🪲', price:500,   months:[11,12,1,2],                  hours:'하루종일',    location:'풀밭' },
  { id:147, cat:'bug', name:'귀뚜라미',           nameEn:'Cricket',                    emoji:'🦗', price:130,   months:[9,10,11],                    hours:'17:00-08:00', location:'풀밭' },
  { id:148, cat:'bug', name:'방울귀뚜라미',       nameEn:'Bell cricket',               emoji:'🦗', price:430,   months:[9,10],                       hours:'17:00-08:00', location:'풀밭' },
  { id:149, cat:'bug', name:'땅강아지',           nameEn:'Mole cricket',               emoji:'🦗', price:500,   months:[11,12,1,2,3,4,5],            hours:'하루종일',    location:'땅 속' },
  { id:150, cat:'bug', name:'메뚜기',             nameEn:'Grasshopper',                emoji:'🦗', price:160,   months:[7,8,9,10],                   hours:'08:00-17:00', location:'풀밭' },
  { id:151, cat:'bug', name:'풀무치',             nameEn:'Migratory locust',           emoji:'🦗', price:600,   months:[8,9,10,11],                  hours:'08:00-19:00', location:'풀밭' },
  { id:152, cat:'bug', name:'사마귀',             nameEn:'Mantis',                     emoji:'🦗', price:430,   months:[3,4,5,6,7,8,9,10,11],        hours:'하루종일',    location:'꽃 주변' },
  { id:153, cat:'bug', name:'대벌레',             nameEn:'Walking stick',              emoji:'🪲', price:600,   months:[7,8,9,10,11],                hours:'04:00-08:00 / 17:00-19:00', location:'나무' },
  { id:154, cat:'bug', name:'걷는잎벌레',         nameEn:'Walking leaf',               emoji:'🪲', price:600,   months:[7,8,9],                      hours:'하루종일',    location:'나무 아래' },
  { id:155, cat:'bug', name:'집게벌레',           nameEn:'Earwig',                     emoji:'🪲', price:200,   months:[6,7,8,9],                    hours:'23:00-16:00', location:'꽃 아래 돌' },
  { id:156, cat:'bug', name:'쥐며느리',           nameEn:'Pill bug',                   emoji:'🪲', price:250,   months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'23:00-17:00', location:'돌 아래' },
  { id:157, cat:'bug', name:'지네',               nameEn:'Centipede',                  emoji:'🪲', price:300,   months:[9,10,11,12,1,2,3],           hours:'21:00-04:00', location:'돌 아래' },
  { id:158, cat:'bug', name:'달팽이',             nameEn:'Snail',                      emoji:'🐌', price:250,   months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'하루종일(비)', location:'풀밭' },
  { id:159, cat:'bug', name:'굼뱅이',             nameEn:'Grub',                       emoji:'🪲', price:200,   months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'하루종일',    location:'나무 그루터기' },
  { id:160, cat:'bug', name:'개미',               nameEn:'Ant',                        emoji:'🐜', price:80,    months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'하루종일',    location:'썩은 무/사탕' },
  { id:161, cat:'bug', name:'갯강구',             nameEn:'Wharf roach',                emoji:'🪲', price:200,   months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'하루종일',    location:'바닷가 돌' },
  { id:162, cat:'bug', name:'파리',               nameEn:'Fly',                        emoji:'🪲', price:60,    months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'하루종일',    location:'쓰레기' },
  { id:163, cat:'bug', name:'모기',               nameEn:'Mosquito',                   emoji:'🦟', price:130,   months:[6,7,8,9],                    hours:'17:00-04:00', location:'풀밭' },
  { id:164, cat:'bug', name:'쇠똥구리',           nameEn:'Dung beetle',                emoji:'🪲', price:3000,  months:[12,1,2],                     hours:'하루종일',    location:'땅(눈덩이)' },
  { id:165, cat:'bug', name:'거미',               nameEn:'Spider',                     emoji:'🕷️',price:600,   months:[1,2,3,4,9,10,11,12],         hours:'19:00-08:00', location:'나무' },
  { id:166, cat:'bug', name:'황금거미',           nameEn:'Golden silk orb weaver',     emoji:'🕷️',price:2400,  months:[4,5,6,7,8,9,10,11],          hours:'하루종일',    location:'나무' },
  { id:167, cat:'bug', name:'타란튤라',           nameEn:'Tarantula',                  emoji:'🕷️',price:8000,  months:[11,12,1,2,3,4],              hours:'19:00-04:00', location:'풀밭' },
  { id:168, cat:'bug', name:'전갈',               nameEn:'Scorpion',                   emoji:'🦂', price:8000,  months:[5,6,7,8,9,10],               hours:'19:00-04:00', location:'풀밭' },
  { id:169, cat:'bug', name:'물방개',             nameEn:'Diving beetle',              emoji:'🪲', price:800,   months:[5,6,7,8,9],                  hours:'08:00-19:00', location:'강' },
  { id:170, cat:'bug', name:'물자라',             nameEn:'Giant water bug',            emoji:'🪲', price:2000,  months:[4,5,6,7,8,9,10],             hours:'07:00-17:00', location:'강' },
  { id:171, cat:'bug', name:'소금쟁이',           nameEn:'Pondskater',                 emoji:'🪲', price:130,   months:[4,5,6,7,8,9],               hours:'08:00-19:00', location:'강' },
  { id:172, cat:'bug', name:'조개껍데기게',       nameEn:'Hermit crab',                emoji:'🦀', price:1000,  months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'17:00-08:00', location:'해변(조개)' },
  { id:173, cat:'bug', name:'노린재',             nameEn:'Stinkbug',                   emoji:'🪲', price:120,   months:[3,4,5,6,7,8,9,10,11],        hours:'하루종일',    location:'꽃' },
  { id:174, cat:'bug', name:'지렁이',             nameEn:'Earthworm',                  emoji:'🪲', price:200,   months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'하루종일',    location:'땅' },
  { id:175, cat:'bug', name:'주머니나방',         nameEn:'Bagworm',                    emoji:'🦋', price:600,   months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'하루종일',    location:'나무' },
  { id:176, cat:'bug', name:'풍선각다귀',         nameEn:'Long locust',                emoji:'🦗', price:600,   months:[5,6,7,8,9,10,11],            hours:'08:00-19:00', location:'풀밭' },
  { id:177, cat:'bug', name:'지구굴뚝벌레',       nameEn:'Earth-boring dung beetle',   emoji:'🪲', price:300,   months:[6,7,8,9,10,11],              hours:'하루종일',    location:'땅' },
  { id:178, cat:'bug', name:'나비잠자리',         nameEn:'Banded dragonfly',           emoji:'🪲', price:4500,  months:[5,6,7,8,9,10],               hours:'08:00-17:00', location:'풀밭' },
  { id:179, cat:'bug', name:'흰개미',             nameEn:'Ant',                        emoji:'🐜', price:80,    months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'하루종일',    location:'썩은 나무' },
  { id:180, cat:'bug', name:'코코넛게',           nameEn:'Hermit crab',                emoji:'🦀', price:1000,  months:[1,2,3,4,5,6,7,8,9,10,11,12], hours:'17:00-08:00', location:'해변' },

  // ==========================================================
  //  해산물 (40종) — Nookipedia 기준
  // ==========================================================
  { id:201, cat:'sea', name:'전복',               nameEn:'Abalone',            emoji:'🐚', price:1200,  months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',     location:'바다 잠수', size:'보통' },
  { id:202, cat:'sea', name:'소라',               nameEn:'Turban shell',       emoji:'🐚', price:600,   months:[3,4,5,6,7,8,9,10,11,12],       hours:'하루종일',     location:'바다 잠수', size:'아주 작다' },
  { id:203, cat:'sea', name:'성게',               nameEn:'Sea urchin',         emoji:'🦔', price:1700,  months:[5,6,7,8,9],                     hours:'하루종일',     location:'바다 잠수', size:'작다' },
  { id:204, cat:'sea', name:'가리비',             nameEn:'Scallop',            emoji:'🐚', price:1200,  months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',     location:'바다 잠수', size:'작다' },
  { id:205, cat:'sea', name:'진주조개',           nameEn:'Pearl oyster',       emoji:'🦪', price:2800,  months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',     location:'바다 잠수', size:'보통' },
  { id:206, cat:'sea', name:'굴',                 nameEn:'Oyster',             emoji:'🦪', price:1100,  months:[1,2,3,10,11,12],               hours:'하루종일',     location:'바다 잠수', size:'작다' },
  { id:207, cat:'sea', name:'고둥',               nameEn:'Whelk',              emoji:'🐚', price:1000,  months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',     location:'바다 잠수', size:'아주 작다' },
  { id:208, cat:'sea', name:'홍합',               nameEn:'Mussel',             emoji:'🐚', price:1500,  months:[6,7,8,9,10,11,12,1,2,3],       hours:'하루종일',     location:'바다 잠수', size:'작다' },
  { id:209, cat:'sea', name:'해삼',               nameEn:'Sea cucumber',       emoji:'🦑', price:500,   months:[11,12,1,2,3],                   hours:'하루종일',     location:'바다 잠수', size:'보통' },
  { id:210, cat:'sea', name:'해파리',             nameEn:'Jellyfish',          emoji:'🪼', price:600,   months:[7,8],                           hours:'하루종일',     location:'바다 잠수', size:'작다' },
  { id:211, cat:'sea', name:'자이언트 등각류',   nameEn:'Giant isopod',       emoji:'🦐', price:9000,  months:[7,8,9,10,11,12,1,2,3,4,5,6],   hours:'21:00-04:00',  location:'바다 잠수', size:'크다' },
  { id:212, cat:'sea', name:'새우',               nameEn:'Shrimp',             emoji:'🦐', price:1300,  months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'04:00-21:00',  location:'바다 잠수', size:'아주 작다' },
  { id:213, cat:'sea', name:'닭새우',             nameEn:'Spiny lobster',      emoji:'🦞', price:2500,  months:[3,4,5,6,7,8,9,10,11,12],       hours:'하루종일',     location:'바다 잠수', size:'보통' },
  { id:214, cat:'sea', name:'랍스터',             nameEn:'Lobster',            emoji:'🦞', price:4500,  months:[4,5,6,7,8,9],                   hours:'하루종일',     location:'바다 잠수', size:'보통' },
  { id:215, cat:'sea', name:'왕새우',             nameEn:'Tiger prawn',        emoji:'🦐', price:3000,  months:[6,7,8,9],                       hours:'21:00-04:00',  location:'바다 잠수', size:'보통' },
  { id:216, cat:'sea', name:'게',                 nameEn:'Dungeness crab',     emoji:'🦀', price:200,   months:[11,12,1,2,3,4,5,6,7,8,9,10],   hours:'하루종일',     location:'바다 잠수', size:'작다' },
  { id:217, cat:'sea', name:'털게',               nameEn:'Snow crab',          emoji:'🦀', price:6000,  months:[11,12,1,2,3,4],                 hours:'하루종일',     location:'바다 잠수', size:'보통' },
  { id:218, cat:'sea', name:'왕게',               nameEn:'King crab',          emoji:'🦀', price:8000,  months:[11,12,1,2],                     hours:'하루종일',     location:'바다 잠수', size:'크다' },
  { id:219, cat:'sea', name:'따개비',             nameEn:'Acorn barnacle',     emoji:'🐚', price:600,   months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',     location:'바다 잠수', size:'아주 작다' },
  { id:220, cat:'sea', name:'뱀파이어오징어',     nameEn:'Vampire squid',      emoji:'🦑', price:10000, months:[5,6,7,8],                       hours:'하루종일',     location:'바다 잠수', size:'보통' },
  { id:221, cat:'sea', name:'문어',               nameEn:'Octopus',            emoji:'🐙', price:1200,  months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',     location:'바다 잠수', size:'보통' },
  { id:222, cat:'sea', name:'대왕오징어',         nameEn:'Giant squid',        emoji:'🦑', price:10000, months:[12,1,2,3,4,5,6,7,8],           hours:'21:00-04:00',  location:'바다 잠수', size:'매우 크다' },
  { id:223, cat:'sea', name:'불가사리',           nameEn:'Sea star',           emoji:'⭐', price:500,   months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',     location:'바다 잠수', size:'보통' },
  { id:224, cat:'sea', name:'붉은성게',           nameEn:'Slate pencil urchin',emoji:'🦔', price:2000,  months:[5,6,7,8,9],                     hours:'하루종일',     location:'바다 잠수', size:'보통' },
  { id:225, cat:'sea', name:'해마',               nameEn:'Seahorse',           emoji:'🐡', price:1100,  months:[4,5,6,7,8,9,10,11],             hours:'하루종일',     location:'바다 잠수', size:'아주 작다' },
  { id:226, cat:'sea', name:'갯강구(바다)',       nameEn:'Sea grapes',         emoji:'🌿', price:900,   months:[6,7,8,9],                       hours:'하루종일',     location:'바다 잠수', size:'아주 작다' },
  { id:227, cat:'sea', name:'붉은왕게',           nameEn:'Red king crab',      emoji:'🦀', price:8000,  months:[11,12,1,2],                     hours:'하루종일',     location:'바다 잠수', size:'크다' },
  { id:228, cat:'sea', name:'대왕조개',           nameEn:'Gigas giant clam',   emoji:'🐚', price:15000, months:[5,6,7,8,9],                     hours:'하루종일',     location:'바다 잠수', size:'매우 크다' },
  { id:229, cat:'sea', name:'투구게',             nameEn:'Horseshoe crab',     emoji:'🦀', price:2500,  months:[7,8,9],                         hours:'21:00-09:00',  location:'바다 잠수', size:'보통' },
  { id:230, cat:'sea', name:'멍게',               nameEn:'Sea pineapple',      emoji:'🍍', price:1500,  months:[4,5,6,7,8,9],                   hours:'하루종일',     location:'바다 잠수', size:'작다' },
  { id:231, cat:'sea', name:'군소',               nameEn:'Sea slug',           emoji:'🐌', price:600,   months:[3,4,5,6,7],                     hours:'하루종일',     location:'바다 잠수', size:'보통' },
  { id:232, cat:'sea', name:'진주',               nameEn:'Pearl',              emoji:'🫧', price:10000, months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',     location:'바다 잠수', size:'아주 작다' },
  { id:233, cat:'sea', name:'앵무조개',           nameEn:'Chambered nautilus', emoji:'🐚', price:1800,  months:[3,4,5,6,9,10,11,12],           hours:'하루종일',     location:'바다 잠수', size:'보통' },
  { id:234, cat:'sea', name:'반딧불오징어',       nameEn:'Firefly squid',      emoji:'🦑', price:1400,  months:[3,4,5,6],                       hours:'21:00-04:00',  location:'바다 잠수', size:'아주 작다' },
  { id:235, cat:'sea', name:'만두게',             nameEn:'Mantis shrimp',      emoji:'🦐', price:2500,  months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'04:00-21:00',  location:'바다 잠수', size:'작다' },
  { id:236, cat:'sea', name:'청자고둥',           nameEn:'Cone snail',         emoji:'🐚', price:1000,  months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',     location:'바다 잠수', size:'아주 작다' },
  { id:237, cat:'sea', name:'바다포도',           nameEn:'Sea grapes',         emoji:'🌿', price:900,   months:[6,7,8,9],                       hours:'하루종일',     location:'바다 잠수', size:'아주 작다' },
  { id:238, cat:'sea', name:'초록성게',           nameEn:'Sea urchin',         emoji:'🦔', price:1700,  months:[5,6,7,8,9],                     hours:'하루종일',     location:'바다 잠수', size:'작다' },
  { id:239, cat:'sea', name:'달걀게',             nameEn:'Dungeness crab',     emoji:'🦀', price:200,   months:[11,12,1,2,3,4,5,6,7,8,9,10],   hours:'하루종일',     location:'바다 잠수', size:'작다' },
  { id:240, cat:'sea', name:'자이언트 낙지',      nameEn:'Octopus',            emoji:'🐙', price:1200,  months:[1,2,3,4,5,6,7,8,9,10,11,12],   hours:'하루종일',     location:'바다 잠수', size:'크다' },

  // ==========================================================
  //  미술품 (43점)
  // ==========================================================
  { id:301, cat:'art', name:'고독한 조각상',       nameEn:'Ancient statue',       emoji:'🗿', price:0, fake:true,  description:'진품: 머리가 왼쪽 봄 / 가품: 오른쪽 봄',              location:'너굴 미술관', realwork:'원반을 던지는 사람 (미론)' },
  { id:302, cat:'art', name:'당당한 조각상',       nameEn:'Confident statue',     emoji:'🗿', price:0, fake:true,  description:'진품: 아무것도 안 쥠 / 가품: 오른손에 풍차 있음',      location:'너굴 미술관', realwork:'다우로포로스 (폴리클레이토스)' },
  { id:303, cat:'art', name:'빛나는 그림',         nameEn:'Glowing painting',     emoji:'🖼️', price:0, fake:true, description:'진품: 해바라기 노랑 / 가품: 파랑',                      location:'너굴 미술관', realwork:'해바라기 (반 고흐)' },
  { id:304, cat:'art', name:'우아한 그림',         nameEn:'Graceful painting',    emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'진주 귀걸이를 한 소녀 (페르메이르)' },
  { id:305, cat:'art', name:'인상적인 그림',       nameEn:'Moving painting',      emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'이삭 줍기 (밀레)' },
  { id:306, cat:'art', name:'진기한 그림',         nameEn:'Quaint painting',      emoji:'🖼️', price:0, fake:true, description:'진품: 배경 파랑 / 가품: 노랑',                          location:'너굴 미술관', realwork:'불법자의 그림 (마그리트)' },
  { id:307, cat:'art', name:'가슴 뭉클한 조각상', nameEn:'Tremendous statue',    emoji:'🗿', price:0, fake:false, description:'가품 없음',                                             location:'너굴 미술관', realwork:'다윗 (미켈란젤로)' },
  { id:308, cat:'art', name:'유명한 그림',         nameEn:'Famous painting',      emoji:'🖼️', price:0, fake:true, description:'진품: 입꼬리 올라감 / 가품: 미소 없음',                 location:'너굴 미술관', realwork:'모나리자 (다 빈치)' },
  { id:309, cat:'art', name:'신비한 그림',         nameEn:'Mysterious painting',  emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'비너스의 탄생 (보티첼리)' },
  { id:310, cat:'art', name:'멋진 그림',           nameEn:'Perfect painting',     emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'무대 위의 발레리나 (드가)' },
  { id:311, cat:'art', name:'용감한 그림',         nameEn:'Serene painting',      emoji:'🖼️', price:0, fake:true, description:'진품: 파도 안 배 없음 / 가품: 배 있음',                 location:'너굴 미술관', realwork:'가나가와 해변의 높은 파도 아래 (호쿠사이)' },
  { id:312, cat:'art', name:'격렬한 그림',         nameEn:'Solemn painting',      emoji:'🖼️', price:0, fake:true, description:'진품: 분홍·파랑 구름 / 가품: 초록 구름',                location:'너굴 미술관', realwork:'천지창조 (미켈란젤로)' },
  { id:313, cat:'art', name:'섬세한 그림',         nameEn:'Detailed painting',    emoji:'🖼️', price:0, fake:true, description:'진품: 불꽃 없음 / 가품: 손에 불꽃 있음',                location:'너굴 미술관', realwork:'수태고지 (다 빈치)' },
  { id:314, cat:'art', name:'완전한 그림',         nameEn:'Proper painting',      emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'아르놀피니 부부의 초상 (반 에이크)' },
  { id:315, cat:'art', name:'동적인 그림',         nameEn:'Dynamic painting',     emoji:'🖼️', price:0, fake:true, description:'진품: 전봇대 없음 / 가품: 전봇대 있음',                 location:'너굴 미술관', realwork:'별이 빛나는 밤 (반 고흐)' },
  { id:316, cat:'art', name:'진실한 그림',         nameEn:'Sincere painting',     emoji:'🖼️', price:0, fake:true, description:'진품: 부인 왼편에 남편 / 가품: 남편이 부인 뒤',          location:'너굴 미술관', realwork:'미국 고딕 (우드)' },
  { id:317, cat:'art', name:'공들인 그림',         nameEn:'Wistful painting',     emoji:'🖼️', price:0, fake:true, description:'진품: 인물 왼편에 빛 / 가품: 오른편에 빛',              location:'너굴 미술관', realwork:'야경 (렘브란트)' },
  { id:318, cat:'art', name:'화려한 그림',         nameEn:'Wild painting left',   emoji:'🖼️', price:0, fake:true, description:'진품: 마리아가 작음 / 가품: 마리아가 큼',               location:'너굴 미술관', realwork:'성모 승천 (엘 그레코)' },
  { id:319, cat:'art', name:'위풍당당한 그림',     nameEn:'Worthy painting',      emoji:'🖼️', price:0, fake:true, description:'진품: 칼이 직선 / 가품: 칼이 구부러짐',                 location:'너굴 미술관', realwork:'나폴레옹의 대관식 (다비드)' },
  { id:320, cat:'art', name:'풍요로운 그림',       nameEn:'Jolly painting',       emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'사계-여름 (아르침볼도)' },
  { id:321, cat:'art', name:'다채로운 그림',       nameEn:'Common painting',      emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'인상, 해돋이 (모네)' },
  { id:322, cat:'art', name:'가지런한 그림',       nameEn:'Nice painting',        emoji:'🖼️', price:0, fake:true, description:'진품: 하늘이 파랑 / 가품: 오렌지색',                    location:'너굴 미술관', realwork:'민중을 이끄는 자유의 여신 (들라크루아)' },
  { id:323, cat:'art', name:'고귀한 그림',         nameEn:'Sinking painting',     emoji:'🖼️', price:0, fake:true, description:'진품: 발이 안 보임 / 가품: 발이 보임',                  location:'너굴 미술관', realwork:'튈프 박사의 해부학 강의 (렘브란트)' },
  { id:324, cat:'art', name:'고요한 그림',         nameEn:'Basic painting',       emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'레이스 뜨는 여인 (페르메이르)' },
  { id:325, cat:'art', name:'아름다운 조각상',     nameEn:'Beautiful statue',     emoji:'🗿', price:0, fake:true,  description:'진품: 팔 없음 / 가품: 팔 있음',                         location:'너굴 미술관', realwork:'밀로의 비너스' },
  { id:326, cat:'art', name:'오래된 조각상',       nameEn:'Rock-head statue',     emoji:'🗿', price:0, fake:true,  description:'진품: 모자 없음 / 가품: 모자 있음',                     location:'너굴 미술관', realwork:'모아이 (이스터섬)' },
  { id:327, cat:'art', name:'튼튼한 조각상',       nameEn:'Robust statue',        emoji:'🗿', price:0, fake:true,  description:'진품: 허리띠 없음 / 가품: 허리띠 있음',                 location:'너굴 미술관', realwork:'원반을 던지는 남자 (미론)' },
  { id:328, cat:'art', name:'지혜로운 조각상',     nameEn:'Informative statue',   emoji:'🗿', price:0, fake:true,  description:'진품: 오른손에 올빼미 / 가품: 올빼미 없음',             location:'너굴 미술관', realwork:'아테나 상' },
  { id:329, cat:'art', name:'씩씩한 조각상',       nameEn:'Gallant statue',       emoji:'🗿', price:0, fake:false, description:'가품 없음',                                             location:'너굴 미술관', realwork:'아폴론 벨베데레' },
  { id:330, cat:'art', name:'근엄한 조각상',       nameEn:'Motherly statue',      emoji:'🗿', price:0, fake:true,  description:'진품: 뿔 없음 / 가품: 뿔 있음',                         location:'너굴 미술관', realwork:'모세 (미켈란젤로)' },
  { id:331, cat:'art', name:'온화한 조각상',       nameEn:'Warrior statue',       emoji:'🗿', price:0, fake:false, description:'가품 없음',                                             location:'너굴 미술관', realwork:'니케 (사모트라케)' },
  { id:332, cat:'art', name:'사랑스러운 조각상',   nameEn:'Familiar statue',      emoji:'🗿', price:0, fake:true,  description:'진품: 뒤에 천사 없음 / 가품: 천사 있음',                location:'너굴 미술관', realwork:'비너스 데 메디치' },
  { id:333, cat:'art', name:'의젓한 조각상',       nameEn:'Mystic statue',        emoji:'🗿', price:0, fake:true,  description:'진품: 오른쪽 다리 앞 / 가품: 왼쪽 다리 앞',             location:'너굴 미술관', realwork:'헤르메스 (프락시텔레스)' },
  { id:334, cat:'art', name:'소중한 조각상',       nameEn:'Valiant statue',       emoji:'🗿', price:0, fake:false, description:'가품 없음',                                             location:'너굴 미술관', realwork:'리아체의 전사' },
  { id:335, cat:'art', name:'화창한 그림',         nameEn:'Calm painting',        emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'그랑드 자트 섬의 일요일 오후 (쇠라)' },
  { id:336, cat:'art', name:'환상적인 그림',       nameEn:'Surreal painting',     emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'기억의 지속 (달리)' },
  { id:337, cat:'art', name:'고풍스러운 그림',     nameEn:'Scenic painting',      emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'라스 메니나스 (벨라스케스)' },
  { id:338, cat:'art', name:'웅장한 그림',         nameEn:'Amazing painting',     emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'아테네 학당 (라파엘로)' },
  { id:339, cat:'art', name:'매력적인 그림',       nameEn:'Charming painting',    emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'그네 (프라고나르)' },
  { id:340, cat:'art', name:'숭고한 그림',         nameEn:'Twinkling painting',   emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'절규 (뭉크)' },
  { id:341, cat:'art', name:'생기있는 그림',       nameEn:'Lively painting',      emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'봄 (보티첼리)' },
  { id:342, cat:'art', name:'위대한 그림',         nameEn:'Warm painting',        emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'만종 (밀레)' },
  { id:343, cat:'art', name:'장엄한 그림',         nameEn:'Stately painting',     emoji:'🖼️', price:0, fake:false,description:'가품 없음',                                             location:'너굴 미술관', realwork:'아테네 학당 (라파엘로)' },

  // ==========================================================
  //  화석 (73점)
  // ==========================================================
  { id:401, cat:'fossil', name:'아크로캔소러스', nameEn:'Acanthostega',    emoji:'🦴', price:2000, location:'땅 속' },
  { id:402, cat:'fossil', name:'암모나이트',     nameEn:'Ammonite',       emoji:'🐚', price:1100, location:'땅 속' },
  { id:403, cat:'fossil', name:'안킬로 두개골', nameEn:'Ankylo skull',   emoji:'🦕', price:3500, location:'땅 속' },
  { id:404, cat:'fossil', name:'안킬로 몸통',   nameEn:'Ankylo torso',   emoji:'🦴', price:3000, location:'땅 속' },
  { id:405, cat:'fossil', name:'안킬로 꼬리',   nameEn:'Ankylo tail',    emoji:'🦴', price:2500, location:'땅 속' },
  { id:406, cat:'fossil', name:'아파토 두개골', nameEn:'Apato skull',    emoji:'🦕', price:5000, location:'땅 속' },
  { id:407, cat:'fossil', name:'아파토 몸통',   nameEn:'Apato torso',    emoji:'🦴', price:4000, location:'땅 속' },
  { id:408, cat:'fossil', name:'아파토 꼬리',   nameEn:'Apato tail',     emoji:'🦴', price:4000, location:'땅 속' },
  { id:409, cat:'fossil', name:'아르케옵테릭스', nameEn:'Archaeopteryx', emoji:'🦴', price:1300, location:'땅 속' },
  { id:410, cat:'fossil', name:'아르케론 두개골',nameEn:'Archelon skull',  emoji:'🦕', price:4000, location:'땅 속' },
  { id:411, cat:'fossil', name:'아르케론 꼬리', nameEn:'Archelon tail',   emoji:'🦴', price:3500, location:'땅 속' },
  { id:412, cat:'fossil', name:'브라키 두개골', nameEn:'Brachio skull',   emoji:'🦕', price:6000, location:'땅 속' },
  { id:413, cat:'fossil', name:'브라키 몸통',   nameEn:'Brachio chest',   emoji:'🦴', price:5500, location:'땅 속' },
  { id:414, cat:'fossil', name:'브라키 꼬리',   nameEn:'Brachio tail',    emoji:'🦴', price:5500, location:'땅 속' },
  { id:415, cat:'fossil', name:'딜로 두개골',   nameEn:'Dilo skull',      emoji:'🦖', price:4000, location:'땅 속' },
  { id:416, cat:'fossil', name:'딜로 몸통',     nameEn:'Dilo torso',      emoji:'🦴', price:3000, location:'땅 속' },
  { id:417, cat:'fossil', name:'딜로 꼬리',     nameEn:'Dilo tail',       emoji:'🦴', price:2500, location:'땅 속' },
  { id:418, cat:'fossil', name:'디플로 두개골', nameEn:'Diplo skull',     emoji:'🦕', price:5000, location:'땅 속' },
  { id:419, cat:'fossil', name:'디플로 몸통',   nameEn:'Diplo chest',     emoji:'🦴', price:4500, location:'땅 속' },
  { id:420, cat:'fossil', name:'디플로 꼬리',   nameEn:'Diplo tail',      emoji:'🦴', price:4000, location:'땅 속' },
  { id:421, cat:'fossil', name:'에오히푸스',     nameEn:'Eohippus',        emoji:'🦴', price:1100, location:'땅 속' },
  { id:422, cat:'fossil', name:'이구아노돈 두개골',nameEn:'Iguanodon skull',emoji:'🦖', price:3000, location:'땅 속' },
  { id:423, cat:'fossil', name:'이구아노돈 몸통',nameEn:'Iguanodon torso', emoji:'🦴', price:3000, location:'땅 속' },
  { id:424, cat:'fossil', name:'이구아노돈 꼬리',nameEn:'Iguanodon tail',  emoji:'🦴', price:3000, location:'땅 속' },
  { id:425, cat:'fossil', name:'이크티오사우루스',nameEn:'Ichthyosaurus',  emoji:'🦴', price:2500, location:'땅 속' },
  { id:426, cat:'fossil', name:'크리오로포사우루스 두개골',nameEn:'Kryolophosaurus skull', emoji:'🦖', price:4000, location:'땅 속' },
  { id:427, cat:'fossil', name:'크리오로포사우루스 몸통',nameEn:'Kryolophosaurus torso', emoji:'🦴', price:3000, location:'땅 속' },
  { id:428, cat:'fossil', name:'맘모스 두개골',  nameEn:'Mammoth skull',   emoji:'🦣', price:3000, location:'땅 속' },
  { id:429, cat:'fossil', name:'맘모스 몸통',    nameEn:'Mammoth torso',   emoji:'🦣', price:2500, location:'땅 속' },
  { id:430, cat:'fossil', name:'메갈로케로스 두개골',nameEn:'Megacero skull',emoji:'🦴', price:3000, location:'땅 속' },
  { id:431, cat:'fossil', name:'메갈로케로스 몸통',nameEn:'Megacero torso', emoji:'🦴', price:2500, location:'땅 속' },
  { id:432, cat:'fossil', name:'메갈로케로스 꼬리',nameEn:'Megacero tail',  emoji:'🦴', price:2500, location:'땅 속' },
  { id:433, cat:'fossil', name:'메갈로돈',        nameEn:'Megalodon',       emoji:'🦷', price:6000, location:'땅 속' },
  { id:434, cat:'fossil', name:'모사사우루스 두개골',nameEn:'Mosasaurus skull',emoji:'🦕', price:4500, location:'땅 속' },
  { id:435, cat:'fossil', name:'모사사우루스 꼬리',nameEn:'Mosasaurus tail', emoji:'🦴', price:4000, location:'땅 속' },
  { id:436, cat:'fossil', name:'파라사우롤로푸스 두개골',nameEn:'Parasaur skull',emoji:'🦕', price:3000, location:'땅 속' },
  { id:437, cat:'fossil', name:'파라사우롤로푸스 몸통',nameEn:'Parasaur torso', emoji:'🦴', price:3000, location:'땅 속' },
  { id:438, cat:'fossil', name:'파라사우롤로푸스 꼬리',nameEn:'Parasaur tail',  emoji:'🦴', price:3000, location:'땅 속' },
  { id:439, cat:'fossil', name:'페이로고니마스 두개골',nameEn:'Plesio skull',  emoji:'🦕', price:4000, location:'땅 속' },
  { id:440, cat:'fossil', name:'페이로고니마스 몸통',nameEn:'Plesio body',    emoji:'🦴', price:4500, location:'땅 속' },
  { id:441, cat:'fossil', name:'페이로고니마스 꼬리',nameEn:'Plesio tail',    emoji:'🦴', price:4000, location:'땅 속' },
  { id:442, cat:'fossil', name:'프테라노돈 두개골',nameEn:'Ptera skull',     emoji:'🦕', price:4000, location:'땅 속' },
  { id:443, cat:'fossil', name:'프테라노돈 몸통', nameEn:'Ptera body',      emoji:'🦴', price:3000, location:'땅 속' },
  { id:444, cat:'fossil', name:'프테라노돈 꼬리', nameEn:'Ptera tail',      emoji:'🦴', price:3500, location:'땅 속' },
  { id:445, cat:'fossil', name:'퀘차리코틀루스 두개골',nameEn:'Quetzal skull',emoji:'🦕', price:5000, location:'땅 속' },
  { id:446, cat:'fossil', name:'퀘차리코틀루스 몸통',nameEn:'Quetzal torso', emoji:'🦴', price:4500, location:'땅 속' },
  { id:447, cat:'fossil', name:'사베르타이거 두개골',nameEn:'Sabertooth skull',emoji:'🦁', price:2500, location:'땅 속' },
  { id:448, cat:'fossil', name:'사베르타이거 꼬리',nameEn:'Sabertooth tail',  emoji:'🦴', price:2000, location:'땅 속' },
  { id:449, cat:'fossil', name:'스테고 두개골',   nameEn:'Stego skull',     emoji:'🦕', price:5000, location:'땅 속' },
  { id:450, cat:'fossil', name:'스테고 몸통',     nameEn:'Stego torso',     emoji:'🦴', price:4000, location:'땅 속' },
  { id:451, cat:'fossil', name:'스테고 꼬리',     nameEn:'Stego tail',      emoji:'🦴', price:4500, location:'땅 속' },
  { id:452, cat:'fossil', name:'T렉스 두개골',    nameEn:'T. rex skull',    emoji:'🦖', price:6000, location:'땅 속' },
  { id:453, cat:'fossil', name:'T렉스 몸통',      nameEn:'T. rex torso',    emoji:'🦖', price:5500, location:'땅 속' },
  { id:454, cat:'fossil', name:'T렉스 꼬리',      nameEn:'T. rex tail',     emoji:'🦖', price:5000, location:'땅 속' },
  { id:455, cat:'fossil', name:'트리케라 두개골', nameEn:'Tricera skull',   emoji:'🦕', price:5500, location:'땅 속' },
  { id:456, cat:'fossil', name:'트리케라 몸통',   nameEn:'Tricera torso',   emoji:'🦴', price:4500, location:'땅 속' },
  { id:457, cat:'fossil', name:'트리케라 꼬리',   nameEn:'Tricera tail',    emoji:'🦴', price:4000, location:'땅 속' },
  { id:458, cat:'fossil', name:'고래 두개골',     nameEn:'Ophthalmo skull', emoji:'🐋', price:3500, location:'땅 속' },
  { id:459, cat:'fossil', name:'고래 몸통',       nameEn:'Ophthalmo torso', emoji:'🦴', price:3000, location:'땅 속' },
  { id:460, cat:'fossil', name:'스피노 두개골',   nameEn:'Spino skull',     emoji:'🦖', price:5000, location:'땅 속' },
  { id:461, cat:'fossil', name:'스피노 몸통',     nameEn:'Spino torso',     emoji:'🦴', price:4000, location:'땅 속' },
  { id:462, cat:'fossil', name:'스피노 꼬리',     nameEn:'Spino tail',      emoji:'🦴', price:3000, location:'땅 속' },
  { id:463, cat:'fossil', name:'파키 두개골',     nameEn:'Pachy skull',     emoji:'🦕', price:4000, location:'땅 속' },
  { id:464, cat:'fossil', name:'파키 몸통',       nameEn:'Pachy torso',     emoji:'🦴', price:3000, location:'땅 속' },
  { id:465, cat:'fossil', name:'파키 꼬리',       nameEn:'Pachy tail',      emoji:'🦴', price:2500, location:'땅 속' },
  { id:466, cat:'fossil', name:'삼엽충',          nameEn:'Trilobite',       emoji:'🐚', price:1300, location:'땅 속' },
  { id:467, cat:'fossil', name:'고사리 화석',     nameEn:'Fern fossil',     emoji:'🌿', price:1000, location:'땅 속' },
  { id:468, cat:'fossil', name:'공룡발자국',      nameEn:'Dinosaur track',  emoji:'🦴', price:1000, location:'땅 속' },
  { id:469, cat:'fossil', name:'에오히푸스',      nameEn:'Eohippus',        emoji:'🦴', price:1100, location:'땅 속' },
  { id:470, cat:'fossil', name:'이크티오사우루스(단독)',nameEn:'Ichthyosaurus', emoji:'🦴', price:2500, location:'땅 속' },
  { id:471, cat:'fossil', name:'암모나이트(단독)', nameEn:'Ammonite',       emoji:'🐚', price:1100, location:'땅 속' },
  { id:472, cat:'fossil', name:'메갈로돈(단독)',   nameEn:'Megalodon',      emoji:'🦷', price:6000, location:'땅 속' },
  { id:473, cat:'fossil', name:'아르케옵테릭스(단독)',nameEn:'Archaeopteryx',emoji:'🦴', price:1300, location:'땅 속' },

  // ==========================================================
  //  DIY 레시피 (35점)
  // ==========================================================
  { id:501, cat:'diy', name:'나무 의자',       nameEn:'', emoji:'🪑', material:'나무 x 4',                       how:'나뭇가지 줍기 / 가구로 제작',       type:'가구' },
  { id:502, cat:'diy', name:'나무 테이블',     nameEn:'', emoji:'🪑', material:'나무 x 6',                       how:'나뭇가지 줍기 / 가구로 제작',       type:'가구' },
  { id:503, cat:'diy', name:'통나무 의자',     nameEn:'', emoji:'🪵', material:'통나무 x 3',                     how:'나무 베기 / 가구로 제작',           type:'가구' },
  { id:504, cat:'diy', name:'통나무 테이블',   nameEn:'', emoji:'🪵', material:'통나무 x 5',                     how:'나무 베기 / 가구로 제작',           type:'가구' },
  { id:505, cat:'diy', name:'대나무 의자',     nameEn:'', emoji:'🎍', material:'대나무 x 3',                     how:'대나무 섬 방문 / 가구로 제작',      type:'가구' },
  { id:506, cat:'diy', name:'벽난로',          nameEn:'', emoji:'🔥', material:'나무 x 5, 돌 x 5',              how:'겨울 한정 풍선 선물',               type:'가구' },
  { id:507, cat:'diy', name:'크리스마스 트리', nameEn:'', emoji:'🎄', material:'나무 x 6, 솔방울 x 3',          how:'12월 한정 풍선 선물',               type:'계절 가구' },
  { id:508, cat:'diy', name:'벚꽃 가구 세트', nameEn:'', emoji:'🌸', material:'벚꽃 꽃잎 x 10',               how:'벚꽃 시즌 풍선 선물',               type:'계절 가구' },
  { id:509, cat:'diy', name:'눈사람 가구',     nameEn:'', emoji:'⛄', material:'눈 x 6',                         how:'겨울 눈사람 완성 보상',             type:'계절 가구' },
  { id:510, cat:'diy', name:'황금 낚싯대',     nameEn:'', emoji:'🎣', material:'황금 너깃 x 1, 낚싯대 x 1',    how:'물고기 도감 완성 보상',             type:'황금 도구' },
  { id:511, cat:'diy', name:'황금 그물',       nameEn:'', emoji:'🕸️',material:'황금 너깃 x 1, 그물 x 1',      how:'곤충 도감 완성 보상',               type:'황금 도구' },
  { id:512, cat:'diy', name:'황금 도끼',       nameEn:'', emoji:'🪓', material:'황금 너깃 x 1, 도끼 x 1',      how:'도끼 10개 부러뜨리기',              type:'황금 도구' },
  { id:513, cat:'diy', name:'황금 삽',         nameEn:'', emoji:'⛏️',material:'황금 너깃 x 1, 삽 x 1',        how:'황금 두더지 도와주기',              type:'황금 도구' },
  { id:514, cat:'diy', name:'황금 물뿌리개',   nameEn:'', emoji:'💧', material:'황금 너깃 x 1, 물뿌리개 x 1', how:'섬에서 황금 장미 5개 피우기',       type:'황금 도구' },
  { id:515, cat:'diy', name:'황금 새총',       nameEn:'', emoji:'🏹', material:'황금 너깃 x 1, 새총 x 1',      how:'풍선 선물 300개 격추',              type:'황금 도구' },
  { id:516, cat:'diy', name:'조개 아치',       nameEn:'', emoji:'🌊', material:'흰조개 x 5, 조개 x 10',        how:'여름 마일리 섬 방문',               type:'외부 가구' },
  { id:517, cat:'diy', name:'조개 침대',       nameEn:'', emoji:'🛏️',material:'흰조개 x 3, 조개 x 5',         how:'여름 풍선 선물',                    type:'가구' },
  { id:518, cat:'diy', name:'단풍나무 가구',   nameEn:'', emoji:'🍁', material:'단풍잎 x 10',                   how:'가을 이벤트 한정',                  type:'계절 가구' },
  { id:519, cat:'diy', name:'도토리 가구',     nameEn:'', emoji:'🌰', material:'도토리 x 5',                    how:'가을 이벤트 한정',                  type:'계절 가구' },
  { id:520, cat:'diy', name:'해바라기 가구',   nameEn:'', emoji:'🌻', material:'해바라기 x 3',                  how:'여름 이벤트 한정',                  type:'계절 가구' },
  { id:521, cat:'diy', name:'모닥불',          nameEn:'', emoji:'🔥', material:'나무 x 3, 돌 x 3',              how:'마을 주민 레시피',                  type:'외부 가구' },
  { id:522, cat:'diy', name:'낚시 받침대',     nameEn:'', emoji:'🎣', material:'나무 x 2, 철광석 x 2',          how:'풍선 선물',                         type:'외부 가구' },
  { id:523, cat:'diy', name:'돌 의자',         nameEn:'', emoji:'💺', material:'돌 x 5',                         how:'마을 주민 레시피',                  type:'외부 가구' },
  { id:524, cat:'diy', name:'철제 울타리',     nameEn:'', emoji:'🏗️',material:'철광석 x 3',                   how:'너굴 공항 DIY 팩',                  type:'외부 가구' },
  { id:525, cat:'diy', name:'꽃 화환',         nameEn:'', emoji:'💐', material:'꽃 x 6',                         how:'자연 수집 DIY 팩',                  type:'옷' },
  { id:526, cat:'diy', name:'짚 모자',         nameEn:'', emoji:'🎩', material:'짚 x 3',                         how:'풍선 선물',                         type:'옷' },
  { id:527, cat:'diy', name:'초가집 가구 세트',nameEn:'', emoji:'🏠', material:'짚 x 10, 나무 x 5',              how:'풍선 선물 / 마을 주민',             type:'가구 세트' },
  { id:528, cat:'diy', name:'스트링라이트',    nameEn:'', emoji:'💡', material:'나무 x 3, 철광석 x 1',          how:'풍선 선물',                         type:'가구' },
  { id:529, cat:'diy', name:'대나무 스피커',   nameEn:'', emoji:'🔊', material:'대나무 x 5',                    how:'대나무 섬 방문 보상',               type:'가구' },
  { id:530, cat:'diy', name:'원목 책상',       nameEn:'', emoji:'🖥️',material:'통나무 x 4, 나무 x 2',          how:'풍선 선물',                         type:'가구' },
  { id:531, cat:'diy', name:'대나무 음수대',   nameEn:'', emoji:'🎍', material:'대나무 x 6, 대나무 조각 x 3',  how:'대나무 섬 방문',                    type:'외부 가구' },
  { id:532, cat:'diy', name:'조개 거울',       nameEn:'', emoji:'🌊', material:'흰조개 x 5',                    how:'여름 풍선 선물',                    type:'가구' },
  { id:533, cat:'diy', name:'산호 가구 세트',  nameEn:'', emoji:'🪸', material:'산호 x 5, 조개 x 3',            how:'마일리 여행 섬 방문',               type:'가구 세트' },
  { id:534, cat:'diy', name:'여름 파티 세트',  nameEn:'', emoji:'🎉', material:'조개 x 5, 불가사리 x 1',       how:'여름 이벤트 한정',                  type:'계절 가구' },
  { id:535, cat:'diy', name:'자작나무 책상',   nameEn:'', emoji:'🪵', material:'자작나무 x 5',                  how:'풍선 선물',                         type:'가구' },
];

// =====================================================
//  상수
// =====================================================
const MONTHS     = ['1','2','3','4','5','6','7','8','9','10','11','12'];
const CAT_LABELS = { fish:'물고기', bug:'곤충', art:'미술품', fossil:'화석', sea:'해산물', diy:'DIY 레시피' };
const CAT_ICONS  = { fish:'🐟', bug:'🦋', art:'🖼️', fossil:'🦴', sea:'🦑', diy:'🔨' };

// =====================================================
//  초성 검색
// =====================================================
const CHO = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
function getChosung(str) {
  let r=''; for(const c of str){const cd=c.charCodeAt(0); r+=(cd>=0xAC00&&cd<=0xD7A3)?CHO[Math.floor((cd-0xAC00)/28/21)]:c;} return r;
}
function isPureChosung(str){return[...str].every(c=>CHO.includes(c));}
function matchItem(name,query){
  if(!query)return true;
  const n=name.replace(/\s+/g,''), q=query.replace(/\s+/g,'');
  if(!q)return true;
  if(n.toLowerCase().includes(q.toLowerCase()))return true;
  const cn=getChosung(n);
  if(isPureChosung(q))return cn.includes(q);
  if(cn.includes(getChosung(q)))return true;
  return false;
}

// =====================================================
//  앱 상태
// =====================================================
let currentCat='all', searchQuery='';
function getFiltered(){
  return ITEMS.filter(item=>{
    const catMatch=currentCat==='all'||item.cat===currentCat;
    return catMatch&&matchItem(item.name,searchQuery.trim());
  });
}

// =====================================================
//  렌더링
// =====================================================
function renderGrid(){
  const items=getFiltered();
  const grid=document.getElementById('grid');
  const empty=document.getElementById('empty');
  const count=document.getElementById('resultCount');
  count.textContent=`${items.length}개 항목`;
  if(items.length===0){grid.innerHTML='';empty.style.display='block';return;}
  empty.style.display='none';

  grid.innerHTML=items.map((item,i)=>`
    <div class="card" style="animation-delay:${i*0.03}s" onclick="openModal(${item.id})">
      <div class="card-img-wrap" data-id="${item.id}" data-cat="${item.cat}">
        <span class="card-emoji">${item.emoji}</span>
        <img src="" alt="${item.name}" style="display:none;width:72px;height:72px;object-fit:contain;">
        <span class="category-badge">${CAT_ICONS[item.cat]||'📦'}</span>
      </div>
      <div class="card-body">
        <div class="card-name">${item.name}</div>
        <div class="card-price">
          <span>🔔</span>
          ${item.cat==='art'?'기증':item.cat==='diy'?(item.type||'DIY'):item.price?item.price.toLocaleString()+' 벨':'기증'}
        </div>
      </div>
    </div>
  `).join('');

  // 카테고리별 이미지 로딩 (없으면 fetch, 있으면 즉시 반영)
  const cats=[...new Set(items.filter(x=>x.nameEn).map(x=>x.cat))];
  cats.forEach(cat=>{
    if(nookLoaded[cat]) updateVisibleCardImages(cat);
    else loadNookImages(cat);
  });
}

// =====================================================
//  모달
// =====================================================
function openModal(id){
  const item=ITEMS.find(x=>x.id===id);
  if(!item)return;
  const monthDots=MONTHS.map((m,i)=>{
    const on=item.months&&item.months.includes(i+1);
    return`<div class="month-dot ${on?'on':'off'}">${m}</div>`;
  }).join('');

  let extraInfo='';
  if(item.cat==='fish'||item.cat==='bug'||item.cat==='sea'){
    extraInfo=`<div class="info-grid">
      <div class="info-item"><div class="info-label">⏰ 출현시간</div><div class="info-value">${item.hours||'하루종일'}</div></div>
      <div class="info-item"><div class="info-label">📍 출현장소</div><div class="info-value">${item.location}</div></div>
      <div class="info-item"><div class="info-label">📏 크기</div><div class="info-value">${item.size||'-'}</div></div>
      <div class="info-item"><div class="info-label">🏷️ 판매가</div><div class="info-value">${item.price?item.price.toLocaleString()+' 벨':'-'}</div></div>
      <div class="info-item full"><div class="info-label">📅 출현기간</div><div class="month-grid">${monthDots}</div></div>
    </div>`;
  }else if(item.cat==='art'){
    extraInfo=`<div class="info-grid">
      <div class="info-item full"><div class="info-label">🎨 실제 작품</div><div class="info-value">${item.realwork||'-'}</div></div>
      <div class="info-item full"><div class="info-label">🔍 진품 구별법</div><div class="info-value">${item.description||'-'}</div></div>
      <div class="info-item"><div class="info-label">⚠️ 가품 여부</div><div class="info-value" style="color:${item.fake?'#E74C3C':'#27AE60'}">${item.fake?'가품 존재':'가품 없음'}</div></div>
      <div class="info-item"><div class="info-label">📍 기증 장소</div><div class="info-value">${item.location}</div></div>
    </div>`;
  }else if(item.cat==='fossil'){
    extraInfo=`<div class="info-grid">
      <div class="info-item"><div class="info-label">💰 판매가</div><div class="info-value">${item.price?item.price.toLocaleString()+' 벨':'-'}</div></div>
      <div class="info-item"><div class="info-label">📍 발굴 장소</div><div class="info-value">${item.location}</div></div>
    </div>`;
  }else if(item.cat==='diy'){
    extraInfo=`<div class="info-grid">
      <div class="info-item full"><div class="info-label">🧱 필요 재료</div><div class="info-value">${item.material||'-'}</div></div>
      <div class="info-item full"><div class="info-label">📖 레시피 입수 방법</div><div class="info-value">${item.how||'-'}</div></div>
      <div class="info-item"><div class="info-label">🗂️ 분류</div><div class="info-value">${item.type||'-'}</div></div>
    </div>`;
  }

  document.getElementById('modalContent').innerHTML=`
    <div class="modal-hero">
      <span class="modal-emoji">${item.emoji}</span>
      <button class="close-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      <div class="modal-name">${item.name}</div>
      <span class="modal-category">${CAT_ICONS[item.cat]} ${CAT_LABELS[item.cat]||item.cat}</span>
      ${(item.cat==='fish'||item.cat==='sea'||item.cat==='bug')?`
        <div class="modal-price-big">
          <span>🔔</span>
          <span class="label">너굴 상점 판매가</span>
          <span class="price">${item.price?item.price.toLocaleString()+' 벨':'-'}</span>
        </div>`:''}
      ${extraInfo}
    </div>
  `;

  // 이미 로드된 이미지 있으면 즉시 반영, 없으면 로드 후 반영
  if(item.nameEn){
    if(nookLoaded[item.cat]) updateModalImage(item);
    else loadNookImages(item.cat).then(()=>updateModalImage(item));
  }

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow='hidden';
}

function closeModal(e){
  if(e&&e.target!==document.getElementById('modalOverlay')&&!e.target.classList.contains('close-btn'))return;
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow='';
}

// =====================================================
//  이벤트
// =====================================================
document.getElementById('searchInput').addEventListener('input',e=>{searchQuery=e.target.value;renderGrid();});
document.getElementById('tabs').addEventListener('click',e=>{
  const tab=e.target.closest('.tab');
  if(!tab)return;
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  tab.classList.add('active');
  currentCat=tab.dataset.cat;
  renderGrid();
});

let startY=0;
document.getElementById('modal').addEventListener('touchstart',e=>{startY=e.touches[0].clientY;});
document.getElementById('modal').addEventListener('touchend',e=>{
  if(e.changedTouches[0].clientY-startY>80)closeModal({target:document.getElementById('modalOverlay')});
});

(function(){
  const tabs=document.getElementById('tabs');
  let isDragging=false,startX=0,scrollLeft=0;
  tabs.addEventListener('mousedown',e=>{isDragging=true;startX=e.pageX-tabs.offsetLeft;scrollLeft=tabs.scrollLeft;tabs.style.cursor='grabbing';e.preventDefault();});
  document.addEventListener('mouseup',()=>{isDragging=false;tabs.style.cursor='grab';});
  document.addEventListener('mousemove',e=>{if(!isDragging)return;tabs.scrollLeft=scrollLeft-(e.pageX-tabs.offsetLeft-startX);});
  tabs.addEventListener('click',e=>{if(Math.abs(tabs.scrollLeft-scrollLeft)>4)e.stopImmediatePropagation();},true);
  tabs.style.cursor='grab';
})();

function updateLayout(){
  const header=document.querySelector('.header');
  const tabs=document.getElementById('tabs');
  const main=document.querySelector('.main');
  const headerH=header.offsetHeight, tabsH=tabs.offsetHeight;
  tabs.style.top=headerH+'px';
  main.style.paddingTop=(headerH+tabsH+14)+'px';
}
updateLayout();
window.addEventListener('resize',updateLayout);

// 앱 시작 시 전체 카테고리 이미지 미리 로딩
['fish','bug','sea','art','fossil'].forEach(cat=>loadNookImages(cat));

renderGrid();
