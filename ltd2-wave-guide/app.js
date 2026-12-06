{
const W=[
[1,"게","일반",12,72,100,5,120,"관통","판금",""],
[2,"웨일","일반",12,84,100,7,140,"충격","마법방어",""],
[3,"호퍼","스웜",18,90,100,7,120,"마법","자연",""],
[4,"비행 닭","비행",12,96,100,13,230,"충격","민첩",""],
[5,"전갈 (+ 전갈 왕)","미니보스 동반",9,108,100,15,340,"관통","자연",""],
[6,"로코","일반",6,114,100,31,820,"충격","판금","꿰뚫기"],
[7,"슬러지","일반",10,120,100,28,560,"마법","마법방어","분열"],
[8,"코브라","원거리",12,132,400,31,600,"마법","민첩",""],
[9,"갑각충","일반",12,144,100,34,740,"관통","판금","피해 반사"],
[10,"그랜대디","보스",1,150,100,434,10000,"충격","마법방어","보스 유닛"],
[11,"가시 사수","원거리",12,156,400,60,1100,"관통","자연",""],
[12,"사마귀","일반",12,168,100,79,1340,"관통","민첩",""],
[13,"드릴 골렘","일반",6,180,100,162,3500,"충격","판금",""],
[14,"살인 민달팽이","일반",12,192,100,97,2110,"마법","마법방어",""],
[15,"쿼드라푸스 (+ 거대 쿼드라푸스)","미니보스 동반",9,204,400,117,2130,"마법","자연","포식"],
[16,"홍관조","스웜",18,216,100,97,2010,"충격","민첩","포식"],
[17,"강철 드래곤","일반",12,228,100,180,3680,"관통","마법방어","포식"],
[18,"웨일 족장","일반",6,252,100,276,8200,"충격","자연","독 묻은 막대"],
[19,"흉포한 두꺼비","원거리",12,276,400,251,4160,"관통","민첩","포식"],
[20,"마카베우스","보스",1,300,250,2256,54350,"마법","판금","보스 유닛, 포식"],
[21,"군단 군주 (+ 군단 왕)","최종 보스",9,360,100,372,7620,"순수","순수방어","포식"]
].map(r=>({n:r[0],name:r[1],kind:r[2],cnt:r[3],gold:r[4],rng:r[5],dps:r[6],hp:r[7],atk:r[8],def:r[9],abil:r[10]}));
// 미니보스·최종 보스 능력치 (공식 유닛 페이지, 초당 피해 = 공격력 × 공격 속도)
W[4].boss={name:"전갈 왕",hp:1360,dps:58};W[14].boss={name:"거대 쿼드라푸스",hp:8440,dps:464};W[20].boss={name:"군단 왕",hp:30480,dps:1489};
const regN=w=>w.cnt-(w.boss?1:0),wHP=w=>regN(w)*w.hp+(w.boss?w.boss.hp:0),wDPS=w=>regN(w)*w.dps+(w.boss?w.boss.dps:0);
const TA={P:"관통",I:"충격",M:"마법",U:"순수"},TD={F:"판금",A:"마법방어",N:"자연",S:"민첩",X:"순수방어"};
const LEG=[
["아틀란티안","Atlantean",`폴리워그|Pollywog|T1|15|MS|15|350|9|80;데빌피시|Devilfish|T1U|80|MS|95|100|34|1080;세라핀|Seraphin|T1U|80|MS|95|350|61|660;앵글러|Angler|T2|40|PF|40|125|12|360;현상금 사냥꾼|Bounty Hunter|T2U|125|PF|165|100|70|1750;킹핀|Kingpin|T2UU|250|PF|415|100|169|4300;바다뱀|Sea Serpent|T3|90|PS|90|100|67|750;딥코일러|Deepcoiler|T3U|185|PS|275|100|207|2290;그랄|Grarl|T4|145|IN|145|100|52|1340;바다 기사|Ocean Templar|T4U|250|IN|395|100|123|3600;킹 클로|King Claw|T4U|275|IN|420|100|99|4360;심연의 여사제|Priestess Of The Abyss|T5|190|MA|190|600|23|1000;아제리아|Azeria|T5U|350|MA|540|600|65|3100;알주머니|Eggsack|T6|275|IN|275|100|0|2400;히드라|Hydra|T6U|420|IN|695|100|107|2070`],
["디바인","Divine",`사슬 주먹|Chained Fist|T1|20|IF|20|100|7|220;맹세파괴자|Oathbreaker|T1U|75|IF|95|100|24|1090;맹세파괴자 최종형|Oathbreaker Final Form|T1UU|200|IF|295|100|72|2650;황금 방패병|Golden Buckler|T2|50|IN|50|100|16|600;근위병|Royal Guard|T2U|135|IN|185|100|57|1770;신성한 군마|Sacred Steed|T3|80|MA|80|100|28|760;페가수스|Pegasus|T3U|190|MA|270|100|92|2560;정예 궁수|Elite Archer|T4|145|PA|145|450|26|900;삼위 궁수|Trinity Archer|T4U|265|PA|410|450|61|2530;빛나는 후광|Radiant Halo|T5|200|UF|200|650|51|1200;정의의 아크|Arc Of Justice|T5U|345|UF|545|650|137|3250;신성 복수자|Holy Avenger|T6|270|IS|270|100|95|2550;소버린|Sovereign|T6U|430|IS|700|100|237|6500`],
["엘리멘트","Element",`프로톤|Proton|T1|20|UX|20|300|12|120;아톰|Atom|T1U|70|UX|90|300|46|640;뉴클리어스|Nucleus|T1UU|175|UX|265|500|46|1880;물의 정령|Aqua Spirit|T2|50|PA|50|400|13|370;로그 웨이브|Rogue Wave|T2U|115|PA|165|400|36|1200;불의 정령|Fire Elemental|T2U|140|MA|190|400|46|1400;윈드호크|Windhawk|T3|85|IN|85|100|43|770;바이올렛|Violet|T3U|180|IN|265|100|69|2400;진흙인간|Mudman|T4|140|IF|140|100|39|1330;골렘|Golem|T4U|265|IF|405|100|114|3810;제자|Disciple|T5|195|PS|195|500|59|1150;스타콜러|Starcaller|T5U|335|PS|530|500|112|2850;불의 군주|Fire Lord|T6|275|MS|275|200|138|2000;페닉스|Fenix|T6U|430|MS|705|200|343|4970`],
["포세이큰","Forsaken",`해골 전사|Bone Warrior|T1|15|IS|15|100|4|130;불 궁수|Fire Archer|T1U|65|PS|80|550|28|450;어둠 마법사|Dark Mage|T1U|80|MS|95|600|29|500;본 크러셔|Bone Crusher|T1U|95|IF|110|100|36|1090;가고일|Gargoyle|T2|40|MA|40|100|15|310;그린 데빌|Green Devil|T2U|120|MA|160|100|61|1210;문지기|Gateguard|T3|100|IF|100|100|25|590;하빈저|Harbinger|T3U|190|IF|290|100|74|1710;도살자|Butcher|T4|150|IN|150|100|51|1340;주방장|Head Chef|T4U|265|IN|415|100|140|3750;나이트메어|Nightmare|T5|185|PS|185|100|132|1180;도플갱어|Doppelganger|T5U|340|PS|525|100|266|3330;죽음의 군주|Lord Of Death|T6|265|MA|265|500|59|1240;하데스|Hades|T6U|410|MA|675|500|148|3100`],
["그로브","Grove",`버즈|Buzz|T1|20|PN|20|100|10|150;콘소트|Consort|T1U|85|PN|105|100|50|900;레인저|Ranger|T2|55|PS|55|700|32|330;다프네|Daphne|T2U|125|PS|180|700|96|1080;와일슈룸|Wileshroom|T3|95|IA|95|100|46|1450;캐노피|Canopie|T3U|180|IA|275|100|132|4150;허니플라워|Honeyflower|T4|130|MN|130|100|8|1420;데스캡|Deathcap|T4U|265|MN|395|100|32|4280;앤틀러|Antler|T5|200|IN|200|100|65|2350;화이트메인|Whitemane|T5U|355|IN|555|100|124|4470;바나나 벙크|Banana Bunk|T6|280|PF|280|200|79|3090;바나나 헤이븐|Banana Haven|T6U|420|PF|700|200|70|7740`],
["메크","Mech",`피위|Peewee|T1|25|PA|25|100|8|260;베테랑|Veteran|T1U|90|PA|115|100|37|1340;바주카|Bazooka|T2|45|IS|45|600|27|300;제우스|Zeus|T2U|130|IS|175|800|53|940;파이로|Pyro|T2U|175|MF|220|300|50|1550;흔들전투기|Tempest|T3|90|PF|90|300|32|770;리바이어선|Leviathan|T3U|190|PF|280|300|70|1700;APS|APS|T4|150|PF|150|400|53|900;MPS|MPS|T4U|250|PF|400|400|141|2400;버서커|Berserker|T5|190|PS|190|100|53|1870;페이탈라이저|Fatalizer|T5U|355|PS|545|100|151|5260;밀레니엄|Millennium|T6|290|IA|290|550|168|2010;둠스데이 머신|Doomsday Machine|T6U|425|IA|715|550|412|4900`],
["노마드","Nomad",`약탈자|Looter|T1|10|IS|10|100|7|80;팩랫|Pack Rat|T1U|65|IS|75|100|46|660;하피|Harpy|T2|35|PN|35|450|16|200;하늘 여왕|Sky Queen|T2U|165|PN|200|450|95|1250;와르그|Warg|T3|85|PN|85|100|33|960;암사자|Lioness|T3U|175|PN|260|100|103|2250;알파 메일|Alpha Male|T3U|200|PN|285|100|111|2700;사막 순례자|Desert Pilgrim|T4|135|MF|135|350|51|870;잃어버린 족장|Lost Chieftain|T4U|255|MF|390|350|175|2350;모래 오소리|Sand Badger|T5|195|IA|195|100|58|2460;강철 비늘|Iron Scales|T5U|335|IA|530|100|157|6620;거대 멧돼지|Great Boar|T6|270|PF|270|100|64|3190;붉은 눈|Red Eyes|T6U|420|PF|690|100|162|8070`],
["슈라인","Shrine",`가면 정령|Masked Spirit|T1|25|PS|25|600|8|130;거짓 처녀|False Maiden|T1U|70|PS|95|600|29|670;헬 레이저|Hell Raiser|T1UU|120|PS|215|600|56|1500;네코마타|Nekomata|T2|60|PA|60|100|29|600;잠입자|Infiltrator|T3|80|MS|80|100|42|710;오키드|Orchid|T3U|200|MS|280|100|147|2460;영원한 방랑자|Eternal Wanderer|T4|125|IF|125|100|32|750;사무라이 혼|Samurai Soul|T4U|275|IF|400|100|107|2500;요조라|Yozora|T5|190|US|190|100|54|1480;아크테어|Arctaire|T5U|360|US|550|100|154|4240;영혼의 문|Soul Gate|T6|260|IN|260|100|0|2000;지옥의 문|Hell Gate|T6U|420|IN|680|100|0|5200`],
["마스터마인드 전용·기타","Mastermind / other",`새싹|Seedling|T1|15|MN|15|100|1|100;클로로픽시|Chloropixie|T1U|85|MN|100|400|59|570;사쿠라|Sakura|T1UU|150|MN|250|400|117|1400;슬라임 유충|Slime Larva|T2|50|IA|50|100|23|460;슬라임 세이렌|Slime Siren|T2U|125|IA|175|100|67|1170;해룡|Seadragon|T3|95|MN|95|450|34|830;라이프바인더|Lifebinder|T3U|195|MN|290|450|101|2530;저주받은 관|Cursed Casket|T4|130|PA|130|100|15|1400;고통의 우리|Cage Of Pain|T4U|100|PA|230|100|27|2480;아이언 메이든|Iron Maiden|T4UU|100|PA|330|100|38|3530;개틀링 건|Gatling Gun|T5|190|PF|190|800|121|950;벌컨 캐논|Vulcan Cannon|T5U|340|PF|530|800|333|2650;그림자 무희|Shadow Dancer|T6|270|PF|270|100|106|2350;공포의 기사|Dread Knight|T6U|415|PF|685|100|261|5950;고블린 헬기|Goblin Copter|T1|20|IF|20|500|12|120;회전익기|Whirlybird|T1U|100|IF|120|500|43|900;하울러|Howler|T2|35|PN|35|100|15|350;선팽|Sunfang|T2U|160|PN|195|100|83|1990;균열 상인|Rift Trader|T2|55|IS|55|450|37|360;균열 남작|Rift Baron|T2U|130|IS|185|450|117|1210;트렌트|Treant|T3|100|IF|100|100|42|940;생명의 나무|Tree Of Life|T3U|195|IF|295|100|103|2400;지식의 나무|Tree Of Knowledge|T3U|180|IF|280|100|91|2330;드워프 은행가|Dwarf Banker|T3|95|IN|95|500|57|600;거물|Big Wig|T3U|185|IN|280|500|164|1730;해적 해골|Pirate Skeleton|T3|80|PS|80|100|26|760;유령 악당|Spectral Scallywag|T3U|190|PS|270|100|100|2400;스크래피|Scrappy|T3|90|IS|90|650|60|580;슈퍼 스크래피|Super Scrappy|T3U|190|IS|280|650|181|1800;파이라|Pyra|T3|90|MN|90|550|40|590;해방된 파이라|Unleashed Pyra|T3U|175|MN|265|550|115|1740;게 흑마법사|Crab Warlock|T4|140|MS|140|450|37|650;크래보맨서|Crabomancer|T4U|260|MS|400|450|105|1860;워프 윙|Warp Wing|T4|145|UA|145|550|68|870;공허 만타|Void Manta|T4U|270|UA|415|550|190|2480;핍스퀵|Pipsqueak|T4|155|MS|155|550|88|1070;루메리안|Lumerian|T4U|260|MS|415|550|189|2000;펄스봇|Pulsebot|T5|185|IF|185|100|59|1860;스카이봇|Skybot|T5U|355|IF|540|100|166|5370;기어가는 투석기|Crawling Catapult|T6|265|IF|265|700|115|1800;방랑 트레뷰셋|Wandering Trebuchet|T6U|425|IF|690|700|295|4630;미스터 브루팟|Mr Brewpot|T6|285|IF|285|100|99|2700;닥터 브루팟|Dr Brewpot|T6U|415|IF|700|100|244|6630`]
].map(([ko,en,s])=>({ko,en,units:s.split(";").map(x=>{const [k,e,t,c,ty,v,r,d,h]=x.split("|");return {ko:k,en:e,tier:t,cost:+c,atk:TA[ty[0]],def:TD[ty[1]],leg:ko,oval:+v||0,rng:+r||0,dps:+d||0,hp:+h||0}})}));
// 업그레이드 경로: 같은 종족·같은 등급 숫자에서 바로 앞의 기본(T#) → T#U, 바로 앞의 T#U → T#UU
for(const L of LEG){const base={},up={};for(const u of L.units){const m=u.tier.match(/^T(\d)(U*)/),n=m[1],k=m[2].length;u.key=L.ko+"|"+u.en;u.ups=[];
  const from=k===0?null:k===1?base[n]:up[n];if(from)from.ups.push(u);u.val=u.oval||u.cost+(from?from.val:0);if(k===0)base[n]=u;if(k===1)up[n]=u}}
const ALLU=LEG.flatMap(l=>l.units);
const unitOf=d=>d.key?ALLU.find(u=>u.key===d.key):ALLU.find(u=>u.ko===d.name&&u.atk===d.atk&&u.def===d.def);
const toDeck=u=>({name:u.ko,atk:u.atk,def:u.def,key:u.key});
let openUp=-1;
const DL=d=>/방어$/.test(d)?d:d+" 방어";
const ATKS=["관통","충격","마법","순수"],DEFS=["판금","마법방어","자연","민첩","순수방어"];
// 상성 배율: 게임 내 F11 "공격 & 방어 종류" 표 (2026-11-29 확인)
const MULT={충격:{민첩:-0.20,자연:-0.10,판금:0.15,마법방어:0.15,순수방어:0},관통:{민첩:0.20,자연:-0.15,판금:-0.20,마법방어:0.15,순수방어:0},마법:{민첩:0,자연:0.25,판금:0.05,마법방어:-0.25,순수방어:0},순수:{민첩:0,자연:0,판금:0,마법방어:0,순수방어:0}};
// 좋음/나쁨 구분: ±10% 이상이면 좋음/나쁨, 그보다 작으면 보통
const M={};for(const a in MULT){M[a]={};for(const d in MULT[a]){const x=MULT[a][d];M[a][d]=x>=0.1?1:x<=-0.1?-1:0}}
const recAtk=d=>{const a=ATKS.filter(x=>M[x][d]>0);return a.length?a.join(", "):"무관"};
const recDef=a=>{const d=DEFS.filter(x=>M[a][x]<0);return d.length?d.join(", "):"무관"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>n.toLocaleString("ko-KR");
const boss=w=>/보스/.test(w.kind);
const SAMPLE=[{name:"예시 탱커",atk:"충격",def:"자연"},{name:"예시 딜러",atk:"관통",def:"민첩"},{name:"예시 마법사",atk:"마법",def:"마법방어"}];
let store={};try{store=JSON.parse(localStorage.getItem("ltd2guide")||"{}")}catch(e){}
// 예전 방어 타입 이름(신속·요새·비전·비물질)으로 저장된 덱을 게임 표기로 바꿔 읽기
{const OLD={["신"+"속"]:"민첩",["요"+"새"]:"판금",["비"+"전"]:"마법방어",["비물"+"질"]:"순수방어"};if(Array.isArray(store.units))for(const u of store.units)if(u&&OLD[u.def])u.def=OLD[u.def]}
let cur=store.cur||1,units=Array.isArray(store.units)?store.units:SAMPLE.slice(),isSample=!Array.isArray(store.units);
let rec=store.rec&&typeof store.rec==="object"?store.rec:{};
let logs=Array.isArray(store.logs)?store.logs:[];
const save=()=>{try{localStorage.setItem("ltd2guide",JSON.stringify({cur,units:isSample?undefined:units,rec,logs}))}catch(e){}};
// 덱 가치: 유닛 비용을 업그레이드 경로를 따라 누적(기본 비용 + 업그레이드 비용)한 추정치
function deckValue(){let v=0,unk=0;for(const d of units){const u=unitOf(d);if(u)v+=u.val;else unk++}return {v,unk}}
function valueState(w){const r=+rec[w.n];if(!r||!units.length)return null;const {v}=deckValue(),p=Math.round(v/r*100);return {r,v,p,s:p<90?"x":p>110?"g":"m",t:p<90?"부족":p>110?"여유":"적정"}}
const $=id=>document.getElementById(id);

$("uAtk").innerHTML=ATKS.map(a=>`<option>${a}</option>`).join("");
$("uDef").innerHTML=DEFS.map(d=>`<option>${d}</option>`).join("");
$("waves").innerHTML=W.map(w=>`<button type="button" data-n="${w.n}" class="${boss(w)?"boss":""}" aria-label="${w.n}웨이브 ${esc(w.name)}">${w.n}</button>`).join("");

const tanksNeeded=w=>{const d=wDPS(w);return d<300?1:d<1000?2:3};
// 전투 계산: 내 덱 초당 피해(상성 반영)로 웨이브 총 체력을 깎는 시간 vs 웨이브 초당 피해로 내 덱 총 체력(상성 반영)을 깎는 시간
function power(w){
  let dps=0,ehp=0,k=0,unk=0;
  for(const d of units){const u=unitOf(d);if(!u||!u.hp){unk++;continue}k++;
    dps+=u.dps*(1+MULT[u.atk][w.def]);ehp+=u.hp/(1+MULT[w.atk][u.def])}
  if(!k)return null;
  const tKill=dps>0?wHP(w)/dps:Infinity,tLose=ehp/wDPS(w),ratio=tLose/tKill;
  return {dps,ehp,tKill,tLose,ratio,unk,k};
}
function judge(w){
  if(!units.length)return null;
  const cnt=f=>{const v=units.map(f);return {g:v.filter(x=>x>0).length,m:v.filter(x=>x===0).length,b:v.filter(x=>x<0).length,avg:v.reduce((a,b)=>a+b,0)/v.length}};
  const off=cnt(u=>M[u.atk][w.def]),dfn=cnt(u=>-M[w.atk][u.def]),n=units.length;
  // 탱: 앞줄에 설 유닛만 있으면 되므로, 이 웨이브 공격에 강한 방어 유닛 수로 판정
  // 필요한 앞줄 탱커 수는 웨이브 세기(총 초당 피해)로: 300 미만 1마리, 1,000 미만 2마리, 그 이상 3마리
  const need=Math.min(n,tanksNeeded(w)),tank=dfn.g>=need?1:dfn.g+dfn.m>=need?0:-1;
  // 딜: 덱 전체가 같이 넣으므로 평균으로 판정
  let c=off.avg<=-0.25||tank<0?"x":(tank>0&&off.avg>=0.25)||(tank===0&&off.avg>=0.5)?"g":"m";
  // 전투 계산이 있으면 전력비가 판정의 중심: 0.5 미만 위험, 0.5~1 보통, 1 이상이면 상성으로 유리/보통 구분
  // (2026-11-29 실제 결과 8개: 0.5 이상은 모두 막음 또는 일부 샘, 0.5 미만은 일부 샘 또는 뚫림)
  const pw=power(w);
  if(pw){c=pw.ratio<0.5?"x":pw.ratio<1?"m":(c==="x"?"m":c)}
  // 가치: 게임 추천 가치를 입력한 웨이브만, 90% 미만이면 위험, 상성 유리여도 적정 미만이면 보통으로
  const vs=valueState(w);if(vs){if(vs.s==="x")c="x";else if(c==="g"&&vs.p<100)c="m"}
  return {off,dfn,n,c,tank,need,vs,pw,t:{g:"유리",m:"보통",x:"위험"}[c]};
}
const fx=r=>r>=10?Math.round(r):r>=1?r.toFixed(1):r.toFixed(2),sec=t=>isFinite(t)?(t>=600?"10분+":Math.round(t)+"초"):"–";
const line=(k,o,n)=>`${k} 좋음 ${o.g} · 보통 ${o.m} · 나쁨 ${o.b}`;
const short=(k,o)=>`${k} ▲${o.g} ●${o.m} ▼${o.b}`;

const TIPS={
1:"첫 웨이브라 몬스터가 약해요. 싼 탱커 하나를 앞에, 원거리 딜러 하나를 뒤에 두는 기본형으로 충분해요.",
2:"충격 공격이에요. 민첩·자연 방어 유닛을 앞줄에 세우고, 판금·마법방어 유닛은 뒤로 빼 두세요.",
3:"18마리가 몰려오는 스웜 웨이브예요. 광역 공격 유닛을 탱커 바로 뒤에 두고, 탱커 한 명이 다 맞지 않게 앞줄을 2명 이상으로 넓히세요.",
4:"비행 몬스터지만 피해가 강한 편이에요. 앞줄 탱커가 민첩·자연 방어인지 확인하세요.",
5:"전갈 왕(미니보스)이 섞여 와요. 단일 대상 딜이 강한 유닛을 가운데에 두어 미니보스를 빨리 잡으세요.",
6:"수는 6마리로 적지만 하나하나가 세고 치명타가 터져요. 체력 높은 탱커를 앞에 두고 단일 딜을 집중하세요.",
7:"죽으면 작은 덩어리로 분열해요. 광역 공격 유닛이 있으면 탱커 뒤 가까이에 두세요.",
8:"사거리 400의 원거리 마법 공격이에요. 앞줄 탱커가 먼저 맞도록 탱커를 확실히 앞에 두고, 마법방어 유닛이 버티기 좋아요.",
9:"단단한 껍질이 원거리 공격을 막아요. 근접 딜러가 있으면 앞쪽에 함께 세우는 게 좋아요.",
10:"체력 10,000짜리 보스 1마리예요. 탱커를 여러 겹으로 세워 시간을 벌고, 단일 대상 딜을 최대한 모으세요.",
11:"원거리 관통 공격이에요. 판금·자연 방어 탱커를 앞에 두고, 민첩·마법방어 딜러는 뒤쪽 깊이 두세요.",
12:"관통 공격에 물량이 크게 늘어요. 민첩·마법방어 딜러는 반드시 탱커 뒤에 숨기고, 관통 딜을 최대한 늘리세요.",
13:"체력 3,500짜리 6마리예요. 단일 딜이 강한 유닛이 유리하고, 판금 방어라 충격 딜이 잘 들어가요(+15%). 관통은 −20%로 크게 덜 들어가요.",
14:"마법 공격이라 마법방어 탱커가 가장 잘 버텨요. 마법방어가 아닌 딜러는 뒤로 빼 두세요.",
15:"거대 쿼드라푸스(미니보스)가 섞인 원거리 마법 웨이브예요. 마법방어 탱커를 앞에 두고 미니보스에 딜을 모으세요.",
16:"18마리 스웜 웨이브예요. 광역 공격 유닛이 몬스터와 함께 상대가 보낸 비싼 용병까지 잡는 데 도움이 돼요.",
17:"관통 공격에 마법방어예요. 판금·자연 방어 탱커를 앞에 두고, 관통·충격 딜러를 뒤에 두세요.",
18:"체력 8,200짜리 6마리가 독 공격을 해요. 탱커가 오래 맞으면 위험하니 앞줄을 두껍게 세우세요.",
19:"원거리 관통 공격이에요. 민첩·마법방어 유닛은 탱커 뒤에 두고, 관통 딜로 빨리 정리하세요.",
20:"체력 54,350짜리 보스예요. 사거리가 250으로 근접(100)보다 길어요. 마법방어 탱커를 여러 겹으로 세우세요.",
21:"군단 왕이 모든 유닛보다 앞에 나와서 매우 강하게 때려요. 군단 왕을 최대한 빨리 잡는 게 핵심이고, 호위인 군단 군주는 덜 위험해요."};
function placeTips(w){
  let deck="";
  if(units.length){
    const front=units.filter(u=>M[w.atk][u.def]<0),back=units.filter(u=>M[w.atk][u.def]>0);
    const nm=a=>[...new Set(a.map(u=>u.name||"유닛"))].map(esc).join(", ");
    deck=`<p><b>내 덱 기준</b><br>${front.length?`앞줄 후보 (이 웨이브 공격에 강한 방어): ${nm(front)}`:"이 웨이브 공격에 강한 방어 유닛이 덱에 없어요. 앞줄 탱커를 보강하세요."}${back.length?`<br>뒤로 빼기 (이 웨이브 공격에 약한 방어): ${nm(back)}`:""}</p>`;
  }
  return `<div class="tips"><h3>배치 팁</h3><p>${TIPS[w.n]}</p>${deck}<p class="note" style="margin:0">기본: 튼튼한 유닛은 앞, 딜이 센 유닛은 뒤. 한 탱커가 다 맞지 않게 탱커 튼튼함에 비례해 맞는 양을 나누세요.</p></div>`;
}
function legRec(w){
  const L=LEG[leg];if(!L)return"";
  const okD=u=>M[u.atk][w.def]>0,okT=u=>M[w.atk][u.def]<0,midT=u=>M[w.atk][u.def]===0,midD=u=>M[u.atk][w.def]===0;
  const chip=(u,both)=>`<span class="chip ${both?"star":""}">${both?"★ ":""}${esc(u.ko)} <small>${u.tier}·${u.cost}</small></span>`;
  const by=(a,b)=>a.cost-b.cost;
  const box=(title,sub,good,mid,both)=>`<div><h3>${title} <small>${sub}</small></h3><div class="chips">${good.length?good.sort(by).map(u=>chip(u,both(u))).join(""):`<span class="none">맞는 유닛이 없어요.${mid.length?" 보통 상성: "+mid.sort(by).map(u=>esc(u.ko)).join(", "):""}</span>`}</div></div>`;
  return `<div class="lrec">
    ${box(`${esc(L.ko)} 딜러 추천`,`${recAtk(w.def)} 공격`,L.units.filter(okD),L.units.filter(midD),okT)}
    ${box(`${esc(L.ko)} 탱커 추천`,`${DL(recDef(w.atk))}`,L.units.filter(okT),L.units.filter(midT),okD)}
    <p class="note" style="grid-column:1/-1;margin:0">★ 딜과 탱 둘 다 맞는 유닛 · 숫자는 등급·비용(골드), 싼 순서. 종족은 아래 "종족별 유닛에서 고르기" 탭에서 바꿔요.</p>
  </div>`;
}
function renderCard(){
  const w=W[cur-1],j=judge(w);
  $("card").innerHTML=`<div>
    <div class="num">${w.n}웨이브</div>
    <div class="big">${esc(w.name)}</div>
    <span class="tag ${boss(w)?"b":""}">${esc(w.kind)}</span>${w.abil?` <span class="tag">특수: ${esc(w.abil)}</span>`:""}
    <p class="types"><b>${w.atk}</b> 공격 · <b>${DL(w.def)}</b></p>
    <div class="stats">
      <div class="stat"><b>${w.cnt}마리</b><span>수량</span></div>
      <div class="stat"><b>${fmt(w.hp)}</b><span>체력 (1마리)</span></div>
      <div class="stat"><b>${fmt(w.dps)}</b><span>초당 피해</span></div>
      <div class="stat"><b>${w.rng>=400?"원거리 ":""}${w.rng}</b><span>사거리</span></div>
      <div class="stat"><b>${w.gold}</b><span>총 보상</span></div>
      <div class="stat"><b>${fmt(wHP(w))}</b><span>웨이브 총 체력${w.boss?" (보스 포함)":""}</span></div>
      <div class="stat"><b>${fmt(wDPS(w))}</b><span>웨이브 총 초당 피해${w.boss?" (보스 포함)":""}</span></div>
      <div class="stat"><b>${cur>1?(()=>{const p=W[cur-2],r=wHP(w)/wHP(p);return (r>=1?"+":"")+Math.round((r-1)*100)+"%"})():"–"}</b><span>총 체력 (직전 웨이브 대비)</span></div>
    </div></div>
  <div class="rec">
    <div><div class="k">딜러 · 추천 공격 타입</div><div class="v">${recAtk(w.def)}</div></div>
    <div><div class="k">탱커 · 추천 방어 타입</div><div class="v">${recDef(w.atk)}</div></div>
    <div class="mine">${j?`내 덱 ${j.n}마리: <b>${j.t}</b><br>${line("딜",j.off)}<br>${line("탱",j.dfn)}<br>필요한 앞줄 탱커 ${j.need}마리 · ${j.tank>0?"충분":j.tank===0?"보통 상성으로 버팀":"부족"}${j.pw?`<br>전력비 <b>×${fx(j.pw.ratio)}</b> · 처치 ${sec(j.pw.tKill)} / 버팀 ${sec(j.pw.tLose)}<br><small>내 덱 초당 피해 ${fmt(Math.round(j.pw.dps))}(상성 반영) · 웨이브 ${fmt(wDPS(w))}${j.pw.unk?` · 능력치 없는 ${j.pw.unk}마리 제외`:""}</small>`:""}`:"내 덱에 유닛을 넣으면 여기서 유불리가 보여요."}</div>
    <div class="mine">${(()=>{const {v,unk}=deckValue();return `덱 가치(추정) <b>${fmt(v)}골드</b>${unk?` <small>· 직접 입력 ${unk}마리 제외</small>`:""}`})()}
      <label class="recin">게임에 나온 ${w.n}웨이브 추천 가치<input id="recVal" inputmode="numeric" placeholder="예: 250" value="${rec[w.n]?esc(rec[w.n]):""}"></label>
      ${j&&j.vs?`<span>추천 대비 <b>${j.vs.p}%</b> · ${j.vs.t}</span>`:`<span class="k">입력하면 가치가 부족한지 판정에 반영돼요.</span>`}</div>
  </div>${legRec(w)}${placeTips(w)}`;
  document.querySelectorAll("#waves button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.n===cur));
  const b=document.querySelector(`#waves button[data-n="${cur}"]`),s=$("waves");
  if(b){const l=b.offsetLeft-s.offsetLeft,r=l+b.offsetWidth;if(l<s.scrollLeft)s.scrollLeft=l;else if(r>s.scrollLeft+s.clientWidth)s.scrollLeft=r-s.clientWidth}
}
let lastN=null,lastS=null;
function renderDeck(){if(typeof renderMini==="function")try{renderMini()}catch(e){}
  const c=$("count"),n=units.length,d=lastN===null?0:n-(lastS&&!isSample?0:lastN);lastS=isSample;
  c.innerHTML=`내 덱 <b>${n}</b>마리${d?` <small>(${d>0?"+":""}${d})</small>`:""}${isSample?` <small>· 예시</small>`:""} <small>· 가치 약 ${fmt(deckValue().v)}골드</small>`;
  if(d){c.classList.remove("bump");void c.offsetWidth;c.classList.add("bump")}
  lastN=n;
  $("units").innerHTML=units.map((u,i)=>{const src=unitOf(u),ups=src?src.ups:[],nm=esc(u.name||"유닛");
    const upBtn=ups.length?`<button type="button" class="upb" data-up="${i}" aria-expanded="${openUp===i}" aria-label="${nm} 업그레이드" title="업그레이드">↑</button>`:"";
    const opts=openUp===i&&ups.length>1?`<span class="upopts">${ups.map((t,j)=>`<button type="button" class="upo" data-up="${i}" data-j="${j}">→ ${esc(t.ko)} <small>${t.atk}/${t.def}·${t.cost}</small></button>`).join("")}</span>`:"";
    return `<li>${nm} · ${u.atk}/${u.def}${src?` <small class="tier">${src.tier}</small>`:""}${upBtn}<button type="button" data-i="${i}" aria-label="${nm} 삭제">×</button>${opts}</li>`}).join("");
  $("sampleNote").textContent=isSample?"지금은 예시 유닛 3개가 들어 있어요. 내 유닛을 추가하면 예시는 사라져요.":"";
  if(!units.length){$("board").innerHTML=`<div class="empty">아직 유닛이 없어요. 위에서 공격·방어 타입을 골라 추가해 보세요.</div>`;return}
  $("board").innerHTML=`<div class="board">${W.map(w=>{const j=judge(w);return `<button type="button" class="cell ${j.c} ${w.n===cur?"sel":""}" data-n="${w.n}">
    <b><span>${w.n}웨이브</span><span class="r">${j.t}</span></b>${esc(w.name)}<small>${short("딜",j.off)}</small><small>${short("탱",j.dfn)}</small>${j.pw?`<small>전력 ×${fx(j.pw.ratio)}</small>`:""}${j.vs?`<small>가치 ${j.vs.p}% · ${j.vs.t}</small>`:""}</button>`}).join("")}</div>`;
}
function go(n){
  cur=Math.min(21,Math.max(1,n));save();
  const c=$("card");c.classList.add("fade");renderCard();renderDeck();requestAnimationFrame(()=>c.classList.remove("fade"));
}
$("waves").addEventListener("click",e=>{const b=e.target.closest("button");if(b)go(+b.dataset.n)});
$("board").addEventListener("click",e=>{const b=e.target.closest(".cell");if(b){go(+b.dataset.n);$("card").scrollIntoView({behavior:"smooth",block:"start"})}});
$("card").addEventListener("change",e=>{if(e.target.id!=="recVal")return;
  const v=parseInt(String(e.target.value).replace(/[^0-9]/g,""),10);
  if(v>0)rec[cur]=v;else delete rec[cur];save();renderCard();renderDeck()});
$("prev").onclick=()=>go(cur-1);$("next").onclick=()=>go(cur+1);
document.addEventListener("keydown",e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(!$("infoDlg").hidden)return;if(e.key==="ArrowLeft")go(cur-1);if(e.key==="ArrowRight")go(cur+1)});
$("form").addEventListener("submit",e=>{e.preventDefault();
  if(isSample){units=[];isSample=false}
  units.push({name:$("uName").value.trim(),atk:$("uAtk").value,def:$("uDef").value});
  $("uName").value="";save();renderCard();renderDeck()});
$("units").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.up!==undefined){const i=+b.dataset.up,src=unitOf(units[i]);if(!src||!src.ups.length)return;
    let t=null;if(b.dataset.j!==undefined)t=src.ups[+b.dataset.j];else if(src.ups.length===1)t=src.ups[0];
    if(!t){openUp=openUp===i?-1:i;renderDeck();return}
    if(isSample){isSample=false}units[i]=toDeck(t);openUp=-1;save();renderCard();renderDeck();return}
  if(isSample){isSample=false}openUp=-1;units.splice(+b.dataset.i,1);save();renderCard();renderDeck()});
$("clear").onclick=()=>{units=[];isSample=false;save();renderCard();renderDeck()};
let leg=Math.min(LEG.length-1,Math.max(0,store.leg|0));
$("tabs").innerHTML=LEG.map((l,i)=>`<button type="button" data-i="${i}">${l.ko} <small>(${l.units.length})</small></button>`).join("");
function renderPick(){
  const q=$("q").value.trim().toLowerCase();
  const list=q?LEG.flatMap(l=>l.units).filter(u=>u.ko.includes(q)||u.en.toLowerCase().includes(q)):LEG[leg].units;
  document.querySelectorAll("#tabs button").forEach(b=>b.setAttribute("aria-pressed",!q&&+b.dataset.i===leg));
  $("allLegion").disabled=!!q;
  $("pick").innerHTML=list.length?list.map(u=>`<button type="button" data-k="${esc(u.leg+"|"+u.en)}" title="덱에 추가">
    <b>${esc(u.ko)}</b><small>${esc(u.en)} · ${u.tier} · ${u.cost}골드${q?" · "+esc(u.leg):""}</small><span class="t">${u.atk} 공격 / ${DL(u.def)}</span></button>`).join(""):`<div class="empty">검색 결과가 없어요.</div>`;
  $("legionNote").textContent=q?"":(LEG[leg].en==="Mastermind / other"?"공식 가이드 표에서 위 8개 종족에 속하지 않은 유닛을 모았어요. 실제 소속은 게임에서 확인해 주세요.":`${LEG[leg].ko}(${LEG[leg].en}) 유닛 ${LEG[leg].units.length}개. 누르면 내 덱에 추가돼요. U는 업그레이드 유닛이에요.`);
}
const findU=k=>LEG.flatMap(l=>l.units).find(u=>u.leg+"|"+u.en===k);
$("tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;leg=+b.dataset.i;$("q").value="";store.leg=leg;try{localStorage.setItem("ltd2leg",leg)}catch(x){}renderPick();renderCard()});
try{const s=localStorage.getItem("ltd2leg");if(s!==null)leg=Math.min(LEG.length-1,+s||0)}catch(x){}
$("q").addEventListener("input",renderPick);
$("pick").addEventListener("click",e=>{const b=e.target.closest("button[data-k]");if(!b)return;const u=findU(b.dataset.k);if(!u)return;
  if(isSample){units=[];isSample=false}
  units.push(toDeck(u));save();renderCard();renderDeck()});
$("allLegion").onclick=()=>{units=LEG[leg].units.map(toDeck);openUp=-1;isSample=false;save();renderCard();renderDeck()};
$("copyDeck").onclick=()=>{
  const t=`내 덱 ${units.length}마리\n`+units.map((u,i)=>`${i+1}. ${u.name||"유닛"} (${u.atk}/${u.def})`).join("\n");
  const ta=$("deckText");ta.value=t;
  const show=()=>{ta.style.display="block";ta.focus();ta.select();$("copyMsg").textContent="자동 복사가 막혀서 아래 글을 직접 복사해 주세요."};
  try{navigator.clipboard.writeText(t).then(()=>{ta.style.display="none";$("copyMsg").textContent="복사했어요. 채팅에 붙여 넣어 주세요."},show)}catch(e){show()}
};
$("multT").innerHTML=ATKS.map(a=>`<tr><th>${a}</th>${DEFS.map(d=>{const x=MULT[a][d];return `<td class="${x>=0.1?"up":x<=-0.1?"dn":""}">${x>0?"+":""}${Math.round(x*100)}%</td>`}).join("")}</tr>`).join("");
// 결과 기록
const deckSummary=()=>{const m=new Map();for(const u of units){const k=u.name||"유닛";m.set(k,(m.get(k)||0)+1)}return [...m].map(([k,n])=>n>1?k+"×"+n:k).join(", ")};
function renderLog(){
  const L=$("logList");
  if(!logs.length){L.innerHTML=`<p class="note">아직 기록이 없어요.</p>`;return}
  const rows=logs.slice().reverse().slice(0,30);
  L.innerHTML=`<div class="scroll"><table class="logt"><thead><tr><th>시각</th><th>웨이브</th><th>결과</th><th>샌 %</th><th>용병</th><th>판정</th><th>전력비</th><th>가치</th><th>덱</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.t)}</td><td class="num">${r.w}</td><td>${esc(r.r)}</td><td class="num">${r.lk==null?"–":r.lk+"%"}</td><td class="deck">${r.m?esc(r.m):"–"}</td><td>${esc(r.v)}</td><td class="num">${r.p==null?"–":"×"+fx(r.p)}</td><td class="num">${fmt(r.val||0)}</td><td class="deck">${esc(r.n)}마리 · ${esc(r.d)}</td><td><button type="button" data-id="${esc(r.id)}" aria-label="이 기록 삭제">×</button></td></tr>`).join("")}</tbody></table></div>${logs.length>30?`<p class="note">최근 30개만 보여요. 복사하면 전체 ${logs.length}개가 복사돼요.</p>`:""}`;
}
$("logBtns").addEventListener("click",e=>{const b=e.target.closest("button[data-r]");if(!b)return;
  if(!units.length||isSample){$("logMsg").textContent="먼저 내 덱을 넣어 주세요.";return}
  const w=W[cur-1],j=judge(w),now=new Date(),pad=n=>String(n).padStart(2,"0");
  const lt=String($("logLeak").value).replace(/[^0-9]/g,""),lk=lt===""?null:Math.min(100,+lt);
  const res=lk==null?b.dataset.r:lk===0?"막음":lk<70?"일부 샘":"뚫림";
  logs.push({id:String(Date.now())+Math.random().toString(36).slice(2,6),t:`${now.getMonth()+1}/${now.getDate()} ${pad(now.getHours())}:${pad(now.getMinutes())}`,w:w.n,r:res,lk,v:j.t,p:j.pw?Math.round(j.pw.ratio*100)/100:null,val:deckValue().v,n:units.length,d:deckSummary(),m:$("logMerc").value.split(/[,，]/).map(x=>x.trim()).filter(Boolean).join(", ")});
  $("logMerc").value="";$("logLeak").value="";
  if(logs.length>500)logs=logs.slice(-500);
  save();renderLog();const lm=logs[logs.length-1].m;$("logMsg").textContent=`${w.n}웨이브 "${res}"${lk!=null?" (샌 비율 "+lk+"%)":""}${lm?" (용병: "+lm+")":""} 기록했어요. (총 ${logs.length}개)`});
$("logList").addEventListener("click",e=>{const b=e.target.closest("button[data-id]");if(!b)return;logs=logs.filter(r=>r.id!==b.dataset.id);save();renderLog()});
let clearArm=false;
$("logClear").onclick=()=>{if(!logs.length)return;if(!clearArm){clearArm=true;$("logClear").textContent="한 번 더 누르면 모두 지워져요";setTimeout(()=>{clearArm=false;$("logClear").textContent="기록 모두 지우기"},4000);return}
  logs=[];clearArm=false;$("logClear").textContent="기록 모두 지우기";save();renderLog();$("logCopyMsg").textContent="기록을 모두 지웠어요."};
$("logCopy").onclick=()=>{if(!logs.length){$("logCopyMsg").textContent="복사할 기록이 없어요.";return}
  const t=`결과 기록 ${logs.length}개 (페이지 v2026.12.06 18:55)\n시각|웨이브|결과|샌%|용병|판정|전력비|가치|마릿수|덱\n`+logs.map(r=>[r.t,r.w,r.r,r.lk==null?"-":r.lk,r.m||"-",r.v,r.p==null?"-":r.p,r.val,r.n,r.d].join("|")).join("\n");
  const ta=$("logText");ta.value=t;
  const show=()=>{ta.style.display="block";ta.focus();ta.select();$("logCopyMsg").textContent="자동 복사가 막혀서 아래 글을 직접 복사해 주세요."};
  try{navigator.clipboard.writeText(t).then(()=>{ta.style.display="none";$("logCopyMsg").textContent="복사했어요. 채팅에 붙여 넣어 주세요."},show)}catch(e){show()}};
// 설명 창
let lastFocus=null;
const openInfo=()=>{lastFocus=document.activeElement;$("infoDlg").hidden=false;$("infoClose").focus()};
const closeInfo=()=>{$("infoDlg").hidden=true;if(lastFocus&&lastFocus.focus)lastFocus.focus()};
$("infoBtn").onclick=openInfo;$("infoClose").onclick=closeInfo;$("infoOk").onclick=closeInfo;
$("infoDlg").addEventListener("click",e=>{if(e.target.id==="infoDlg")closeInfo()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("infoDlg").hidden){e.preventDefault();closeInfo()}},true);
renderLog();
// 결과 기록은 기본으로 숨기고, / 키를 1초 안에 연달아 3번 누르면 보이기·숨기기 (입력칸에서는 무시)
{let n=0,last=0;
  try{if(localStorage.getItem("ltd2log")==="1")$("logSec").hidden=false}catch(e){}
  document.addEventListener("keydown",e=>{
    if(e.key!=="/"||e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
    const t=Date.now();n=t-last<1000?n+1:1;last=t;
    if(n>=3){n=0;const sec=$("logSec"),show=sec.hidden;sec.hidden=!show;try{localStorage.setItem("ltd2log",show?"1":"0")}catch(x){}
      if(show)sec.scrollIntoView({behavior:"smooth",block:"start"})}
  })}
// 스크롤하면 상단에 현재 웨이브 요약
function renderMini(){const w=W[cur-1],j=judge(w);
  $("mTxt").innerHTML=`<b>${w.n}웨이브</b>${esc(w.name)} · ${w.atk} 공격 / ${DL(w.def)} · 추천 ${recAtk(w.def)} 공격${j?` <span class="mv ${j.c}">${j.t}${j.pw?" ×"+fx(j.pw.ratio):""}</span>`:""}`}
$("mPrev").onclick=()=>go(cur-1);$("mNext").onclick=()=>go(cur+1);
$("mTxt").onclick=()=>$("card").scrollIntoView({behavior:"smooth",block:"start"});
const showMini=v=>{$("mini").hidden=!v};
if(typeof IntersectionObserver!=="undefined"){const io=new IntersectionObserver(es=>{for(const e of es)showMini(!e.isIntersecting&&e.boundingClientRect.top<0)});io.observe($("card"))}
else window.addEventListener("scroll",()=>{const r=$("card").getBoundingClientRect();showMini(r.bottom<0)},{passive:true});
renderPick();renderCard();renderDeck();
}
