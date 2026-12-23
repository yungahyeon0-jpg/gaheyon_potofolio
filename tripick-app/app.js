{
/* ================= 아이콘 ================= */
const ic = {
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 004 0"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2.5l2 2.3 3-.6.7 3 2.8 1.3-1.2 2.8 1.2 2.8-2.8 1.3-.7 3-3-.6-2 2.3-2-2.3-3 .6-.7-3-2.8-1.3L3.5 12 2.3 9.2l2.8-1.3.7-3 3 .6z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.6"/></svg>',
  rcpt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 3h14v18l-2.3-1.5L14.3 21 12 19.5 9.7 21l-2.4-1.5L5 21z"/><path d="M8.5 8h7M8.5 11.5h7M8.5 15h4"/></svg>',
  gal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 6h7l2 2h9v11H3z"/><circle cx="15" cy="12.5" r="1.6"/><path d="M5 18l4.5-4.5 3 3 2-2L19 18"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 6c-2-1.5-5-2-8-1.6V19c3-.4 6 0 8 1.5 2-1.5 5-1.9 8-1.5V4.4C17 4 14 4.5 12 6z"/><path d="M12 6v14.5M6.5 9h3M6.5 12h3M14.5 9h3M14.5 12h3"/></svg>',
  globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>',
  bus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="4" y="4" width="16" height="13" rx="3"/><path d="M4 11h16M8 20v-3M16 20v-3"/><circle cx="8" cy="14" r=".8" fill="currentColor"/><circle cx="16" cy="14" r=".8" fill="currentColor"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="3" width="18" height="15" rx="4"/><path d="M12 14.5s-3.5-2.2-3.5-4.5a1.9 1.9 0 013.5-1 1.9 1.9 0 013.5 1c0 2.3-3.5 4.5-3.5 4.5zM9 18l3 3 3-3"/></svg>',
  folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 6h7l2 2h9v11H3z"/><circle cx="12" cy="13" r="2.5"/><path d="M8 18c1-1.8 2.3-2.6 4-2.6s3 .8 4 2.6"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  pinS:'<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="#F2766B" stroke-width="2.4"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
  pinU:'<svg viewBox="0 0 26 34"><path d="M13 33S2 20.5 2 12.5a11 11 0 0122 0C24 20.5 13 33 13 33z" fill="#8FCBF2" stroke="#1d3a52" stroke-width="1.6"/><circle cx="13" cy="12.5" r="5" fill="#fff" stroke="#1d3a52" stroke-width="1.6"/><path d="M13 9.6l.9 1.9 2 .2-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.2z" fill="#F5B400"/></svg>',
  pin:'<svg viewBox="0 0 26 34"><path d="M13 33S2 20.5 2 12.5a11 11 0 0122 0C24 20.5 13 33 13 33z" fill="#FFB3A8" stroke="#3a2a2a" stroke-width="1.6"/><circle cx="13" cy="12.5" r="5" fill="#fff" stroke="#3a2a2a" stroke-width="1.6"/><circle cx="13" cy="12.5" r="2.2" fill="#F2766B"/></svg>',
};
const tabIc = {
  map:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path class="fil" d="M4 7l7-3 10 3 7-3v21l-7 3-10-3-7 3z" fill="none"/><path d="M11 4v21M21 7v21" stroke="#fff"/><path d="M4 7l7-3 10 3 7-3v21l-7 3-10-3-7 3z"/><path d="M11 4v21M21 7v21"/></svg>',
  dogam:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path class="fil" d="M27 5.5c1.3 1.3-.6 4.8-3.6 7.8l2.6 10.6-2.4 2.4-5-8.6-4.3 4.3.4 4-2 2-2.3-4.8-4.8-2.3 2-2 4 .4 4.3-4.3-8.6-5L10 7.6l10.6 2.6c3-3 6.5-4.9 7.8-3.6z"/></svg>',
  home:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path class="fil" d="M5 14L16 5l11 9v13H19v-8h-6v8H5z"/></svg>',
  album:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path class="fil" d="M4 8h9l2.5 3H28v15H4z"/><circle cx="20" cy="17" r="3" stroke="currentColor"/><path d="M14 18.5h2M21.5 22.5h2" stroke-linecap="round"/></svg>',
  my:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8"><circle class="fil" cx="16" cy="11" r="5.5"/><path class="fil" d="M5.5 27c0-5.8 4.7-9.5 10.5-9.5S26.5 21.2 26.5 27z" stroke-linejoin="round"/></svg>',
};

/* ================= 국기 ================= */
const FLAGS = {
  kr:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="5" fill="#CD2E3A"/><path d="M10 10a2.5 2.5 0 005 0 2.5 2.5 0 015 0 5 5 0 01-10 0z" fill="#0047A0"/><g stroke="#000" stroke-width="1.2"><path d="M4 4l3 2M5 3l3 2M3 5l3 2M23 16l3-2M24 17l3-2M22 15l3-2M4 16l3-2M23 4l3 2"/></g></svg>',
  jp:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#BC002D"/></svg>',
  us:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#B22234"/><g fill="#fff"><rect y="3" width="30" height="1.5"/><rect y="6" width="30" height="1.5"/><rect y="9" width="30" height="1.5"/><rect y="12" width="30" height="1.5"/><rect y="15" width="30" height="1.5"/><rect y="18" width="30" height="1.5"/></g><rect width="13" height="10.5" fill="#3C3B6E"/></svg>',
  fr:'<svg class="flag" viewBox="0 0 30 20"><rect width="10" height="20" fill="#0055A4"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#EF4135"/></svg>',
  it:'<svg class="flag" viewBox="0 0 30 20"><rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#CE2B37"/></svg>',
  gr:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#0D5EAF"/><g fill="#fff"><rect y="2.2" width="30" height="2.2"/><rect y="6.6" width="30" height="2.2"/><rect y="11" width="30" height="2.2"/><rect y="15.4" width="30" height="2.2"/></g><rect width="11" height="11" fill="#0D5EAF"/><path d="M4.4 0h2.2v11H4.4zM0 4.4h11v2.2H0z" fill="#fff"/></svg>',
  es:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/></svg>',
  gb:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#012169"/><path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#C8102E" stroke-width="3"/></svg>',
  tr:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.3" cy="10" r="4" fill="#E30A17"/></svg>',
  in:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="7" fill="#FF9933"/><rect y="7" width="30" height="6" fill="#fff"/><rect y="13" width="30" height="7" fill="#138808"/><circle cx="15" cy="10" r="2.2" fill="none" stroke="#000080" stroke-width=".8"/></svg>',
  ch:'<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#DA291C"/><path d="M13.5 5h3v3.5H20v3h-3.5V15h-3v-3.5H10v-3h3.5z" fill="#fff"/></svg>',
  pt:'<svg class="flag" viewBox="0 0 30 20"><rect width="12" height="20" fill="#046A38"/><rect x="12" width="18" height="20" fill="#DA291C"/><circle cx="12" cy="10" r="3.5" fill="#FFE900"/></svg>',
};
const flag = c => FLAGS[c] || '<svg class="flag" viewBox="0 0 30 20"><rect width="30" height="20" fill="#dfe8ef"/></svg>';

/* ================= 기본 데이터 ================= */
const COUNTRIES = {
  kr:{n:'한국',img:'033',map:'mkr',pos:[43.6,49.3]},
  jp:{n:'일본',img:'026',map:'mjp',pos:[47.1,50.5]},
  us:{n:'미국',img:'117',map:'mus',pos:[87.8,47.1]},
  fr:{n:'프랑스',img:'024',map:'mfr',pos:[9.0,41.0]},
  gr:{n:'그리스',img:'025',map:'mgr',pos:[14.9,49.0]},
  es:{n:'스페인',img:'116',map:'mes',pos:[7.3,47.3]},
  it:{n:'이탈리아',img:'118',map:'mit',pos:[11.8,46.3]},
  gb:{n:'영국',img:'080',map:'mgb',pos:[8.3,38.8]},
  tr:{n:'튀르키예',img:'081',map:'mtr',pos:[17.5,47.7]},
  in:{n:'인도',img:'089',map:'min',pos:[29.8,54.9]},
  ch:{n:'스위스',img:'060',map:'mch',pos:[10.4,42.5]},
  pt:{n:'포르투갈',img:'103',map:'mpt',pos:[5.8,48.5]},
};
const cName = c => (COUNTRIES[c] && COUNTRIES[c].n) || c || '';
const cCode = n => { n=(n||'').trim(); for (const k in COUNTRIES) if (COUNTRIES[k].n===n || k===n.toLowerCase()) return k; const alias={'대한민국':'kr','South Korea':'kr','Korea':'kr','Japan':'jp','USA':'us','United States':'us','미합중국':'us','France':'fr','Greece':'gr','Spain':'es','Italy':'it','UK':'gb','United Kingdom':'gb','터키':'tr','Turkey':'tr','India':'in','Switzerland':'ch','Portugal':'pt'}; return alias[n] || n; };

const CATS = [
  {k:'spec',n:'지역특산물'},{k:'food',n:'로컬맛집'},{k:'land',n:'랜드마크'},
  {k:'act',n:'액티비티'},{k:'cafe',n:'카페&디저트'},{k:'hide',n:'히든스팟'},
];
const catName = k => (CATS.find(c=>c.k===k)||{n:'나만의 카드'}).n;

const RAW = {
  spec:[['061','츠키지 해산물 꼬치','도쿄','jp','아침 시장 골목에서 갓 구워 파는 해산물 꼬치. 이른 아침에 가야 줄이 짧아요.'],['062','크레타 올리브오일','크레타','gr','올리브 농장에서 바로 짠 엑스트라 버진 오일.'],['063','프로방스 그린빈','아비뇽','fr','주말 장터에서 한 봉지 가득 담아 파는 제철 그린빈.'],['064','보케리아 시장','바르셀로나','es','생과일 주스와 하몽이 가득한 바르셀로나의 부엌.'],['065','반건조 오징어','속초','kr','바닷바람에 말려 쫄깃한 속초 명물.'],['066','갓 구운 우유빵','오사카','jp','동네 빵집의 폭신한 밀크 브레드.'],['067','전통 장 항아리','순창','kr','항아리째 숙성시킨 고추장과 된장.'],['068','아말피 레몬','아말피','it','레몬첼로의 원료가 되는 주먹만 한 레몬.'],['069','핀초스 빵','산세바스티안','es','바스크 바에서 집어 먹는 한입 빵.'],['037','제주 감귤','제주','kr','11월이 제철인 새콤달콤한 노지 감귤.']],
  food:[['070','텍스멕스 나초','로스앤젤레스','us','치즈와 할라피뇨를 듬뿍 올린 나초 플레이트.'],['071','그리스식 메제','아테네','gr','올리브, 피타, 차지키가 함께 나오는 한상.'],['072','버거 & 프라이','뉴욕','us','브루클린 골목의 두툼한 수제 버거.'],['073','광장시장 빈대떡','서울','kr','녹두를 바로 갈아 부쳐주는 시장 명물.'],['074','골목 비스트로','파리','fr','동네 사람들이 줄 서는 작은 비스트로.'],['075','레트로 다이너','뉴욕','us','밀크셰이크와 팬케이크의 50년대 다이너.'],['076','차이나타운 노점','요코하마','jp','김이 모락모락 나는 만두와 딤섬.'],['077','트라토리아','로마','it','할머니 손맛 카르보나라 맛집.'],['078','타베르나','마드리드','es','저녁 9시부터 붐비는 타파스 바.'],['079','도톤보리 이자카야','오사카','jp','네온사인 아래 꼬치와 하이볼.']],
  land:[['080','스톤헨지','솔즈베리','gb','5천 년 전 거석 유적.'],['081','카파도키아 기암','카파도키아','tr','요정의 굴뚝이라 불리는 바위 기둥.'],['082','트레비 분수','로마','it','동전을 던지면 다시 로마에 온다는 분수.'],['083','자유의 여신상','뉴욕','us','리버티 섬 페리를 타고 만나는 뉴욕의 상징.'],['084','금문교','샌프란시스코','us','안개 사이로 보이는 붉은 다리.'],['085','평화의 문','밀라노','it','셈피오네 공원 끝의 개선문.'],['086','이아 마을','산토리니','gr','세계에서 가장 유명한 노을 명소.'],['087','루브르 박물관','파리','fr','유리 피라미드 아래의 거대한 미술관.'],['088','클라우드 게이트','시카고','us','하늘과 도시가 비치는 거울 조형물.'],['089','레드 포트','델리','in','붉은 사암으로 지은 무굴 제국의 성.']],
  act:[['090','윈드서핑','타리파','es','바람의 도시에서 즐기는 윈드서핑.'],['091','해변 러닝','산타모니카','us','석양을 따라 달리는 해변 러닝.'],['092','아침 요가 클래스','서울','kr','한강이 보이는 스튜디오 요가.'],['093','호수 카약','코모','it','잔잔한 호수 위 카약 투어.'],['094','농장 체험','프로방스','fr','텃밭에서 채소를 직접 수확해요.'],['095','비치 프리스비','이비자','es','하얀 모래사장에서 프리스비 한 판.'],['096','오름 연날리기','제주','kr','바람 많은 오름 위에서 연날리기.'],['055','스쿠버다이빙','오키나와','jp','산호초와 열대어를 만나는 다이빙.'],['059','열기구 투어','카파도키아','tr','해 뜰 무렵 하늘을 채우는 열기구.'],['060','스카이다이빙','인터라켄','ch','알프스 위에서 뛰어내리는 4천 미터.']],
  cafe:[['010','라떼아트 카페','서울','kr','성수동 골목의 라떼아트 카페.'],['051','조명 카페','교토','jp','따뜻한 펜던트 조명 아래 핸드드립.'],['053','테라스 카페','파리','fr','길가 테라스에서 마시는 카페 크렘.'],['054','수제 도넛 가게','포틀랜드','us','매일 아침 굽는 수제 도넛.'],['097','딸기 무스케이크','도쿄','jp','제철 딸기를 올린 무스케이크.'],['098','당근케이크 & 라떼','서울','kr','창가 자리에서 즐기는 당근케이크.'],['099','에그 브런치','뉴욕','us','주말 아침 줄 서는 브런치.'],['100','서재 카페','파주','kr','책 사이에서 즐기는 커피 한 잔.'],['101','아포가토','피렌체','it','진한 에스프레소를 부은 젤라토.'],['102','바스크 치즈케이크','산세바스티안','es','겉은 까맣게, 속은 촉촉하게.']],
  hide:[['103','베나길 동굴','알가르브','pt','배를 타야만 닿는 천장 뚫린 동굴.'],['104','에메랄드 동굴','카프리','it','물빛이 초록으로 빛나는 해식 동굴.'],['105','이끼 숲길','야쿠시마','jp','원령공주의 숲으로 알려진 이끼 숲.'],['106','동굴 속 폭포','제주','kr','현지인만 아는 동굴 폭포.'],['107','구시가 시계탑','에든버러','gb','골목 끝에 숨은 오래된 시계탑.'],['108','블루 피라미드','바르셀로나','es','바닷가의 푸른 현대 건축물.'],['109','계곡 폭포','고성','kr','숲길 끝에서 만나는 시원한 폭포.'],['056','핑크 뮬리 언덕','제주','kr','가을이면 분홍빛으로 물드는 언덕.'],['057','핑크 웨이브 하우스','팜스프링스','us','사막 위 분홍 곡선의 집.'],['058','선셋 화이트하우스','이비자','es','노을 지는 언덕 위의 하얀 집.']],
};
const GOT0 = {'010':4.3,'055':5,'056':4.7,'059':4.2,'061':4,'064':4.5,'065':4,'073':5,'083':4.6,'084':4.4,'086':5,'037':4.8,'071':4.2,'082':4.5};

const range = (a,b) => Array.from({length:b-a+1},(_,i)=>String(a+i).padStart(3,'0'));
const ALB0 = [
  {id:'a-kr',name:'한국',type:'country',c:'kr',photos:['119','120','121','122','033',...range(123,152)]},
  {id:'a-us',name:'미국',type:'country',c:'us',photos:[...range(209,215),'034',...range(216,239)]},
  {id:'a-jp',name:'일본',type:'country',c:'jp',photos:['035',...range(153,185)]},
  {id:'a-seoul',name:'서울',type:'city',c:'kr',photos:['125',...range(186,191),'124','192','193','126','194','195','133','196','144',...range(197,205),'147','136',...range(206,208),'152']},
  {id:'a-tokyo',name:'도쿄',type:'city',c:'jp',photos:range(153,185)},
  {id:'a-jeju',name:'제주',type:'city',c:'kr',photos:['037','056','096','106','065']},
];

const TRIPS0 = [
  {id:'t1',title:'트립이와 신나는 제주도여행!',c:'kr',city:'제주',places:'제주도 서부, 우도',start:'2026-11-27',end:'2026-12-06',img:'037',like:true,recs:[
    {d:'2026-11-27',t:'10:20',place:'제주국제공항 도착',kind:'티켓',amt:null,cur:'KRW',memo:'김포 → 제주 아침 비행기'},
    {d:'2026-11-27',t:'12:40',place:'협재 고기국수',kind:'영수증',amt:9000,cur:'KRW',memo:'국물이 진했던 첫 끼',cat:'food'},
    {d:'2026-11-27',t:'17:10',place:'협재 해변 노을',kind:'사진',amt:null,cur:'KRW',memo:'바다 색이 진짜 에메랄드'},
    {d:'2026-11-28',t:'09:30',place:'우도 도항선',kind:'티켓',amt:10500,cur:'KRW',memo:'성산항 → 우도 왕복'},
    {d:'2026-11-28',t:'14:00',place:'우도 땅콩 아이스크림',kind:'영수증',amt:5000,cur:'KRW',memo:'땅콩 듬뿍',cat:'cafe'},
    {d:'2026-11-29',t:'11:00',place:'감귤 따기 체험',kind:'입장권',amt:15000,cur:'KRW',memo:'한 바구니 가득!',img:'037',cat:'spec'},
    {d:'2026-11-30',t:'15:30',place:'새별오름',kind:'사진',amt:null,cur:'KRW',memo:'억새가 반짝반짝',img:'096'},
  ]},
  {id:'t3',title:'가을 도쿄 산책',c:'jp',city:'도쿄',places:'시부야, 아사쿠사',start:'2026-09-03',end:'2026-09-10',img:'026',recs:[
    {d:'2026-09-03',t:'13:00',place:'츠키지 장외시장',kind:'영수증',amt:2400,cur:'JPY',memo:'해산물 꼬치',img:'061',cat:'spec'},
    {d:'2026-09-04',t:'19:30',place:'시부야 스크램블',kind:'사진',amt:null,cur:'JPY',memo:'사람 정말 많다',img:'169'},
  ]},
  {id:'t4',title:'산토리니 파란 지붕',c:'gr',city:'산토리니',places:'이아, 피라',start:'2026-03-12',end:'2026-04-02',img:'025',like:true,recs:[
    {d:'2026-03-14',t:'18:40',place:'이아 마을 노을',kind:'사진',amt:null,cur:'EUR',memo:'인생 노을',img:'086',cat:'land'},
  ]},
  {id:'t2',title:'나 혼자 미국 여행',c:'us',city:'뉴욕',places:'뉴욕, 샌프란시스코',start:'2025-09-30',end:'2025-10-12',img:'041',recs:[
    {d:'2025-10-01',t:'10:00',place:'리버티 섬 페리',kind:'티켓',amt:25,cur:'USD',memo:'자유의 여신상',img:'083',cat:'land'},
    {d:'2025-10-08',t:'08:10',place:'금문교 자전거',kind:'영수증',amt:40,cur:'USD',memo:'안개 속 다리',img:'084',cat:'land'},
  ]},
  {id:'t5',title:'서울 로컬 투어',c:'kr',city:'서울',places:'종로, 성수',start:'2026-05-02',end:'2026-05-04',img:'033',recs:[
    {d:'2026-05-02',t:'12:30',place:'광장시장',kind:'영수증',amt:12000,cur:'KRW',memo:'빈대떡 + 마약김밥',img:'073',cat:'food'},
  ]},
];

const PKGS = [
  {img:'025',t:'산토리니 선셋 5일',s:'그리스 · 이아 마을 노을 투어',r:4.8,p:'1,890,000원~',d:'이아 마을 노을 포인트, 피라 절벽 트레킹, 와이너리 투어가 포함된 5일 일정이에요.'},
  {img:'026',t:'교토 단풍 4일',s:'일본 · 사찰과 료칸',r:4.6,p:'980,000원~',d:'11월 단풍 명소 3곳과 전통 료칸 1박이 포함되어 있어요.'},
  {img:'117',t:'뉴욕 시티 6일',s:'미국 · 미술관과 브로드웨이',r:4.5,p:'2,450,000원~',d:'MoMA·메트로폴리탄 미술관과 브로드웨이 뮤지컬 관람이 포함돼요.'},
  {img:'118',t:'아말피 해안 7일',s:'이탈리아 · 해안 드라이브',r:4.9,p:'2,780,000원~',d:'포지타노·아말피·라벨로를 잇는 해안 도로 드라이브 일정이에요.'},
  {img:'116',t:'안달루시아 하얀 마을',s:'스페인 · 풍차와 올리브',r:4.4,p:'1,650,000원~',d:'하얀 마을과 풍차 언덕, 올리브 농장 체험을 하는 5일 일정이에요.'},
];
const BADGES = [
  {img:'005',n:'도감 마스터',h:'도감 카드 30장 모으기',ok:s=>gotCards(s).length>=30},
  {img:'006',n:'첫 수집',h:'첫 도감 카드 획득',ok:s=>gotCards(s).length>=1},
  {img:'007',n:'맛집 탐방가',h:'로컬맛집 카드 3장',ok:s=>gotCards(s).filter(c=>c.cat==='food').length>=3},
  {img:'008',n:'랜드마크 헌터',h:'랜드마크 카드 3장',ok:s=>gotCards(s).filter(c=>c.cat==='land').length>=3},
  {img:'009',n:'히든스팟 탐험가',h:'히든스팟 카드 2장',ok:s=>gotCards(s).filter(c=>c.cat==='hide').length>=2},
];
const NOTI = [
  ['도감 알림','제주에서 아직 못 찾은 카드가 3장 남았어요. 동굴 속 폭포를 찾아보세요!','방금'],
  ['여행 리마인드','"트립이와 신나는 제주도여행!" 일정이 진행 중이에요.','오늘'],
  ['이벤트','겨울 여행 도감 챌린지가 시작됐어요. 카드 5장을 모으면 배지를 드려요.','1일 전'],
];

/* ================= 상태 ================= */
const KEY = 'trippick-v1';
function fresh(){
  const cards=[];
  for (const k in RAW) RAW[k].forEach(([img,name,city,c,desc])=>cards.push({id:'c'+img,cat:k,img,name,city,c,desc,got:img in GOT0,rate:GOT0[img]||0,date:img in GOT0?'2026-0'+(1+Object.keys(GOT0).indexOf(img)%9)+'-1'+(Object.keys(GOT0).indexOf(img)%9):''}));
  return {v:1,onboarded:false,loggedIn:false,user:{nick:'Kim여행',bio:'여행은 먹는거지!',tags:['#프로 먹방러','#맛집 탐방','#세계도감작러'],ava:'027',cash:12300,email:''},
    cards,trips:JSON.parse(JSON.stringify(TRIPS0)),albums:JSON.parse(JSON.stringify(ALB0)),active:'t1',wish:[],inq:[],
    noti:{trip:true,dogam:true,event:false,night:false}};
}
let S;
try{ S = JSON.parse(localStorage.getItem(KEY)) }catch(e){}
if(!S || S.v!==1) S = fresh();
if(!S.mapv2){ const M=[[1.0973, -0.0293, -3.275], [-0.0205, 0.8241, 15.2989]]; ((S.pins||{}).world||[]).forEach(p=>{ const x=M[0][0]*p.x+M[0][1]*p.y+M[0][2], y=M[1][0]*p.x+M[1][1]*p.y+M[1][2]; p.x=+Math.min(100,Math.max(0,x)).toFixed(2); p.y=+Math.min(100,Math.max(0,y)).toFixed(2); }); S.mapv2=true; }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)) }catch(e){ toast('저장 공간이 부족해 일부 사진은 이번 방문에서만 보여요') } }

const gotCards = s => (s||S).cards.filter(c=>c.got);
const trip = id => S.trips.find(t=>t.id===id);
const activeTrip = () => trip(S.active) || S.trips[0];
const src = x => !x ? '' : (x.length===3 ? 'img/'+x+'.webp' : x);
const esc = s => String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const pct = (a,b) => b ? Math.round(a/b*100) : 0;
const today = () => { const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
const sd = d => d ? d.slice(2).replace(/-/g,'.') : '';
const money = (a,c) => a==null||a==='' ? '' : Number(a).toLocaleString('ko-KR') + ({KRW:'원',JPY:'엔',USD:' 달러',EUR:' 유로'}[c]||(' '+(c||'')));
function tripProg(t){ const s=new Date(t.start), e=new Date(t.end), n=new Date(today()); if(n<s) return 0; if(n>e) return 100; return Math.round(((n-s)/864e5+1)/((e-s)/864e5+1)*100); }
function mapPins(){ return visited().filter(c=>!(S.hiddenPins||[]).includes(c)); }
function visited(){ const set=new Set(); S.trips.forEach(t=>set.add(t.c)); gotCards().forEach(c=>set.add(c.c)); return [...set].filter(Boolean); }
function mapCount(c){ return ((S.pins||{})[c]||[]).length + S.cards.filter(x=>x.got&&x.c===c).length + S.trips.filter(t=>t.c===c).reduce((a,t)=>a+t.recs.length,0); }

/* ================= 내비게이션 ================= */
const app = document.getElementById('app'), ov = document.getElementById('overlay'), sbar = document.querySelector('.sbar');
let stack = [], backAnim = false;
const TABS = ['map','dogam','home','album','my'];
function go(n,p={},o={}){ if(o.root) stack=[]; if(o.replace) stack.pop(); stack.push({n,p}); render(); }
function back(){ closeOv(); if(stack.length>1){ stack.pop(); backAnim=true; render(); } else go('home',{}, {root:true}); }
function tab(n){ closeOv(); stack=[{n,p:{}}]; render(); }

function render(){
  const {n,p} = stack[stack.length-1];
  const v = V[n](p);
  const t = v.tab;
  app.innerHTML = `<section class="scr ${v.cls||''} ${t?'':'notab'} ${backAnim?'back-anim':''}">${v.html}${t?tabbar(t):''}</section>`;
  backAnim=false;
  sbar.classList.toggle('light', !!v.light);
  v.after && v.after(app.firstElementChild, p);
}
function tabbar(cur){
  const L={map:'지도',dogam:'여행도감',home:'홈',album:'앨범',my:'MY'};
  return `<nav class="tabbar">${TABS.map(k=>`<button class="${k===cur?'on':''}" data-a="tab" data-v="${k}" aria-label="${L[k]}">${tabIc[k]}<span>${L[k]}</span></button>`).join('')}</nav>`;
}
function hd(title,{back:b=true,right=''}={}){
  return `<header class="hd">${b?`<button class="ib" data-a="back" aria-label="뒤로">${ic.back}</button>`:''}<h1>${title}</h1>${right}</header>`;
}
const sbtn = (a='search',v='') => `<button class="ib" data-a="${a}" data-v="${v}" aria-label="검색">${ic.search}</button>`;
const mbtn = (a,v='') => `<button class="ib" data-a="${a}" data-v="${v}" aria-label="메뉴">${ic.menu}</button>`;

/* overlay / toast */
function sheet(html,cls=''){ ov.innerHTML = `<div class="dim" data-a="closeOv"></div><div class="sheet ${cls}" role="dialog">${html}</div>`; }
function closeOv(){ ov.innerHTML=''; if(shortsTimer){clearTimeout(shortsTimer); shortsTimer=null;} }
let tt;
function toast(m){ const el=document.getElementById('toast'); el.textContent=m; el.classList.add('on'); clearTimeout(tt); tt=setTimeout(()=>el.classList.remove('on'),2200); }
function confetti(){ const box=document.createElement('div'); box.className='confetti'; const cols=['#56A8DD','#F2766B','#F5B400','#7CCB8E','#B38BEA'];
  box.innerHTML=Array.from({length:44},(_,i)=>`<i style="left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${Math.random()*.5}s;animation-duration:${1.2+Math.random()}s"></i>`).join('');
  document.getElementById('phone').appendChild(box); setTimeout(()=>box.remove(),2600); }

/* ================= 화면들 ================= */
const V = {};

V.splash = () => ({cls:'splash', html:`<div><img class="dove" src="img/049.webp" alt=""><img class="logo" src="img/003.webp" alt="TripPick"><p>나의 추억 여행 도감</p></div>`,
  after(){ setTimeout(()=>{ if(stack[stack.length-1].n!=='splash') return; go(!S.onboarded?'onb':!S.loggedIn?'login':'home',{}, {root:true}); },1700); }});

V.onb = () => {
  const s = [
    ['045','여행에서 만난 장소, 음식, 기념품을<br>카드로 수집하고 나만의 도감을<br>완성해 보세요'],
    ['046','여행 중에 얻은 영수증, 티켓을<br>카메라로 찍으면 AI가 자동으로<br>정보를 추출해줘요!'],
    ['047','사진, 여행 정보를 바탕으로<br>AI가 자동으로 감성 숏폼<br>영상을 만들어줘요!'],
  ];
  const dots = i => `<div class="dots">${[0,1,2,3].map(j=>`<i class="${i===j?'on':''}"></i>`).join('')}</div>`;
  return {cls:'onb', light:true, html:`<div class="slides" id="sl">
    <div class="slide first"><img src="img/001.webp" alt=""><div class="cap"><img src="img/002.webp" alt="TripPick"><p>여행을 추억하고<br>수집하는 나만의 여행 도감</p></div><div class="foot"><button class="btn" data-a="slide" data-v="1">시작하기</button>${dots(0)}</div></div>
    ${s.map(([img,t],i)=>`<div class="slide"><button class="skip" data-a="slide" data-v="4">건너뛰기 →</button><div class="ill"><img src="img/${img}.webp" alt=""></div><p class="txt">${t}</p><button class="btn" data-a="slide" data-v="${i+2}">다음</button>${dots(i+1)}</div>`).join('')}
    <div class="slide"><div class="ill" style="margin-top:20px"><img src="img/048.webp" alt=""></div><p class="txt"><b>지금 부터 여행의 즐거움을<br>시작해 볼까요?</b>둘러보기만 해도 괜찮아요<br>언제든지 다시 만날 수 있어요!</p><button class="btn" data-a="onbDone">시작하기</button></div>
  </div>`, after(el){ const sl=el.querySelector('#sl'); sl.addEventListener('scroll',()=>{ sbar.classList.toggle('light', sl.scrollLeft < sl.clientWidth/2); },{passive:true}); }};
};

V.login = () => ({cls:'login', html:`<div class="body">
  <div class="brand"><img src="img/003.webp" alt="TripPick"><p>나의 여행의 순간</p></div>
  <form id="lf"><input class="inp" type="email" name="e" placeholder="이메일 주소" autocomplete="email" value="${esc(S.user.email)}"><input class="inp" type="password" name="p" placeholder="비밀번호" autocomplete="current-password">
  <button class="btn" style="margin-top:6px">이메일로 로그인</button></form>
  <div class="links"><button data-a="tip" data-v="비밀번호 재설정 메일을 보냈어요">비밀번호 찾기</button><button data-a="tip" data-v="회원가입 화면은 준비 중이에요. 우선 로그인으로 시작해 보세요">이메일 회원가입</button></div>
  <div class="or">SNS로 간편하게 시작하기</div>
  <button class="sns k" data-a="login" data-v="카카오">카카오로 시작하기</button>
  <button class="sns n" data-a="login" data-v="네이버">네이버로 시작하기</button>
  <button class="sns g" data-a="login" data-v="Google">Google로 시작하기</button>
  <button class="guest" data-a="login" data-v="guest">비회원으로 먼저 둘러보기</button>
</div>`, after(el){ el.querySelector('#lf').onsubmit=e=>{ e.preventDefault(); const f=e.target; if(!/\S+@\S+\.\S+/.test(f.e.value)) return toast('이메일 주소를 확인해 주세요'); if(f.p.value.length<4) return toast('비밀번호를 4자 이상 입력해 주세요'); S.user.email=f.e.value; doLogin('이메일'); }; }});

V.home = () => {
  const t = activeTrip(), pr = tripProg(t), n = S.trips.reduce((a,x)=>a+x.recs.length,0);
  const list = [...S.trips].filter(x=>x.id!==t.id).sort((a,b)=>b.start.localeCompare(a.start));
  return {tab:'home', html:`<header class="hd" style="padding-left:16px"><img class="logo" src="img/003.webp" alt="TripPick"><img src="img/044.webp" alt="" style="width:34px;margin-left:-2px"><span style="flex:1"></span>${sbtn()}<button class="ib" data-a="noti" aria-label="알림">${ic.bell}</button></header>
  <div class="body">
    <button class="box hello" data-a="go" data-v="profile" style="width:100%"><img class="ava" src="${src(S.user.ava)}" alt=""><div class="t"><b>안녕하세요!</b><span>${esc(S.user.nick)}님</span><small>당신의 추억을 기록하세요!</small><em><img src="img/036.webp" alt="">${n}개의 여행 기록이 있어요</em></div><span style="width:24px;color:#222">${ic.chev}</span></button>
    <div class="sec"><h2>✈︎ 나는 여행 중</h2><button class="more" data-a="newTrip">새 여행 +</button></div>
    <button class="box trip" data-a="go" data-v="timeline" data-p="${t.id}" style="width:100%;text-align:left"><div class="l"><span class="badge">${pr>=100?'다녀온 여행':pr>0?'진행 중인 여행':'다가오는 여행'}</span><h3>${esc(t.title)}</h3><div class="m">${sd(t.start)}~${sd(t.end)}</div><div class="m">${esc(t.places||cName(t.c))}</div><div style="font-size:12px;margin-top:6px">여행 진행률 : ${pr}%</div><div class="bar"><i style="width:${pr}%"></i></div></div><img class="pic" src="${src(t.img)}" alt=""></button>
    <div class="duo"><button class="pill" data-a="scan">${ic.rcpt.replace('<svg','<svg width="18"')}영수증 & 티켓 스캔</button><button class="pill" data-a="go" data-v="timeline" data-p="${t.id}">${ic.bus.replace('<svg','<svg width="18"')}여행 타임라인 보기</button></div>
    <div class="banner"><img class="cat" src="img/028.webp" alt=""><img class="leaf" src="img/030.webp" alt=""><img class="pol" src="img/029.webp" alt=""><div class="tx"><b>나만의 여행 도감</b><span>지금까지의 여행을 한 눈에!<br>${gotCards().length}장의 카드를 모았어요</span></div><button class="btn" data-a="tab" data-v="dogam">도감 만들기</button></div>
    <div class="sec"><h2>나의 여행 기록</h2><button class="more" data-a="go" data-v="trips">전체보기 →</button></div>
    <div class="hs">${list.map(x=>`<button class="ccard" data-a="go" data-v="timeline" data-p="${x.id}"><img src="${src(x.img)}" alt=""><div class="row">${flag(x.c)}<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(x.title)}</span></div><small>${sd(x.start)}~${sd(x.end)} · 기록 ${x.recs.length}개</small></button>`).join('')}</div>
    <div class="sec"><h2>도감 카드</h2><button class="more" data-a="tab" data-v="dogam">전체보기 →</button></div>
    <div class="hs">${gotCards().slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')).map(dcard).join('')}</div>
  </div><button class="fab" data-a="addSheet" aria-label="추가">${ic.plus}</button>`};
};
const recRow = x => `<button class="rec" data-a="go" data-v="timeline" data-p="${x.id}" style="width:100%;text-align:left"><img src="${src(x.img)}" alt=""><div class="tt"><b>${flag(x.c).replace('class="flag"','class="flag" style="display:inline;vertical-align:-2px;margin-right:6px"')}${esc(x.title)}</b><small>${sd(x.start)} ~ ${sd(x.end)} · 기록 ${x.recs.length}개</small></div><span class="chev" style="width:22px">${ic.chev}</span></button>`;

V.trips = () => {
  const f = (stack[stack.length-1].p.f)||'all';
  let l=[...S.trips].sort((a,b)=>b.start.localeCompare(a.start));
  if(f==='abroad') l=l.filter(t=>t.c!=='kr'); if(f==='domestic') l=l.filter(t=>t.c==='kr'); if(f==='like') l=l.filter(t=>t.like);
  return {tab:'home', html:hd('나의 여행 기록',{right:`<button class="ib" data-a="newTrip" aria-label="새 여행">${ic.plus}</button>`})+`<div class="body">
  <div class="filt" style="grid-template-columns:repeat(4,1fr)">${[['all','전체'],['abroad','해외'],['domestic','국내'],['like','좋아요']].map(([k,n])=>`<button class="pill ${f===k?'on':''}" style="font-size:14px" data-a="tripF" data-v="${k}">${n}</button>`).join('')}</div>
  ${l.length?l.map(recRow).join(''):'<div class="empty"><b>기록이 없어요</b>새 여행을 만들어 보세요.</div>'}</div>`};
};

V.timeline = p => {
  const t = trip(p) || activeTrip();
  const recs=[...t.recs].sort((a,b)=>(a.d+a.t).localeCompare(b.d+b.t));
  const days={}; recs.forEach(r=>(days[r.d]=days[r.d]||[]).push(r));
  const spend = {}; recs.forEach(r=>{ if(r.amt) spend[r.cur]=(spend[r.cur]||0)+Number(r.amt); });
  const sp = Object.entries(spend).map(([c,a])=>money(a,c)).join(' + ') || '0원';
  const d0 = new Date(t.start);
  return {tab:'home', html:hd(esc(t.title),{right:`<button class="ib" data-a="tripMenu" data-v="${t.id}" aria-label="메뉴">${ic.menu}</button>`})+`<div class="body">
    <div class="box tsum"><div><small>기간</small><b>${Math.round((new Date(t.end)-d0)/864e5)+1}일</b></div><div><small>기록</small><b>${recs.length}개</b></div><div><small>지출</small><b style="font-size:${sp.length>10?14:20}px">${sp}</b></div></div>
    <div class="duo"><button class="pill" data-a="scan" data-v="${t.id}">${ic.rcpt.replace('<svg','<svg width="18"')}스캔으로 추가</button><button class="pill" data-a="go" data-v="record" data-p="${t.id}">${ic.book.replace('<svg','<svg width="18"')}직접 기록하기</button></div>
    ${recs.length? `<div class="tl">${Object.entries(days).map(([d,rs])=>`<div class="tlday"><span>DAY ${Math.round((new Date(d)-d0)/864e5)+1}</span>${d.replace(/-/g,'.')}</div>${rs.map(r=>`<div class="tli"><div class="tm">${esc(r.t||'--:--')}</div><div class="c"><b>${esc(r.place)}</b><small>${esc(r.kind||'')}${r.cat?` · ${catName(r.cat)}`:''}${r.amt?` · ${money(r.amt,r.cur)}`:''}</small>${r.memo?`<div style="font-size:13px;margin-top:2px">${esc(r.memo)}</div>`:''}</div>${r.img?`<img src="${src(r.img)}" alt="">`:''}</div>`).join('')}`).join('')}</div>`
    : '<div class="empty"><b>아직 기록이 없어요</b>영수증이나 티켓을 스캔하면 시간순으로 정리돼요.</div>'}
    <button class="btn ghost sm" style="margin-top:18px" data-a="shorts" data-v="trip:${t.id}">${ic.play.replace('<svg','<svg width="18" style="margin-right:6px"')}이 여행으로 숏폼 만들기</button>
  </div>`};
};

/* ---- 스캔 / 기록 ---- */
V.loading = p => ({cls:'loading', html:`<div><img src="img/003.webp" alt="TripPick"><p>${esc(p.msg)}</p><b>Loading...</b><div class="spin"></div></div>`});

function recordForm(p){
  const d = p.data||{}, ts = [...S.trips].sort((a,b)=>b.start.localeCompare(a.start));
  const opts = (l,v) => l.map(([k,n])=>`<option value="${k}" ${k===v?'selected':''}>${n}</option>`).join('');
  const trp = p.trip || S.active;
  return `<form class="form" id="rf">
    ${p.img?`<img class="scanimg" src="${p.img}" alt="스캔한 사진">`:''}
    ${p.ai===true?`<div class="aiok">✓ AI가 정보를 읽었어요. 틀린 부분만 고쳐주세요.</div>`:''}
    ${p.ai===false?`<div class="note warn">${esc(p.why||'AI 스캔을 사용할 수 없어 직접 입력해 주세요.')}</div>`:''}
    <label>여행</label><select class="in" name="trip">${opts(ts.map(t=>[t.id,t.title]),trp)}</select>
    <label>장소 / 상호명</label><input class="in" name="place" required value="${esc(d.place||'')}" placeholder="예) 협재 고기국수">
    <div class="two"><div><label>날짜</label><input class="in" type="date" name="d" value="${esc(d.date||today())}"></div><div><label>시간</label><input class="in" type="time" name="t" value="${esc(d.time||'')}"></div></div>
    <div class="two"><div><label>도시</label><input class="in" name="city" value="${esc(d.city||'')}" placeholder="예) 제주"></div><div><label>국가</label><input class="in" name="country" value="${esc(d.country||cName((trip(trp)||{}).c))}"></div></div>
    <label>종류</label><select class="in" name="kind">${opts(['영수증','티켓','입장권','사진','기타'].map(x=>[x,x]),d.kind||'영수증')}</select>
    <label>금액</label><div style="display:grid;grid-template-columns:1fr 96px;gap:8px"><input class="in" name="amt" inputmode="decimal" value="${d.amount??''}" placeholder="0"><select class="in" name="cur" style="padding:0 8px">${opts(['KRW','JPY','USD','EUR'].map(x=>[x,x]),d.currency||'KRW')}</select></div>
    <label>도감 카테고리</label><select class="in" name="cat">${opts([['none','도감에 추가 안 함'],...CATS.map(c=>[c.k,c.n])],d.category||'none')}</select>
    <label>메모</label><textarea class="in" name="memo" placeholder="그때의 기분을 남겨보세요">${esc(d.memo||(d.items||[]).join(', '))}</textarea>
    <button class="btn" style="margin-top:20px">타임라인에 저장</button>
  </form>`;
}
V.scanResult = p => ({html:hd('스캔 결과')+`<div class="body">${recordForm(p)}</div>`, after:el=>bindRecord(el,p)});
V.record = p => ({html:hd('직접 기록하기')+`<div class="body">${recordForm({trip:p})}<div class="note">사진도 남기고 싶다면 <button style="color:var(--blue-d);text-decoration:underline" data-a="scan" data-v="${esc(p||'')}">사진으로 스캔</button>을 이용해 보세요.</div></div>`, after:el=>bindRecord(el,{trip:p})});

function bindRecord(el,p){
  el.querySelector('#rf').onsubmit = e => {
    e.preventDefault(); const f=e.target, t=trip(f.trip.value);
    const r = {d:f.d.value,t:f.t.value,place:f.place.value.trim(),kind:f.kind.value,amt:f.amt.value?Number(String(f.amt.value).replace(/[^\d.]/g,'')):null,cur:f.cur.value,memo:f.memo.value.trim(),img:p.img||'',cat:f.cat.value==='none'?'':f.cat.value};
    t.recs.push(r);
    let card=null;
    if(r.cat){
      const cc=cCode(f.country.value), city=f.city.value.trim();
      card = S.cards.find(c=>!c.got && c.cat===r.cat && (r.place.includes(c.name)||c.name.includes(r.place)||(city&&c.city===city&&c.c===cc)));
      if(card){ card.got=true; card.date=r.d; if(p.img) card.photo=p.img; }
      else { card={id:'u'+Date.now(),cat:r.cat,img:'',photo:p.img||src(t.img),name:r.place,city,c:cc,desc:r.memo||'내가 직접 찾은 카드',got:true,rate:0,date:r.d,mine:true}; S.cards.push(card); }
    }
    if(p.img) addToAlbum(cName(cCode(f.country.value))||'기타','country',cCode(f.country.value),[p.img]);
    save(); go('timeline',t.id,{replace:true});
    if(card) setTimeout(()=>showCard(card.id,true),250); else toast('타임라인에 저장했어요');
  };
}

async function claudeUse(n){ try{ return (window.claude && window.claude.use) ? await window.claude.use(n) : null }catch(e){ return null } }
function fileToJpeg(file,max=1280,q=.78){ return new Promise((res,rej)=>{ const u=URL.createObjectURL(file), im=new Image(); im.onload=()=>{ const k=Math.min(1,max/Math.max(im.width,im.height)); const c=document.createElement('canvas'); c.width=Math.round(im.width*k); c.height=Math.round(im.height*k); c.getContext('2d').drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); c.toBlob(b=>res({blob:b,url:c.toDataURL('image/jpeg',q)}),'image/jpeg',q); }; im.onerror=rej; im.src=u; }); }

async function aiScan(blob){
  const sample = await claudeUse('sample');
  if(!sample) return {ok:false,why:'AI 스캔은 claude.ai에서 이 앱을 열었을 때 동작해요. 지금은 직접 입력해 주세요.'};
  try{
    const lim = sample.limits ? await sample.limits() : {images:true};
    if(lim && lim.images===false) return {ok:false,why:'이 화면에서는 AI 이미지 인식을 쓸 수 없어요. 직접 입력해 주세요.'};
    const prompt = `너는 여행 기록 앱 TripPick의 스캔 엔진이야. 첨부 사진은 여행 중 받은 영수증·티켓·입장권이거나 여행 사진이야. 사진에서 읽은 정보로 아래 형식의 JSON 객체 하나만 출력해. 설명, 코드블록 없이 JSON만.
{"kind":"영수증|티켓|입장권|사진|기타","place":"상호 또는 장소명(한국어, 필요하면 원문 병기)","city":"도시(한국어)","country":"국가(한국어, 예: 한국, 일본, 미국, 프랑스)","date":"YYYY-MM-DD 또는 \"\"","time":"HH:MM 또는 \"\"","amount":총액 숫자 또는 null,"currency":"KRW|JPY|USD|EUR 중 하나","category":"spec|food|land|act|cafe|hide|none","items":["주요 품목 최대 3개"],"memo":"한국어 한 줄 요약(30자 이내)"}
category: spec=지역특산물·기념품, food=식당, land=랜드마크·관광명소, act=체험·투어·액티비티, cafe=카페·디저트, hide=잘 알려지지 않은 장소, 해당 없으면 none. 읽을 수 없는 값은 "" 또는 null.`;
    const r = await sample(prompt,{images:[blob],modelTier:'default'});
    const m = (r.text||'').match(/\{[\s\S]*\}/); if(!m) throw 0;
    const d = JSON.parse(m[0]);
    if(d.date && !/^\d{4}-\d{2}-\d{2}$/.test(d.date)) d.date='';
    if(d.time && !/^\d{2}:\d{2}$/.test(d.time)) d.time='';
    if(!CATS.some(c=>c.k===d.category)) d.category='none';
    return {ok:true,data:d};
  }catch(e){
    if(e && e.code==='not_granted') return {ok:false,why:'AI 사용이 허용되지 않아 직접 입력으로 전환했어요.'};
    if(e && e.code==='rate_limited') return {ok:false,why:'AI 요청이 많아요. 잠시 뒤 다시 시도하거나 직접 입력해 주세요.'};
    return {ok:false,why:'사진에서 정보를 읽지 못했어요. 직접 입력해 주세요.'};
  }
}
let scanTrip = null;
async function onScanFile(file){
  go('loading',{msg:'AI 스캔을 불러오고 있습니다.'});
  try{
    const {blob,url} = await fileToJpeg(file,1280,.8);
    const small = (await fileToJpeg(file,640,.72)).url;
    const r = await aiScan(blob);
    go('scanResult',{img:small,data:r.data||{},ai:r.ok,why:r.why,trip:scanTrip||S.active},{replace:true});
  }catch(e){ back(); toast('사진을 열 수 없어요'); }
}

/* ---- 지도 ---- */
const pinHtml = (c,cls='') => { const P=COUNTRIES[c]; return P?`<button class="pin ${cls}" style="left:${P.pos[0]}%;top:${P.pos[1]}%" data-a="pinTap" data-v="${c}" aria-label="${P.n}">${ic.pin}</button>`:''; };
function ccard(c){ const C=COUNTRIES[c]; return `<button class="ccard" data-a="go" data-v="${C.map?'cmap':'country'}" data-p="${c}"><img src="${src(C.img)}" alt=""><div class="row">${flag(c)}${C.n}${ic.arrow.replace('<svg','<svg class="ar"')}</div><small>${ic.pinS}맵핑 ${mapCount(c)}개</small></button>`; }
V.map = () => {
  const vs = visited(), K=COUNTRIES.kr.pos, W=780, H=W*908/1733;
  const left = Math.round(179 - K[0]/100*W), top = Math.round(145 - K[1]/100*H);
  const order = ['fr','gr','jp','es','us','it','kr'].concat(Object.keys(COUNTRIES)).filter((v,i,a)=>a.indexOf(v)===i);
  return {tab:'map', html:hd('지도',{right:sbtn()})+`<div class="body">
    <div class="box mapcard"><div class="top"><img src="img/021.webp" alt="">나의 여행 지도<button class="more" data-a="go" data-v="world">전체보기 →</button></div>
      <div class="mini" data-a="go" data-v="world"><div style="position:absolute;left:${left}px;top:${top}px;width:${W}px;height:${H}px"><img src="img/mworld.webp" alt="세계 지도" style="position:static;width:100%">${mapPins().map(c=>pinHtml(c)).join('')}${userPins('world').map(p=>`<span class="pin" style="left:${p.x}%;top:${p.y}%;width:20px;height:26px">${ic.pinU}</span>`).join('')}</div></div></div>
    <div class="sec"><h2>국가별 여행 지도</h2><button class="more" data-a="go" data-v="countries">전체보기 →</button></div>
    <div class="hs">${order.filter(c=>COUNTRIES[c].map||vs.includes(c)).slice(0,7).map(ccard).join('')}</div>
    <div class="sec"><h2>추천 여행 패키지</h2><span class="more" style="color:var(--sub)">찜 ${S.wish.length}</span></div>
    <div class="hs">${PKGS.map((k,i)=>`<button class="pkg" data-a="pkg" data-v="${i}" style="text-align:left"><img src="img/${k.img}.webp" alt=""><div><span class="st">★ ${k.r}</span><b>${k.t}</b><small>${k.s}</small></div></button>`).join('')}</div>
  </div>`};
};
V.countries = () => ({tab:'map', html:hd('국가별 여행 지도',{right:sbtn()})+`<div class="body"><div class="cgrid">${Object.keys(COUNTRIES).sort((a,b)=>(!!COUNTRIES[b].map-!!COUNTRIES[a].map)||mapCount(b)-mapCount(a)).map(ccard).join('')}</div><p class="note">수채화 지도가 있는 나라는 지도로, 나머지는 기록 모아보기로 열려요.</p></div>`});

const MAPSZ = {'020':[1733,908],'110':[1733,907],'111':[1733,907],'112':[1733,907],'113':[1733,907],'114':[1733,907]};
const mapViews = {};
function userPins(key){ S.pins=S.pins||{}; return S.pins[key]=S.pins[key]||[]; }
function mapScreen(key,title,img,countryPins,panel,startPct){
  return {tab:'map', html:`<div class="mapview" id="mv"><div class="wrap" id="mw"><img src="img/${img}.webp" alt="${esc(title)}" draggable="false"><div id="pl"></div></div></div>
    <div class="maphd"><button class="ib" data-a="back" aria-label="뒤로">${ic.back}</button><h1>${title}</h1></div>
    <div class="zoom"><button data-a="zoom" data-v="1.5" aria-label="확대">+</button><button data-a="zoom" data-v="0.667" aria-label="축소">−</button><button data-a="zoom" data-v="0" aria-label="처음 크기" style="font-size:14px">⤢</button></div>
    <div class="maptip" id="mtip">두 번 누르면 그 자리에 핀을 찍을 수 있어요</div>
    <div class="mpanel" id="mp">${panel}</div>`,
  after(el){
    const mv=el.querySelector('#mv'), mw=el.querySelector('#mw'), pl=el.querySelector('#pl');
    const [W,H]=MAPSZ[img]||[1733,908];
    mw.style.width=W+'px'; mw.style.height=H+'px';
    let vw=mv.clientWidth, vh=mv.clientHeight, base=Math.max(vw/W, vh/H);
    const v = mapViews[key] || {z:base*1.0, cx:startPct[0], cy:startPct[1]};
    let z=v.z, tx=0, ty=0;
    const MAXZ=()=>base*5;
    const clamp=()=>{ z=Math.min(MAXZ(),Math.max(base,z)); tx=Math.min(0,Math.max(vw-W*z,tx)); ty=Math.min(0,Math.max(vh-H*z,ty)); };
    const apply=()=>{ clamp(); mw.style.transform=`translate(${tx}px,${ty}px) scale(${z})`; mw.style.setProperty('--iz',1/z); mapViews[key]={z,cx:(vw/2-tx)/z/W*100,cy:(vh/2-ty)/z/H*100}; };
    const centerOn=(px,py)=>{ tx=vw/2-px/100*W*z; ty=vh/2-py/100*H*z; apply(); };
    const zoomAt=(f,sx,sy)=>{ const nz=Math.min(MAXZ(),Math.max(base,z*f)); const k=nz/z; tx=sx-(sx-tx)*k; ty=sy-(sy-ty)*k; z=nz; apply(); };
    centerOn(v.cx,v.cy);
    new ResizeObserver(()=>{ const c=mapViews[key]; vw=mv.clientWidth; vh=mv.clientHeight; base=Math.max(vw/W,vh/H); if(c) centerOn(c.cx,c.cy); }).observe(mv);
    el._zoom=f=>{ if(f===0){ z=base; centerOn(startPct[0],startPct[1]); return; } zoomAt(f,vw/2,vh/2); };
    el._drawPins=()=>{ pl.innerHTML = (typeof countryPins==='function'?countryPins():countryPins) + userPins(key).map(p=>`<button class="pin upin ${p.id===el._newPin?'drop':''}" style="left:${p.x}%;top:${p.y}%" data-a="upin" data-v="${key}:${p.id}" aria-label="${esc(p.name)}">${ic.pinU}<span>${esc(p.name)}</span></button>`).join(''); el._newPin=null; };
    el._drawPins();
    // 포인터: 1개=이동, 2개=핀치 확대
    const pts=new Map(); let moved=false, start=null, pinch=null, lastTap=null;
    const rel=e=>{ const r=mv.getBoundingClientRect(); return [e.clientX-r.left, e.clientY-r.top]; };
    mv.addEventListener('pointerdown',e=>{
      pts.set(e.pointerId,rel(e));
      if(pts.size===1){ moved=false; start={p:rel(e),tx,ty,t:Date.now()}; }
      if(pts.size===2){ const [a,b]=[...pts.values()]; pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),z,mx:(a[0]+b[0])/2,my:(a[1]+b[1])/2,tx,ty}; moved=true; }
    });
    mv.addEventListener('pointermove',e=>{
      if(!pts.has(e.pointerId)) return; pts.set(e.pointerId,rel(e));
      if(pts.size===2 && pinch){ const [a,b]=[...pts.values()]; const d=Math.hypot(a[0]-b[0],a[1]-b[1]); const mx=(a[0]+b[0])/2, my=(a[1]+b[1])/2;
        const nz=Math.min(MAXZ(),Math.max(base,pinch.z*d/pinch.d)); const k=nz/pinch.z;
        z=nz; tx=mx-(pinch.mx-pinch.tx)*k; ty=my-(pinch.my-pinch.ty)*k; apply(); return; }
      if(pts.size===1 && start){ const [x,y]=rel(e); const dx=x-start.p[0], dy=y-start.p[1];
        if(!moved && Math.hypot(dx,dy)>6){ moved=true; mv.classList.add('grab'); try{mv.setPointerCapture(e.pointerId)}catch(_){} }
        if(moved){ tx=start.tx+dx; ty=start.ty+dy; apply(); } }
    });
    const up=e=>{
      const wasSingle = pts.size===1 && !moved && start;
      const p=pts.get(e.pointerId); pts.delete(e.pointerId);
      if(pts.size<2) pinch=null;
      if(pts.size===1){ const q=[...pts.values()][0]; start={p:q,tx,ty,t:Date.now()}; }
      if(pts.size===0){ mv.classList.remove('grab'); }
      if(wasSingle && e.type==='pointerup' && !e.target.closest('.pin')){
        const now=Date.now();
        if(lastTap && now-lastTap.t<350 && Math.hypot(p[0]-lastTap.p[0],p[1]-lastTap.p[1])<30){ lastTap=null; dropPin(p); }
        else lastTap={t:now,p};
      }
    };
    mv.addEventListener('pointerup',up); mv.addEventListener('pointercancel',up);
    mv.addEventListener('dblclick',e=>e.preventDefault());
    mv.addEventListener('wheel',e=>{ e.preventDefault(); const [x,y]=rel(e); zoomAt(Math.exp(-e.deltaY*(e.ctrlKey?0.01:0.0022)),x,y); },{passive:false});
    function dropPin([sx,sy]){
      const x=+((sx-tx)/z/W*100).toFixed(2), y=+((sy-ty)/z/H*100).toFixed(2);
      if(x<0||x>100||y<0||y>100) return;
      pinForm(key,{x,y});
    }
    setTimeout(()=>{ const t=el.querySelector('#mtip'); t&&t.classList.add('off'); },3500);
  }};
}
function pinForm(key,pin){
  const edit=!!pin.id;
  sheet(`<h3>${edit?'핀 수정':'여기에 핀 찍기'}</h3><form class="form" id="pf">
    <label>장소 이름</label><input class="in" name="n" required maxlength="20" value="${esc(pin.name||'')}" placeholder="예) 숨은 노을 맛집">
    <label>종류</label><select class="in" name="k">${[['want','가보고 싶은 곳'],['been','다녀온 곳'],['fav','최애 장소']].map(([k,n])=>`<option value="${k}" ${pin.k===k?'selected':''}>${n}</option>`).join('')}</select>
    <label>메모</label><textarea class="in" name="m" placeholder="기억하고 싶은 것">${esc(pin.memo||'')}</textarea>
    <button class="btn" style="margin-top:18px">${edit?'저장':'핀 찍기'}</button></form>`);
  const f=document.getElementById('pf'); setTimeout(()=>f.n.focus(),250);
  f.onsubmit=e=>{ e.preventDefault(); const l=userPins(key);
    if(edit){ Object.assign(l.find(p=>p.id===pin.id),{name:f.n.value.trim(),k:f.k.value,memo:f.m.value.trim()}); }
    else { const id='p'+Date.now(); l.push({id,x:pin.x,y:pin.y,name:f.n.value.trim(),k:f.k.value,memo:f.m.value.trim(),d:today()}); app.firstElementChild._newPin=id; }
    save(); closeOv(); const scr=app.firstElementChild; scr._drawPins&&scr._drawPins(); toast(edit?'핀을 수정했어요':'핀을 찍었어요'); };
}
const PINK = {want:'가보고 싶은 곳',been:'다녀온 곳',fav:'최애 장소'};
function countryPanel(c,inMap,fromPin){
  const C=COUNTRIES[c]||{n:c}, cs=S.cards.filter(x=>x.c===c), got=cs.filter(x=>x.got), al=S.albums.find(a=>a.c===c&&a.type==='country');
  return `<button class="ib x" data-a="hidePanel" aria-label="닫기">${ic.x}</button><h3>${flag(c)}${C.n}${fromPin?`<button class="pdel" data-a="cpinDel" data-v="${c}">${ic.trash}핀 삭제</button>`:''}</h3><p>맵핑 ${mapCount(c)}개 · 도감 ${got.length}/${cs.length}장${al?` · 앨범 사진 ${al.photos.length}장`:''}</p>
   ${cs.length?`<div class="hs">${cs.map(x=>`<button class="mchip" data-a="card" data-v="${x.id}">${x.got?`<img src="${src(x.photo||x.img)}" alt="">`:'<div class="q" style="width:92px;height:70px;border-radius:10px;font-size:34px;margin-bottom:4px">?</div>'}${x.got?esc(x.name):esc(x.city)}</button>`).join('')}</div>`:''}
   <div class="duo">${C.map&&!inMap?`<button class="pill" data-a="go" data-v="cmap" data-p="${c}">지도 보기</button>`:`<button class="pill" data-a="go" data-v="dogamCat" data-p="all">도감 보기</button>`}${al?`<button class="pill" data-a="go" data-v="albumView" data-p="${al.id}">앨범 보기</button>`:`<button class="pill" data-a="tab" data-v="album">앨범으로</button>`}</div>`;
}
V.world = () => { const vs=visited(); return mapScreen('world','나의 세계 여행 지도','mworld', ()=>mapPins().map(c=>pinHtml(c,'big pulse')).join(''), `<button class="ib x" data-a="hidePanel" aria-label="닫기">${ic.x}</button><h3>${ic.globe.replace('<svg','<svg width="22" style="color:var(--blue)"')}${vs.length}개 나라를 다녀왔어요</h3><p>끌어서 이동, 두 손가락·휠로 확대, 두 번 누르면 핀 찍기${userPins('world').length?` · 내 핀 ${userPins('world').length}개`:''}</p><div class="hs">${vs.map(c=>`<button class="pill" data-a="pinTap" data-v="${c}">${flag(c)}${cName(c)}</button>`).join('')}</div>`, COUNTRIES.kr.pos); };
V.cmap = c => { const C=COUNTRIES[c]; return mapScreen(c,C.n+' 지도', C.map, '', countryPanel(c,true), [50,50]); };
V.country = c => ({tab:'map', html:hd(esc(cName(c))+' 여행')+`<div class="body"><img src="${src((COUNTRIES[c]||{}).img)}" alt="" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:16px;margin-bottom:12px"><div class="box" style="padding:14px;position:relative">${countryPanel(c).replace(/<button class="ib x"[^]*?<\/button>/,'')}</div>
  <div class="sec"><h2>${esc(cName(c))} 여행 기록</h2></div>${S.trips.filter(t=>t.c===c).map(recRow).join('')||'<div class="empty">아직 이 나라 여행 기록이 없어요.</div>'}</div>`});

/* ---- 도감 ---- */
const dcard = c => `<button class="dcard" data-a="card" data-v="${c.id}">${c.got?`<img src="${src(c.photo||c.img)}" alt="" loading="lazy">`:'<div class="q">?</div>'}<div><b>${c.got?esc(c.name):'???'}</b><small>${catName(c.cat)} · ${esc(c.city)}</small><span class="s">★${c.got?(c.rate||'-'):'?'}${c.got?'':` · ${cName(c.c)}`}</span></div></button>`;
V.dogam = () => {
  const all=S.cards, got=gotCards(), t=activeTrip(), rc=all.filter(c=>c.c===t.c);
  const recentC = [...S.trips].sort((a,b)=>b.start.localeCompare(a.start)).map(x=>x.c).filter((v,i,a)=>a.indexOf(v)===i).slice(0,4);
  return {tab:'dogam', html:hd('여행 도감',{back:false,right:sbtn()}).replace('class="hd"','class="hd" style="padding-left:18px"')+`<div class="body">
    <div class="box stat"><div class="r"><img src="img/004.webp" alt=""><div class="g">전체 도감 달성도 : ${pct(got.length,all.length)}%<div class="bar"><i style="width:${pct(got.length,all.length)}%"></i></div>${esc(cName(t.c))} 달성도 : ${pct(rc.filter(c=>c.got).length,rc.length)}%<div class="bar"><i style="width:${pct(rc.filter(c=>c.got).length,rc.length)}%"></i></div></div></div>
      <h4>획득한 스페셜 배지 / 칭호</h4><div class="badges">${BADGES.map((b,i)=>`<button class="hex ${b.ok(S)?'':'off'}" data-a="badge" data-v="${i}" aria-label="${b.n}"><img src="img/${b.img}.webp" alt=""></button>`).join('')}</div></div>
    <div class="sec"><h2>도감 카테고리</h2><button class="more" data-a="go" data-v="dogamCat" data-p="all">전체보기 →</button></div>
    <div class="hs" style="gap:8px">${CATS.map(c=>{const l=all.filter(x=>x.cat===c.k);return `<button class="pill" style="border-color:#F3B9B3;color:var(--ink)" data-a="go" data-v="dogamCat" data-p="${c.k}">${c.n} <small style="color:var(--coral);font-size:11px">${l.filter(x=>x.got).length}/${l.length}</small></button>`}).join('')}</div>
    <div class="sec"><h2>도감 카드 리스트</h2><button class="more" data-a="go" data-v="dogamCat" data-p="all">전체보기 →</button></div>
    <div class="hs">${[...got].sort((a,b)=>(b.date||'').localeCompare(a.date||'')).map(dcard).join('')}</div>
    <div class="sec"><h2>최근 방문한 여행지</h2></div>
    <div class="hs">${recentC.map(ccard).join('')}</div>
  </div>`};
};
V.dogamCat = k => {
  const p=stack[stack.length-1].p2||{}; const f=V.dogamCat.f||'all';
  let l = S.cards.filter(c=>k==='all'||c.cat===k);
  if(f==='got') l=l.filter(c=>c.got); if(f==='no') l=l.filter(c=>!c.got);
  return {tab:'dogam', html:hd(k==='all'?'나의 도감 카드':catName(k),{right:sbtn()+mbtn('catMenu',k)})+`<div class="body">
    <div class="filt">${[['all','전체'],['got','획득'],['no','미획득']].map(([x,n])=>`<button class="pill ${f===x?'on':''}" data-a="catF" data-v="${x}">${n}</button>`).join('')}</div>
    ${l.length?`<div class="grid3">${l.map(dcard).join('')}</div>`:`<div class="empty"><b>${f==='got'?'아직 획득한 카드가 없어요':'모두 획득했어요!'}</b>${f==='got'?'영수증을 스캔하거나 방문 인증을 해보세요.':'다음 카테고리에 도전해 볼까요?'}</div>`}
  </div>`};
};
V.dogamCat.f='all';

function showCard(id,reveal){
  const c=S.cards.find(x=>x.id===id); if(!c) return;
  if(!c.got){
    sheet(`<div class="cdet"><div class="flip" style="height:220px;width:180px"><div class="in3"><div class="f q">?</div></div></div>
      <h3 class="j">??? <small style="font-size:14px;color:var(--sub)">${catName(c.cat)}</small></h3><p class="pl">${flag(c.c).replace('class="flag"','class="flag" style="display:inline;vertical-align:-2px"')} ${esc(cName(c.c))} ${esc(c.city)}에서 찾을 수 있어요</p>
      <p class="ds">힌트 · ${esc(c.desc.slice(0,14))}…</p>
      <button class="btn" data-a="certify" data-v="${c.id}">사진으로 방문 인증하기</button>
      <button class="btn ghost sm" style="margin-top:10px" data-a="acquire" data-v="${c.id}">방문했어요! 바로 획득</button></div>`);
    return;
  }
  sheet(`<div class="cdet"><div class="flip ${reveal?'':'done'}" id="fl"><div class="in3"><div class="f q">?</div><div class="b"><img src="${src(c.photo||c.img)}" alt=""><div>${esc(c.name)}</div></div></div></div>
    ${reveal?'<p class="j" style="color:var(--blue);font-size:20px;margin:0 0 4px">새 도감 카드 획득!</p>':''}
    <h3 class="j">${esc(c.name)}</h3><p class="pl">${catName(c.cat)} · ${esc(cName(c.c))} ${esc(c.city)}${c.date?` · ${c.date.replace(/-/g,'.')} 획득`:''}</p>
    <div class="stars" role="group" aria-label="별점">${[1,2,3,4,5].map(i=>`<button class="${i<=Math.round(c.rate)?'on':''}" data-a="rate" data-v="${c.id}:${i}" aria-label="${i}점">★</button>`).join('')}</div>
    <p class="ds">${esc(c.desc)}</p>
    <div class="duo"><button class="pill" data-a="certify" data-v="${c.id}">${c.photo?'사진 바꾸기':'내 사진 넣기'}</button><button class="pill" data-a="closeOv">닫기</button></div>${c.mine?`<button class="more" style="margin-top:8px;color:var(--coral)" data-a="delCard" data-v="${c.id}">이 카드 삭제</button>`:''}</div>`);
  if(reveal){ setTimeout(()=>{ const f=document.getElementById('fl'); f&&f.classList.add('done'); confetti(); },350); }
}

/* ---- 앨범 ---- */
function addToAlbum(name,type,c,photos){
  let a=S.albums.find(x=>x.name===name); if(!a){ a={id:'a'+Date.now(),name,type,c,photos:[],mine:true}; S.albums.push(a); }
  a.photos.unshift(...photos); return a;
}
V.album = () => {
  const ty = V.album.ty||'country', l=S.albums.filter(a=>a.type===ty);
  const act=(a,col,bg,icn,t,s)=>`<button class="act" style="border-color:${col}" data-a="${a}"><span class="ic" style="background:${bg};color:${col}">${icn}</span><span><b>${t}</b><small>${s}</small></span>${ic.arrow}</button>`;
  return {tab:'album', html:`<header class="hd" style="padding-left:16px"><img class="logo" src="img/003.webp" alt="TripPick"><span style="flex:1"></span>${mbtn('albMenu')}</header><div class="body">
    <div class="ahd"><img class="pol" src="img/031.webp" alt=""><img src="img/032.webp" alt="" style="position:absolute;right:-4px;top:40px;width:62px"><p><b>Hello, ${esc(S.user.nick)}님!</b>지금까지의 여행을<br>스마트하게 아카이빙해보세요!</p></div>
    <div style="margin-top:22px">${act('pickPhotos','#5EA9D6','#E3F0F9',ic.cam,'사진 추가하기','갤러리에 추억 더하기')}${act('scan','#F09C96','#FDE7E5',ic.rcpt,'영수증 & 티켓 스캔','AI 인식하기')}${act('pickPhotos','#F2C94C','#FDF3D4',ic.gal,'갤러리 불러오기','사진에서 추억 가져오기')}${act('manual','#A88BDB','#EEE7FA',ic.book,'수동 기록하기','직접 여행 기록하기')}</div>
    <div class="sec"><h2>국가별 / 도시별 앨범</h2><button class="more" data-a="newAlbum">새 앨범 +</button></div>
    <div class="seg"><button class="${ty==='country'?'on':''}" data-a="albTy" data-v="country">국가</button><button class="${ty==='city'?'on':''}" data-a="albTy" data-v="city">도시</button></div>
    ${l.length?`<div class="hs albrow">${l.map(a=>`<button class="alb" data-a="go" data-v="albumView" data-p="${a.id}"><img src="${src(a.photos[0]||'019')}" alt="" loading="lazy"><span>${esc(a.name)}<small>${a.photos.length}</small></span></button>`).join('')}</div>`:'<div class="empty">앨범이 없어요</div>'}
    ${l.length?`<div class="sec"><h2>최근 추가한 사진</h2><button class="more" data-a="go" data-v="albumView" data-p="${l[0].id}">전체보기 →</button></div><div class="hs">${S.albums.flatMap(a=>a.photos.slice(0,3).map((p,i)=>[a,p,i])).slice(0,12).map(([a,p,i])=>`<button class="alb" style="width:96px" data-a="view" data-v="${a.id}:${i}"><img src="${src(p)}" alt="" loading="lazy"></button>`).join('')}</div>`:''}
  </div><button class="fab" data-a="pickPhotos" aria-label="사진 추가">${ic.plus}</button>`};
};
V.album.ty='country';
V.albumView = id => { const a=S.albums.find(x=>x.id===id)||S.albums[0]; return {tab:'album', html:hd(esc(a.name),{right:mbtn('albViewMenu',a.id)})+`<div class="body">
  ${a.photos.length?`<div class="pgrid">${a.photos.map((p,i)=>`<button data-a="view" data-v="${a.id}:${i}"><img src="${src(p)}" alt="" loading="lazy"></button>`).join('')}</div>`:'<div class="empty"><b>비어 있는 앨범이에요</b>+ 버튼으로 사진을 추가해 보세요.</div>'}
  </div><button class="fab" data-a="pickPhotos" data-v="${a.id}" aria-label="사진 추가">${ic.plus}</button>`}; };

/* 숏폼 */
let shortsTimer=null;
function playShorts(title,sub,photos){
  photos = photos.filter(Boolean).slice(0,10); if(photos.length<2) return toast('사진이 2장 이상 있어야 숏폼을 만들 수 있어요');
  ov.innerHTML = `<div class="shorts"><div class="st">${photos.map((p,i)=>`<img src="${src(p)}" alt="" class="${i===0?'on':''}">`).join('')}</div>
    <div class="prog">${photos.map((_,i)=>`<i class="${i===0?'cur':''}"><b></b></i>`).join('')}</div>
    <div class="cap"><img src="img/002.webp" alt="TripPick"><b>${esc(title)}</b><span>${esc(sub)}</span></div>
    <button class="ib x" data-a="closeOv" aria-label="닫기">${ic.x}</button>
    <div class="end"><b class="j" style="font-size:24px">숏폼이 완성됐어요!</b><span style="font-size:13px;opacity:.85">${photos.length}장의 사진 · 약 ${photos.length*3}초</span><button class="btn" data-a="replay">다시 보기</button><button class="btn ghost" data-a="closeOv" style="width:200px">닫기</button></div></div>`;
  let i=0; const imgs=ov.querySelectorAll('.st img'), bars=ov.querySelectorAll('.prog i');
  const step=()=>{ shortsTimer=setTimeout(()=>{ bars[i].className='done'; imgs[i].classList.remove('on'); i++; if(i>=imgs.length){ ov.querySelector('.end').classList.add('on'); return; } imgs[i].classList.add('on'); bars[i].className='cur'; step(); },3000); };
  step();
  playShorts.last=[title,sub,photos];
}

/* ---- MY ---- */
V.my = () => {
  const vs=visited(), recent=[...S.trips].sort((a,b)=>b.start.localeCompare(a.start)).filter((t,i,a)=>a.findIndex(x=>x.c===t.c)===i).slice(0,4);
  return {tab:'my', html:hd('MY',{back:false}).replace('class="hd"','class="hd" style="padding-left:18px"')+`<div class="body">
    <div class="box prof" style="position:relative"><div class="tools"><button class="ib" data-a="noti" aria-label="알림">${ic.bell}</button><button class="ib" data-a="go" data-v="settings" aria-label="설정">${ic.gear}</button></div>
      <button class="r" data-a="go" data-v="profile" style="width:100%;text-align:left"><img class="ava" src="${src(S.user.ava)}" alt=""><div class="nm"><b>${esc(S.user.nick)} <span style="width:22px;display:inline-block">${ic.chev}</span></b><small>보유 캐시 : ${S.user.cash.toLocaleString()}원</small></div></button>
      <div class="tags">${S.user.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
      <div class="nums"><div><small>여행 횟수</small><b>${S.trips.length+13}</b></div><div><small>방문한 국가</small><b>${vs.length}</b></div><div><small>도감 카드</small><b>${gotCards().length}</b></div></div></div>
    <div class="sec"><h2>최근 방문한 국가</h2><button class="more" data-a="go" data-v="countries">전체보기 →</button></div>
    <div class="hs">${recent.map(t=>`<button class="ccard" data-a="go" data-v="timeline" data-p="${t.id}"><img src="${src((COUNTRIES[t.c]||{}).img||t.img)}" alt=""><div class="row">${flag(t.c)}${esc(cName(t.c))}${ic.arrow.replace('<svg','<svg class="ar"')}</div><small>${sd(t.start)}~${sd(t.end)}</small></button>`).join('')}</div>
    <div class="sec"><h2>나의 여행 기록</h2></div>
    <div class="qk"><button style="border-color:#5EA9D6;color:#5EA9D6" data-a="trips" data-v="all">${ic.folder}전체</button><button style="border-color:#3FB56C;color:#3FB56C" data-a="trips" data-v="abroad">${ic.globe}해외</button><button style="border-color:#F2C94C;color:#E0A800" data-a="trips" data-v="domestic">${ic.bus}국내</button><button style="border-color:#F09C96;color:#E8746B" data-a="trips" data-v="like">${ic.heart}좋아요</button></div>
    <div class="banner"><img class="cat" src="img/028.webp" alt=""><img class="leaf" src="img/030.webp" alt=""><img class="pol" src="img/029.webp" alt=""><div class="tx"><b>나만의 여행 도감</b><span>지금까지의 여행을 한 눈에!</span></div><button class="btn" data-a="tab" data-v="dogam">도감 보러가기</button></div>
  </div>`};
};
V.settings = () => ({tab:'my', html:hd('설정')+`<div class="body">
  <button class="box hello" data-a="go" data-v="profile" style="width:100%"><img class="ava" src="${src(S.user.ava)}" alt=""><div class="t"><b>안녕하세요!</b><span>${esc(S.user.nick)}님</span><small>당신의 추억을 기록하세요!</small><em>프로필 수정하기 ›</em></div></button>
  <div class="menu">${[['go:account','계정 관리'],['go:notiSet','알림 설정'],['soon:화면 설정','화면 설정'],['soon:언어 설정','언어 설정'],['go:about','앱 소개'],['soon:구독 관리','구독 관리'],['go:support','고객 지원'],['logout','로그아웃']].map(([a,n])=>{const [x,y]=a.split(':');return `<button data-a="${x}" data-v="${y||''}">${n}${ic.chev}</button>`}).join('')}</div></div>`});
V.notiSet = () => ({tab:'my', html:hd('알림 설정')+`<div class="body"><div class="menu">${[['trip','여행 일정 알림'],['dogam','도감 카드 힌트 알림'],['event','이벤트·혜택 알림'],['night','야간 알림 (21시~8시)']].map(([k,n])=>`<button data-a="toggle" data-v="${k}">${n}<span class="sw ${S.noti[k]?'on':''}"></span></button>`).join('')}</div></div>`});
V.account = () => ({tab:'my', html:hd('계정 관리')+`<div class="body"><div class="menu"><div class="it">로그인 계정<span style="margin-left:auto;color:var(--sub);font-size:14px">${esc(S.user.email||S.user.via||'비회원')}</span></div><div class="it">보유 캐시<span style="margin-left:auto;color:var(--sub);font-size:14px">${S.user.cash.toLocaleString()}원</span></div><button data-a="reset" style="color:var(--coral)">데이터 초기화${ic.chev}</button></div><p class="note">여행 기록과 사진은 이 기기의 브라우저에 저장돼요. 다른 기기와는 공유되지 않아요.</p></div>`});
V.about = () => ({tab:'my', html:hd('앱 소개')+`<div class="body" style="text-align:center"><img src="img/003.webp" alt="TripPick" style="width:180px;margin:20px auto 6px"><p class="j" style="color:var(--blue);font-size:18px;margin:0">로컬 여행자와 수집가를 위한 나만의 여행 도감</p>
  ${[['#ANALOG','실물 티켓과 영수증의 따뜻하고 빈티지한 감성을 디지털 텍스처로 표현'],['#GAMIFIED','도감을 채워나가는 카드 UI와 인터랙션으로 수집의 재미와 성취감 극대화'],['#SMART','복잡한 입력 과정 없이 AI 스캔과 자동 타임라인으로 쉽고 간결한 경험']].map(([a,b])=>`<div class="box" style="padding:16px;margin-top:12px;text-align:left"><b class="j" style="font-size:20px;font-weight:400">${a}</b><p style="margin:4px 0 0;font-size:14px">${b}</p></div>`).join('')}
  <p style="color:var(--mut);font-size:12px;margin-top:20px">버전 1.0.0</p></div>`});
V.support = () => ({tab:'my', html:hd('고객 지원')+`<div class="body"><div class="help"><b>궁금한 점이 있으신가요?</b><span>언제든지 문의해주세요.</span></div>
  <div class="menu">${[['go:faq','자주 묻는 질문'],['go:inquiry','1:1 문의하기'],['guide','이용 가이드'],['go:center','고객 센터']].map(([a,n])=>{const [x,y]=a.split(':');return `<button data-a="${x}" data-v="${y||''}">${n}${ic.chev}</button>`}).join('')}</div>
  <button class="btn" style="margin-top:24px" data-a="go" data-v="inquiry">문의하기</button></div>`});
V.faq = () => ({tab:'my', html:hd('자주 묻는 질문')+`<div class="body">${[
  ['AI 스캔은 어떻게 쓰나요?','홈의 "영수증 & 티켓 스캔"이나 앨범의 스캔 버튼을 누르고 사진을 고르면, AI가 장소·날짜·금액을 읽어 기록 양식을 채워줘요. 틀린 부분만 고쳐서 저장하면 타임라인에 시간순으로 들어가요.'],
  ['도감 카드는 어떻게 모으나요?','스캔하거나 직접 기록할 때 도감 카테고리를 고르면 카드가 생겨요. 잠긴 "?" 카드는 그 장소에 방문한 뒤 사진으로 인증하면 열려요.'],
  ['숏폼 영상은 어디서 만드나요?','여행 타임라인 아래의 "숏폼 만들기"나 앨범 메뉴(≡)에서 바로 재생돼요.'],
  ['내 기록은 어디에 저장되나요?','지금은 이 기기의 브라우저에 저장돼요. 브라우저 데이터를 지우면 함께 사라질 수 있어요.'],
].map(([q,a])=>`<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`});
V.center = () => ({tab:'my', html:hd('고객 센터')+`<div class="body"><div class="box" style="padding:18px;margin-top:10px;line-height:1.9"><b class="j" style="font-size:20px;font-weight:400">TripPick 고객 센터</b><br>운영 시간 · 평일 10:00 ~ 18:00 (점심 12:30 ~ 13:30)<br>이메일 · help@trippick.app<br>전화 · 1588-0000</div><p class="note">빠른 답변이 필요하면 1:1 문의하기를 이용해 주세요.</p></div>`});
V.inquiry = () => ({tab:'my', html:hd('1:1 문의하기')+`<div class="body"><form class="form" id="qf"><label>문의 유형</label><select class="in" name="k"><option>AI 스캔</option><option>도감 카드</option><option>앨범·숏폼</option><option>계정</option><option>기타</option></select><label>내용</label><textarea class="in" name="m" required placeholder="불편한 점이나 궁금한 점을 적어주세요" style="height:140px"></textarea><button class="btn" style="margin-top:18px">문의 남기기</button></form>
  ${S.inq.length?`<div class="sec"><h2>내 문의 내역</h2></div>${S.inq.map(q=>`<div class="rec" style="display:block"><b style="font-size:14px">[${esc(q.k)}] ${esc(q.m.slice(0,40))}</b><small>${q.d} · 답변 대기 중</small></div>`).join('')}`:''}</div>`,
  after(el){ el.querySelector('#qf').onsubmit=e=>{ e.preventDefault(); S.inq.unshift({k:e.target.k.value,m:e.target.m.value.trim(),d:today()}); save(); render(); toast('문의가 접수됐어요. 영업일 기준 1~2일 안에 답변드릴게요'); }; }});
V.profile = () => { const g=gotCards().length, lv=1+Math.floor(g/5); return {tab:'my', html:hd('프로필')+`<div class="body" style="padding-left:24px;padding-right:24px">
  <img class="pbig" src="${src(S.user.ava)}" alt="프로필 사진">
  <div class="lv">LV ${lv} · 다음 레벨까지 카드 ${5-g%5}장<div class="bar"><i style="width:${(g%5)*20}%"></i></div></div>
  <label class="fld">닉네임<input id="pn" value="${esc(S.user.nick)}" maxlength="12"></label>
  <label class="fld" style="display:block">나를 표현하는 한마디<input id="pb" value="${esc(S.user.bio)}" maxlength="30" style="display:block;width:100%;text-align:center;margin-top:8px"></label>
  <div class="fld" style="justify-content:space-between">해시태그<button class="more" data-a="addTag">추가하기 →</button></div>
  <div class="tags2">${S.user.tags.map((t,i)=>`<span class="tag">${esc(t)}<button data-a="delTag" data-v="${i}" aria-label="삭제">×</button></span>`).join('')}</div>
  <button class="btn" style="margin-top:20px" data-a="avaSheet">프로필 꾸미기</button></div>`,
  after(el){ el.querySelector('#pn').onchange=e=>{ S.user.nick=e.target.value.trim()||'여행자'; save(); toast('닉네임을 바꿨어요'); }; el.querySelector('#pb').onchange=e=>{ S.user.bio=e.target.value.trim(); save(); toast('한마디를 저장했어요'); }; }}; };

/* ---- 검색 ---- */
V.search = () => ({tab:'home', html:`<header class="hd">${'<button class="ib" data-a="back" aria-label="뒤로">'+ic.back+'</button>'}<label class="srch">${ic.search.replace('<svg','<svg width="20"')}<input id="sq" placeholder="카드, 나라, 도시, 여행 검색" autocomplete="off"></label></header><div class="body res" id="sr"><div class="empty">예) 제주, 카페, 뉴욕</div></div>`,
  after(el){ const q=el.querySelector('#sq'), r=el.querySelector('#sr'); setTimeout(()=>q.focus(),250);
    q.oninput=()=>{ const s=q.value.trim(); if(!s){ r.innerHTML='<div class="empty">예) 제주, 카페, 뉴욕</div>'; return; }
      const has=x=>x&&String(x).toLowerCase().includes(s.toLowerCase());
      const cs=S.cards.filter(c=>has(c.city)||has(cName(c.c))||has(catName(c.cat))||(c.got&&has(c.name)));
      const ts=S.trips.filter(t=>has(t.title)||has(t.places)||has(cName(t.c))||t.recs.some(x=>has(x.place)));
      const ns=Object.keys(COUNTRIES).filter(k=>has(COUNTRIES[k].n));
      r.innerHTML = (ns.length?`<h4>나라</h4><div class="hs">${ns.map(ccard).join('')}</div>`:'')+(ts.length?`<h4>여행 기록</h4>${ts.map(recRow).join('')}`:'')+(cs.length?`<h4>도감 카드</h4><div class="grid3">${cs.map(dcard).join('')}</div>`:'')||'<div class="empty"><b>검색 결과가 없어요</b>다른 단어로 찾아보세요.</div>'; }; }});

/* ================= 액션 ================= */
function doLogin(via){ S.loggedIn=true; S.user.via=via==='guest'?'비회원':via; save(); go('home',{}, {root:true}); toast(via==='guest'?'둘러보기 모드로 시작해요':`${via} 계정으로 시작했어요`); }
let pickTarget=null;
const A = {
  back, tab:v=>tab(v), closeOv,
  go:(v,el)=>{ closeOv(); go(v, el.dataset.p ?? {}); },
  tip:v=>toast(v), soon:v=>toast(`${v}은(는) 준비 중이에요`),
  slide:v=>{ const sl=document.getElementById('sl'); sl.scrollTo({left:sl.clientWidth*v,behavior:'smooth'}); },
  onbDone:()=>{ S.onboarded=true; save(); go(S.loggedIn?'home':'login',{}, {root:true}); },
  login:v=>doLogin(v),
  logout:()=>{ S.loggedIn=false; save(); go('login',{}, {root:true}); toast('로그아웃했어요'); },
  guide:()=>{ S.onboarded=false; go('onb',{}, {root:true}); },
  search:()=>go('search'),
  noti:()=>sheet(`<h3>알림</h3>${NOTI.map(([a,b,c])=>`<div class="opt" style="display:block"><b style="font-size:14px;color:var(--blue-d)">${a}</b> <small style="color:var(--mut)">${c}</small><div style="font-size:14px">${b}</div></div>`).join('')}`),
  scan:v=>{ closeOv(); scanTrip=v||null; const f=document.getElementById('fileScan'); f.value=''; f.click(); },
  manual:()=>go('record',S.active),
  pickPhotos:v=>{ closeOv(); pickTarget=v||null; const f=document.getElementById('fileGallery'); f.value=''; f.click(); },
  addSheet:()=>sheet(`<h3>무엇을 기록할까요?</h3>
    <button class="opt" data-a="scan">${ic.rcpt}영수증 & 티켓 스캔 <small style="color:var(--sub);margin-left:auto">AI 인식</small></button>
    <button class="opt" data-a="pickPhotos">${ic.cam}사진 추가하기</button>
    <button class="opt" data-a="go" data-v="record" data-p="${S.active}">${ic.book}직접 기록하기</button>
    <button class="opt" data-a="newTrip">${ic.globe}새 여행 만들기</button>`),
  newTrip:()=>{ sheet(`<h3>새 여행 만들기</h3><form class="form" id="tf"><label>여행 이름</label><input class="in" name="t" required placeholder="예) 엄마랑 오사카 먹방 여행"><label>나라</label><select class="in" name="c">${Object.keys(COUNTRIES).map(k=>`<option value="${k}">${COUNTRIES[k].n}</option>`).join('')}</select><label>주요 방문지</label><input class="in" name="pl" placeholder="예) 도톤보리, 신세카이"><div class="two"><div><label>시작일</label><input class="in" type="date" name="s" required value="${today()}"></div><div><label>종료일</label><input class="in" type="date" name="e" required value="${today()}"></div></div><button class="btn" style="margin-top:18px">만들고 진행 중으로 설정</button></form>`);
    document.getElementById('tf').onsubmit=e=>{ e.preventDefault(); const f=e.target; if(f.e.value<f.s.value) return toast('종료일이 시작일보다 빨라요'); const t={id:'t'+Date.now(),title:f.t.value.trim(),c:f.c.value,city:'',places:f.pl.value.trim()||cName(f.c.value),start:f.s.value,end:f.e.value,img:(COUNTRIES[f.c.value]||{}).img||'019',recs:[]}; S.trips.push(t); S.active=t.id; save(); closeOv(); go('timeline',t.id); toast('새 여행을 만들었어요'); }; },
  tripMenu:v=>{ const t=trip(v); sheet(`<h3>${esc(t.title)}</h3><button class="opt" data-a="setActive" data-v="${v}">${ic.clock}진행 중인 여행으로 설정</button><button class="opt" data-a="likeTrip" data-v="${v}">${ic.heart}${t.like?'좋아요 취소':'좋아요'}</button><button class="opt" data-a="shorts" data-v="trip:${v}">${ic.play}숏폼 만들기</button>${S.trips.length>1?`<button class="opt" data-a="delTrip" data-v="${v}" style="color:var(--coral)">${ic.trash}여행 삭제</button>`:''}`); },
  setActive:v=>{ S.active=v; save(); closeOv(); toast('홈에 진행 중인 여행으로 보여요'); },
  likeTrip:v=>{ const t=trip(v); t.like=!t.like; save(); closeOv(); toast(t.like?'좋아요에 담았어요':'좋아요를 취소했어요'); },
  delTrip:v=>{ sheet(`<h3>여행을 삭제할까요?</h3><p style="margin:0 0 16px;color:var(--sub)">"${esc(trip(v).title)}"의 기록 ${trip(v).recs.length}개가 함께 지워져요.</p><button class="btn" style="background:var(--coral)" data-a="delTripOk" data-v="${v}">삭제하기</button><button class="btn ghost sm" style="margin-top:10px" data-a="closeOv">취소</button>`); },
  delTripOk:v=>{ S.trips=S.trips.filter(t=>t.id!==v); if(S.active===v) S.active=S.trips[0].id; save(); closeOv(); go('home',{}, {root:true}); toast('삭제했어요'); },
  trips:v=>go('trips',{f:v}),
  tripF:v=>{ stack[stack.length-1].p={f:v}; render(); },
  shorts:v=>{ closeOv(); const [k,id]=v.split(':'); if(k==='trip'){ const t=trip(id); const ph=[t.img,...t.recs.map(r=>r.img)].filter(Boolean); const al=S.albums.find(a=>a.c===t.c); playShorts(t.title,`${sd(t.start)} ~ ${sd(t.end)} · ${t.places||cName(t.c)}`, ph.length>=4?ph:ph.concat(al?al.photos.slice(0,8-ph.length):[])); } else { const a=S.albums.find(x=>x.id===id); playShorts(`${a.name}의 기억`,`${a.photos.length}장의 사진으로 만든 숏폼`,a.photos.slice(0,10)); } },
  replay:()=>{ const l=playShorts.last; playShorts(...l); },
  pinTap:(v,el)=>{ const mp=document.getElementById('mp'); if(mp){ mp.innerHTML=countryPanel(v,false,!!(el&&el.classList.contains('pin'))); mp.style.display=''; } else go('world'); },
  cpinDel:v=>{ S.hiddenPins=[...new Set([...(S.hiddenPins||[]),v])]; save(); const scr=app.firstElementChild; scr._drawPins&&scr._drawPins(); const mp=document.getElementById('mp');
    if(mp){ mp.innerHTML=`<button class="ib x" data-a="hidePanel" aria-label="닫기">${ic.x}</button><h3>${flag(v)}${esc(cName(v))} 핀을 삭제했어요</h3><p>여행 기록과 도감 카드는 그대로 남아 있어요.</p><div class="duo"><button class="pill" data-a="cpinUndo" data-v="${v}">되돌리기</button><button class="pill" data-a="hidePanel">닫기</button></div>`; } },
  cpinUndo:v=>{ S.hiddenPins=(S.hiddenPins||[]).filter(x=>x!==v); save(); const scr=app.firstElementChild; scr._drawPins&&scr._drawPins(); A.pinTap(v,{classList:{contains:()=>true}}); toast('핀을 되돌렸어요'); },
  hidePanel:()=>{ const mp=document.getElementById('mp'); if(mp) mp.style.display='none'; },
  zoom:v=>{ const s=app.firstElementChild; s._zoom && s._zoom(Number(v)); },
  upin:v=>{ const [key,id]=v.split(':'); const p=userPins(key).find(x=>x.id===id); if(!p) return; const mp=document.getElementById('mp');
    mp.innerHTML=`<button class="ib x" data-a="hidePanel" aria-label="닫기">${ic.x}</button><h3>${ic.pinU.replace('<svg','<svg width="22" height="26"')}${esc(p.name)}<button class="pdel" data-a="upinDel" data-v="${v}">${ic.trash}핀 삭제</button></h3><p>${PINK[p.k]||''} · ${esc((p.d||'').replace(/-/g,'.'))} 찍음</p>${p.memo?`<p style="color:var(--ink);font-size:14px">${esc(p.memo)}</p>`:''}<button class="pill" style="width:100%" data-a="upinEdit" data-v="${v}">수정하기</button>`; mp.style.display=''; },
  upinEdit:v=>{ const [key,id]=v.split(':'); pinForm(key,userPins(key).find(x=>x.id===id)); },
  upinDel:v=>{ const [key,id]=v.split(':'); S.pins[key]=userPins(key).filter(x=>x.id!==id); save(); const scr=app.firstElementChild; scr._drawPins&&scr._drawPins(); A.hidePanel(); toast('핀을 삭제했어요'); },
  pkg:v=>{ const k=PKGS[v], w=S.wish.includes(v*1); sheet(`<img src="img/${k.img}.webp" alt="" style="width:100%;border-radius:16px;aspect-ratio:16/9;object-fit:cover"><h3 style="margin-top:12px">${k.t}</h3><p style="margin:0;color:var(--sub)">${k.s} · ★ ${k.r}</p><p>${k.d}</p><p class="j" style="font-size:20px;color:var(--blue-d);margin:0 0 14px">${k.p}</p><button class="btn" data-a="wish" data-v="${v}">${w?'찜 취소하기':'찜하기'}</button>`); },
  wish:v=>{ v=v*1; S.wish=S.wish.includes(v)?S.wish.filter(x=>x!==v):[...S.wish,v]; save(); closeOv(); render(); toast(S.wish.includes(v)?'찜 목록에 담았어요':'찜을 취소했어요'); },
  card:v=>showCard(v),
  badge:v=>{ const b=BADGES[v]; toast(`${b.n} · ${b.ok(S)?'획득 완료!':b.h}`); },
  catF:v=>{ V.dogamCat.f=v; render(); },
  catMenu:k=>sheet(`<h3>${k==='all'?'전체':catName(k)} 카드</h3>${CATS.map(c=>`<button class="opt" data-a="catGo" data-v="${c.k}">${c.n}<small style="margin-left:auto;color:var(--sub)">${S.cards.filter(x=>x.cat===c.k&&x.got).length}/${S.cards.filter(x=>x.cat===c.k).length}</small></button>`).join('')}<button class="opt" data-a="catGo" data-v="all">전체 카드 보기</button>`),
  catGo:v=>{ closeOv(); go('dogamCat',v,{replace:true}); },
  acquire:v=>{ const c=S.cards.find(x=>x.id===v); c.got=true; c.date=today(); save(); render(); showCard(v,true); },
  certify:v=>{ pickTarget='card:'+v; const f=document.getElementById('fileOne'); f.value=''; f.click(); },
  rate:v=>{ const [id,n]=v.split(':'); const c=S.cards.find(x=>x.id===id); c.rate=Number(n); save(); document.querySelectorAll('.stars button').forEach((b,i)=>b.classList.toggle('on',i<n)); render(); },
  delCard:v=>{ S.cards=S.cards.filter(c=>c.id!==v); save(); closeOv(); render(); toast('카드를 삭제했어요'); },
  albTy:v=>{ V.album.ty=v; render(); },
  albMenu:()=>sheet(`<h3>앨범</h3><button class="opt" data-a="newAlbum">${ic.folder}새 앨범 만들기</button><button class="opt" data-a="shorts" data-v="alb:${S.albums[0].id}">${ic.play}${esc(S.albums[0].name)} 숏폼 보기</button>`),
  albViewMenu:v=>{ const a=S.albums.find(x=>x.id===v); sheet(`<h3>${esc(a.name)}</h3><button class="opt" data-a="shorts" data-v="alb:${v}">${ic.play}숏폼 만들기</button><button class="opt" data-a="pickPhotos" data-v="${v}">${ic.cam}사진 추가하기</button>${a.mine?`<button class="opt" data-a="delAlbum" data-v="${v}" style="color:var(--coral)">${ic.trash}앨범 삭제</button>`:''}`); },
  delAlbum:v=>{ S.albums=S.albums.filter(a=>a.id!==v); save(); closeOv(); back(); toast('앨범을 삭제했어요'); },
  newAlbum:()=>{ sheet(`<h3>새 앨범</h3><form class="form" id="af"><label>앨범 이름</label><input class="in" name="n" required placeholder="예) 오사카"><label>종류</label><select class="in" name="t"><option value="city">도시</option><option value="country">국가</option></select><button class="btn" style="margin-top:18px">만들기</button></form>`);
    document.getElementById('af').onsubmit=e=>{ e.preventDefault(); const n=e.target.n.value.trim(); if(S.albums.some(a=>a.name===n)) return toast('같은 이름의 앨범이 있어요'); const a=addToAlbum(n,e.target.t.value,cCode(n),[]); save(); closeOv(); go('albumView',a.id); }; },
  view:v=>{ const [id,i]=v.split(':'); const a=S.albums.find(x=>x.id===id);
    ov.innerHTML=`<div class="viewer"><div class="slides" id="vs">${a.photos.map(p=>`<div class="slide"><img src="${src(p)}" alt=""></div>`).join('')}</div><button class="ib x" data-a="closeOv" aria-label="닫기">${ic.x}</button></div>`;
    const vs=document.getElementById('vs'); vs.scrollLeft=vs.clientWidth*i; },
  toggle:v=>{ S.noti[v]=!S.noti[v]; save(); render(); },
  reset:()=>sheet(`<h3>데이터를 초기화할까요?</h3><p style="margin:0 0 16px;color:var(--sub)">추가한 여행 기록, 사진, 카드가 모두 지워지고 처음 상태로 돌아가요.</p><button class="btn" style="background:var(--coral)" data-a="resetOk">초기화</button><button class="btn ghost sm" style="margin-top:10px" data-a="closeOv">취소</button>`),
  resetOk:()=>{ S=fresh(); S.onboarded=true; S.loggedIn=true; save(); closeOv(); go('home',{}, {root:true}); toast('처음 상태로 돌아갔어요'); },
  addTag:()=>{ sheet(`<h3>해시태그 추가</h3><form class="form" id="hf"><input class="in" name="t" required maxlength="12" placeholder="예) 바다러버"><button class="btn" style="margin-top:14px">추가</button></form>`); const f=document.getElementById('hf'); f.t.focus(); f.onsubmit=e=>{ e.preventDefault(); let t=f.t.value.trim().replace(/^#*/,'#'); S.user.tags.push(t); save(); closeOv(); render(); }; },
  delTag:v=>{ S.user.tags.splice(v,1); save(); render(); },
  avaSheet:()=>sheet(`<h3>프로필 꾸미기</h3><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">${['027','240','004','028','044','040','049','086'].map(x=>`<button data-a="setAva" data-v="${x}"><img src="img/${x}.webp" alt="" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:50%;background:#eef5fb;${S.user.ava===x?'box-shadow:0 0 0 3px var(--blue)':''}"></button>`).join('')}</div><button class="btn ghost sm" style="margin-top:16px" data-a="avaUp">내 사진으로 바꾸기</button>`),
  setAva:v=>{ S.user.ava=v; save(); closeOv(); render(); },
  avaUp:()=>{ pickTarget='ava'; const f=document.getElementById('fileOne'); f.value=''; f.click(); },
};

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]'); if(!el) return;
  const f=A[el.dataset.a]; if(!f) return;
  e.preventDefault(); f(el.dataset.v, el);
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ if(ov.innerHTML) closeOv(); else if(stack.length>1) back(); } });

document.getElementById('fileScan').onchange = e => { const f=e.target.files[0]; if(f) onScanFile(f); };
document.getElementById('fileOne').onchange = async e => {
  const f=e.target.files[0]; if(!f) return;
  const {url} = await fileToJpeg(f,640,.74);
  if(pickTarget==='ava'){ S.user.ava=url; save(); closeOv(); render(); toast('프로필 사진을 바꿨어요'); return; }
  if(pickTarget && pickTarget.startsWith('card:')){ const c=S.cards.find(x=>x.id===pickTarget.slice(5)); const was=c.got; c.got=true; c.photo=url; c.date=c.date||today(); addToAlbum(cName(c.c)||'기타','country',c.c,[url]); save(); render(); showCard(c.id,!was); if(was) toast('카드 사진을 바꿨어요'); }
};
document.getElementById('fileGallery').onchange = async e => {
  const fs=[...e.target.files].slice(0,20); if(!fs.length) return;
  go('loading',{msg:'갤러리를 불러오고 있습니다.'});
  const urls=[]; for(const f of fs){ try{ urls.push((await fileToJpeg(f,640,.72)).url); }catch(_){} }
  let a = pickTarget && S.albums.find(x=>x.id===pickTarget);
  if(a){ a.photos.unshift(...urls); save(); go('albumView',a.id,{replace:true}); toast(`${urls.length}장을 추가했어요`); return; }
  stack.pop(); render();
  sheet(`<h3>${urls.length}장을 어느 앨범에 넣을까요?</h3>${S.albums.map(x=>`<button class="opt" data-a="putAlb" data-v="${x.id}">${ic.folder}${esc(x.name)}<small style="margin-left:auto;color:var(--sub)">${x.type==='city'?'도시':'국가'} · ${x.photos.length}</small></button>`).join('')}<form class="form" id="naf" style="display:flex;gap:8px;margin-top:12px"><input class="in" name="n" placeholder="새 앨범 이름" required><button class="btn sm" style="width:90px">만들기</button></form>`);
  A.putAlb = id => { const al=S.albums.find(x=>x.id===id); al.photos.unshift(...urls); save(); closeOv(); go('albumView',id); toast(`${urls.length}장을 추가했어요`); };
  document.getElementById('naf').onsubmit=ev=>{ ev.preventDefault(); const al=addToAlbum(ev.target.n.value.trim(),'city',cCode(ev.target.n.value),urls); save(); closeOv(); go('albumView',al.id); toast(`${urls.length}장을 추가했어요`); };
};

/* ================= 가로 스크롤 강화 ================= */
const arrowL = ic.back, arrowR = ic.chev;
function enhanceHS(root){
  root.querySelectorAll('.hs:not([data-hs])').forEach(hs=>{
    hs.dataset.hs='1';
    const w=document.createElement('div'); w.className='hsw'; w.style.margin=getComputedStyle(hs).margin;
    hs.parentNode.insertBefore(w,hs); w.appendChild(hs);
    const L=document.createElement('button'), R=document.createElement('button');
    L.className='hsb l'; R.className='hsb r'; L.innerHTML=arrowL; R.innerHTML=arrowR; L.setAttribute('aria-label','이전'); R.setAttribute('aria-label','다음');
    w.append(L,R);
    const dots=document.createElement('div'); dots.className='hsd'; w.appendChild(dots);
    const page=()=>Math.max(120, hs.clientWidth*0.8);
    L.onclick=e=>{e.stopPropagation(); hs.scrollBy({left:-page(),behavior:'smooth'});};
    R.onclick=e=>{e.stopPropagation(); hs.scrollBy({left:page(),behavior:'smooth'});};
    const upd=()=>{ const max=hs.scrollWidth-hs.clientWidth; L.hidden=hs.scrollLeft<=4; R.hidden=hs.scrollLeft>=max-4;
      const n=max>4?Math.min(8,Math.ceil(hs.scrollWidth/hs.clientWidth)):0;
      if(dots.childElementCount!==n) dots.innerHTML='<i></i>'.repeat(n);
      dots.style.display=n>1?'':'none';
      const k=n>1?Math.round(hs.scrollLeft/max*(n-1)):0; [...dots.children].forEach((d,i)=>d.classList.toggle('on',i===k)); };
    hs.addEventListener('scroll',upd,{passive:true}); new ResizeObserver(upd).observe(hs); hs.querySelectorAll('img').forEach(i=>i.complete||i.addEventListener('load',upd,{once:true})); upd();
    hs.tabIndex=0;
    hs.addEventListener('keydown',e=>{ if(e.key==='ArrowRight'){R.click();e.preventDefault();} if(e.key==='ArrowLeft'){L.click();e.preventDefault();} });
    // 마우스 드래그
    let d=null;
    hs.addEventListener('pointerdown',e=>{ if(e.pointerType!=='mouse'||e.button!==0) return; d={x:e.clientX,l:hs.scrollLeft,m:false,id:e.pointerId}; });
    hs.addEventListener('pointermove',e=>{ if(!d) return; const dx=e.clientX-d.x; if(!d.m&&Math.abs(dx)>5){ d.m=true; hs.classList.add('drag'); hs.setPointerCapture(d.id); } if(d.m) hs.scrollLeft=d.l-dx; });
    const end=()=>{ if(!d) return; const moved=d.m; d=null; if(moved){ hs.classList.remove('drag'); hs.dataset.justDragged='1'; setTimeout(()=>delete hs.dataset.justDragged,50); } };
    hs.addEventListener('pointerup',end); hs.addEventListener('pointercancel',end);
    hs.addEventListener('click',e=>{ if(hs.dataset.justDragged){ e.stopPropagation(); e.preventDefault(); } },true);
    // 마우스 휠은 가로 목록을 움직이지 않음 (세로 스크롤 그대로)
  });
}
new MutationObserver(()=>enhanceHS(document.getElementById('phone'))).observe(document.getElementById('phone'),{childList:true,subtree:true});

go('splash');
}
