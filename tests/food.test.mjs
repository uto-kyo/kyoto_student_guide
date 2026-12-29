import {accessFor,transitDetail} from '../assets/food-transit.js';
import {coverage,coverageView,registeredFoodCount} from '../assets/coverage.js';
import {foodNotes as renderFoodNotes} from '../assets/food.js';
import {facilityNameRank as searchRank} from '../assets/food.js';
import {mealControls as renderMealControls} from '../assets/food.js';
import {costEligible,costRoutes} from '../assets/dialogs.js';
import {shops72} from '../data/food-72.js';
import {shops73} from '../data/food-73.js';
import {shops74} from '../data/food-74.js';
import {shops75} from '../data/food-75.js';
import {shops76} from '../data/food-76.js';
import {shops77} from '../data/food-77.js';
import {shops78} from '../data/food-78.js';
import {shops79} from '../data/food-79.js';
import {foodTransit} from '../data/food-transit.js';
import {shops80} from '../data/food-80.js';
import {shops81} from '../data/food-81.js';
import {shops82} from '../data/food-82.js';
import {shops83} from '../data/food-83.js';
import {shops84} from '../data/food-84.js';
import {shops85} from '../data/food-85.js';
import {shops86} from '../data/food-86.js';
import {shops87} from '../data/food-87.js';
import {shops88} from '../data/food-88.js';
import {shops89} from '../data/food-89.js';
import {shops90} from '../data/food-90.js';
import {shops91} from '../data/food-91.js';
import {shops92} from '../data/food-92.js';
import {shops93} from '../data/food-93.js';
import {shops94} from '../data/food-94.js';
import {shops95} from '../data/food-95.js';
import {shops96} from '../data/food-96.js';
import {shops97} from '../data/food-97.js';
import {shops98} from '../data/food-98.js';
import {shops99} from '../data/food-99.js';
import {shops100} from '../data/food-100.js';
import {shops101} from '../data/food-101.js';
import {shops102} from '../data/food-102.js';
import {shops103} from '../data/food-103.js';
import {shops104} from '../data/food-104.js';
import {shops105} from '../data/food-105.js';
import {shops106} from '../data/food-106.js';
import {shops107} from '../data/food-107.js';
import {shops108} from '../data/food-108.js';
import {shops109} from '../data/food-109.js';
import {shops110} from '../data/food-110.js';
import {shops111} from '../data/food-111.js';
import {shops112} from '../data/food-112.js';
import {shops113} from '../data/food-113.js';
import {shops114} from '../data/food-114.js';
import {shops115} from '../data/food-115.js';
import {shops116} from '../data/food-116.js';
import {shops117} from '../data/food-117.js';
import {shops118} from '../data/food-118.js';
import {shops119} from '../data/food-119.js';
import {shops120} from '../data/food-120.js';
import {shops121} from '../data/food-121.js';
import {shops122} from '../data/food-122.js';
import {shops123} from '../data/food-123.js';
import {shops124} from '../data/food-124.js';
import {shops125} from '../data/food-125.js';
import {shops126} from '../data/food-126.js';
import {shops127} from '../data/food-127.js';
import {shops128} from '../data/food-128.js';
import {shops129} from '../data/food-129.js';
import {shops130} from '../data/food-130.js';
import {shops131} from '../data/food-131.js';
import {shops132} from '../data/food-132.js';
import {shops133} from '../data/food-133.js';
import {shops134} from '../data/food-134.js';
import {shops135} from '../data/food-135.js';
import {shops136} from '../data/food-136.js';
import {shops137} from '../data/food-137.js';
import {shops138} from '../data/food-138.js';
import {shops139} from '../data/food-139.js';
import {shops140} from '../data/food-140.js';
import {shops141} from '../data/food-141.js';
import {shops142} from '../data/food-142.js';
import {shops143} from '../data/food-143.js';
import {shops144} from '../data/food-144.js';
import {shops145} from '../data/food-145.js';
import {shops146} from '../data/food-146.js';
import {shops147} from '../data/food-147.js';
import {shops148} from '../data/food-148.js';
import {shops149} from '../data/food-149.js';
import {shops150} from '../data/food-150.js';
import {shops151} from '../data/food-151.js';
import {shops152} from '../data/food-152.js';
import {shops153} from '../data/food-153.js';
import {shops154} from '../data/food-154.js';
import {shops155} from '../data/food-155.js';
import {shops156} from '../data/food-156.js';
import {shops157} from '../data/food-157.js';
import {shops158} from '../data/food-158.js';
import {shops159} from '../data/food-159.js';
import {shops160} from '../data/food-160.js';
import {shops161} from '../data/food-161.js';
import {shops162} from '../data/food-162.js';
import {shops163} from '../data/food-163.js';
import {shops164} from '../data/food-164.js';
import {shops165} from '../data/food-165.js';
import {shops166} from '../data/food-166.js';
import {shops167} from '../data/food-167.js';
import {shops168} from '../data/food-168.js';
import {shops169} from '../data/food-169.js';
import {shops170} from '../data/food-170.js';
import {shops171} from '../data/food-171.js';
import {shops172} from '../data/food-172.js';
import {shops173} from '../data/food-173.js';
import {shops174} from '../data/food-174.js';
import {shops175} from '../data/food-175.js';
import {shops176} from '../data/food-176.js';
import {shops177} from '../data/food-177.js';
import {shops178} from '../data/food-178.js';
import {shops179} from '../data/food-179.js';
import {shops180} from '../data/food-180.js';
import {shops181} from '../data/food-181.js';
import {shops182} from '../data/food-182.js';
import {shops183} from '../data/food-183.js';
import {shops184} from '../data/food-184.js';
import {shops185} from '../data/food-185.js';
import {shops186} from '../data/food-186.js';
import {shops187} from '../data/food-187.js';
import {shops188} from '../data/food-188.js';
import {shops189} from '../data/food-189.js';
import {shops190} from '../data/food-190.js';
import {shops191} from '../data/food-191.js';
import {shops192} from '../data/food-192.js';
import {shops193} from '../data/food-193.js';
import {shops194} from '../data/food-194.js';
import {shops195} from '../data/food-195.js';
import {shops196} from '../data/food-196.js';
import {shops197} from '../data/food-197.js';
import {shops198} from '../data/food-198.js';
import {shops199} from '../data/food-199.js';
import {shops200} from '../data/food-200.js';
import {shops201} from '../data/food-201.js';
import {shops202} from '../data/food-202.js';
import {shops203} from '../data/food-203.js';
import {shops204} from '../data/food-204.js';
import {shops205} from '../data/food-205.js';
import {shops206} from '../data/food-206.js';
import {shops207} from '../data/food-207.js';
import {shops208} from '../data/food-208.js';
import {shops209} from '../data/food-209.js';
import {shops210} from '../data/food-210.js';
import {shops211} from '../data/food-211.js';
import {shops212} from '../data/food-212.js';
import {shops213} from '../data/food-213.js';
import {shops214} from '../data/food-214.js';
import {shops215} from '../data/food-215.js';
import {shops216} from '../data/food-216.js';
import {shops217} from '../data/food-217.js';
import {shops218} from '../data/food-218.js';
import {shops219} from '../data/food-219.js';
import {shops220} from '../data/food-220.js';
import {shops221} from '../data/food-221.js';
import {shops222} from '../data/food-222.js';
import {shops223} from '../data/food-223.js';
import {shops224} from '../data/food-224.js';
import {shops225} from '../data/food-225.js';
import {shops226} from '../data/food-226.js';
import {shops227} from '../data/food-227.js';
import {shops228} from '../data/food-228.js';
import {shops71} from '../data/food-71.js';
import {shops70} from '../data/food-70.js';
import {shops69} from '../data/food-69.js';
import {shops68} from '../data/food-68.js';
import {shops67} from '../data/food-67.js';
import {shops66} from '../data/food-66.js';
import {shops65} from '../data/food-65.js';
import {shops64} from '../data/food-64.js';
import {shops63} from '../data/food-63.js';
import {shops62} from '../data/food-62.js';
import {shops61} from '../data/food-61.js';
import {shops60} from '../data/food-60.js';
import {shops59} from '../data/food-59.js';
import {shops58} from '../data/food-58.js';
import {shops57} from '../data/food-57.js';
import {shops56} from '../data/food-56.js';
import {shops55} from '../data/food-55.js';
import {shops54} from '../data/food-54.js';
import {shops53} from '../data/food-53.js';
import {shops52} from '../data/food-52.js';
import {shops51} from '../data/food-51.js';
import {shops50} from '../data/food-50.js';
import {shops49} from '../data/food-49.js';
import {shops48} from '../data/food-48.js';
import {shops47} from '../data/food-47.js';
import {shops46} from '../data/food-46.js';
import {shops45} from '../data/food-45.js';
import {shops44} from '../data/food-44.js';
import {shops43} from '../data/food-43.js';
import {shops42} from '../data/food-42.js';
import {shops41} from '../data/food-41.js';
import {shops40} from '../data/food-40.js';
import {shops39} from '../data/food-39.js';
import {shops38} from '../data/food-38.js';
import {shops37} from '../data/food-37.js';
import {shops36} from '../data/food-36.js';
import {shops35} from '../data/food-35.js';
import {shops34} from '../data/food-34.js';
import {shops33} from '../data/food-33.js';
import {shops32} from '../data/food-32.js';
import {shops31} from '../data/food-31.js';
import {shops30} from '../data/food-30.js';
import {shops29} from '../data/food-29.js';
import {shops28} from '../data/food-28.js';
import {shops27} from '../data/food-27.js';
import {shops26} from '../data/food-26.js';
import {shops25} from '../data/food-25.js';
import {shops24} from '../data/food-24.js';
import {shops23} from '../data/food-23.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {places} from '../data/places.js';
import {prices} from '../data/prices.js';
import {mealDetail,benefits,matches,mealPrice,budgetPrice,priceInfo,selectMeal,matchingMeal} from '../assets/food.js';
import {total,options,fareChoices,today,unavailable,useTime} from '../assets/model.js';
const openSoba=Number(today()<'2027-01-01'||today()>'2027-01-04')+Number(today()<'2027-01-01'||today()>'2027-01-02');
const openFucho=Number(today()<'2026-12-29'||today()>'2027-01-03');
const openOnn=Number(today()<'2026-12-26'||today()>'2026-12-31');
const openKendo=Number(today()<'2026-12-31'||today()>'2027-01-03');
const openKoeto=Number(today()<'2026-12-30'||today()>'2027-01-06');
const openIkkei=Number(today()<'2027-01-01'||today()>'2027-01-06');
const openHamac=Number(today()<'2026-12-25'||today()>'2027-01-06');
const openTerrsa=Number(today()<'2026-12-28'||today()>'2027-01-04');
const stopOike=Number(today()>='2027-01-05'&&today()<='2027-01-09');
const closedBetween=(from,through)=>Number(today()>=from&&today()<=through);
const stopTen=closedBetween('2027-01-01','2027-01-02');
const stopManpuku=closedBetween('2026-12-31','2027-01-04');
const stopKatsuya=closedBetween('2026-12-31','2027-01-02');
const stopToyouke=closedBetween('2026-12-31','2027-01-03');
const stopRokka=closedBetween('2026-12-29','2027-01-06');
const stopDiner=closedBetween('2026-12-29','2026-12-31');
const stopTokura=closedBetween('2026-12-30','2027-01-03');
const stopTorisei=closedBetween('2026-12-31','2027-01-04');
const stopPronto=closedBetween('2027-01-01','2027-01-02');
const stopGusto=closedBetween('2026-12-29','2027-01-03');
const newYearDay=closedBetween('2027-01-01','2027-01-01');
const marugame500=3*stopTen+newYearDay;
const stopMenbo=closedBetween('2026-12-31','2027-01-01');
const stopJames=closedBetween('2026-12-30','2027-01-04');
const stopYosaku=closedBetween('2026-12-31','2027-01-04');
const stopOrtus=closedBetween('2026-12-26','2027-01-06');
const stopCoco=closedBetween('2026-12-28','2027-01-04');
const winter800=stopCoco+stopYosaku+marugame500+2*stopTen+stopToyouke+2*stopKatsuya+stopManpuku+2*newYearDay;
const stopShinpachi=closedBetween('2026-12-30','2027-01-02');
const stopTakei=closedBetween('2026-12-31','2027-01-02');
const winter1000=winter800+stopShinpachi+stopTakei+stopToyouke+stopTorisei+stopRokka+stopManpuku+2*stopGusto;
const stopKinta=closedBetween('2026-12-27','2027-01-03');
const stopTajima=closedBetween('2027-01-01','2027-01-03');
const winterTotal=closedBetween('2026-12-26','2027-01-02')+winter1000+stopDiner+stopTokura+stopKinta+2*stopTajima;
const stopZoo=Number(today()>='2026-12-28'&&today()<='2027-01-01');
const stopPia=Number(today()>='2026-12-29'&&today()<='2027-01-04');
const stopKamo=(today()>='2026-12-28'&&today()<='2027-01-04')||today()==='2027-01-13';
const stopChojiro=Number(today()>='2026-12-26'&&today()<='2027-01-03');
const stopEminence=today()>='2026-12-31'&&today()<='2027-01-05';
const stopOsando=Number((today()>='2026-12-30'&&today()<='2027-01-04')||today()>'2027-01-09');
const openSatoDaigo=Number(today()<'2026-12-28'||today()>'2027-01-05');
const openRon=Number(today()<'2026-12-31'||today()>'2027-01-04');
const closedHyakumanben=Number(today()>='2026-12-29');
const openElfa=Number(today()<'2026-12-29'||today()>'2027-01-03');
const all=places.map(p=>({...p,...prices[p.id]}));
const newIds=new Set([...shops134,...shops135].map(p=>p.id));
const recent=all.filter(p=>newIds.has(p.id));
const newBaselineIds=new Set([...newIds,...shops136.map(p=>p.id),...shops137.map(p=>p.id),...shops138.map(p=>p.id),...shops139.map(p=>p.id),...shops140.map(p=>p.id),...shops141.map(p=>p.id),...shops142.map(p=>p.id),...shops143.map(p=>p.id),...shops144.map(p=>p.id),...shops145.map(p=>p.id),...shops146.map(p=>p.id),...shops147.map(p=>p.id),...shops148.map(p=>p.id),...shops149.map(p=>p.id),...shops150.map(p=>p.id),...shops151.map(p=>p.id),...shops152.map(p=>p.id),...shops153.map(p=>p.id),...shops154.map(p=>p.id),...shops155.map(p=>p.id),...shops156.map(p=>p.id),...shops157.map(p=>p.id),...shops158.map(p=>p.id),...shops159.map(p=>p.id),...shops160.map(p=>p.id),...shops161.map(p=>p.id),...shops162.map(p=>p.id),...shops163.map(p=>p.id),...shops164.map(p=>p.id),...shops165.map(p=>p.id),...shops166.map(p=>p.id),...shops167.map(p=>p.id),...shops168.map(p=>p.id),...shops169.map(p=>p.id),...shops170.map(p=>p.id),...shops171.map(p=>p.id),...shops172.map(p=>p.id),...shops173.map(p=>p.id),...shops174.map(p=>p.id),...shops175.map(p=>p.id),...shops176.map(p=>p.id),...shops177.map(p=>p.id),...shops178.map(p=>p.id),...shops179.map(p=>p.id),...shops180.map(p=>p.id),...shops181.map(p=>p.id),...shops182.map(p=>p.id),...shops183.map(p=>p.id),...shops184.map(p=>p.id),...shops185.map(p=>p.id),...shops186.map(p=>p.id),...shops187.map(p=>p.id),...shops188.map(p=>p.id),...shops189.map(p=>p.id),...shops190.map(p=>p.id),...shops191.map(p=>p.id),...shops192.map(p=>p.id),...shops193.map(p=>p.id),...shops194.map(p=>p.id),...shops195.map(p=>p.id),...shops196.map(p=>p.id),...shops197.map(p=>p.id),...shops198.map(p=>p.id),...shops199.map(p=>p.id),...shops200.map(p=>p.id),...shops201.map(p=>p.id),...shops202.map(p=>p.id),...shops203.map(p=>p.id),...shops204.map(p=>p.id),...shops205.map(p=>p.id),...shops206.map(p=>p.id),...shops207.map(p=>p.id),...shops208.map(p=>p.id),...shops209.map(p=>p.id),...shops210.map(p=>p.id),...shops211.map(p=>p.id),...shops212.map(p=>p.id),...shops213.map(p=>p.id),...shops214.map(p=>p.id),...shops215.map(p=>p.id),...shops216.map(p=>p.id),...shops217.map(p=>p.id),...shops218.map(p=>p.id),...shops219.map(p=>p.id),...shops220.map(p=>p.id),...shops221.map(p=>p.id),...shops222.map(p=>p.id),...shops223.map(p=>p.id),...shops224.map(p=>p.id),...shops225.map(p=>p.id),...shops226.map(p=>p.id),...shops227.map(p=>p.id),...shops228.map(p=>p.id)]);
const find=f=>all.filter(p=>matches(p,{scope:'all',...f},'kawara'));
const shop=id=>all.find(p=>p.id==='food-'+id);
test('年末年始の店舗休業は期間中だけ食事代の合計から除く',()=>{
  for(const [id,from,through] of [
    ['briant','2026-12-26','2027-01-02'],
    ['coco-kokocafe-fushimi','2026-12-28','2027-01-04'],
    ['menbo-shijo','2026-12-31','2027-01-01'],
    ['yosaku-fujinomori','2026-12-31','2027-01-04'],
    ['shinpachi-karasuma','2026-12-30','2027-01-02'],
    ['takei-rakusaiguchi','2026-12-31','2027-01-02'],
    ['ramen-ten-higashino','2027-01-01','2027-01-02'],
    ['torisei-fushimi','2026-12-31','2027-01-04'],
    ['pronto-karasuma-jeugia','2027-01-01','2027-01-02'],
    ['58diner-okazaki','2026-12-29','2026-12-31'],
    ['tokura-katsura','2026-12-30','2027-01-03'],
    ['manpuku-uzumasa','2026-12-31','2027-01-04'],
    ['katsuya-shinhorikawa','2026-12-31','2027-01-02'],
    ['toyouke-kitano','2026-12-31','2027-01-03'],
    ['rokka-higashiyama','2026-12-29','2027-01-06']
  ]){
    const p=shop(id);
    assert.equal(p.closure.from,from,id);
    assert.equal(p.closure.through,through,id);
    assert.match(unavailable(p,from+'T12:00'),/休業/,id);
    assert.match(unavailable(p,through+'T12:00'),/休業/,id);
    assert.equal(mealPrice(p),id==='menbo-shijo'||closedBetween(from,through)?null:p.items[0].regular,id);
  }
  assert.deepEqual(shop('toyouke-kitano').items[0].service,[{days:[0,1,2,3,6],opens:660,closes:840}]);
});

test('第6便は平日限定、店ごとの注文時間、休園日と掲載価格の不一致を区別する',()=>{
  const at=(id,mealDay,mealTime,date='2027-01-18')=>unavailable({...shop(id),plan:{mealDay,mealTime}},date+'T12:00');
  for(const [id,day,start,end] of [
    ['gen-kawaramaru',6,'10:30','17:00'],['sakura-kitaoji',1,'11:00','16:30'],
    ['ronshan-umezudancho',1,'11:30','14:30'],['inakatei-shokokuji',5,'11:30','15:30'],
    ['chobochobo-kujo',2,'11:30','14:00'],['chobochobo-kujo',4,'17:30','22:00'],
    ['tokumasa-yamashina',2,'17:30','20:30'],['donguri-yamashina',6,'17:00','23:30'],
    ['lastdrop-nishijin',1,'11:30','15:00'],['sora-scone-takano',5,'11:00','14:00'],
    ['maguro-garage-fushimi',3,'11:00','14:30']
  ]){
    assert.equal(at(id,day,start),'',id);
    assert.match(at(id,day,end),/時間外/,id);
  }
  for(const key of ['sakura-kitaoji','ronshan-umezudancho']){
    for(const day of [0,6])assert.match(at(key,day,'12:00'),/時間外/);
  }
  assert.equal(shop('maguro-garage-fushimi').items[0].regular,1200);
  assert.match(at('maguro-garage-fushimi',1,'12:00'),/要確認/);
  assert.match(at('chobochobo-kujo',1,'18:00'),/要確認/);
  assert.match(at('slowjet-okazaki-zoo',5,'11:00','2027-01-01'),/休業/);
  assert.equal(at('slowjet-okazaki-zoo',6,'11:00','2027-01-02'),'');
  assert.match(at('slowjet-okazaki-zoo',1,'11:00','2027-01-04'),/時間外/);
  assert.match(shop('pronto-karasuma-jeugia').priceCaption,/取扱要確認/);
  assert.match(shop('katsuya-shinhorikawa').priceSource,/identifier=gm/);
  assert.match(at('tokidokiyasumi-omiyatadiri',1,'12:00'),/未確認/);
  for(const key of ['tsurumusha-sai','ranoumi-imadegawa','fukafukaya-fujinomori','takonari-tokiwa']){
    assert.ok(shop(key).priceEstimate,key);
    assert.match(shop(key).priceCaption,/店頭要確認/);
  }
});

test('公式の朝食と休止期間を、通常の食事代や終日営業と区別する',()=>{
  const at=(key,mealDay,mealTime,date='2027-01-18')=>unavailable({...shop(key),plan:{mealDay,mealTime}},date+'T12:00');
  for(const [key,day,from,to] of [
    ['kononeki-shichiku',1,'09:30','11:00'],['sheltering-katsura',1,'08:00','10:00'],
    ['miyakoyasai-kamo-karasuma',1,'07:00','08:30'],['tonryu-kitashirakawa',1,'11:30','14:30'],
    ['fukusenrou-kitashirakawa',1,'18:00','21:30'],['ponzuji-fukakusa',1,'18:00','21:00']
  ]){
    assert.equal(at(key,day,from),'',key);
    assert.match(at(key,day,to),/時間外/,key);
  }
  assert.equal(mealPrice(shop('tonryu-kitashirakawa')),1000);
  assert.equal(mealPrice(selectMeal(shop('tonryu-kitashirakawa'),'chuka')),1000);
  assert.match(at('tonryu-kitashirakawa',2,'12:00'),/時間外/);
  assert.match(at('kononeki-shichiku',5,'10:00'),/時間外/);
  assert.match(at('sheltering-katsura',2,'09:00'),/時間外/);
  for(const d of ['2026-12-28','2026-12-29','2026-12-31','2027-01-04'])
    assert.match(at('miyakoyasai-kamo-karasuma',1,'08:00',d),/850円.*朝食休止/);
  assert.match(at('miyakoyasai-kamo-karasuma',3,'08:00','2027-01-13'),/休業/);
  assert.equal(at('miyakoyasai-kamo-karasuma',2,'08:00','2027-01-05'),'');
  assert.match(at('pia-hitomachi',1,'12:00','2027-01-04'),/休業/);
  assert.match(at('pia-hitomachi',1,'15:00'),/時間外/);
  assert.match(shop('pia-hitomachi').priceCaption,/税込要確認/);
  assert.match(at('yayoiken-karasuma-oike',5,'12:00','2027-01-08'),/休業/);
  assert.equal(at('yayoiken-karasuma-oike',0,'12:00','2027-01-10'),'');
  assert.match(at('annapurna-fukakusa',2,'12:00'),/週により/);
  assert.match(at('annapurna-fukakusa',1,'14:30'),/時間外/);
  assert.match(at('nakatani-ichijoji',3,'11:00'),/時間外/);
  assert.equal(at('nakatani-ichijoji',1,'10:00'),'');
});
test('平日昼の一時休止と店全体の臨時休業を分け、特定日後は元の注文時間に戻す',()=>{
  for(const [id,start,end,first,opens,closes] of [
    ['sato-oishibashi','2026-12-28','2027-01-05','2027-01-06','10:00','15:00'],
    ['sato-hirano','2026-12-28','2027-01-05','2027-01-06','11:00','15:00'],
    ['chojiro-nishikyogoku','2026-12-26','2027-01-03','2027-01-04','11:00','14:30'],
    ['osando-tokiwa','2026-12-30','2027-01-04','2027-01-05','11:00','14:00'],
  ]){
    const p=shop(id);
    assert.equal(p.closure,undefined);
    for(const date of [start,end])assert.match(unavailable(p,date+'T12:00'),/休止/);
    const at=mealTime=>unavailable({...p,plan:{mealDay:'1',mealTime}},first+'T12:00');
    assert.equal(at(opens),'');
    assert.match(at(closes),/時間外/);
  }
});
test('深夜料金の時間帯に通常額で絞り込み・比較しない。持ち帰り専用の例に転用しない',()=>{
  for(const [key,value] of [['nakau-daigo-ono',480],['sukiya-enmachi',480],['matsuya-katsura',480],
    ['matsunoya-katsuragawa',690],['coco-kita',646]]){
    const p=shop(key);
    for(const [mealTime,expected] of [['',value],['04:59',null],['05:00',key==='coco-kita'||key==='matsunoya-katsuragawa'?null:value],['12:00',value],['21:59',value],['22:00',null]]){
      const planned={...p,plan:{mealTime}};
      assert.equal(mealPrice(planned),expected,key+mealTime);
      assert.equal(budgetPrice(planned,true),expected,key+mealTime);
    }
    assert.match(p.conditions,/深夜料金/);
  }
  assert.equal(mealPrice({...shop('nakau-shijo-mibu'),plan:{mealTime:'06:59'}}),null);
  assert.match(shop('nakau-daigo-ono').conditions,/モバイルオーダーは加算なし/);
  assert.equal(shop('nakau-kita').standardPriceWindow,undefined);
  assert.equal(budgetPrice({...shop('matsuya-hyaku'),plan:{mealTime:'22:00'}},true),null);
  const closed=shop('sukiya-hyakumanben');
  assert.match(unavailable(closed,'2026-12-29T12:00'),/臨時休業/);
  assert.equal(closed.closure.source,'https://maps.sukiya.jp/jp/detail/316.html');
  assert.match(unavailable(closed,'2027-01-06T12:00'),/2026-12-29.*再開は要確認/);
  const bento=shop('osando-tokiwa');
  assert.equal(unavailable(bento,'2027-01-09T12:00'),'');
  assert.match(unavailable(bento,'2027-01-10T12:00'),/掲載期間終了/);
});
test('食事台帳の同住所・同座標は別店舗を確認した施設だけ',()=>{
  const meals=all.filter(p=>p.category==='食事');
  const duplicates=key=>Object.values(Object.groupBy(meals,key))
    .filter(group=>group.length>1).map(group=>group.map(p=>p.id).sort());
  const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'');
  assert.deepEqual(duplicates(p=>p.id),[]);
  assert.deepEqual(duplicates(p=>norm(p.name)),[]);
  assert.deepEqual(duplicates(p=>norm(p.address).replace(/^京都府/,'').replace(/^京都市/,'').replace(/[‐−－―]/g,'-')).filter(ids=>ids.join('|')!=='food-gattsu-momoyama|food-sancho-fushimi'),[['food-hana-nijo','food-kairashi-bivi','food-katsurai-bivi','food-odu-bivi-nijo','food-takabashi-bivi-nijo','food-takamatsu-bivi-nijo'],['food-ogiso','food-otoya'],
    // Distinct storefronts disclosed by Hotto Motto and the 2026 shop report for Okuda, same street number.
    ['food-hotto-tanaka-satonomai','food-okuda'],/* AEON official store listings confirm distinct tenants at facility addresses. */ ['food-100hours-curry-kitaoji','food-freshness-kitaoji','food-marugame-aeon-kitaoji','food-ringerhut-kitaoji','food-sakura-kitaoji'],['food-marugame-aeon-gojo','food-saizeriya-aeon-gojo'],/* Two independently listed shops at the same official street number in Kashihara. */ ['food-hotto-katsurakashinara','food-mos-katsura-mozume'],['food-hilite-kinugasa','food-taj-hirano'],/* Distinct shop websites, phones and pins (36 m apart) at the same Shimohoritsume street number. */ ['food-family-curry-shichijo','food-ilzaccaya-shichijo'],['food-marugame-kyoto-family','food-ringer-kyoto-family'],['food-gusto-avanti','food-oraga-avanti','food-ryoshi-goya-avanti'],/* Distinct Porta basement venues confirmed by individual operator pages and pins. */ ['food-coco-kamitobaguchi','food-udon-ikkyu-kamitobaguchi'],['food-dashichazuke-en-porta','food-tagoto-porta'],/* Two distinct 2F Miyako vendors, not duplicate storefronts. */ ['food-kyonomura-porta','food-saikiya-porta'],/* Distinct 3F Paseo tenants, confirmed on the official floor listing and operator pages. */ ['food-kineya-paseo-daigo','food-shiroku-daigo']]);
  const shared=[['food-ars','food-veritas']];
  const facilities=[/* Distinct 3F Aeon Mall Kyoto Gojo tenants, same facility point. */ ['food-bamiyan-aeon-gojo','food-saizeriya-aeon-gojo'],/* Official Rakuseinu floor map confirms separate vendors; shared facility point. */ ['food-kurashima-rakusai','food-mcd-rakusai-newtown'],['food-gindaco-kitaoji','food-itatoma-kitaoji','food-komeda-kitaoji','food-marugame-aeon-kitaoji'],['food-kfc-aeon-nagitsuji','food-origin-nagitsuji','food-saizeriya-aeon-nagitsuji','food-yoshinoya-aeon-nagitsuji'],['food-fugetsu-racto-yamashina','food-hollys-racto-yamashina','food-katsuya-racto-yamashina','food-mcd-racto-yamashina'],['food-coffeekan-momo','food-kfc-momo','food-kinasa-momo','food-mcd-momo','food-saintmarc-momo','food-seijuro-momo','food-seisyuan-momo']];
  assert.deepEqual(duplicates(p=>[p.lat,p.lng].join(',')).sort(),[...shared,['food-maru-rakuhoku','food-meat-hiro-rakuhoku'],['food-gyukaku-gojo','food-marugame-aeon-gojo','food-mos-aeon-gojo','food-origin-aeon-gojo'],["food-jinrai-aeon-kyoto","food-kfc-aeon-kyotomall","food-kobara-aeon-kyoto","food-mcd-aeon-kyotomall","food-richouen-aeon-kyoto","food-ringer-aeon-kyoto","food-subway-aeon-kyoto","food-tetsu-aeon-kyoto","food-yinke-aeon-kyoto"],['food-aburasobada-katsuragawa','food-agetenmaru-katsuragawa','food-gindaco-aeon-katsuragawa','food-ginshariya-aeon-katsuragawa','food-kairiki-aeon-katsuragawa','food-karatamaya-aeon-katsuragawa','food-kfc-aeon-katsuragawa','food-kurashiki-katsuragawa','food-marugame-aeon-katsuragawa','food-mcd-aeon-katsuragawa','food-mos-aeon-katsuragawa','food-motonokura-aeon-katsuragawa','food-parmenara-aeon-katsuragawa','food-sugakiya-aeon-katsuragawa','food-tonichi-aeon-katsuragawa'],['food-himawari-kyoto-west','food-marugame-kyoto-family','food-origin-kyoto-family','food-ringer-kyoto-family','food-tenkaippin-kyoto-family'],['food-gyukaku-aeon-rakunan','food-hanamaru-aeon-rakunan','food-kamukura-rakunan','food-kfc-aeon-rakunan','food-ringer-aeon-rakunan','food-saintmarc-rakunan','food-zetteria-rakunan'],...facilities].sort());
  assert.deepEqual(duplicates(p=>p.osmId||p.id),shared);
  assert.deepEqual(meals.filter(p=>!p.osmId).map(p=>p.id).sort(),
    ['food-coco-ichijoji','food-coco-kita','food-coco-shimogamo','food-dorf','food-earth-kita','food-fucho','food-fujiyoshi-kitashirakawa','food-gonta-shishigatani','food-gonzo','food-kanbaikan','food-karky','food-katsukura-ginkakuji','food-kitchen-nakao','food-kutsurogi','food-kyoya','food-meien','food-minagawa-kitashirakawa','food-nakanaka-ichijoji','food-purukogi','food-roku','food-sansan-jodoji','food-seikatei','ortus','saiz-hyaku','saiz-kawa','saiz-kita','saiz-shijo',...shops23.map(p=>p.id),...shops24.map(p=>p.id),...shops25.map(p=>p.id),...shops26.map(p=>p.id),...shops27.map(p=>p.id),...shops28.map(p=>p.id),...shops29.map(p=>p.id),...shops30.map(p=>p.id),...shops31.map(p=>p.id),...shops32.map(p=>p.id),...shops33.map(p=>p.id),...shops34.map(p=>p.id),...shops35.map(p=>p.id),...shops36.map(p=>p.id),...shops37.map(p=>p.id),...shops38.map(p=>p.id),...shops39.map(p=>p.id),...shops40.map(p=>p.id),...shops41.map(p=>p.id),...shops42.map(p=>p.id),...shops43.map(p=>p.id),...shops44.map(p=>p.id),...shops45.map(p=>p.id),...shops46.map(p=>p.id),...shops47.map(p=>p.id),...shops48.map(p=>p.id),...shops49.map(p=>p.id),...shops50.map(p=>p.id),...shops51.map(p=>p.id),...shops52.map(p=>p.id),...shops53.map(p=>p.id),...shops54.map(p=>p.id),...shops55.map(p=>p.id),...shops56.map(p=>p.id),...shops57.map(p=>p.id),...shops58.map(p=>p.id),...shops59.map(p=>p.id),...shops60.map(p=>p.id),...shops61.map(p=>p.id),...shops62.map(p=>p.id),...shops63.map(p=>p.id),...shops64.map(p=>p.id),...shops65.map(p=>p.id),...shops66.map(p=>p.id),...shops67.map(p=>p.id),...shops68.map(p=>p.id),...shops69.map(p=>p.id),...shops70.map(p=>p.id),...shops71.map(p=>p.id),...shops72.map(p=>p.id),...shops73.map(p=>p.id),...shops74.map(p=>p.id),...shops75.map(p=>p.id),...shops76.map(p=>p.id),...shops77.map(p=>p.id),...shops78.map(p=>p.id),...shops79.map(p=>p.id),...shops80.map(p=>p.id),...shops81.map(p=>p.id),...shops82.map(p=>p.id),...shops83.map(p=>p.id),...shops84.map(p=>p.id),...shops85.map(p=>p.id),...shops86.map(p=>p.id),...shops87.map(p=>p.id),...shops88.map(p=>p.id),...shops89.map(p=>p.id),...shops90.map(p=>p.id),...shops91.map(p=>p.id),...shops92.map(p=>p.id),...shops93.map(p=>p.id),...shops94.map(p=>p.id),...shops95.map(p=>p.id),...shops96.map(p=>p.id),...shops97.map(p=>p.id),...shops98.map(p=>p.id),...shops99.map(p=>p.id),...shops100.map(p=>p.id),...shops101.map(p=>p.id),...shops102.map(p=>p.id),...shops103.map(p=>p.id),...shops104.map(p=>p.id),...shops105.map(p=>p.id),...shops106.map(p=>p.id),...shops107.map(p=>p.id),...shops108.map(p=>p.id),...shops109.map(p=>p.id),...shops110.map(p=>p.id),...shops111.map(p=>p.id),...shops112.map(p=>p.id),...shops113.map(p=>p.id),...shops114.map(p=>p.id),...shops115.map(p=>p.id),...shops116.map(p=>p.id),...shops117.map(p=>p.id),...shops118.map(p=>p.id),...shops119.map(p=>p.id),...shops120.map(p=>p.id),...shops121.map(p=>p.id),...shops122.map(p=>p.id),...shops123.map(p=>p.id),...shops124.map(p=>p.id),...shops125.map(p=>p.id),...shops126.map(p=>p.id),...shops127.map(p=>p.id),...shops128.map(p=>p.id),...shops129.map(p=>p.id),...shops130.map(p=>p.id),...shops131.map(p=>p.id),...shops132.map(p=>p.id),...shops133.map(p=>p.id),...shops134.map(p=>p.id),...shops135.map(p=>p.id),...shops136.map(p=>p.id),...shops137.map(p=>p.id),...shops138.map(p=>p.id),...shops139.map(p=>p.id),...shops140.map(p=>p.id),...shops141.map(p=>p.id),...shops142.map(p=>p.id),...shops143.map(p=>p.id),...shops144.map(p=>p.id),...shops145.map(p=>p.id),...shops146.map(p=>p.id),...shops147.map(p=>p.id),...shops148.map(p=>p.id),...shops149.map(p=>p.id),...shops150.map(p=>p.id),...shops151.map(p=>p.id),...shops152.map(p=>p.id),...shops153.map(p=>p.id),...shops154.map(p=>p.id),...shops155.map(p=>p.id),...shops156.map(p=>p.id),...shops157.map(p=>p.id),...shops158.map(p=>p.id),...shops159.map(p=>p.id),...shops160.map(p=>p.id),...shops161.map(p=>p.id),...shops162.map(p=>p.id),...shops163.map(p=>p.id),...shops164.map(p=>p.id),...shops165.map(p=>p.id),...shops166.map(p=>p.id),...shops167.map(p=>p.id),...shops168.map(p=>p.id),...shops169.map(p=>p.id),...shops170.map(p=>p.id),...shops171.map(p=>p.id),...shops172.map(p=>p.id),...shops173.map(p=>p.id),...shops174.map(p=>p.id),...shops175.map(p=>p.id),...shops176.map(p=>p.id),...shops177.map(p=>p.id),...shops178.map(p=>p.id),...shops179.map(p=>p.id),...shops180.map(p=>p.id),...shops181.map(p=>p.id),...shops182.map(p=>p.id),...shops183.map(p=>p.id),...shops184.map(p=>p.id),...shops185.map(p=>p.id),...shops186.map(p=>p.id),...shops187.map(p=>p.id),...shops188.map(p=>p.id),...shops189.map(p=>p.id),...shops190.map(p=>p.id),...shops191.map(p=>p.id),...shops192.map(p=>p.id),...shops193.map(p=>p.id),...shops194.map(p=>p.id),...shops195.map(p=>p.id),...shops196.map(p=>p.id),...shops197.map(p=>p.id),...shops198.map(p=>p.id),...shops199.map(p=>p.id),...shops200.map(p=>p.id),...shops201.map(p=>p.id),...shops202.map(p=>p.id),...shops203.map(p=>p.id),...shops204.map(p=>p.id),...shops205.map(p=>p.id),...shops206.map(p=>p.id),...shops207.map(p=>p.id),...shops208.map(p=>p.id),...shops209.map(p=>p.id),...shops210.map(p=>p.id),...shops211.map(p=>p.id),...shops212.map(p=>p.id),...shops213.map(p=>p.id),...shops214.map(p=>p.id),...shops215.map(p=>p.id),...shops216.map(p=>p.id),...shops217.map(p=>p.id),...shops218.map(p=>p.id),...shops219.map(p=>p.id),...shops220.map(p=>p.id),...shops221.map(p=>p.id),...shops222.map(p=>p.id),...shops223.map(p=>p.id),...shops224.map(p=>p.id),...shops225.map(p=>p.id),...shops226.map(p=>p.id),...shops227.map(p=>p.id),...shops228.map(p=>p.id)].sort());
});
test('全食事の価格根拠と予算・合計への算入を照合',()=>{
  for(const p of all.filter(p=>p.category==='食事')){
    const sources=[p.reference,p.historical,p.evidence].filter(Boolean);
    assert.ok(sources.length+Number(!!p.meal)<=1,p.id);
    if(p.meal){
      assert.equal(new URL(p.priceSource).protocol,'https:',p.id);
      assert.ok(p.items.length>0,p.id);
      for(const i of p.items.filter(i=>i.regular!=null)){
        assert.ok(Number.isSafeInteger(i.regular)&&i.regular>0,p.id);
        assert.ok(Number.isSafeInteger(i.surcharge)&&i.surcharge>=0,p.id);
      }
      continue;
    }
    for(const source of sources){
      assert.ok(Number.isSafeInteger(source.amount)&&source.amount>0,p.id);
      if(source.kind!=='board'||source.source)assert.equal(new URL(source.source).protocol,'https:',p.id);
    }
    assert.deepEqual([p.price,p.regular,p.surcharge],[null,null,null],p.id);
    assert.equal(mealPrice(p),null,p.id);
    assert.equal(total(p,{round:520}),null,p.id);
    assert.equal(budgetPrice(p),null,p.id);
    assert.equal(budgetPrice(p,true),p.reference&&!p.reference.minimum&&!p.reference.budgetExcluded&&!unavailable(p)?p.reference.amount:null,p.id);
  }
});
test('岡崎・下鴨の店名、住所、アクセス、商品と過去額の扱い',()=>{
  for(const [id,area,osm,amount,date,terms] of [
    ['yamamoto-menzou','east','n5010320834',1100,'2024-03-28',['山元 麺蔵','岡崎南御所町','東山駅１番出口','京カレーうどん']],
    ['kamo-mitarashi','kura','w525380787',750,'2026-02-13',['加茂みたらし茶屋','下鴨松ノ木町','下鴨神社前','みそ雑煮']]
  ]){
    const p=shop(id);
    assert.deepEqual([p.area,p.osmId,p.walk,p.historical.amount,p.historical.asOf],[area,osm,null,amount,date]);
    for(const term of terms){
      const expected=term==='東山駅１番出口'?[p.id,'food-momak-505']:[p.id];
      assert.deepEqual(find({find:term,budget:'unknown'}).map(s=>s.id),expected,term);
      for(const budget of ['500to800','800','1000','1500']){
        const ids=find({find:term,budget,includeReference:true}).map(s=>s.id);
        assert.deepEqual(ids,term==='岡崎南御所町'&&Number(budget)>=1000?['food-gontaro-okazaki']:['下鴨松ノ木町','下鴨神社前'].includes(term)&&Number(budget)>=1000?['food-deli-shimogamo',...(term==='下鴨松ノ木町'&&Number(budget)>=1100?['food-shimogamo-tantan-ipponmatsu']:[]),...(term==='下鴨松ノ木町'?['food-hunaudieres-shimogamo']:[])]:[],term);
      }
    }
  }
});
test('持ち帰りの容器代・深夜加算・曜日別受取枠と松ヶ崎の徒歩予算',()=>{
  const cost=(id,mealDay,mealTime)=>mealPrice(matchingMeal(shop(id),{mealDay,mealTime}));
  for(const id of ['nakau-kita','nakau-kyoto']){
    assert.deepEqual(['04:59','05:00','21:59','22:00'].map(t=>cost(id,1,t)),[null,480,480,null]);
  }
  assert.equal(cost('ohsho-sanjo',0,'21:30'),null);
  assert.equal(cost('ohsho-sanjo',1,'21:30'),636);
  assert.equal(cost('ohsho-sai',5,'22:30'),636);
  assert.equal(cost('ohsho-sai',4,'22:30'),null);
  assert.equal(find({find:'大盛炒飯',budget:'800'}).length,0);
  assert.equal(find({find:'大盛炒飯',budget:'809'}).length,3);
  assert.equal(total(shop('kura-kitayama'),fareChoices('matsu')[0]),625);
  assert.equal(cost('gonbe',4,'12:00'),null);
  assert.equal(cost('motokame',5,'15:00'),null);
});
test('注文時間は開始を含み終了を含まない。時刻なしは限定表示、時間外は総額なし',()=>{
  for(const [id,before,start,last,end] of [
    ['shin-kita','07:29','07:30','10:59','11:00'],['shin-oike','07:29','07:30','10:59','11:00'],
    ['tanaka','11:29','11:30','13:59','14:00']]){
    const p=shop(id);
    assert.match(priceInfo(matchingMeal(p,{})).label,/時間限定/);
    for(const i of p.items)for(const mealTime of [before,start,last,end,'','25:00']){
      const f={mealTime,find:i.unit,budget:'2000',scope:'all',mealDay:'0'};
      const ok=[start,last,''].includes(mealTime);
      assert.equal(matches(p,f),ok);
      assert.equal(total(matchingMeal(p,f),{round:420}),ok?i.regular+420:null);
    }
  }
  const p=shop('shin-kita');
  const mixed={...p,items:[{...p.items[0],service:[{days:[1],opens:450,closes:660}]},
    {key:'all',unit:'通常',regular:800,surcharge:0}]};
  for(const [mealDay,mealTime,expected] of [['1','09:00',750],['0','09:00',800],['1','11:00',800]])
    assert.equal(mealPrice(matchingMeal(mixed,{mealDay,mealTime,budget:'800'})),expected);
  assert.equal(find({find:'得弁',mealTime:'18:00',budget:'800'}).length,2);
});
test('京大の所属と組合員価格を独立して判定',()=>{
  const p=shop('ku-650113');
  for(const affiliation of ['','visitor','kyoto'])for(const audience of ['','student','kyotoCoop']){
    for(const mealTime of ['10:59','11:00','11:29','11:30','12:59','13:00','13:59','14:00']){
      const f={mealDay:'6',mealTime,affiliation,audience,budget:'800',scope:'all'};
      const ok=audience==='kyotoCoop'&&mealTime>='11:00'&&mealTime<'14:00'&&
        (affiliation==='kyoto'||mealTime<'11:30'||mealTime>='13:00');
      assert.equal(matches(p,f),ok);
      assert.equal(total(matchingMeal(p,f),{round:0}),ok?616:null);
    }
  }
  assert.equal(find({mealDay:'0',audience:'kyotoCoop',genre:'学食',budget:'800'}).length,0);
  const q=shop('asahi-shijo');
  assert.match(priceInfo(matchingMeal(q,{audience:'student'})).label,/条件付き試算/);
  assert.equal(mealPrice(matchingMeal(q,{})),780);
});
test('食事の資格の相互排他、予算境界、組合員の別商品と往復額',()=>{
  for(const audience of [undefined,'student','kyotoCoop','other']){
    const member=audience==='kyotoCoop',student=audience==='student';
    const f={audience,budget:'550',find:'油そば'};
    assert.equal(find(f).length,member?1:0);
    assert.equal(find({...f,budget:'549'}).length,0);
    const campusMeals=find({audience,genre:'学食',budget:'800'});
    assert.ok(campusMeals.some(p=>p.id==='food-cafe-taro-kufs')); // Kyoto Gaidai's cafe also serves visitors.
    assert.equal(campusMeals.filter(p=>p.id!=='food-cafe-taro-kufs').length,member?4:0);
    const ramen={audience,find:'学割ラーメン',budget:'830'};
    assert.equal(find(ramen).length,student?2:0);
    assert.equal(find({...ramen,budget:'829'}).length,0);
    const shop=id=>all.find(p=>p.id==='food-'+id);
    assert.equal(total(matchingMeal(shop('ku-650113'),f),{round:520}),member?1070:null);
    assert.equal(total(matchingMeal(shop('asahi-shijo'),ramen),{round:520}),student?1350:null);
    assert.equal(total(matchingMeal(shop('halina'),f),{round:0}),null);
  }
});
test('店舗の一食価格だけで上限を判定し、参考・条件付き価格を除外',()=>{
  const baseline=f=>find(f).filter(p=>!newBaselineIds.has(p.id));
  assert.equal(find({}).length,1500);
  assert.deepEqual(baseline({budget:'500'}).map(p=>p.id),['food-nakau-kita','food-nakau-kyoto','food-marugame-kyoto',...(stopTen?[]:['food-maru-city']),'food-hotto-sai','food-hotto-nana','food-marugame-aeon-gojo','food-nakau-nishikyogoku','food-nomidokoro-ai','food-nakau-ryudai-fukakusa','food-mos-kitayama','food-kamadoya-rakuhoku','food-nakau-katabira','food-kyoto-korokke-yoshida','food-genkiya-sanjo','food-nakau-jr-nijo','food-nakau-nijojo','food-kamadoya-shugakuin','food-kamadoya-kamo-kitayama','food-kamadoya-fujinomori','food-sukesan-katsura','food-hotto-katsurakashinara','food-kfc-nishikyogoku','food-hotto-kanshuji','food-nakau-daigo-ono','food-kamadoya-fukakusa','food-yoshinoya-takedakubo','food-sukiya-ryudai','food-yoshinoya-aeon-nagitsuji','food-kamadoya-katsurakaido','food-menza-tambabashi','food-kirakira-lighthouse','food-nakau-katsuraeast','food-matsuya-katsura','food-sugakiya-aeon-katsuragawa','food-marugame-aeon-katsuragawa','food-mcd-aeon-katsuragawa','food-yoshinoya-kuze171','food-nakau-kuzebashidori','food-nakau-enmachi','food-sukiya-enmachi','food-matsuya-onmaeoike','food-nakau-yamashinasanjo','food-roman-racto-yamashina','food-menya-jryamashina','food-asahi-bento-yamashina','food-kazato-tofukuji','food-sukiya-oshikoji','food-matsuya-shijo-omiya','food-nakanoya-ryoanji','food-lighthouse-wakuwaku-suzaku',...(stopTen?[]:['food-marugame-fushimi-shimotoba']),...(stopTen?[]:['food-marugame-kyotohigashi']),'food-marugame-aeon-kitaoji','food-kfc-sagano','food-yoshinoya-kyotokujo','food-matsuya-toji','food-mos-toji','food-mcd-rakusai-newtown','food-matuchan-mukaijima','food-yoshinoya-rakusainakayama','food-mcd-yokoji','food-yoshinoya-yamashina-route1','food-sukiya-yamashina-nishino','food-lily-demachi','food-bikaen-momo','food-gokyo-nishijin',...(newYearDay?[]:['food-marugame-kyoto-family']),'food-torico-hanazono','food-nakau-kawaramachi-maruta','food-sukiya-karasuma-maruta','food-yoshinoya-fushimi-minami','food-yoshinoya-daigo-soto','food-yoshinoya-kyoto-hachijo',...(closedHyakumanben?[]:['food-sukiya-hyakumanben']),'food-yoshizo-avanti','food-deli-tamago-kpu','food-petit-chambord-shugakuin','food-nakau-shichijo-shinmachi']);
  assert.equal(baseline({budget:'800'}).length,349-winter800-stopPia-stopZoo-stopOsando-closedHyakumanben-Number(today()>='2026-12-28')+openRon+openKoeto+openHamac+openFucho+openSoba);
  assert.equal(baseline({budget:'1000'}).length,699-winter1000-stopOike-stopPia-stopZoo-stopOsando-3*stopChojiro-2*(1-openSatoDaigo)-closedHyakumanben-Number(today()>='2026-12-28')+2*openRon+openSatoDaigo+openTerrsa+openKendo+openOnn+openKoeto+openIkkei+openHamac+openFucho+openSoba);
  assert.equal(baseline({budget:'unknown'}).length,108+openElfa-stopMenbo-newYearDay-stopOrtus);
  assert.equal(baseline({budget:'800',genre:'弁当'}).length,68-stopOsando-stopManpuku-stopToyouke);
  assert.equal(baseline({budget:'500',genre:'丼'}).length,34-closedHyakumanben);
  assert.equal(baseline({genre:'食べ放題',budget:'1000'}).length,0);
  for(const p of baseline({}).filter(p=>p.reference||p.historical)){
    assert.equal(mealPrice(p),null);
    assert.equal(total(p,{round:0}),null);
  }
});
test('特典・配布期間・利用期間と駅別の検索',()=>{
  const baseline=f=>find(f).filter(p=>!newBaselineIds.has(p.id));
  assert.equal(baseline({perk:'おかわり'}).length,5);
  assert.equal(baseline({perk:'大盛無料'}).length,9);
  assert.equal(baseline({perk:'student',genre:'うどん'}).length,0);
  assert.equal(baseline({find:'松 屋'}).length,9); // Exact shop address also contains 松屋町.
  assert.ok(baseline({find:'松 屋'}).some(p=>p.id==='food-at-ease-nijo-takakura'&&p.address.includes('松屋町')));
  assert.ok(baseline({find:'松 屋'}).some(p=>p.id==='food-machikadoya-gojo'&&p.address.includes('松屋町')));
  assert.equal(baseline({genre:'学食'}).length,10);
  assert.equal(baseline({find:'百万遍',perk:'おかわり'}).length,1);
  assert.deepEqual(all.filter(p=>matches(p,{genre:'弁当'},'kawara')).map(p=>p.id),['food-star-deli-nishiki','food-onimaru-takashimaya','food-sushiro-kawaramachi-takoyakushi','food-kura-plus-teramachi']);
  const card=prices['food-kairiki-nijo'],vera=prices['food-vera'];
  assert.deepEqual(benefits(card,'2027-03-31'),['学割','大盛無料']);
  assert.deepEqual(benefits(card,'2027-04-01'),['大盛無料']);
  assert.equal(card.validUntil,undefined);
  assert.deepEqual(benefits(vera,'2026-12-07'),['大学限定']);
  assert.deepEqual(benefits(vera,'2026-12-25'),[]);
});
test('期間外でも白飯の増量は有効。ざるの価格はかけ・ぶっかけから流用しない',()=>{
  assert.deepEqual(benefits(shop('kairiki-kita'),'2026-09-30'),['大盛無料']);
  const p=shop('ogiso');
  for(const f of [{find:'ざる'},{perk:'大盛無料'}]){
    const s=matchingMeal(p,f);
    assert.equal(s.selected,'zaru');
    assert.equal(priceInfo(s).kind,'unknown');
    assert.equal(total(s,{round:520}),null);
    assert.equal(matches(p,{...f,scope:'all',budget:'800',includeReference:true}),false);
  }
  assert.equal(total(matchingMeal(p,{find:'かけそば'}),{round:520}),1200);
});
test('500〜800円の実額と注文締切。店数、商品数、800円以下の店舗数を別に確認',()=>{
  const baseline=f=>find(f).filter(p=>!newBaselineIds.has(p.id));
  const items=baseline({}).flatMap(p=>p.items||[]).filter(i=>i.regular!=null);
  assert.equal(items.length,988);
  assert.equal(items.filter(i=>i.regular>=500&&i.regular<=800).length,354);
  const cost=(id,day,time)=>total(matchingMeal(shop(id),{mealDay:day,mealTime:time}),{round:0});
  assert.equal(cost('akky',3,'14:29'),700);
  assert.equal(cost('akky',3,'14:30'),null);
  assert.equal(cost('akky',1,'12:00'),null);
  assert.equal(cost('akky',0,'08:00'),700);
  assert.equal(cost('miyabi',1,'15:59'),630);
  assert.equal(cost('miyabi',1,'16:00'),null);
  assert.equal(cost('miyabi',6,'12:00'),null);
  assert.equal(cost('ogiso',0,'20:14'),680);
  assert.equal(cost('ogiso',0,'20:15'),null);
});
test('支店の価格差と定食追加料金。税区分未確認・共通額・過去価格は合計に使わない',()=>{
  const group=find({}).filter(p=>p.group==='kairiki');
  assert.equal(group.length,5);
  for(const p of group){
    const amount=p.id==='food-kairiki-kyoto'?935:869;
    assert.equal(total(p,{round:520}),amount+520);
    assert.equal(matchingMeal(p,{perk:'大盛無料'}).regular,amount+319);
  }
  for(const key of ['shinpuku','koanosuke','kamadoya','marushin','kitchen-papa']){
    assert.equal(total(shop(key),{round:520}),null);
  }
});
test('同一条件の通常ラーメンを比較し、別商品の学割を差し引かない',()=>{
  const group=find({}).filter(p=>p.group==='asahi');
  assert.equal(group.length,2);
  for(const p of group){
    const r=options(p.area).find(r=>r.base);
    assert.equal(total(p,r),r.round+780);
    assert.equal(p.discount,undefined);
  }
});
test('参考額は希望時の予算検索に限定し、最低額・旧価格は除く',()=>{
  const baseline=f=>find(f).filter(p=>!newBaselineIds.has(p.id));
  const meals=baseline({});
  for(const [budget,count] of [['500',89-closedHyakumanben-marugame500],['800',368-winter800-stopPia-stopZoo-stopOsando-closedHyakumanben-Number(today()>='2026-12-28')+openRon+openKoeto+openHamac+openFucho+openSoba],['1000',719-winter1000-stopOike-stopPia-stopZoo-stopOsando-3*stopChojiro-2*(1-openSatoDaigo)-closedHyakumanben-Number(today()>='2026-12-28')+2*openRon+openSatoDaigo+openTerrsa+openKendo+openOnn+openKoeto+openIkkei+openHamac+openFucho+openSoba],['unknown',108+openElfa-stopMenbo-newYearDay-stopOrtus]]){
    assert.equal(baseline({budget,includeReference:true}).length,count);
  }
  assert.equal(baseline({find:'松屋',budget:'500',includeReference:true}).length,7);
  assert.equal(baseline({budget:'500',genre:'うどん',includeReference:true}).length,13-marugame500);
  assert.equal(baseline({budget:'500',genre:'定食',includeReference:true}).length,3);
  assert.equal(baseline({budget:'500',genre:'丼',includeReference:true}).length,44-closedHyakumanben);
  assert.equal(baseline({find:'サイゼリヤ',budget:'500',includeReference:true}).length,0);
  assert.equal(baseline({find:'ハイカラ',budget:'800',includeReference:true}).length,0);
  assert.deepEqual(['verified','reference','past','conditional','unknown','outside'].map(k=>meals.filter(p=>priceInfo(p).kind===k).length),[849-stopJames-winterTotal-stopOike-stopPia-stopZoo-stopOsando-3*stopChojiro-5*(1-openSatoDaigo)-closedHyakumanben-Number(today()>='2026-12-28')+2*openRon+openSatoDaigo+openTerrsa+openKendo+openOnn+openKoeto+openIkkei+openHamac+openFucho+openSoba,25-newYearDay,24,34+openElfa-stopMenbo,25-stopOrtus,13+stopJames+stopOrtus+stopMenbo+newYearDay+winterTotal+stopOike+stopPia+stopZoo+stopOsando+3*stopChojiro+5*(1-openSatoDaigo)+closedHyakumanben+Number(today()>='2026-12-28')-2*openRon-openSatoDaigo-openElfa-openTerrsa-openKendo-openOnn-openKoeto-openIkkei-openHamac-openFucho-openSoba]);
  for(const p of meals.filter(p=>p.reference||p.historical)){
    assert.equal(budgetPrice(p),null);
    const mock={...p,price:480,regular:480,surcharge:0,meal:true};
    for(const k of ['price','regular','reference','historical'])assert.equal(total(mock,{round:520},k),null);
  }
});
test('松ヶ崎発の徒歩を往復0円とし、未知の店代や経路を0円にしない',()=>{
  const [walk]=fareChoices('matsu');
  assert.equal(walk.round,0);
  assert.equal(total(prices['food-yushoku-kita'],walk,'price',40),796);
  assert.equal(total(prices['food-ars'],walk),null);
  assert.deepEqual(fareChoices('unknown'),[]);
  assert.equal(total(prices['food-yushoku-kita'],{}),null);
});
test('プルコギの一覧・検索・費用比較は焼肉の定食を一食として扱う',()=>{
  const p=shop('purukogi');
  const hit=f=>matches(p,{scope:'all',...f});
  assert.equal(p.priceSource,'https://purukogi.owst.jp/foods');
  assert.deepEqual([p.unit,budgetPrice(p)],['中落ちカルビ定食',1300]);
  assert.deepEqual(p.items.map(i=>[i.unit,i.regular]),[
    ['中落ちカルビ定食',1300],['カルビ定食',1520],['焼肉定食',1680]
  ]);
  for(const genre of ['焼肉','定食'])assert.ok(hit({genre,budget:'1300'}));
  for(const genre of ['中華','丼'])assert.ok(!hit({genre}));
  for(const find of ['チャーハン','クッパ'])assert.ok(!hit({find}));
  for(const budget of ['500to800','1000','1299'])assert.ok(!hit({budget,includeReference:true}));
  assert.ok(!hit({timedOnly:true,mealDay:3,mealTime:'12:00'}));
  assert.match(priceInfo(p).label,/提供時刻未確認/);
  for(const i of p.items){
    assert.ok(!i.service);
    assert.equal(total(selectMeal(p,i.key),{round:0}),i.regular);
  }
});

test('同じ店舗でも注文商品・学割条件を分ける',()=>{
  const p=all.find(x=>x.id==='food-marugame-kyoto');
  assert.equal(mealPrice(p),390);
  assert.equal(mealPrice(selectMeal(p,'bukkake')),440);
  const shijo=all.find(x=>x.id==='food-asahi-shijo');
  assert.equal(mealPrice(selectMeal(shijo,'standard')),980);
  assert.equal(total(selectMeal(shijo,'student'),{round:520}),null);
  assert.equal(find({find:'学割ラーメン',budget:'800'}).length,0);
  assert.equal(find({find:'洋風腹八分目弁当',budget:'800'}).length,1);
});
test('範囲・料理・商品名を同じ一食に適用する',()=>{
  const baseline=f=>find(f).filter(p=>!newBaselineIds.has(p.id));
  const range={budget:'500to800'};
  assert.equal(baseline(range).length,287-winter800+marugame500-stopTen-stopPia-stopZoo-stopOsando-Number(today()>='2026-12-28')+openRon+openKoeto+openHamac+openFucho+openSoba);
  assert.equal(baseline({...range,includeReference:true}).length,296-winter800+marugame500-stopTen-stopPia-stopZoo-stopOsando-Number(today()>='2026-12-28')+openRon+openKoeto+openHamac+openFucho+openSoba);
  assert.equal(baseline({...range,find:'のり弁当'}).length,11); // しゃけのり弁当は範囲内
  assert.equal(baseline({...range,find:'釜玉うどん'}).length,2-stopTen); // 明太釜玉うどん
  assert.equal(baseline({...range,find:'ぶっかけ'}).length,3);
  assert.equal(baseline({budget:'500',find:'ロースかつ丼'}).length,0);
  assert.equal(baseline({genre:'弁当',find:'ロースかつ丼'}).length,0);
  assert.equal(baseline({genre:'中華',budget:'800'}).length,20);
  assert.equal(baseline({genre:'中華',budget:'800',includeReference:true}).length,25);
  const p=baseline({find:'ほっともっと'})[0];
  assert.equal(mealPrice(matchingMeal(p,range)),550);
  assert.equal(mealPrice(matchingMeal(p,{...range,genre:'丼'})),690);
  assert.equal(mealPrice(matchingMeal(p,{...range,find:'から揚弁当'})),640);
  assert.equal(baseline({...range,perk:'大盛無料',find:'丸亀'}).length,0);
  for(const n of [499,500,800,801]){
    const item={...p.items[0],regular:n};
    assert.equal(matches({...p,items:[item]},{...range,scope:'all'}),n===500||n===800);
  }
});
test('店舗SNS・店頭・取材・生協の記録は通常価格や総費用に使わない',()=>{
  for(const kind of ['sns','board','article','cooperative','shop']){
    const p={...prices['food-hotto-sai'],evidence:{kind,amount:550}};
    assert.equal(total(p,{round:0}),null);
    assert.equal(budgetPrice(p,true),null);
    assert.equal(priceInfo(p).kind,'conditional');
  }
  assert.equal(priceInfo(matchingMeal(find({find:'油そば'})[0],{find:'油そば'})).value,'550円');
  assert.equal(find({find:'油そば',budget:'800',includeReference:true}).length,0);
});
test('叡山電鉄の路線名・各駅名で沿線店舗を検索できる',()=>{
  assert.ok(find({find:'叡山電鉄'}).length>=6);
  assert.ok(find({find:'元田中'}).some(p=>p.id==='food-hiraganakan'));
  assert.ok(find({find:'茶山'}).some(p=>p.id==='food-tonryu-kitashirakawa'));
  assert.ok(find({find:'修学院'}).some(p=>p.id==='food-wanpu'));
  assert.ok(find({find:'一乗寺'}).some(p=>p.id==='food-ohsho-kitashirakawa'));
});
test('神宮丸太町周辺の2店の検索と価格の区別',()=>{
  assert.ok(find({find:'神宮丸太町'}).some(p=>p.id==='food-hiryu'));
  assert.ok(find({find:'熊野神社前'}).some(p=>p.id==='food-spicy-kumano'));
  assert.ok(find({find:'206系統'}).some(p=>p.id==='food-spicy-kumano'));
  const ramen=shop('hiryu'),curry=shop('spicy-kumano');
  assert.deepEqual([ramen.checked,ramen.evidence.asOf],['2026-12-26','2025-02-17']);
  assert.equal(ramen.evidence.kind,'archive');
  assert.deepEqual([ramen.evidence.amount,...ramen.evidence.more.map(row=>row[1])],[980,980,980]);
  for(const mealTime of ['11:29','11:30','14:29','14:30','17:59','18:00','23:59','00:00']){
    const item=matchingMeal(ramen,{mealDay:1,mealTime});
    assert.equal(mealPrice(item),null,mealTime);
    assert.equal(budgetPrice(item,true),null);
    assert.equal(total(item,{round:520}),null);
  }
  assert.equal(curry.evidence.amount,980);
  assert.equal(curry.evidence.kind,'article');
  assert.equal(budgetPrice(curry,true),null);
  assert.equal(total(curry,{round:520}),null);
});

test('下鴨・一乗寺・聖護院・御所東の8店は店頭での一食と実在するアクセスを掲載',()=>{
  const want=[1000,900,660,1026,1300,600,680,990];
  assert.deepEqual(shops25.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),want);
  assert.ok(find({find:'神宮丸太町'}).some(p=>p.id==='food-futaba-kojin'));
  assert.ok(find({find:'洛北高校前'}).some(p=>p.id==='food-koko-shimogamo'));
  assert.ok(find({find:'一乗寺'}).some(p=>p.id==='food-sainotsuno-ichijoji'));
  assert.match(shop('souzaicafe-demachi').address,/三芳町162/);
  assert.match(shop('souzaicafe-demachi').conditions,/団体用メニューは別/);
});

test('岡崎・東山と北東側の9店は現行の明示価格から検索し、店別アクセスを表示',()=>{
  const want=[1050,880,980,1120,780,990,1100,900,1150];
  assert.deepEqual(shops26.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),want);
  assert.ok(find({find:'岡崎公園 動物園前'}).some(p=>p.id==='food-kodakara-okazaki'));
  assert.ok(find({find:'熊野神社前'}).some(p=>p.id==='food-shichifuku-shogoin'));
  assert.match(shop('gen-kawaramaru').conditions,/かつとじ丼820円と区別/);
  assert.match(shop('nishimura-furukawa').address,/東山区古川町545/);
});

test('下鴨・衣笠・市街の10店は明示税込メニューと対応する駅・停留所を持つ',()=>{
  assert.deepEqual(shops27.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[1000,950,1200,880,1000,1200,830,1000,780,990]);
  assert.ok(find({find:'下鴨神社前'}).some(p=>p.id==='food-deli-shimogamo'));
  assert.ok(find({find:'金閣寺道'}).some(p=>p.id==='food-trombo-kinugasa'));
  assert.ok(find({find:'二条城前'}).some(p=>p.id==='food-gihando-sanjo'));
  assert.equal(mealPrice(matchingMeal(shop('minmin-sanjoo'),{mealDay:1,mealTime:'12:30'})),830);
  assert.equal(mealPrice(matchingMeal(shop('minmin-sanjoo'),{mealDay:0,mealTime:'12:30'})),null);
  assert.equal(mealPrice(matchingMeal(shop('enishi-oike'),{mealDay:1,mealTime:'15:00'})),null);
});

test('北山・東山・二条の14店を、追加料金なしの具体的な一食で検索',()=>{
  assert.deepEqual(shops28.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[950,1000,690,900,750,700,850,1080,1100,950,850,1050,800,850]);
  assert.ok(find({find:'東山駅',budget:'800'}).some(p=>p.id==='food-kyoyama-furukawa'));
  assert.ok(find({find:'二条',budget:'800'}).some(p=>p.id==='food-ban-nijo'));
  assert.equal(mealPrice(matchingMeal(shop('moriko-gion-east'),{mealDay:3,mealTime:'12:30'})),null);
  assert.equal(mealPrice(matchingMeal(shop('moriko-gion-east'),{mealDay:4,mealTime:'12:30'})),1000);
});

test('上賀茂・下鴨と円町西側の11店は持ち帰り・店内を分け、公式最寄りを検索',()=>{
  assert.deepEqual(shops29.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[980,1000,1100,stopManpuku?null:930,1000,950,null,690,1320,1100,890]);
  assert.ok(find({find:'上賀茂神社前'}).some(p=>p.id==='food-imai-kamigamo'));
  assert.ok(find({find:'嵯峨野線'}).some(p=>p.id==='food-thali-nishishichijo'));
  assert.match(shop('imai-kamigamo').items[0].unit,/持ち帰り/);
  assert.equal(mealPrice(matchingMeal(shop('rin-kujo'),{mealDay:2,mealTime:'14:15'})),null);
});

test('今出川・鞍馬口・衣笠の11店に通常一食の価格とアクセスを保持',()=>{
  assert.deepEqual(shops30.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[800,null,780,650,850,750,650,1000,890,980,700]);
  assert.ok(find({find:'上七軒'}).some(p=>p.id==='food-charming-kamishichiken'));
  assert.ok(find({find:'京大農学部前'}).some(p=>p.id==='food-menmaru-yoshida'));
  assert.match(shop('minatoya-kita').conditions,/ごはん小で50円引き/);
});

test('西院・花園・北野の13店を店舗の通常税込額と交通で照合',()=>{
  assert.deepEqual(shops31.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[800,800,990,780,stopManpuku?null:670,1188,750,stopToyouke?null:913,1050,600,900,900,979]);
  assert.ok(find({find:'太秦広隆寺'}).some(p=>p.id==='food-manpuku-uzumasa'));
  assert.ok(find({find:'花園駅'}).some(p=>p.id==='food-hanagokoro-hanazono'));
  assert.equal(mealPrice(matchingMeal(shop('manpuku-uzumasa'),{mealDay:1,mealTime:'12:00'})),null);
});

test('西大路・四条大宮・松ヶ崎と左京の11店に食事・アクセスの根拠を保持',()=>{
  assert.deepEqual(shops32.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[650,990,920,950,990,800,950,880,780,1300,900]);
  assert.ok(find({find:'西大路駅'}).some(p=>p.id==='food-mog-nishioji'));
  assert.ok(find({find:'西京極'}).some(p=>p.id==='food-nananumber-nishikyogoku'));
  assert.equal(mealPrice(matchingMeal(shop('gyuumeshi-gojo'),{mealDay:0,mealTime:'12:00'})),null);
  assert.equal(mealPrice(matchingMeal(shop('hoen-mototanaka'),{mealDay:2,mealTime:'12:00'})),null);
});

test('田中・浄土寺と四条の10店で一食の価格を個店に紐付ける',()=>{
  assert.deepEqual(shops33.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[1050,770,1100,1300,850,750,780,1100,stopShinpachi?null:825,null]);
  assert.ok(!find({find:'浄土寺',budget:'800'}).some(p=>p.id==='food-daimonji-jodoji'));
  assert.ok(find({find:'銀閣寺道'}).some(p=>p.id==='food-ginfuku-ginkakuji'));
  assert.ok(find({find:'冨美家',budget:'800'}).some(p=>p.id==='food-fumiya-nishiki'));
});

test('今出川・高野・二条の10店は通常の一食と駅で検索できる',()=>{
  assert.deepEqual(shops34.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[1000,980,800,950,850,1200,900,600,390]);
  assert.ok(find({find:'二条',budget:'800'}).some(p=>p.id==='food-fushimiya-nijo'));
  assert.ok(find({find:'国際会館'}).some(p=>p.id==='food-grill-takara-iwakura'));
});

test('吉田・北白川の食事と別支店の値段・時間帯を区別する',()=>{
  assert.deepEqual(shops35.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[570,800,950,1000,null,980,800,930,480,748]);
  assert.match(shop('onigiri-demachiyanagi').items[0].unit,/持ち帰り/);
  assert.equal(mealPrice(matchingMeal(shop('mogura-yoshida'),{mealDay:6,mealTime:'12:15'})),null);
  assert.equal(mealPrice(matchingMeal(shop('nakau-nishikyogoku'),{mealDay:2,mealTime:'22:15'})),null);
  assert.ok(find({find:'北白川別当町'}).some(p=>p.id==='food-uokane-bettou'));
});

test('二条・千本丸太町と出町柳の14店を加えた当時の店舗群を維持',()=>{
  assert.deepEqual(shops36.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[600,1150,850,1000,1150,800,800,600,900,990,1000,850,600,1300]);
  assert.equal(all.filter(p=>p.category==='食事').length,1500);
  assert.ok(find({find:'千本丸太町'}).some(p=>p.id==='food-kawano-senbon'));
  assert.ok(find({find:'出町柳',budget:'800'}).some(p=>p.id==='food-inoue-gyoza-demachi'));
});

test('下鴨と二条の追加4店は個店の一食と最寄りを保持',()=>{
assert.deepEqual(shops37.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[950,1000,500,1300]);
assert.ok(find({find:'呑み処 愛',budget:'500'}).some(p=>p.id==='food-nomidokoro-ai'));
});

test('一乗寺と高野の8店は支店別・料理別の価格と交通を保持',()=>{
assert.deepEqual(shops38.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[800,1000,1100,950,1200,850,1150,1200]);
assert.ok(find({find:'高嶋',budget:'800'}).some(p=>p.id==='food-takashima-ichijoji'));
assert.ok(find({find:'一乗寺駅'}).some(p=>p.id==='food-ikedaya-ichijoji'));
});

test('北山・北大路の7店と西賀茂で実在する停車地点を検索できる',()=>{
assert.deepEqual(shops39.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[950,1100,800,900,1200,700,700]);
assert.ok(find({find:'山ノ前町',budget:'800'}).some(p=>p.id==='food-tonyado-omiyanishigamo'));
});

test('百万遍・北白川・出町柳の7店を実際の一食と交通で照合',()=>{
assert.deepEqual(shops40.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[750,649,980,1300,1400,550,950]);
assert.ok(find({find:'百万遍',budget:'800'}).some(p=>p.id==='food-rikka-hyakumanben'));
assert.ok(find({find:'茶山・京都芸術大学'}).some(p=>p.id==='food-nagata-kitashirakawa'));
});

test('紫野と下鴨の6店を価格・佛教大学前のアクセスで検索',()=>{
assert.deepEqual(shops41.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[750,1100,1000,1050,950,1200]);
assert.ok(find({find:'佛教大学前',budget:'1000'}).some(p=>p.id==='food-tanpopo-bukkyo'));
});

test('左京区の追加10店は実在店舗に価格と駅・停留所を紐付ける',()=>{
assert.deepEqual(shops42.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[1050,1400,850,880,880,1200,640,970,950,1300]);
assert.ok(find({find:'銀閣寺道',budget:'700'}).some(p=>p.id==='food-bambi-jodoji'));
});

test('下鴨・紫野・吉田の朝食と定食6店に正味の価格を保持',()=>{
assert.deepEqual(shops43.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[1210,800,1250,1000,780,650]);
assert.ok(find({find:'まんゆう軒',budget:'650'}).some(p=>p.id==='food-manyuken-yoshida'));
});

test('Additional real meals around Kitashirakawa and Shogoin retain their verified access and prices',()=>{
  const ids=["food-ofuku-higashiyama","food-soan-jodoji","food-sadashichi-kuramaguchi","food-yuwa-kitashirakawa","food-river-kita","food-matsunosuke-kitashirakawa","food-souzen-ichijoji","food-taichan-kitano","food-icho-kitano","food-aketemo-nishijin","food-hatoya-shogoin","food-sarashina-shogoin"];
  assert.equal(shops44.length,12);
  assert.deepEqual(shops44.map(p=>p.id),ids);
  for(const p of shops44){assert.match(p.positionSource,/^https:\/\//);assert.ok(p.lat>=35&&p.lng>=135);assert.ok(p.access.includes('駅')||p.access.includes('系統'));}
});

test('Official menu examples distinguish the arts campus from other chain locations',()=>{
  assert.deepEqual(shops45.map(p=>p.id),['food-rokka-higashiyama','food-shinshindo-kyoto-art','food-cafe-jingumichi']);
  assert.match(shops45[1].address,/京都芸術大学/);
  assert.match(shops45[1].access,/市バス5号系統/);
});

test('More neighborhood meals preserve exact branch and public transport evidence',()=>{
  assert.equal(shops46.length,8);
  for(const p of shops46){assert.match(p.positionSource,/^https:\/\//);assert.ok(p.lat>=35&&p.lng>=135);assert.ok(p.access.includes('駅')||p.access.includes('系統'));}
});

test('New student neighborhoods retain verified station names without invented trip fares',()=>{
  assert.equal(shops47.length,17);
  assert.equal(shops47.filter(p=>p.area.startsWith('foodarea-')).length,16);
  assert.ok(shops47.some(p=>p.access==='東福寺駅から徒歩約1分（店舗掲載）。'));
  assert.ok(shops47.some(p=>p.access==='墨染駅。徒歩分数は未確認。'));
});

test('Disambiguate same-name venue prices and keep after-hours surcharges out of the ordinary bowl',()=>{
  const n=all.find(p=>p.id==='food-nakau-ryudai-fukakusa');
  assert.equal(n.items[0].regular,480);
  assert.equal(n.items[0].service[0].opens,300);
  assert.equal(n.items[0].service[0].closes,1320);
  assert.ok(n.conditions.includes('7％'));
  assert.ok(shops48.some(p=>p.positionSource.includes('26002462')));
});

test('Local shop wave has distinct premises and preserves its stated conditions',()=>{
  assert.equal(shops49.length,10);
  const meal=key=>all.find(p=>p.id==='food-'+key);
  assert.equal(mealPrice(matchingMeal(meal('goma-umekoji'),{mealDay:2,mealTime:'12:00'})),null);
  assert.equal(mealPrice(matchingMeal(meal('goma-umekoji'),{mealDay:2,mealTime:'08:00'})),540);
  assert.equal(meal('ichibanboshi-okazaki').items[0].regular,950);
  const raken=meal('kyoto-raken-toji');
  assert.deepEqual([raken.unit,raken.evidence.amount,raken.evidence.kind],['しょうゆとんこつラーメン',990,'conflict']);
  assert.equal(budgetPrice(raken,true),null);
  assert.equal(total(raken,{round:0}),null);
  assert.equal(meal('ichibanboshi-okazaki').area,'foodarea-okazaki-hill');
});

test('South and northern adds distinguish lunch pricing and named meal sets',()=>{
 assert.equal(shops50.length,6);
 const a=all.find(p=>p.id==='food-teppan-hiroshi-toji');
 assert.equal(mealPrice(matchingMeal(a,{mealDay:2,mealTime:'13:00'})),1200);
 assert.equal(mealPrice(matchingMeal(a,{mealDay:2,mealTime:'18:00'})),null);
 assert.equal(all.find(p=>p.id==='food-machigatta-kyoto').items[0].regular,650);
});

test('Verified campus and western corridor batch distinguishes normal price and physical premises',()=>{
 assert.equal(shops51.length,12);
 const spot=id=>all.find(p=>p.id===id);
 assert.equal(spot('food-yoshoku-kobo-omiya').items[0].regular,715);
 assert.equal(spot('food-meat-hiro-rakuhoku').items[0].regular,1167);
 assert.match(spot('food-meat-hiro-rakuhoku').address,/B1/);
 assert.match(spot('food-maru-rakuhoku').address,/2階/);
 assert.match(spot('food-meat-hiro-rakuhoku').position,/館内/);
 assert.equal(spot('food-samjhana-takano').items[0].regular,1000);
});

test('西ノ京・上七軒・修学院の食事と必須ドリンクを込みで検索',()=>{
  assert.deepEqual(shops52.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[650,750,880,1300,950,1050,1000,1100,1000]);
  assert.ok(find({find:'西大路御池駅',budget:'800'}).some(p=>p.id==='food-gohanbiyori-nishioji'));
  assert.equal(mealPrice(selectMeal(shop('shiga-coffee'),'meal')),950);
  assert.ok(find({find:'千本中立売',budget:'1000'}).some(p=>p.id==='food-tempura-hafu'));
});

test('北山・千本丸太町・西七条に価格改定と時間を分けた実店舗を追加',()=>{
  assert.deepEqual(shops53.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[700,1200,646,490,460,590,680,1300,1200,780,1100]);
  assert.ok(find({find:'丸太町智恵光院',budget:'800'}).some(p=>p.id==='food-shibahan-marutamachi'));
  const chicken=shop('kfc-rakuhoku');
  assert.equal(chicken.unit,'オリジナルチキンバーガーコンビ（昼）');
  assert.match(priceInfo(chicken).label,/公式共通・店舗差あり/);
  assert.equal(mealPrice(matchingMeal(chicken,{mealDay:1,mealTime:'14:55'})),590);
  assert.equal(mealPrice(matchingMeal(chicken,{mealDay:1,mealTime:'15:00'})),null);
  assert.equal(mealPrice(matchingMeal(shop('coco-horikawa-marutamachi'),{mealDay:2,mealTime:'22:00'})),null);
});

test('伏見桃山・御所南・大宮周辺は新価格と店別の交通根拠だけを表示する',()=>{
  assert.deepEqual(shops54.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[600,820,850,1200,800,880,880,550,638,730,1000,830,800,800]);
  assert.ok(find({find:'伏見桃山駅',budget:'800'}).some(p=>p.id==='food-daikoku-fushimi'));
  assert.equal(mealPrice(matchingMeal(shop('jyoty-fushimi'),{mealDay:2,mealTime:'14:30'})),null);
  assert.ok(find({find:'千本北大路',budget:'1000'}).some(p=>p.id==='food-ramen-kimura-senkita'));
});

test('太秦・山ノ内の食事は食事価格・最寄りを確認し、検索経路未収録の駅と混同しない',()=>{
  assert.deepEqual(shops55.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[745,800,850,600,638,480,1000]);
  assert.ok(find({find:'太秦天神川駅',budget:'800'}).some(p=>p.id==='food-arrows-tenjingawa'));
  assert.equal(mealPrice(matchingMeal(shop('kokoto-katsura'),{mealDay:6,mealTime:'12:00'})),null);
  assert.equal(mealPrice(matchingMeal(shop('arrows-tenjingawa'),{mealDay:2,mealTime:'15:00'})),null);
});

test('紫竹の北8号系統は数字の8号とは区別し、遠い地下鉄駅に自動で結び付けない',()=>{
  assert.deepEqual(shops56.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[600,newYearDay?null:682,1100,1050,1000]);
  const by=a=>find({find:a,budget:'800'}).map(x=>x.id);
  assert.ok(by('北8号系統 下緑町').includes('food-sennari-shichiku'));
  assert.equal(by('北8号系統 下緑町').includes('food-katsuya-kitayama'),!newYearDay);
  assert.ok(!by('市バス8号系統 下緑町').includes('food-sennari-shichiku'));
});

test('市場・東九条・岡崎・西陣の価格更新は旧店舗、限定価格、同名店を取り違えない',()=>{
  assert.deepEqual(shops57.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[780,900,980,850,1280,1250,stopToyouke?null:650,600,880,930]);
  assert.ok(!all.some(p=>p.id==='food-kiyomi-market'));
  assert.ok(find({find:'東山二条・岡崎公園口',budget:'850'}).some(p=>p.id==='food-torihisa-okazaki'));
  assert.equal(mealPrice(matchingMeal(shop('hajimariya-kujo'),{mealDay:3,mealTime:'12:00'})),null);
  assert.equal(mealPrice(matchingMeal(shop('hajimariya-kujo'),{mealDay:4,mealTime:'12:00'})),780);
});

test('清水五条の食事予算・公式アクセスと未成年向け保留の独立性を確認する',()=>{
  assert.deepEqual(shops58.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[stopPia?null:700,1000,1300,1100,850,1150,1050,1100,880]);
  assert.equal(find({find:'河原町正面',budget:'800'}).some(p=>p.id==='food-pia-hitomachi'),!stopPia);
  assert.ok(find({find:'清水五条駅',budget:'1000'}).some(p=>p.id==='food-kitagaki-chikara'));
  assert.ok(!all.some(p=>['food-daichu-fushimi','food-kiyomi-market'].includes(p.id)));
});

test('京都の低価格弁当は店頭価格・近い交通だけで検索できる',()=>{
  assert.deepEqual(shops59.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[650,1100,1480,1450,1000,500,550,900,850]);
  assert.ok(find({find:'近衛通',budget:'500'}).some(p=>p.id==='food-kyoto-korokke-yoshida'));
  assert.ok(find({find:'千本丸太町',budget:'550'}).some(p=>p.id==='food-kokoni-kitchen-nijo'));
  assert.ok(find({find:'大宮中立売',budget:'850'}).some(p=>p.id==='food-fukuzumi-nishijin'));
});

test('三条会の店頭価格や地下鉄アクセスは近隣の支店・店内価格と区別',()=>{
  assert.deepEqual(shops60.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[380,710,780,702,1000]);
  assert.ok(find({find:'二条',budget:'500'}).some(p=>p.id==='food-genkiya-sanjo'));
  assert.ok(find({find:'二条城前',budget:'710'}).some(p=>p.id==='food-nariichi-castle'));
  assert.ok(find({find:'四条',budget:'702'}).some(p=>p.id==='food-donburidon-muromachi'));
});

test('Antigravity候補の公式照合で二条駅・二条城前の支店、深夜価格や駅改札外を区別',()=>{
  assert.deepEqual(shops61.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[480,480,890,680,700,950]);
  assert.equal(shop('nakau-jr-nijo').walk,null);
  assert.match(shop('sizuya-nijo').address,/改札外/);
  assert.ok(find({find:'二条城前',budget:'700'}).some(p=>p.id==='food-tyrol-nijojo'));
});

test('二条・丸太町七本松の昼定食と別テナントを店頭価格で扱う',()=>{
  assert.deepEqual(shops62.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[1080,1180,1290,1100]);
  assert.ok(find({find:'丸太町七本松',budget:'1180'}).some(p=>p.id==='food-butagorira-honten'));
  assert.ok(find({find:'千本丸太町',budget:'1080'}).some(p=>p.id==='food-shakariki-senmaru'));
});

test('荒神口と鞍馬口の現行実店で旧額・別支店・容器代を分離する',()=>{
  assert.deepEqual(shops63.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[880,900,880,1130,950,693,680]);
  assert.ok(find({find:'荒神口',budget:'900'}).some(p=>p.id==='food-shinpuku-fuidai'));
  assert.ok(find({find:'府立医大病院前',budget:'880'}).some(p=>p.id==='food-crie-fuidaibyo'));
  assert.ok(find({find:'北大路',budget:'693'}).some(p=>p.id==='food-ohsho-karasuma-kitaoji'));
});

test('一乗寺・八幡前・鞍馬口の食事は本物の最寄交通と確認額で見つかる',()=>{
  assert.deepEqual(shops64.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[700,stopChojiro?null:980,550]);
  for (const [place,id] of [['一乗寺','yayoi-sushi-ichijoji'],['八幡前','chojiro-takaragaike'],['鞍馬口','miyako-shokudo-kurama']])
    assert.equal(find({find:place,budget:'1000'}).some(p=>p.id==='food-'+id),id!=='chojiro-takaragaike'||!stopChojiro);
});

test('修学院と銀閣寺参道の実店、二条と錦の持ち帰りは公式商品と降車地点を保つ',()=>{
  assert.deepEqual(shops65.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[490,800,1300,700]);
  assert.ok(find({find:'銀閣寺前',budget:'1300'}).some(p=>p.id==='food-fumiya-ginkakuji-rice'));
  assert.ok(find({find:'修学院',budget:'490'}).some(p=>p.id==='food-kamadoya-shugakuin'));
  assert.deepEqual(all.filter(p=>p.name.includes('田中でたなか')).map(p=>p.id),['food-tanaka']);
  assert.deepEqual(shop('tanaka').items.map(i=>i.regular),[1200,1500]);
});

test('衣笠・下鴨・梅小路の食事は単品と昼限定を分け、最寄停留所で検索',()=>{
  assert.deepEqual(shops66.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[1100,800,900,550]);
  assert.ok(find({find:'立命館大学前',budget:'800'}).some(p=>p.id==='food-toyanonki-kinugasa'));
  assert.ok(find({find:'一本松',budget:'1100'}).some(p=>p.id==='food-shimogamo-tantan-ipponmatsu'));
});

test('下鳥田町の持帰りと京都河原町の平日セットを予算・交通・曜日で分ける',()=>{
  assert.ok(find({find:'下鳥田町',budget:'800'}).some(p=>p.id==='food-saikiya-daitokuji'));
  const id='food-yojiya-shijo-kawaramachi', filter={find:'よーじや',budget:'1000'};
  assert.ok(find({...filter,mealDay:'1',mealTime:'12:00'}).some(p=>p.id===id));
  assert.ok(!find({...filter,mealDay:'0',mealTime:'12:00'}).some(p=>p.id===id));
  assert.equal(mealPrice(matchingMeal(all.find(p=>p.id===id),{mealDay:'0',mealTime:'12:00'})),1330);
});

test('閉店の龍神は検索に出さず、同一店舗跡の麺屋 月を現在の店舗として表示',()=>{
  assert.ok(!all.some(p=>p.id==='food-ryujin'));
  const tsuki=all.find(p=>p.id==='food-menya-tsuki');
  assert.equal(mealPrice(selectMeal(tsuki,'meal')),950);
  assert.ok(find({find:'府立大学前',budget:'1000'}).some(p=>p.id===tsuki.id));
  assert.ok(find({find:'松ヶ崎大黒天',budget:'1200',mealDay:'1',mealTime:'10:15'}).some(p=>p.id==='food-saintmarc-kitayama'));
  assert.ok(!find({find:'松ヶ崎大黒天',budget:'1200',mealDay:'1',mealTime:'11:30'}).some(p=>p.id==='food-saintmarc-kitayama'));
});

test('下鴨の喫茶、常盤と西七条の持ち帰りを実際の駅・停留所から検索',()=>{
  assert.ok(find({find:'一本松',budget:'1000'}).some(p=>p.id==='food-hunaudieres-shimogamo'));
  assert.equal(find({find:'常盤',budget:'800',mealDay:'6',mealTime:'12:00'}).some(p=>p.id==='food-osando-tokiwa'),!stopOsando);
  assert.ok(!find({find:'常盤',budget:'800',mealDay:'0',mealTime:'12:00'}).some(p=>p.id==='food-osando-tokiwa'));
  assert.ok(find({find:'西大路七条',budget:'800'}).some(p=>p.id==='food-sasazushi-goto'));
});

test('西大路五条と西院の店は通常一食と夕食のみの条件を区別',()=>{
  assert.ok(find({find:'西大路五条',budget:'800',mealDay:'1',mealTime:'12:00'}).some(p=>p.id==='food-ohsho-nishioji-gojo'));
  assert.ok(find({find:'酔いどれキッチンけい',budget:'1100',mealDay:'1',mealTime:'19:00'}).some(p=>p.id==='food-kitchen-kei-saiin'));
  assert.ok(!find({find:'酔いどれキッチンけい',budget:'1100',mealDay:'1',mealTime:'12:00'}).some(p=>p.id==='food-kitchen-kei-saiin'));
  const rogu=shop('rogu-saiin');
  assert.equal(budgetPrice(rogu),900+170);
  assert.ok(find({find:'西大路五条',genre:'お好み焼き',budget:'1070',mealDay:'1',mealTime:'19:00'}).includes(rogu));
  assert.ok(!find({find:'チャーハン'}).includes(rogu));
});

test('京都市役所と四条の十割そばは平常額と店別の年始休業を分ける',()=>{
 const [city,cocon,maruki,hiro]=shops71.map(p=>all.find(a=>a.id===p.id));
 assert.deepEqual([city,cocon,maruki,hiro].map(p=>p.regular),[550,550,570,1167]);
 assert.ok(unavailable(city,'2027-01-03T12:00'));
 assert.equal(unavailable(cocon,'2027-01-03T12:00'),'');
 assert.equal(unavailable(city,'2027-01-05T12:00'),'');
 assert.ok(find({find:'京都市役所前',budget:'600'}).some(p=>p.id===maruki.id));
});

test('茶山と出町柳の食事を市バスで探せ、新旧炒飯価格を混同しない',()=>{
 assert.ok(find({find:'伊織町',budget:'1000',mealDay:'1',mealTime:'12:00'}).some(p=>p.id==='food-piccata-chayama'));
 assert.ok(!find({find:'伊織町',budget:'1000',mealDay:'4',mealTime:'12:00'}).some(p=>p.id==='food-piccata-chayama'));
 assert.ok(find({find:'河原町今出川',budget:'1200'}).some(p=>p.id==='food-kyokomachi-teramachi'));
 assert.equal(mealPrice(all.find(p=>p.id==='food-kyoukatei-tower')),715);
});


test('伏見稲荷と藤森の通常価格・昼条件を区別する',()=>{
  assert.deepEqual(shops73.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[660,800,950]);
  assert.ok(find({find:'伏見稲荷',budget:'800'}).some(p=>p.id==='food-spring-fushimi-inari'));
  assert.equal(mealPrice(matchingMeal(shop('fukuyoshi-fujinomori'),{mealDay:2,mealTime:'18:00'})),null);
});


test('中立売・北山の支店別メニューと上賀茂への最寄り交通',()=>{
  assert.deepEqual(shops74.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[869,stopChojiro?null:980,900,460]);
  assert.equal(find({find:'紫野泉堂町',budget:'1000'}).some(p=>p.id==='food-chojiro-kitayama-shichiku'),!stopChojiro);
  assert.ok(find({find:'大宮中立売',budget:'1000'}).some(p=>p.id==='food-earth-nakadachiuri'));
  assert.equal(mealPrice(matchingMeal(shop('chojiro-kitayama-shichiku'),{mealDay:6,mealTime:'12:30'})),null);
});


test('岩倉の旧閉店舗との混同と年始の休みを防ぎ、三条の昼間だけの営業を記す',()=>{
  assert.deepEqual(shops75.map(p=>[p.id,p.address]),[
    ['food-tota-kiyamachi','京都市中京区大黒町70 2階'],
    ['food-marushin-shogoin','京都市左京区聖護院山王町11-1'],
    ['food-ikkei-iwakura','京都市左京区岩倉中町398']
  ]);
  assert.match(shops75[0].hours,/不定期/);
  assert.ok(unavailable(shop('ikkei-iwakura'),'2027-01-05T12:00'));
  assert.equal(unavailable(shop('ikkei-iwakura'),'2027-01-07T12:00'),'');
});


test('御所南などの軽食と年末年始の休みを区別',()=>{
  assert.deepEqual(shops76.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[800,openKoeto?800:null,null,680]);
  assert.ok(unavailable(shop('koeto-soeto-sanjo'),'2027-01-05T12:00'));
  assert.equal(unavailable(shop('koeto-soeto-sanjo'),'2027-01-07T12:00'),'');
});


test('北白川の数量限定と通常ランチを条件価格から分離',()=>{
  assert.deepEqual(shops77.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[750,980,890,1200]);
  assert.ok(find({find:'上終町・瓜生山学園 京都芸術大学前',budget:'800'}).some(p=>p.id==='food-gonju-kitashirakawa'));
  assert.match(shop('mabrur-sanjo').items[0].unit,/金曜なし/);
});


test('嵐山の生活圏アクセスと伏見の昼定食・弁当価格を分離',()=>{
  assert.deepEqual(shops78.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[800,1000,1250,460,stopKinta?null:1188]);
  assert.ok(find({find:'内田町',budget:'800'}).some(p=>p.id==='food-daisangen-uchidacho'));
  assert.ok(find({find:'国道赤池'}).some(p=>p.id==='food-kinta-akaike'));
  assert.ok(find({find:'藤森',budget:'500'}).some(p=>p.id==='food-kamadoya-fujinomori'));
});


test('山科の生活圏の食事を最寄りの東西線駅と結び付ける',()=>{
  assert.deepEqual(shops79.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[691,980,880,1000,850,900,850,968]);
  assert.ok(find({find:'御陵',budget:'800'}).some(p=>p.id==='food-obeboku-misasagi'));
  assert.ok(find({find:'椥辻',budget:'1000'}).some(p=>p.id==='food-fujimura-nagitsuji'));
  assert.ok(find({find:'東野',budget:'1000'}).some(p=>p.id==='food-dairikitei-higashino'));
});


test('桂と上桂の通常価格・支店住所・異なる阪急路線を区別',()=>{
  assert.deepEqual(shops80.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[438,newYearDay?null:680,480,530,650,650]);
  assert.equal(foodTransit['food-gohanbiyori-katsura'].service,'hankyu');
  assert.equal(foodTransit['food-gohanbiyori-kamikatsura'].service,'hankyuArashi');
  assert.notEqual(shop('gohanbiyori-katsura').address,shop('gohanbiyori-kamikatsura').address);
  assert.ok(find({find:'上桂',budget:'500'}).some(p=>p.id==='food-sukesan-katsura'));
});


test('西京極と西大路七条・八条の通常一食とバス情報を分けて表示',()=>{
  assert.deepEqual(shops81.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[950,780,700,stopGusto?null:879,490,1280]);
  assert.equal(foodTransit['food-yamato-nishioji'].service,202);
  assert.equal(foodTransit['food-kura-nishioji-nanajo'].stop,'西大路七条');
  assert.equal(foodTransit['food-engiya-deli'].service,33);
  assert.equal(foodTransit['food-kfc-nishikyogoku'].service,80);
});


test('椥辻・小野の8店は別店舗として通常一食、実際の最寄り駅を保持',()=>{
  assert.deepEqual(shops82.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[1100,850,626,480,530,690,693,480]);
  assert.notEqual(shop('hotto-kanshuji').address,shop('hokka-kanshuji').address);
  assert.equal(foodTransit['food-nakau-daigo-ono'].stop,'小野');
  assert.equal(foodTransit['food-matsunoya-nagitsuji'].stop,'椥辻');
});


test('大宅・桂・竹田で15件の公式または現地の通常価格を支店と分離',()=>{
  assert.deepEqual(shops83.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[792,825,730,460,498,480,693,openSatoDaigo?1098:null,900,1000,stopChojiro?null:980,498,850,869,646]);
  assert.equal(foodTransit['food-soba-takumiya-kamitoba'].service,'karasuma');
  assert.equal(foodTransit['food-soba-takumiya-kamitoba'].stop,'十条');
  assert.equal(foodTransit['food-fuwari-otake'].stop,'椥辻');
  assert.equal(foodTransit['food-chojiro-sotokan'].stop,'小野');
  assert.equal(shop('fuwari-otake').items[0].student,null);
});


test('松尾・上桂・東福寺・竹田の10店で、通常額と朝食・夕食・休業条件を保持',()=>{
  assert.deepEqual(shops84.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[670,570,1000,null,850,870,900,460,890,openOnn?830:null]);
  assert.equal(shop('onnellinen-matsuo').items[0].regular,830);
  assert.equal(foodTransit['food-mendoraku-dai'].stop,'東福寺');
  assert.equal(foodTransit['food-onnellinen-matsuo'].stop,'松尾大社');
  assert.equal(foodTransit['food-rairaitei-jujo'].service,'karasuma');
  assert.equal(shops84.find(p=>p.id==='food-onnellinen-matsuo').closure.through,'2026-12-31');
  assert.equal(shop('juju-kamikatsura').items[0].service[0].opens,1020);
});


test('高野東・藤森・丹波橋の10店で、通常額と改札・昼運用を区別',()=>{
  assert.deepEqual(shops85.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[530,800,950,openKendo?850:null,900,850,1000,850,900,480]);
  assert.equal(foodTransit['food-hokka-takanohigashi'].stop,'茶山・京都芸術大学');
  assert.equal(foodTransit['food-menza-tambabashi'].stop,'丹波橋');
  assert.match(shop('menza-tambabashi').conditions,/改札内/);
  assert.equal(shop('terutero-fujinomori').items[0].service[0].closes,870);
  assert.equal(shop('kassai-fujinomori').items[0].student,null);
});


test('近鉄伏見と中書島周辺の新規10店で昼・通常額・最寄路線を分ける',()=>{
  assert.deepEqual(shops86.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[790,790,780,stopTorisei?null:920,760,750,950,950,825,1100]);
  assert.equal(foodTransit['food-mitocha-fushimi'].stop,'伏見');
  assert.equal(foodTransit['food-kirari-chushojima'].stop,'中書島');
  assert.equal(foodTransit['food-taj-rokujizo'].stop,'六地蔵');
  assert.equal(shop('mitocha-fushimi').items[0].student,null);
  assert.deepEqual(shop('minmin-momoyama').items[0].service[0].days,[1,2,3,4,5]);
  assert.match(shop('taj-rokujizo').basis,/税込825円/);
});


test('太秦西・嵯峨広沢・ライトハウスの10店で、夕食、持帰り、食事時間を分ける',()=>{
  assert.deepEqual(shops87.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[850,950,980,1000,null,930,650,960,1180,500]);
  assert.equal(foodTransit['food-rico-uzumasa'].stop,'撮影所前');
  assert.equal(foodTransit['food-oide-kurumazaki'].stop,'車折神社');
  assert.equal(foodTransit['food-kirakira-lighthouse'].stop,'千本北大路');
  assert.equal(shop('ryumon-uzumasa').items[0].service[0].opens,1080);
  assert.equal(shop('kirakira-lighthouse').items[0].service[0].closes,915);
  assert.match(shop('hokusai-uzumasa').items[0].unit,/持ち帰り/);
});


test('衣笠・北野の既存支店や旧店と新価格を取り違えず、北野線と市バス停を分ける',()=>{
  assert.deepEqual(shops88.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[850,810,860,900,850,900,550,openSatoDaigo?1098:null,869,1300]);
  const kazu=shop('kazu-kinkaku');
  assert.deepEqual([kazu.unit,kazu.price,budgetPrice(kazu)],['あっさり醤油ラーメン',900,900]);
  assert.equal(kazu.priceSource,'https://r1kazu.jimdofree.com/');
  assert.match(kazu.conditions,/ミニ.*替玉.*サイドの炒飯/);
  assert.equal(total(kazu,{round:0}),900);
  assert.match(unavailable({...kazu,plan:{mealTime:'15:00'}},'2027-01-06T12:00'),/時間外/);
  assert.equal(foodTransit['food-taj-hirano'].stop,'衣笠校前');
  assert.equal(foodTransit['food-shofukutei-ryoanji'].stop,'龍安寺');
  assert.equal(shop('teppan-taishogun').items[0].service[0].opens,1020);
  assert.equal(shop('kirinji-kinkaku').items[0].student,null);
  assert.match(shop('hilite-kinugasa').conditions,/百万遍本店/);
});


test('丹波口西・梅小路の10店は限定昼、現在地と普通の一食の価格を保持',()=>{
  assert.deepEqual(shops89.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[750,900,950,1000,790,980,980,800,1000,980]);
  assert.equal(foodTransit['food-beto-tanbaguchi'].stop,'丹波口');
  assert.equal(foodTransit['food-du-monde-umekoji'].stop,'梅小路京都西');
  assert.equal(shop('ichiban-tonkatsu-umekoji').items[0].service[0].opens,690);
  assert.match(shop('park-cafe-umekoji').conditions,/入館券は不要/);
});


test('桂・桂川の10店は店舗別と年末年始別の価格、国道三ノ宮の最寄りを保持',()=>{
  assert.deepEqual(shops90.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[900,890,550,950,480,480,690,858,1150,1080]);
  assert.equal(foodTransit['food-fukunaga-katsura'].stop,'国道三ノ宮');
  assert.equal(foodTransit['food-matsunoya-katsuragawa'].stop,'桂川');
  assert.match(shop('matsunoya-katsuragawa').conditions,/740円/);
  assert.match(shop('matsuya-katsura').conditions,/510円/);
});

test('桂川・洛西口の12店は実店舗の一食と最寄交通を保持',()=>{
  assert.deepEqual(shops91.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[430,390,940,734,630,869,190,880,stopTakei?null:980,498,480,stopTokura?null:1200]);
  assert.equal(foodTransit['food-enishi-rakusaiguchi'].stop,'洛西口');
  assert.equal(foodTransit['food-yoshinoya-kuze171'].stop,'久世殿城町');
  assert.equal(foodTransit['food-nakau-kuzebashidori'].stop,'吉祥院池田町');
  assert.equal(foodTransit['food-ginshariya-aeon-katsuragawa'].stop,'桂川');
});

test('円町・丸太町の10店は通常価格と最寄り、一般料金と子ども食堂を区別',()=>{
  assert.deepEqual(shops92.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[950,1100,null,800,null,900,850,480,480,480]);
  assert.equal(foodTransit['food-manmando-horikawa'].stop,'堀川下長者町');
  assert.equal(foodTransit['food-kamiyagawa-kyushoku'].stop,'円町');
  assert.equal(foodTransit['food-matsuya-onmaeoike'].stop,'西大路御池');
  assert.match(shop('kamiyagawa-kyushoku').conditions,/子ども食堂/);
});

test('山科・御陵の12店は別テナントと改札外、通常サイズと価格を区別',()=>{
  assert.deepEqual(shops93.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[980,null,780,550,693,480,500,980,870,1100,1155,460]);
  assert.equal(foodTransit['food-raizanken-misasagi'].stop,'御陵');
  assert.equal(foodTransit['food-menya-jryamashina'].service,'jrBiwako');
  assert.match(shop('menya-jryamashina').conditions,/改札の外/);
  assert.notEqual(shops93[6].address,shops93[7].address);
  for (const id of ['food-chobochobo-kujo','food-tsumugu-yamashina']){
    assert.ok(!find({budget:'800'}).some(p=>p.id===id));
    assert.ok(find({budget:'1000'}).some(p=>p.id===id));
  }
});

test('四宮・音羽の10店舗は京津線と住宅側の個店価格を保持',()=>{
  assert.deepEqual(shops94.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[800,1200,970,980,900,500,600,800,openSatoDaigo?1098:null,850]);
  assert.equal(foodTransit['food-yotokan-shinomiya'].stop,'四宮');
  assert.equal(foodTransit['food-yotokan-shinomiya'].service,'keihanKeishin');
  assert.equal(foodTransit['food-hana-gyoza-otowa'].stop,'東野');
  assert.match(shop('mick-kawata').conditions,/川田（清水焼団地）/);
});

test('南区12店: 最新価格、通常と限定、南インター近隣の実停留所を保持',()=>{
  assert.deepEqual(shops95.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[980,600,850,1200,930,1100,1000,1000,950,650,980,1090]);
  assert.equal(foodTransit['food-fukunaga-kuze-honten'].service,'kyotoBusSpecial13');
  assert.equal(foodTransit['food-fukunaga-kuze-honten'].stop,'東土川橋');
  assert.equal(foodTransit['food-mankichi-ishihara'].stop,'石原団地前');
  assert.equal(foodTransit['food-highlight-jujo'].stop,'市民防災センター前');
  assert.match(shop('mankichi-ishihara').conditions,/値上がり/);
  assert.match(shop('kacchan-w8').conditions,/5号店/);
});

test('洛北バス圏2店: 北1の停留所と公式・現地の価格の扱い',()=>{
  assert.deepEqual(shops96.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[800,770]);
  assert.equal(foodTransit['food-koetsuchaya-takagamine'].service,'kyotoBusNorth1');
  assert.equal(foodTransit['food-koetsuchaya-takagamine'].stop,'鷹峯源光庵前');
  assert.match(shop('koetsuchaya-takagamine').conditions,/個別額は断定しない/);
  assert.match(shop('koka-omiyahonten').conditions,/最新改定は未確認/);
});

test('今熊野・東福寺: 一般食堂の昼価格、市バス停と鉄道駅の区別',()=>{
  assert.deepEqual(shops97.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[500,950,990]);
  assert.equal(foodTransit['food-kazato-tofukuji'].service,202);
  assert.equal(foodTransit['food-kabuki-tofukuji'].service,'keihanMain');
  assert.equal(foodTransit['food-en-imakumano'].stop,'今熊野');
  assert.match(shop('kazato-tofukuji').conditions,/職員食堂/);
});

test('烏丸御池の5店は改札内と駅外を区別し、実店舗の一食価格で検索',()=>{
  assert.deepEqual(shops98.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[480,stopOike?null:990,630,1190,1300]);
  assert.ok(shops98.every(p=>foodTransit[p.id].stop==='烏丸御池'));
  assert.match(shop('sizuya-karasuma-oike').conditions,/改札の外からそのまま買えるとは扱わない/);
  assert.match(shop('sukiya-oshikoji').conditions,/7%加算/);
});

test('下京5店は通常価格、日替例、年末年始と昼数量限定を区別',()=>{
  assert.deepEqual(shops99.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[900,680,869,480,990]);
  assert.equal(foodTransit['food-kinzan-shichijo'].stop,'西大路七条');
  assert.equal(foodTransit['food-kairikiya-tambaguchi'].stop,'丹波口');
  assert.match(shop('marui-shijo-omiya').conditions,/毎日同じ主菜・額とは扱わない/);
  assert.match(shop('matsuya-shijo-omiya').conditions,/510円/);
  assert.match(shop('sushi-ichiba-suzaku').conditions,/昼限定セット/);
});

test('御所南の4店は店・食事・交通を照合し、他支店やおかず単品と区別',()=>{
  assert.deepEqual(shops100.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[1100,1200,1600,1280]);
  assert.ok(shops100.every(p=>foodTransit[p.id].stop==='丸太町'));
  assert.match(shop('tacotiger-goshominami').conditions,/三国店/);
  assert.match(shop('kungfu-ebisugawa').conditions,/合算/);
});

test('二条と中京西の3店: 個店一食・通常盛りと202号太子道の停留所を照合',()=>{
  assert.deepEqual(shops101.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[980,950,869]);
  assert.equal(foodTransit['food-takamatsu-bivi-nijo'].stop,'二条');
  assert.equal(foodTransit['food-rindo-sanjo'].stop,'二条城前');
  assert.equal(foodTransit['food-kairikiya-nishinokyo'].stop,'太子道');
});

test('Sakyo neighborhood meal examples retain price and access evidence',()=>{
  assert.deepEqual(shops102.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[850,1000,1150]);
  assert.match(shops102[1].access,/修学院駅/);
  assert.match(shops102[2].access,/茶山・京都芸術大学駅/);
});

test('Western neighborhood meal examples keep exact station and budget evidence',()=>{
  assert.deepEqual(shops103.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[800,430,980]);
  assert.match(shops103[0].access,/大将軍（市バス205号系統）/);
});

test('Fukakusa and Takeda publish ordinary meal examples and explicit campus access',()=>{
  assert.deepEqual(shops104.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[null,630,800,950,950]);
  assert.match(shops104[1].source,/ryukoku-koyukai/);
  assert.match(shops104[3].access,/くいな橋駅/);
});

test('Daigo and Kojinguchi ordinary prices retain branches and location',()=>{
  assert.deepEqual(shops105.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[800,stopKatsuya?null:682,650,850,900,850]);
  assert.match(shops105[1].access,/石田駅/);
  assert.match(shops105[4].access,/荒神口（市バス4号系統）/);
});

test('Public community cafeterias and a branch menu retain distinct ordinary meal evidence',()=>{
  assert.deepEqual(shops106.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[980,750,900,500]);
  assert.match(shops106[0].access,/熊野神社前（市バス206号系統）/);
  assert.match(shops106[3].access,/西大路御池駅/);
});

test('Tanbaguchi and Gojo keep ordinary meals separate from facilities and dinner offers',()=>{
  assert.deepEqual(shops107.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[stopCoco?null:750,650,900,900,750]);
  assert.match(shops107[3].access,/丹波口駅/);
});

test('三条・七条・四条で個店の普通食と正しい最寄りを追加',()=>{
  assert.deepEqual(shops108.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[650,null,650,980,770]);
  assert.match(shops108[2].access,/七条駅/);
  assert.match(shops108[4].position,/施設の代表点/);
});

test('北大路・古川町・岡崎の来店条件と通常食を追加',()=>{
  assert.deepEqual(shops109.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[700,stopZoo?null:800,900,814,860,stopDiner?null:1030]);
  assert.match(shops109[1].access,/岡崎公園 動物園前（市バス32号系統）/);
  assert.match(shops109[3].position,/施設の代表点/);
});

test('市内3エリアの食事一人前と南3号の停車条件を確認',()=>{
  assert.deepEqual(shops110.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[stopTen?null:390,stopTen?null:390,390,750,780,550,550]);
  assert.match(shops110[0].access,/国道下鳥羽（市バス南3号系統）/);
  assert.match(shops110[3].access,/油小路丹波橋・アクト京都前/);
});

test('京都中心と西院で1000円以下の独立店を出典付きで追加',()=>{
  assert.deepEqual(shops111.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[880,1000,1000,980,950,850,800]);
  assert.match(shops111[6].access,/西院駅/);
  assert.match(shops111[5].name,/三條尾張屋/);
});

test('梅津の同名別店と伏見・河原町の通常価格を照合',()=>{
  assert.deepEqual(shops112.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[1150,880,800,880]);
  assert.match(shops112[0].access,/梅宮大社前（市バス28号系統）/);
  assert.match(shops112[2].access,/伏見桃山駅/);
});

test('深草から太秦までの通常ランチと個店条件を追加',()=>{
  assert.deepEqual(shops113.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[900,1080,950,1100,935,935,1000,800,900]);
  assert.match(shops113[0].access,/くいな橋駅/);
  assert.match(shops113[7].access,/太秦広隆寺駅/);
});

test('宇多野・鳴滝・常盤等の通常食7件と昼限定条件を照合',()=>{
  assert.deepEqual(shops114.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[800,openSatoDaigo?823:null,900,935,900,900,1100]);
  assert.match(shops114[0].access,/宇多野駅/);
  assert.match(shops114[3].access,/鳴滝駅/);
  assert.match(shops114[6].access,/龍谷大前深草駅/);
});

test('桂・洛西の昼食と住宅地の交通を照合',()=>{
  assert.deepEqual(shops115.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[880,858,870,850,null,640,980,490,850,1050]);
  assert.match(shops115[1].access,/国道塚原（京阪京都交通バス）/);
  assert.match(shops115[3].access,/川田（京阪バス）/);
});

test('西九条の支店・テルサ休館と洛西の新規2店舗を照合',()=>{
  assert.deepEqual(shops116.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[498,480,490,530,openTerrsa?950:null,956,530,869,400,1000]);
  assert.notEqual(shop('cafelounge-rin-terrsa').source,shop('rin-kujo').source);
  assert.equal(find({find:'カフェラウンジ凛',budget:'1000'}).length,openTerrsa);
  assert.match(shops116[9].access,/境谷大橋（市バス西3号系統）/);
});

test('向島・横大路・羽束師の価格と実在する最寄り交通を区別',()=>{
    assert.deepEqual(shops117.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[500,850,870,530,498,693,stopKatsuya?null:682,400]);
    assert.match(shops117[0].access,/向島駅から徒歩約3分/);
    assert.match(shops117[2].access,/下三栖（市バス81号系統）/);
    assert.match(shops117[4].access,/国道中山（市バス29号系統）/);
    assert.notEqual(shop('matuchan-mukaijima').source,shop('macchan').source);
  });

test('山科・淀・嵯峨の15店の一食と最低価格・時間帯の根拠を照合',()=>{
    assert.deepEqual(shops118.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[640,stopTen?null:750,850,498,480,646,740,530,880,650,openSatoDaigo?823:null,530,1000,800,590]);
    assert.match(shops118[2].access,/大塚野溝町（京阪バス）/);
    assert.match(shops118[7].access,/淀駅から徒歩約2分/);
    assert.match(shops118[13].access,/有栖川駅から徒歩約7分/);
  });

test('ハッピーカレー・福祉運営カフェの一食と資格、休業を照合',()=>{
    assert.deepEqual(shops119.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[950,1000,1100,850,null,950,340,1080]);
    assert.match(shops119.find(p=>p.id==='food-crews-kyoto-katsura').access,/京大桂キャンパス前（市バス西6号系統）/);
    assert.equal(find({find:'エルファカフェ',budget:'800'}).length,0);
  });

test('日常の一食・軽食の価格と交通を確認',()=>{
 assert.deepEqual(shops120.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[700,null,980,600]);
 assert.match(shops120[0].access,/龍谷大前深草駅/);
 assert.match(shops120[3].access,/常盤駅/);
});

test('新規の弁当・食堂の昼限定、通常価格と休業を区別',()=>{
 assert.deepEqual(shops121.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[950,600,680,openRon?830:null,900,850]);
 assert.match(shops121[3].access,/市バス3号系統/);
});

test('二つの税込換算を公式施設に紐付け、一品又は特売と混同しない',()=>{
 assert.deepEqual(shops122.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[891,431]);
 assert.match(shops122[1].access,/六地蔵駅/);
});

test('個店別の950円以下の通常額と朝食提供を区別',()=>{
 assert.deepEqual(shops123.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[930,930,950,openRon?600:null,650,900]);
 assert.match(shops123[1].access,/京阪山科駅/);
});

test('住宅地の個店価格と、同チェーンでも支店ごとのアクセスを分離',()=>{
 assert.deepEqual(shops124.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[900,800,869,869,869,650,700,900]);
 assert.match(shops124[0].access,/市バス33号系統/);
 assert.match(shops124[4].access,/円町駅/);
});

test('六店の通常食、石田駅周辺と限定昼の休止を照合',()=>{
 assert.deepEqual(shops125.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[950,1100,990,openSatoDaigo?823:null,1200,646]);
 assert.match(shops125[4].access,/石田駅/);
 assert.match(shop('sato-daigo-ishida').items[0].serviceException.reason,/提供休止/);
});

test('日常食・昼の価格と、市バス浄土寺・国道大手筋の交通を照合',()=>{
 assert.deepEqual(shops126.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[670,800,750,1300,1150]);
 assert.match(shops126[1].access,/市バス5号系統/);
 assert.match(shops126[2].access,/市バス19号系統/);
});

test('Verify individual counter prices and regional access links',()=>{
 assert.deepEqual(shops127.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[790,680,500]);
 assert.ok(shops127.every(p=>p.positionSource));
});

test('Verify eight Kyoto lunch and takeaway menu prices',()=>{
 assert.deepEqual(shops128.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[690,950,980,700,860,860,860,860]);
});

test('Verify four Kyoto local and food court meal prices',()=>{
 assert.deepEqual(shops129.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[850,1350,newYearDay?null:390,550]);
});

test('Verify prices for nine Kyoto lunch and takeaway places',()=>{
 assert.deepEqual(shops130.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[500,980,900,880,880,638,640,480,480]);
});

test('Verify eleven Kyoto meal prices, including hillside bus access',()=>{
 assert.deepEqual(shops131.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[750,950,950,today()<'2026-12-28'?693:null,693,693,693,498,498,498,today()<'2026-12-29'?480:null]);
 assert.ok(shops131[0].access.includes(String.fromCodePoint(21335)+'1'));
});

test('Verify Kyoto neighborhood breakfast, takeaway and food court meal prices',()=>{
 assert.deepEqual(shops132.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[390,800,600,null,650,850,850,979,600,500]);
});

test('Verify ten neighborhood meal prices and student-accessible alternatives',()=>{
 assert.deepEqual(shops133.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[stopGusto?null:879,450,869,858,979,570,902,null,480,880]);
});

test('Verify ten independent Yamashina branch records and the stated cost of the selected dishes',()=>{
 assert.deepEqual(shops134.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[480,null,null,1050,1188,680,null,null,null,869]);
});

test('Verify ten Rokujizo and Fushimi branch records and their verified meal costs',()=>{
 assert.deepEqual(shops135.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[780,1000,460,780,520,null,null,null,null,null]);
});

test('Separate newly verified branch amounts from common or older references in routing costs',()=>{
 const refs=recent.filter(p=>p.reference);
 assert.equal(refs.length,10);
 assert.ok(refs.every(p=>mealPrice(p)===null&&total(p,{round:520})===null));
 const steady=recent.filter(p=>p.meal&&mealPrice(p)!==null);
 assert.equal(steady.length,10);
 assert.equal(recent.length,20);
 assert.ok(find({budget:'800'}).some(p=>p.id==='food-matsuya-yamashina'));
 assert.ok(!find({budget:'800'}).some(p=>p.id==='food-hollys-racto-yamashina'));
 assert.ok(find({budget:'800',includeReference:true}).some(p=>p.id==='food-hollys-racto-yamashina'));
});

test('Verify eleven new Kyoto locations with individual in-store or official takeaway prices',()=>{
 assert.deepEqual(shops136.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[780,840,780,780,950,710,928,790,950,630,879]);
});

test('Verify twenty-two Kyoto neighborhood meal prices',()=>{
 assert.deepEqual(shops137.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[null,950,900,900,550,520,820,900,950,980,748,850,800,850,646,646,646,646,480,480,480,680]);
});

test('Twenty-two new neighborhood and campus-area meals are source-linked',()=>{
 assert.deepEqual(shops138.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[480,480,480,480,480,480,480,480,480,480,480,480,480,480,640,480,openSatoDaigo?823:null,openSatoDaigo?823:null,openSatoDaigo?823:null,869,990,900]);
});

test('New Kyoto stores distinguish checked meal totals from common reference prices',()=>{
 assert.deepEqual(shops139.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[780,750,780,750,750,780,940,940,902,840,1000,680,880,1078,560,null,890,null,null,790,760,900]);
});

test('Kyoto daily meals and the limited reference amount retain their separate treatment',()=>{
 assert.deepEqual(shops140.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[490,490,490,490,490,490,490,490,490,490,490,490,490,openSatoDaigo?823:null,stopTen?null:390,stopTen?null:390,693,693,693,530,900,null]);
});

test('運賃起点未登録でも確認済みの食事額は単体の予算比較に含める',()=>{
 const p=all.find(p=>p.id==='food-ponzuji-fukakusa');
 const a=matchingMeal(p,{});
 assert.equal(costEligible(p),true);
 assert.deepEqual(costRoutes(p,{}),[]);
 assert.equal(total(a,{round:0}),600);
 assert.equal(total(a,costRoutes(p,{})[0]),null);
 assert.equal(total({...a,reference:true},{round:0}),null);
 assert.equal(total({...a,price:null},{round:0}),null);
});

test('Kyoto branch meals, breakfast and non-budget references remain separate',()=>{
 assert.deepEqual(shops141.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[730,730,730,730,880,null,750,750,810,750,530,530,530,530,920,824,null,780,830,null]);
});

test('Daily food records distinguish restaurant-backed amounts from the two reference-only meals',()=>{
 assert.deepEqual(shops142.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[646,646,646,646,646,646,646,646,480,858,900,820,850,790,800,825,517,null,950,1000,850,null]);
});

test('Kyoto daily meals and the limited reference amount retain their separate treatment',()=>{
 assert.deepEqual(shops143.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[498,498,498,498,480,480,480,480,693,693,693,869,869,860,860,newYearDay?null:980,820,530,979,920,null,480]);
});

test('Kyoto daily meals and the limited reference amount retain their separate treatment',()=>{
 assert.deepEqual(shops144.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[460,460,460,460,460,870,870,646,646,550,800,stopTokura?null:650,530,stopToyouke?null:650,500,null,490,490,490,490]);
});

test('Kyoto daily meals and the limited reference amount retain their separate treatment',()=>{
 assert.deepEqual(shops145.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[659,659,659,714,659,null,null,null,null,null,550,550,830,790,890,480,null,862,null,659,659,550]);
});

test('Kyoto daily meals and the limited reference amount retain their separate treatment',()=>{
 assert.deepEqual(shops146.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[869,869,869,869,450,450,520,520,520,520,520,null,null,null,stopPronto?null:990,702,1000,null,880,null]);
});

test('京大食堂の所属指定は両入口で任意に折りたたみ、既選択時だけ展開する',()=>{
 for(const prefix of ['meal','costMeal']){
  assert.match(renderMealControls(prefix),new RegExp('<details id="'+prefix+'AffiliationDisclosure"><summary>'));
  assert.match(renderMealControls(prefix,{affiliation:'visitor'}),new RegExp('<details id="'+prefix+'AffiliationDisclosure" open>'));
  assert.match(renderMealControls(prefix,{affiliation:'visitor'}),/<option value="visitor" selected>/);
 }
});

test('Kyoto daily meals and the limited reference amount retain their separate treatment',()=>{
 assert.deepEqual(shops147.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[850,980,1000,979,979,480,690,759,stopKamo?null:650,null,null,660]);
});

test('京大の略称は施設名を上位にし、曖昧部分一致を候補からは消さない',()=>{
 const rune=all.find(p=>p.id==='food-ku-650118');
 const coco=all.find(p=>p.id==='food-coco-oe-nakayama');
 for(const term of ['京大','京都大','京都大学'])assert.equal(searchRank(rune,term),3);
 assert.equal(searchRank(coco,'京大'),0);
 assert.equal(searchRank(coco,coco.name),3);
 assert.equal(searchRank(coco,'5'),0);
});

test('Kyoto neighborhood verified meals remain separate from old reference prices and fees',()=>{
 assert.deepEqual(shops148.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[520,null,null,null,979,null,770,900]);
});

test('Yamashina additions distinguish branch meals and reference prices',()=>{
 assert.deepEqual(shops149.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[868,stopKinta?null:858,700,null,null]);
});

test('CIMA uses the latest confirmed branch menu and leaves the former meal out',()=>{
 const p=all.find(x=>x.id==='food-cima-higashino');
 assert.equal(mealPrice(selectMeal(p,'meal')),780);
 assert.equal(find({find:'CIMA',budget:'800'}).filter(x=>x.id===p.id).length,1);
});

test('North Kyoto branch prices and spot-check references remain separate',()=>{
 assert.deepEqual(shops150.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[850,750,858,1000,null,null,null]);
});

test('Haradani and North Kyoto meals distinguish verified local prices and chain reference',()=>{
 assert.deepEqual(shops151.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[850,950,1050,726,990,null]);
});

test('Enmachi verified meals stay distinct from reference and opening prices',()=>{
 assert.deepEqual(shops152.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[1000,646,null,null,null]);
});

test('Nijo and Uzumasa marks reference prices and corrects the shop address',()=>{
 assert.deepEqual(shops153.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[1000,null,null]);
});

test('Enmachi address follows operator and preserves the corroborated map point',()=>{
 const p=all.find(x=>x.id==='food-yebisu-enmachi'); assert.equal(p.address,'京都市中京区西ノ京円町24-3');assert.deepEqual([p.lat,p.lng],[35.01883214,135.73239888]);
});

test('Hanazono and Senbon reference prices do not enter budget results',()=>{
 assert.deepEqual(shops154.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[638,null,null]);
});

test('Hanazono and Senbon listings are selectable and show the nearest verified transit',()=>{
 const expected=[['food-ohsho-hanazono','花園','花園伊町32-8',35.01975,135.71903],['food-daizen-senbon-demizu','千本出水','十四軒町403',35.02076,135.74238],['food-newdelhi-chumu','千本丸太町','中務町491',35.01807,135.74317]];
 for(const [id,stop,address,lat,lng] of expected){const p=all.find(x=>x.id===id);assert.ok(p, id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes(stop),id);assert.ok(p.address.includes(address),id);assert.ok(Math.abs(p.lat-lat)<0.00002&&Math.abs(p.lng-lng)<0.00002,id);}
});

test('Uzumasas verified lunch amounts remain distinct from reference prices',()=>{
 assert.deepEqual(shops155.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[stopGusto?null:879,stopGusto?null:879,null,null]);
});

test('Arashiyama and Kitano branch listings resolve by name at their published place and stop',()=>{
 const stops=['有栖川','常盤','帷子ノ辻','撮影所前'];
 for(const [i,x] of shops155.entries()){const p=all.find(x0=>x0.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes(stops[i]));assert.match(p.positionSource,/^https:/);assert.ok(p.lat>35.01&&p.lat<35.024&&p.lng>135.693&&p.lng<135.709);}
});

test('South Kyoto prices mark branch and takeout uncertainty explicitly',()=>{
 assert.deepEqual(shops156.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[890,890,null,null,null]);
});

test('Kisshoin and Kuze published stops, pins, and exact names remain searchable',()=>{
 const stops=['吉祥院壱ノ段町','京都','国道東土川','西大路','桂川'];
 for(const [i,x] of shops156.entries()){const p=all.find(x0=>x0.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes(stops[i]),p.id);assert.match(p.positionSource,/^https:/);assert.ok(p.lat>34.94&&p.lat<34.99&&p.lng>135.70&&p.lng<135.76,p.id);}
});

test('Yamashina and Katsurazaka separate ordinary and seasonal reference meals',()=>{
 assert.deepEqual(shops157.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[450,null,null]);
});

test('Yamashina and Katsurazaka listings expose verified bus stops and searchable names',()=>{
 const stops=['上花山久保町','大石神社','桂坂センター前'];
 for(const [i,x] of shops157.entries()){const p=all.find(x0=>x0.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes(stops[i]),p.id);assert.match(p.positionSource,/^https:/);assert.ok(Math.abs(p.lat-x.lat)<0.000001&&Math.abs(p.lng-x.lng)<0.000001);}
});

test('焼肉処 真とやきやは肉料理の通常ランチで検索・比較する',()=>{
  for(const [id,genre,find,price] of [
    ['yakinikushin-katsura','焼肉','中落ちカルビランチ',980],
    ['yakiya-tanbaguchi','丼','やきや丼',950]
  ]){
    const p=shop(id), f={scope:'all',genre,find};
    assert.ok(matches(p,{...f,budget:'1000'}));
    assert.ok(!matches(p,{...f,budget:'800'}));
    assert.equal(total(matchingMeal(p,f),{round:0}),price);
  }
});

test('Katsura and Kashihara keep current official prices separate from visit references',()=>{
 assert.deepEqual(shops158.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[980,715,null]);
});

test('Katsura and Kashihara verified access and store search',()=>{for(const [i,x] of shops158.entries()){const p=all.find(z=>z.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes(['桂','樫原','平田町'][i])); assert.ok(Math.abs(p.lat-34.973)<.01);assert.ok(Math.abs(p.lng-135.693)<.01);}});

test('Shogoin and Asny keep verified takeout separate from visit references',()=>{
 assert.deepEqual(shops159.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[930,null,null]);
});

test('Shogoin and Asny listings show verified nearest transport and store search',()=>{const stops=['熊野神社前','神宮丸太町','丸太町七本松']; for(const [i,x] of shops159.entries()){const p=all.find(z=>z.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes(stops[i]));assert.ok(Math.abs(p.lat-35.02)<.01);}});

test('Kisshoin dine-in remains distinct from a Nishikyogoku price reference',()=>{
 assert.deepEqual(shops160.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[780,null]);
});

test('Kisshoin and Nishikyogoku local meals are searchable with Hankyu access',()=>{for(const x of shops160){const p=all.find(z=>z.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes('西京極'));}});

test('Fushimi regular budget keeps Wednesday promotions and bento distinct',()=>{
 assert.deepEqual(shops161.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[1200,600]);
});

test('Fushimi verified listings are searchable with their own Keihan stops',()=>{for(const [i,x] of shops161.entries()){const p=all.find(z=>z.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes(['伏見桃山','龍谷大前深草'][i]));}});

test('Momoyama soba independent price is not used for budgeting',()=>{
 assert.deepEqual(shops162.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[null]);
});

test('Momoyama soba storefront is discoverable without claiming a current price',()=>{const p=all.find(z=>z.id===shops162[0].id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes('伏見桃山'));});

test('Momoyama daytime set meals keep the operator prices',()=>{
 assert.deepEqual(shops163.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[850,1150]);
});

test('Momoyama set meals are searchable by full shop name and carry station access',()=>{for(const x of shops163){const p=all.find(z=>z.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes('伏見桃山'));}});

test('Mukojima meal includes displayed cover charge and Kawaramachi meal retains full portion price',()=>{
 assert.deepEqual(shops164.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[1280,1100]);
});

test('Mukojima and Kawaramachi additions are searchable with different rail access',()=>{for(const [i,x] of shops164.entries()){const p=all.find(z=>z.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes(['観月橋','京都河原町'][i]));}});

test('Community cafe reference is excluded and Kyoto Station shop cost includes listed charge',()=>{
 assert.deepEqual(shops165.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[null,1200]);
});

test('Community cafe and Kyoto Station set meal carry different rail access',()=>{for(const [i,x] of shops165.entries()){const p=all.find(z=>z.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes(['観月橋','京都'][i]));}});

test('Breakfast reference and Kyoto Porta confirmed eat-in price remain distinct',()=>{
 assert.deepEqual(shops166.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[null,930]);
});

test('Morning and Porta udon are independently searchable with station access',()=>{for(const [i,x] of shops166.entries()){const p=all.find(z=>z.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes(['烏丸','京都'][i]));}});

test('Porta branch evidence preserves the ordinary morning and weekday lunch prices',()=>{
 assert.deepEqual(shops167.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[500,1100]);
});

test('Two branch-specific Porta records retain distinct pins and Kyoto rail access',()=>{const p=shops167.map(x=>all.find(z=>z.id===x.id));assert.notEqual(p[0].lng,p[1].lng);for(const x of p){assert.equal(searchRank(x,x.name),3);assert.ok(x.access.includes('京都'));}});

test('Three Porta branch-specific ordinary meal prices remain independently searchable',()=>{
 assert.deepEqual(shops168.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[830,1296,1188]);
});

test('Porta branch meals keep distinct pins, rail access and service mode evidence',()=>{const p=shops168.map(x=>all.find(z=>z.id===x.id));assert.equal(new Set(p.map(x=>x.lng)).size,3);for(const x of p){assert.equal(searchRank(x,x.name),3);assert.ok(x.access.includes('京都'));}});

test('Cash lunch and separate published price references respect budget boundaries',()=>{
 assert.deepEqual(shops169.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[950,null,null]);
});

test('New independent Kujo, Rakusai and Tambabashi restaurants can be found with the documented access',()=>{const stops=['九条駅','境谷大橋（市バス西3号系統）','丹波橋駅'];for(const [i,x] of shops169.entries()){const p=all.find(z=>z.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes(stops[i]),p.access);}});

test('Canvas does not contribute a price during the documented year-end closure',()=>{const p=all.find(x=>x.id==='food-cafe-canvas-fushimi');assert.ok(unavailable(p,'2026-12-28T12:00'));assert.equal(unavailable(p,'2027-01-06T12:00'),'');});

test('Yamashina meal prices preserve confirmed item-level totals',()=>{
 assert.deepEqual(shops170.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[850,900,770,968,490]);
});

test('Yamashina west residential bus stop and storefront rail coverage stay separate',()=>{const stops=['山科','山科','椥辻','西野山団地','栗栖野華ノ木町'];for(const [i,x] of shops170.entries()){const p=all.find(z=>z.id===x.id);assert.equal(searchRank(p,p.name),3);assert.equal(foodTransit[p.id].stop,stops[i]);}assert.equal(foodTransit[shops170[4].id].service,'keihanYamashina29c');});

test('Daigo takeaway is an actual price while Rokujizo untaxed amount remains a reference',()=>{
 assert.deepEqual(shops171.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[853,null]);
});

test('Daigo and Rokujizo remain searchable with the right subway stops',()=>{for(const x of shops171){const p=all.find(z=>z.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access.includes(x.id.includes('paseo')?'醍醐':'六地蔵'));}});

test('Karahashi, Toji and Takahata meals retain their declared prices',()=>{
 assert.deepEqual(shops172.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[750,930,750]);
});

test('South Kyoto additions find the stated rail or bus stop',()=>{const stops=['西大路','東寺','吉祥院高畑町'];for(const [i,x] of shops172.entries()){const p=all.find(z=>z.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access?.includes(stops[i]));}});

test('Neither reference price is treated as a regular budget',()=>{
 assert.deepEqual(shops173.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[null,null]);
});

test('South Kyoto additions remain searchable with independent transit',()=>{const stops=['京都','久世殿城町'];for(const [i,x] of shops173.entries()){const p=all.find(z=>z.id===x.id);assert.equal(searchRank(p,p.name),3);assert.ok(p.access?.includes(stops[i]));}});

test('Karasuma first-floor lunch records the regular taxed menu amount',()=>{
 assert.deepEqual(shops174.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[1000]);
});

test('Karaku is not the closed Motomachi shop and both current storefronts stay distinct',()=>{assert.equal(all.some(p=>p.id==='food-motomachi-shijokarasuma'),false);const a=all.find(p=>p.id==='food-karaku-karasuma'),b=all.find(p=>p.id==='food-boku-stand-karasuma');assert.notEqual(a.address,b.address);assert.equal(searchRank(a,a.name),3);assert.equal(searchRank(b,b.name),3);assert.equal(mealPrice(selectMeal(a,'meal')),null);assert.ok(b.access.includes('烏丸'));});

test('Katsuragawa ordinary noodle menu has the branch-confirmed cost',()=>{
 assert.deepEqual(shops175.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[869]);
});

test('Kyoto Family Himawari retains the verified official menu cost',()=>{
 assert.deepEqual(shops176.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[979]);
});

test('shopping centre detail shows station access versus indoor precision',()=>{
 const moto=all.find(p=>p.id==='food-motonokura-aeon-katsuragawa'), hi=all.find(p=>p.id==='food-himawari-kyoto-west');
 assert.match(moto.access,/JR桂川駅直結.*館内移動/);
 assert.doesNotMatch(moto.access,/徒歩0分|徒歩分数は未確認/);
 assert.equal(moto.walk,null);
 assert.equal(accessFor(moto).walk,'');
 assert.match(transitDetail(moto),/JR桂川駅直結.*館内移動/);
 assert.doesNotMatch(transitDetail(moto),/徒歩0分/);
 assert.match(renderFoodNotes(hi),/京都ファミリーの施設代表点。店は3F/);
 assert.match(hi.position,/京都ファミリーの施設代表点。店は3F/);
 assert.doesNotMatch(hi.position,/地図上の店の代表点/);
 assert.match(hi.access,/西院駅.*10分/);
});

test('Eminence ordinary lunch and Sakaidani bus access are independent of hotel admission',()=>{
 assert.deepEqual(shops177.map(p=>mealPrice(selectMeal(all.find(x=>x.id===p.id),'meal'))),[stopEminence?null:790,1200]);
});

test('Eminence ordinary meal notes distinguish the late December exception',()=>{
 const p=all.find(p=>p.id==='food-zen-kyoto-eminence'), meal=selectMeal(p,'meal'), transit=accessFor(p);
 assert.equal(mealPrice(meal),stopEminence?null:790);
 assert.match(meal.conditions,/2026年12月31日〜2027年1月5日/);
 assert.equal(transit.stop,'境谷大橋');
 assert.equal(transit.service.mode,'bus');
 assert.equal(transit.walk,'');
 assert.match(renderFoodNotes(p),/ホテル施設の代表点/);
});

test('the Zen holiday menu excludes only its regular item on inclusive JST dates',()=>{
  const p=all.find(x=>x.id==='food-zen-kyoto-eminence');
  assert.equal(p.price,790);
  assert.equal(p.closure,undefined);
  for(const [utc,local,expected] of [
    ['2026-12-30T14:59:00Z','2026-12-30T23:59',790],
    ['2026-12-30T15:00:00Z','2026-12-31T00:00',null],
    ['2027-01-05T14:59:00Z','2027-01-05T23:59',null],
    ['2027-01-05T15:00:00Z','2027-01-06T00:00',790],
  ]){
    const time=useTime(new Date(utc));
    assert.equal(time,local);
    assert.equal(total(p,{round:0},'price',0,time),expected);
    assert.equal(Boolean(unavailable(p,time)),expected===null);
  }
});

test('Otesuji temporary closure does not leak its ordinary fare or change the roadside branch',()=>{
 const p=all.find(x=>x.id==='food-ohsho-otesuji-momoyama');
 const other=all.find(x=>x.id==='food-ohsho-kokudo-otesuji');
 assert.equal(p.closure.through,undefined);
 assert.equal(total(p,{round:0},'price',0,'2026-12-28T12:00'),null);
 assert.equal(total(p,{round:0},'price',0,'2027-12-28T12:00'),null);
 assert.match(renderFoodNotes(p),/再開日未発表/);
 assert.equal(other?.closure,undefined);
});

test('Origin’s three distinct Kyoto counters retain ordinary takeout and confirmed access',()=>{
 for(const [id,stop,minutes] of [['origin-kyoto-family','西院',10],['origin-aeon-gojo','西京極',15],['origin-nagitsuji','椥辻',2]]){
  const p=all.find(x=>x.id==='food-'+id),a=accessFor(p);
  assert.equal(p.price,400);
  assert.equal(a.stop,stop+'駅');
  assert.equal(a.walk,'徒歩約'+minutes+'分');
  assert.match(p.conditions,/税込399\.60円/);
  assert.match(p.position,/施設代表点/);
 }
});

test('Nishioji Nanajo bento uses the official nearby bus stop without inventing its walk',()=>{
 const p=all.find(x=>x.id==='food-hokka-nishioji-nanajo');
 assert.equal(p.price,530);
 assert.equal(accessFor(p).stop,'西大路七条');
 assert.equal(accessFor(p).walk,'');
 assert.match(accessFor(p).via,/徒歩13分/);
});

test('Sakuraya is a new ordinary dining place, not a second offer',()=>{
 const p=all.find(x=>x.id==='food-sakuraya-enmachi');
 assert.equal(p.price,980);
 assert.equal(accessFor(p).stop,'円町駅');
 assert.equal(total(p,{round:0},'price',0,'2027-01-02T12:00'),null);
 assert.equal(total(p,{round:0},'price',0,'2027-01-04T12:00'),980);
 assert.match(p.hours,/12\/31は昼営業のみ/);
});

test('Tokutoku Rakusai brand price never passes a budget filter',()=>{
 const p=find({}).find(x=>x.id==='food-tokutoku-rakusai');
 assert.equal(p.reference.amount,670);
 assert.equal(budgetPrice(p),null);
 assert.equal(budgetPrice(p,true),null);
 assert.match(p.conditions,/洛西店の品目・店頭価格は未確認/);
});

test('Seisyuan branches use their own menu and actual transit stops',()=>{
 const ids=shops180.map(p=>p.id);const items=ids.map(id=>find({}).find(p=>p.id===id));
 assert.deepEqual(items.map(mealPrice),[935,935,913]);
 assert.deepEqual(items.map(p=>accessFor(p).stop),['嵐山駅','清水道','烏丸駅']);
 assert.match(items[2].unit,/ランチ/);
});

test('Ohsho verified outlets have distinct local shops and travel stops',()=>{
 const items=shops181.map(({id})=>find({}).find(p=>p.id===id));
 assert.deepEqual(items.map(mealPrice),[638,638]);
 assert.deepEqual(items.map(p=>accessFor(p).stop),['東野駅','烏丸御池駅']);
});

test('Five takeaway shops keep branch prices and separate access',()=>{
 const ids=shops182.map(p=>p.id);const entries=ids.map(id=>all.find(p=>p.id===id));
 assert.deepEqual(ids.map(id=>prices[id].items[0].regular),[660,660,500,698,698]);
 assert.deepEqual(entries.map(p=>accessFor(p).stop),['出町柳駅','高野橋東詰','堀川丸太町','吉祥院壱ノ段町','墨染駅']);
 assert.ok(entries.every(p=>p.unit.includes('持ち帰り')));
});

test('Seven outlets retain evidence, mode, and genuine bus or station names',()=>{
 const ids=shops183.map(p=>p.id); const entries=ids.map(id=>all.find(p=>p.id===id));
 assert.deepEqual(ids.map(id=>prices[id].items[0].regular),[680,700,745,869,869,792,980]);
 assert.deepEqual(entries.map(p=>accessFor(p).stop),['牛若','上鳥羽口駅','西京極駅','吉祥院堂ノ後町','烏丸駅','上鳥羽口駅','三条駅']);
 assert.match(entries[2].unit,/持ち帰り/); assert.match(entries[0].unit,/店内/);
});

test('Western meals preserve holiday exceptions, local transit and unfixed branch prices',()=>{
 const [k,u,b]=shops184.map(p=>all.find(q=>q.id===p.id));
 assert.deepEqual([k,u].map(p=>p.items[0].regular),[980,980]);
 assert.ok([k,u].every(p=>p.items[0].serviceException.from==='2026-12-26'&&p.items[0].serviceException.through==='2027-01-03'));
 assert.deepEqual(shops184.map(p=>accessFor(p).stop),['上桂駅','太秦北路町','中ノ橋五条']);
 for(const p of [k,u]){
  assert.deepEqual(['2026-12-25','2026-12-26','2026-12-30','2027-01-03','2027-01-04'].map(d=>Boolean(unavailable(p,d+'T12:00'))),[false,true,true,true,false]);
 }
 assert.equal(b.reference.amount,714);assert.equal(b.reference.budgetExcluded,true);
});

test('Kitayama bento uses shop-side takeaway price and the official bus stop',()=>{
 const [store]=shops185, p=all.find(q=>q.id===store.id);
 assert.equal(budgetPrice(p),800); assert.match(p.items[0].unit,/持ち帰り/);
 assert.equal(accessFor(store).stop,'野々神町');
});

test('Western and eastern takeaway prices distinguish the verified shop price from local listing reference',()=>{
 const [h,k]=shops186.map(p=>all.find(q=>q.id===p.id));
 assert.equal(budgetPrice(h),1000); assert.equal(budgetPrice(k,true),null);
 assert.deepEqual(shops186.map(p=>accessFor(p).stop),['西大路駅','椥辻駅']);
});

test('Sizuya main shop links the current storefront to the subway and labels its takeaway offer',()=>{
 const [store]=shops187, p=all.find(q=>q.id===store.id);
 assert.equal(p.items[0].regular,680); assert.match(p.items[0].unit,/持ち帰り/);
 assert.match(store.address,/五反田町10$/);
 assert.equal(accessFor(store).stop,'太秦天神川駅');
 assert.deepEqual([p.items[0].serviceException.from,p.items[0].serviceException.through],['2027-01-01','2027-01-01']);
});

test('Local branches keep the actual store prices and distinguish store and the mall access points',()=>{
 const [w,k]=shops188.map(p=>all.find(q=>q.id===p.id));
 assert.deepEqual([budgetPrice(w),budgetPrice(k)],[680,920]);
 assert.match(w.items[0].unit,/3品別売/);
 assert.deepEqual(shops188.map(p=>accessFor(p).stop),['桂駅','四条葛野大路']);
});

test('Fushimi neighborhood soba and diner retain distinct shops and an ordinary meal and a non-budget reference',()=>{
 const [t,y]=shops189.map(p=>all.find(q=>q.id===p.id));
 assert.deepEqual([budgetPrice(t),budgetPrice(y)],[500,null]);
 assert.deepEqual(shops189.map(p=>accessFor(p).stop),['伏見桃山駅','伏見桃山駅']);
});

test('Pontocho lunch uses the dated in-store set, not the earlier a-la-carte price',()=>{
 const p=all.find(q=>q.id===shops190[0].id);
 assert.equal(budgetPrice(p),1200);
 assert.equal(accessFor(p).stop,'京都河原町駅');
});

test('Isokichi and Tengu share one Shijo location and lunch is a store price',()=>{
 const [shop]=shops191,p=all.find(q=>q.id===shop.id);
 assert.equal(budgetPrice(p),today()>='2026-12-31'&&today()<='2027-01-01'?null:1000);
 assert.equal(accessFor(p).stop,'烏丸駅');
 assert.deepEqual([shop.closure.from,shop.closure.through],['2026-12-31','2027-01-01']);
});

test('Hot Heart Oike uses its official in-store menu and verified subway exit',()=>{
 const [shop]=shops192,p=all.find(q=>q.id===shop.id);
 assert.equal(p.items[0].regular,680);
 assert.deepEqual(p.items[0].service,[{days:[1,2,3,4,5,6],opens:660,closes:1065}]);
 assert.equal(accessFor(p).stop,'西大路御池駅');
 assert.equal(accessFor(p).via,'3番出口');
});

test('Kanshuji and Fushimi pickup prices are local menus, not eat-in prices',()=>{
 const rows=shops193.map(shop=>all.find(q=>q.id===shop.id));
 assert.deepEqual(rows.map(p=>budgetPrice(p)),[800,951]);
 assert.ok(rows.every(p=>p.items[0].unit.includes('持ち帰り')));
 assert.deepEqual(rows.map(p=>accessFor(p).stop),['小野駅','伏見桃山駅']);
});

test('winter local meals retain separate channels, station access and the Iine closure',()=>{
 const rows=shops194.map(shop=>all.find(q=>q.id===shop.id));
 assert.deepEqual(rows.map(p=>p.items[0].regular),[650,700,650]);
 assert.deepEqual(rows.map(p=>budgetPrice(p)),[unavailable(rows[0])?null:650,700,650]);
 assert.match(rows[0].items[0].unit,/持ち帰り/);
 assert.match(rows[1].conditions,/700円から/);
 assert.match(rows[2].items[0].unit,/店内/);
 assert.deepEqual(rows.map(p=>accessFor(p).stop),['大宮駅','くいな橋駅','清水五条駅']);
 assert.ok(unavailable(rows[0],'2026-12-26T12:00'));
 assert.ok(unavailable(rows[0],'2027-01-07T12:00'));
 assert.equal(unavailable(rows[0],'2027-01-08T12:00'),'');
});

test('Bookhome admits general visitors and the Muucho cafe never implies a weekly opening',()=>{
 const p=shops195.map(shop=>all.find(q=>q.id===shop.id));
 assert.deepEqual(p.map(q=>budgetPrice(q)),[720,1300]);
 assert.match(p[0].conditions,/入場料・会員登録は不要/);
 assert.match(p[0].position,/施設代表点/);
 assert.match(p[1].hours,/毎週の営業ではない/);
 assert.ok(p.every(q=>q.items[0].service===undefined));
 assert.deepEqual(p.map(q=>accessFor(q).stop),['烏丸御池駅','京都河原町駅']);
});

test('Honu and Suitofu are ordinary portions, not drinks, extras, or half sizes',()=>{
 const p=shops196.map(shop=>all.find(q=>q.id===shop.id));
 assert.deepEqual(p.map(q=>budgetPrice(q)),[700,850]);
 assert.match(p[0].conditions,/映画村の入場は不要/);
 assert.match(p[1].items[0].unit,/通常サイズ/);
 assert.ok(p.every(q=>q.items[0].service===undefined));
 assert.deepEqual(p.map(q=>accessFor(q).stop),['太秦広隆寺駅','出町柳駅']);
});

test('Daigo and Umezu pickup prices do not omit packaging or promote weekday offers',()=>{
 const p=shops197.map(shop=>all.find(q=>q.id===shop.id));
 assert.deepEqual(p.map(q=>budgetPrice(q)),[745,720,920]);
 assert.ok(p.every(q=>q.items[0].unit.includes('持ち帰り')&&q.items[0].service===undefined));
 assert.match(p[2].conditions,/890円.*容器代30円.*920円/);
 assert.match(p[0].conditions,/曜日で価格が異なる/);
 assert.ok(p.slice(0,2).every(q=>q.position.includes('施設代表点')));
 assert.equal(new Set(p.map(q=>q.id)).size,3);
 assert.deepEqual(p.map(q=>accessFor(q).stop),['醍醐駅','醍醐駅','梅津段町']);
});

test('千本今出川の弥栄は移転後の店内税込700円、通常時間は木〜日',()=>{
 const [shop]=shops198,p=all.find(q=>q.id===shop.id);
 assert.ok(p);
 assert.equal(p.address,shop.address);
 assert.equal(p.items[0].regular,700);
 assert.match(p.items[0].unit,/店内/);
 assert.deepEqual(p.items[0].service,[{days:[0,4,5,6],opens:720,closes:1200}]);
 assert.equal(p.accessSource,'https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu155.htm');
 assert.match(p.access,/千本今出川/);
});

test('三条花見小路の店内通常額と丼丸2支店の持ち帰り通常額・最寄りは個店別',()=>{
 const p=shops199.map(shop=>all.find(q=>q.id===shop.id));
 assert.deepEqual(p.map(q=>budgetPrice(q)),[900,690,690]);
 assert.match(p[0].items[0].unit,/店内/);
 assert.match(p[0].conditions,/開店限定500円/);
 assert.ok(p.slice(1).every(q=>/持ち帰り/.test(q.items[0].unit)));
 assert.equal(new Set(p.map(q=>q.address)).size,3);
 assert.deepEqual(p.map(q=>accessFor(q).stop),['三条駅','太秦天神川駅','円町駅']);
});

test('北大路堀川と六角の通常価格を昼営業未確認・持ち帰りで混同しない',()=>{
 const p=shops200.map(shop=>all.find(q=>q.id===shop.id));
 assert.deepEqual(p.map(q=>budgetPrice(q)),[800,677]);
 assert.match(p[0].conditions,/昼営業日が確定していない/);
 assert.equal(p[0].items[0].service,undefined);
 assert.match(p[1].items[0].unit,/持ち帰り/);
 assert.deepEqual(p.map(q=>accessFor(q).stop),['北大路堀川','烏丸駅']);
});

test('岩倉カフェは店内550円・岩倉駅経由で正月の2階だけの休みを明示',()=>{
 const p=all.find(x=>x.id===shops201[0].id);
 assert.equal(p.items[0].regular,550);
 assert.match(p.items[0].unit,/店内・ランチ/);
 assert.match(p.conditions,/持ち帰りは別料金/);
 assert.deepEqual([p.closure.from,p.closure.through],['2027-01-01','2027-01-03']);
 assert.match(accessFor(p).stop,/岩倉/);
});

test('桂川の弁当は京都桂川店だけの税別／税込、出汁巻、持ち帰りを区別',()=>{
 const p=all.find(x=>x.id===shops202[0].id);
 assert.equal(budgetPrice(p),510);
 assert.match(p.items[0].unit,/出汁巻なし・持ち帰り/);
 assert.match(p.conditions,/出汁巻ありは税込640円.*配達価格/);
 assert.match(p.access,/桂川駅直結/);
 assert.match(accessFor(p).stop,/桂川/);
});

test('西院の亀楽は平日3日間の店内昼定食とアクセスを区別',()=>{
 const p=all.find(x=>x.id===shops203[0].id);
 assert.equal(budgetPrice(p),800);
 assert.match(p.items[0].unit,/店内・昼/);
 assert.match(p.hours,/月・水・金曜11:30〜14:00/);
 assert.match(p.conditions,/弁当と夜の価格は別/);
 assert.match(accessFor(p).stop,/西院/);
});

test('東山と徹宝町の2つの個店公式メニューは通常店内・実際の駅で比較',()=>{
 const [mini,ann]=shops204.map(shop=>all.find(x=>x.id===shop.id));
 assert.equal(budgetPrice(mini),800);
 assert.match(mini.items[0].unit,/軽めの食事/);
 assert.match(accessFor(mini).stop,/東山/);
 assert.equal(budgetPrice(ann),890);
 assert.match(ann.conditions,/キッズ用650円.*深草・十条/);
 assert.match(accessFor(ann).stop,/京都/);
 assert.equal(ann.walk,null);
});

test('京都の地元事業者の別支店を店別通常税込と根拠のある交通で比較',()=>{
 const [donguri,taka]=shops205.map(shop=>all.find(x=>x.id===shop.id));
 assert.equal(budgetPrice(donguri),858);
 assert.match(donguri.hours,/17:00.*昼営業なし/);
 assert.equal(accessFor(donguri).stop,'油小路丹波橋・アクト京都前');
 assert.equal(donguri.walk,null);
 assert.equal(budgetPrice(taka),880);
 assert.match(taka.conditions,/焼飯半セット.*学割は別/);
 assert.equal(accessFor(taka).stop,'京都河原町駅');
 assert.equal(taka.walk,4);
});

test('伏見の大学店舗公式額は冬期一斉休業中の費用から除外する',()=>{
 const suga=all.find(x=>x.id===shops206[0].id);
 assert.equal(suga.items[0].regular,430);
 assert.equal(suga.items[0].serviceException.through,'2027-01-06');
 assert.match(unavailable(suga,'2026-12-29T12:00'),/一斉休業/);
 assert.match(unavailable(suga,'2027-01-06T12:00'),/一斉休業/);
 assert.equal(unavailable(suga,'2027-01-07T12:00'),'');
 assert.match(accessFor(suga).stop,/龍谷大前深草/);
 assert.equal(suga.walk,null);
});

test('サンチョの両店を店別メニューと別の最寄駅に紐付ける',()=>{
 const [f,k]=shops207.map(shop=>all.find(x=>x.id===shop.id));
 assert.equal(budgetPrice(f),1080);
 assert.equal(budgetPrice(k),1200);
 assert.equal(f.items[0].service[0].closes,840);
 assert.equal(k.items[0].service[0].closes,930);
 assert.match(accessFor(f).stop,/伏見桃山/);
 assert.match(accessFor(k).stop,/京都河原町/);
 assert.match(f.conditions,/予約時は日替わりランチ不可/);
 const neighbor=all.find(x=>x.id==='food-gattsu-momoyama');
 assert.equal(f.address,neighbor.address);
 assert.notDeepEqual([f.lat,f.lng],[neighbor.lat,neighbor.lng]);
});

test('四条の日替わりランチと新堀川のうどんを別の運行情報・食費で比較する',()=>{
 const [ever,udon]=shops208.map(shop=>all.find(x=>x.id===shop.id));
 assert.equal(ever.items[0].regular,770);
 assert.match(ever.conditions,/クーポン.*別/);
 assert.match(accessFor(ever).stop,/烏丸/);
 assert.equal(udon.items[0].regular,980);
 assert.match(udon.conditions,/630円.*試算には採用しない/);
 assert.equal(accessFor(udon).stop,'パルスプラザ前');
 assert.match(unavailable(udon,'2027-01-03T12:00'),/年末年始休業/);
 assert.equal(unavailable(udon,'2027-01-04T12:00'),'');
});

test('嵐山のうどんとそばの税込単品を嵐電嵐山駅に紐付ける',()=>{
 const [oz,iw]=shops210.map(shop=>all.find(x=>x.id===shop.id));
 assert.equal(oz.items[0].regular,850);
 assert.equal(oz.items[0].service[0].closes,960);
 assert.equal(iw.items[0].regular,1000);
 assert.ok(!iw.items[0].service[0].days.includes(3));
 assert.match(iw.conditions,/中学生以上/);
 for(const p of [oz,iw]) assert.equal(accessFor(p).stop,'嵐山駅');
});

test('そばしき嵐山総本店のもりそばを店内通常額で区別する',()=>{
 const p=all.find(x=>x.id===shops211[0].id);
 assert.equal(p.items[0].regular,990);
 assert.match(p.conditions,/追加そば/);
 assert.equal(accessFor(p).stop,'嵐山駅');
 assert.equal(p.walk,1);
});

test('洛西・横大路・梅津の店内通常額と市バス、曜日別の注文時間',()=>{
  const [west,south,umezu]=shops212.map(({id})=>all.find(p=>p.id===id));
  for(const [p,code,price,line,stop,minutes] of [
    [west,'J000024051',1188,29,'国道中山',null],
    [south,'J000021486',1188,81,'横大路車庫前',3],
    [umezu,'J003850399',858,3,'梅津段町',2]
  ]){
    assert.equal(p.priceSource,'https://www.hotpepper.jp/str'+code+'/food/');
    assert.equal(p.items[0].regular,price);
    assert.match(p.hours,/禁煙/);
    const t=foodTransit[p.id];
    assert.deepEqual([t.service,t.stop,t.minutes],[line,stop,minutes]);
    const closed=p!==umezu&&today()==='2027-01-01';
    assert.equal(find({find:stop,budget:'1188'}).includes(p),!closed);
    assert.equal(find({find:p.name,budget:'500to800'}).includes(p),false);
  }
  const available=(p,mealDay,mealTime)=>matches({...p,closure:null},{scope:'all',mealDay,mealTime,budget:'1188'});
  for(const p of [west,south]){
    assert.match(p.items[0].unit,/カルビ.*ライス中/);
    assert.equal(p.closure.from,'2027-01-01');
    assert.equal(p.closure.through,'2027-01-01');
    assert.match(unavailable(p,'2027-01-01T18:00'),/休業/);
    assert.equal(available(p,'2','11:30'),p===south);
    assert.ok(available(p,'6','14:29'));
    assert.ok(!available(p,'6','14:30'));
    assert.ok(available(p,'2','17:00'));
  }
  assert.match(south.access,/81号系統の横大路車庫行き/);
  assert.match(umezu.hours,/年末年始.*未確認/);
  assert.ok(!available(umezu,'1','18:00'));
  assert.ok(available(umezu,'2','22:59'));
  assert.ok(!available(umezu,'2','23:00'));
});

test('烏丸御池・丹波橋・東野・御所西の店別通常額と提供帯を区別する',()=>{
  const [hide,ganga,hayashi,you]=shops213.map(({id})=>all.find(p=>p.id===id));
  for(const [p,price,stop,walk] of [[hide,1000,'烏丸御池駅',3],[ganga,780,'丹波橋駅',3],[hayashi,600,'東野駅',12],[you,720,'丸太町駅',15]]){
    assert.equal(p.items[0].regular,price);
    assert.equal(accessFor(p).stop,stop);
    assert.equal(p.walk,walk);
    assert.match(p.hours,/禁煙/);
  }
  const available=(p,mealDay,mealTime)=>Boolean(mealPrice(matchingMeal(p,{mealDay,mealTime})));
  assert.ok(available(hide,6,'12:00'));
  assert.ok(!available(hide,0,'12:00'));
  assert.ok(!available(hide,6,'13:30'));
  assert.ok(!available(ganga,0,'12:00'));
  assert.match(unavailable(ganga,'2027-01-01T12:00'),/祝日/);
  assert.match(hayashi.conditions,/ハーフ/);
  assert.ok(!available(hayashi,2,'15:00'));
  assert.ok(!available(you,2,'12:00'));
  assert.ok(available(you,2,'18:00'));
});

test('市役所前・梅津・七条大宮・京都駅の通常食と交通を記録する',()=>{
  const [suba,fuji,saka,marron]=shops214.map(({id})=>all.find(p=>p.id===id));
  for(const [p,price,minutes,stop] of [[suba,890,5,'京都市役所前駅'],[fuji,900,3,'梅津段町'],[saka,900,9,'梅小路京都西駅'],[marron,650,7,'京都駅']]){
    assert.equal(p.items[0].regular,price,p.id);
    assert.equal(accessFor(p).walk,`徒歩約${minutes}分`,p.id);
    assert.equal(accessFor(p).stop,stop,p.id);
  }
  assert.equal(suba.items[0].serviceUnknown,true);
  assert.equal(marron.items[0].serviceUnknown,true);
  assert.deepEqual(saka.items[0].service,[{days:[1,2,3,5],opens:720,closes:780}]);
  assert.equal(saka.closure.through,'2027-01-03');
  assert.match(fuji.hours,/一部喫煙可/);
  assert.match(marron.hours,/8:30〜11:30は全面禁煙/);
});

test('叡電沿線・紫野・柊野の店内通常価格と最寄りを区別する',()=>{
  const expected=[[700,'貴船口駅'],[930,'出町柳駅'],[1000,'出町柳駅'],[1000,'鞍馬口駅'],[1100,'出町柳駅'],[1100,'柊野'],[1200,'船岡山'],[1350,'市原駅']];
  assert.equal(shops215.length,expected.length);
  for(const [{id},[price,stop]] of shops215.map((p,i)=>[p,expected[i]])){
    const p=all.find(p=>p.id===id);
    assert.equal(p.items[0].regular,price,id);
    assert.equal(accessFor(p).stop,stop,id);
  }
  const [,,,,tavola,saemon,,aya]=shops215.map(({id})=>all.find(p=>p.id===id));
  assert.deepEqual(tavola.items[0].service[0].days,[3,5]);
  assert.ok(!saemon.items[0].service[0].days.includes(0));
  assert.equal(aya.items[0].service[0].closes,1020);
});

test('紫竹・大宮・一乗寺・高野の通常食と持ち帰り条件を区別する',()=>{
  const expected=[
    ['megumi-marche-omiya',770,'上賀茂御薗橋',/事前注文・店頭受取/],
    ['kokokara-shichiku',750,'北大路駅',/店内/],
    ['goodsunspice-omiya',950,'玄琢下',/店内/],
    ['ukeya-ichijoji',610,'一乗寺駅',/並盛り/],
    ['toripro-rakuhoku-square',754,'茶山・京都芸術大学駅',/持ち帰り/],
    ['sora-scone-takano',900,'一乗寺駅',/店内/]
  ];
  assert.equal(shops216.length,expected.length);
  for(const [suffix,price,stop,mode] of expected){
    const p=all.find(p=>p.id==='food-'+suffix);
    assert.equal(p.items[0].regular,price,p.id);
    assert.match(p.items[0].unit,mode);
    assert.equal(accessFor(p).stop,stop,p.id);
  }
  const [meg,,,uke,tori,sora]=shops216.map(({id})=>all.find(p=>p.id===id));
  assert.match(meg.hours,/2時間前/);
  assert.equal(meg.items[0].serviceUnknown,true);
  assert.deepEqual(uke.items[0].service,[{days:[0,2,3,4,5,6],opens:1020,closes:1380}]);
  assert.equal(tori.closure.through,'2027-01-02');
  assert.deepEqual(sora.items[0].service,[{days:[0,1,4,5,6],opens:660,closes:840}]);
});

test('洛北・北山・下鴨の通常食、店頭受取と年末年始を区別する',()=>{
  const expected=[
    ['kokeshi-misonobashi',900,'上賀茂御薗橋',/並/],
    ['subabihani-kitayama',890,'北山駅',/カレーライスランチ/],
    ['changnoi-kitayama',972,'北山駅',/持ち帰り/],
    ['chojiro-rakuhoku',980,'茶山・京都芸術大学駅',/平日昼/],
    ['maeda-concerthall',700,'北山駅',/クロックムッシュ/],
    ['miyoshiya-shimogamo',1000,'洛北高校前',/カレー/]
  ];
  assert.equal(shops217.length,expected.length);
  for(const [suffix,price,stop,mode] of expected){
    const p=all.find(p=>p.id==='food-'+suffix);
    assert.equal(p.items[0].regular,price,p.id);
    assert.match(p.items[0].unit,mode);
    assert.equal(accessFor(p).stop,stop,p.id);
    assert.equal(p.items[0].student,null);
  }
  const [,,chang,sushi,maeda,miyoshi]=shops217.map(({id})=>all.find(p=>p.id===id));
  assert.match(chang.conditions,/容器代込み/);
  assert.deepEqual(sushi.items[0].service,[{days:[1,2,3,4,5],opens:660,closes:870}]);
  assert.equal(sushi.items[0].serviceException.through,'2027-01-03');
  assert.equal(sushi.closure.through,'2027-01-02');
  assert.deepEqual(maeda.items[0].service[0].days,[0,6]);
  assert.equal(miyoshi.items[0].serviceUnknown,true);
});

test('西賀茂・百万遍・浄土寺の通常食7件は店内価格・交通・例外を区別',()=>{
  const expected=[
    ['yoshi-demachi',650,'出町柳駅',5],
    ['amazon-hyakumanben',800,'元田中駅',5],
    ['tensho-nishigamo',900,'上賀茂御薗橋',5],
    ['shoan-nishigamo',825,'神光院前',3],
    ['beans-goody-kinugasa',600,'わら天神前',5],
    ['restaurant-nishikamo',900,'西賀茂車庫前',1],
    ['bench-jodoji',990,'銀閣寺道',2]
  ];
  assert.equal(shops218.length,expected.length);
  for(const [suffix,price,stop,minutes] of expected){
    const p=all.find(p=>p.id==='food-'+suffix);
    assert.equal(p.items[0].regular,price,p.id);
    assert.equal(p.items[0].student,null,p.id);
    assert.match(p.items[0].unit,/店内/,p.id);
    const route=accessFor(p);
    assert.equal(route.stop,stop,p.id);
    assert.equal(route.walk,`徒歩約${minutes}分`,p.id);
  }
  const [,amazon,tensho,,beans,nishikamo,bench]=shops218.map(({id})=>all.find(p=>p.id===id));
  assert.match(amazon.conditions,/予約時は1人1フードと1ドリンク/);
  assert.equal(tensho.closure.through,'2027-01-01');
  assert.equal(beans.closure.through,'2027-01-03');
  assert.equal(nishikamo.items[0].service[0].days.includes(0),false);
  assert.equal(bench.items[0].serviceUnknown,true);
});

test('東丸太町・松ヶ崎・大学周辺の通常食は税込額と交通を区別',()=>{
  const expected=[
    ['kitada-kumano',650,'熊野神社前',1],
    ['ushimaketa-matsugasaki',850,'松ヶ崎駅',7],
    ['kirintei-fukakusa',700,'藤森駅',10],
    ['cafe-taro-kufs',680,'太秦天神川駅',13],
    ['suigetsu-imakumano',820,'今熊野',10],
    ['yashima-udon-higashiyama',650,'東山駅',1],
    ['spice-room-takano',900,'茶山・京都芸術大学駅',null]
  ];
  assert.equal(shops219.length,expected.length);
  for(const [suffix,price,stop,minutes] of expected){
    const p=all.find(p=>p.id==='food-'+suffix);
    assert.equal(p.items[0].regular,price,p.id);
    assert.equal(p.items[0].student,null,p.id);
    assert.match(p.items[0].unit,/店内/,p.id);
    const route=accessFor(p);
    assert.equal(route.stop,stop,p.id);
    if(minutes!==null)assert.equal(route.walk,`徒歩約${minutes}分`,p.id);
  }
  const [,ushi,,taro,sui,,spice]=shops219.map(({id})=>all.find(p=>p.id===id));
  assert.deepEqual(ushi.items[0].service,[{days:[1,2,3,4,5],opens:690,closes:825}]);
  assert.match(taro.conditions,/学外者も食堂利用可/);
  for(const p of [taro,sui,spice])assert.equal(p.items[0].serviceUnknown,true,p.id);
});

test('衣笠・西院・外大周辺および深草の通常食8件の価格・交通・提供条件',()=>{
  const expected=[
    ['uosei-murasakino',700,'千本北大路',2],
    ['rakukara-mibu',890,'二条駅',7],
    ['yukawa-shokudo-saiin',850,'西院駅',7],
    ['kyokaen-yamanouchi',950,'山ノ内駅',1],
    ['ryuen-mibu',840,'二条駅',8],
    ['iwamotoya-saiin',950,'西院駅',2],
    ['otsuru-fukakusa',750,'龍谷大前深草駅',6],
    ['myoshin-sobaya-taishogun',700,'北野白梅町駅',8]
  ];
  assert.equal(shops220.length,expected.length);
  for(const [suffix,price,stop,minutes] of expected){
    const p=all.find(p=>p.id==='food-'+suffix);
    assert.equal(p.items[0].regular,price,p.id);
    assert.equal(p.items[0].student,null,p.id);
    assert.match(p.items[0].unit,/店内/,p.id);
    const route=accessFor(p);
    assert.equal(route.stop,stop,p.id);
    assert.equal(route.walk,`徒歩約${minutes}分`,p.id);
  }
  const [fish,,,,gyoza,,otsuru,myoshin]=shops220.map(({id})=>all.find(p=>p.id===id));
  assert.equal(fish.items[0].serviceUnknown,true);
  assert.match(otsuru.hours,/第2金曜休.*7名以上は利用不可/);
  assert.equal(otsuru.items[0].serviceUnknown,true);
  assert.equal(gyoza.items[0].service[0].closes,840);
  assert.deepEqual(myoshin.items[0].service[0].days,[0,1,4,5,6]);
});

test('全掲載エリアの食事検索と調査状況は同じ台帳1,500店を数える',()=>{
  const opts={scope:'all'};
  const registered=all.filter(p=>p.category==='食事');
  const results=all.filter(p=>matches(p,opts,'matsu'));
  assert.equal(registeredFoodCount,1500);
  assert.equal(registered.length,registeredFoodCount);
  assert.deepEqual(results.map(p=>p.id),registered.map(p=>p.id));
  assert.equal(coverage.reduce((sum,row)=>sum+row.food,0),registered.filter(p=>coverage.some(row=>row.id===p.area)).length);
  assert.match(coverageView(),/<strong id="registeredFoodCount">1,500<\/strong>/);
});
test('CoCo壱番屋の通常ポークカレーは全掲載支店で地域別価格の廃止を反映',()=>{
  const stores=all.filter(p=>p.priceSource==='https://www.ichibanya.co.jp/menu/detail.html?id=1293');
  assert.equal(stores.length,22);
  for(const p of stores){
    assert.equal(budgetPrice(p),646,p.id);
    assert.ok(p.pricingPolicy&&p.exceptions,p.id);
    assert.doesNotMatch(p.conditions,/21円/);
    assert.ok(!matches(p,{scope:'all',budget:'645'}));
    assert.ok(matches(p,{scope:'all',budget:'646'}));
  }
});

test('定番を初期表示し、通常量の単品主食は予算内の選択肢に残す',()=>{
  for(const [id,amount] of [['takabashi-shijo-kawaramachi',880],['takabashi-yokoji',850],['takabashi-kyoto-east',850]]){
    const p=shop(id);
    assert.equal(budgetPrice(p),amount);
    assert.match(p.unit,/たかばしラーメン/);
    assert.equal(total(matchingMeal(p,{budget:'700'}),{round:0}),690);
    assert.ok(!matches(p,{scope:'all',genre:'ラーメン',budget:'700'}));
  }
  const hide=shop('hide-hanare-oike');
  assert.equal(total(matchingMeal(hide,{budget:'700'}),{round:0}),700);
  assert.equal(total(matchingMeal(hide,{find:'特選しゃぶしゃぶ定食'}),{round:0}),1500);
  for(const id of ['hama-yamashina-nagitsuji','hama-kyoto-rakusai','hamazushi-mibu','hamazushi-kinkakuji','hamazushi-shinhorikawa']){
    const p=shop(id);
    assert.deepEqual(p.foodType,['寿司']);
    assert.match(p.unit,/5皿/);
    assert.equal(total(p,{round:0}),110*5);
    assert.ok(!matches(p,{scope:'all',budget:'500'}));
  }
  const kei=shop('kitchen-kei-saiin');
  assert.match(kei.unit,/おばんざい.*唐揚げ/);
  assert.ok(!matches(kei,{scope:'all',budget:'1000'}));
});

test('李朝園 京都二条店はスープ付きのピビンパ丼一食を比較する',()=>{
 const bowl=all.find(p=>p.id==='food-richouen-bivi-nijo');
 assert.equal(bowl.unit,'ピビンパ丼（スープ付き）');
 assert.equal(budgetPrice(bowl),600);
 assert.ok(!matches(bowl,{scope:'all',budget:'550'}));
 assert.ok(matches(bowl,{scope:'all',budget:'600'}));
 assert.equal(total(bowl,{round:0}),600);
});

test('喫茶のドリンク必須額とくら寿司の持ち帰り価格帯を比較と絞り込みでそろえる',()=>{
 const muucho=all.find(p=>p.id==='food-kissa-muucho-teramachi');
 const an=all.find(p=>p.id==='food-cafean-goshominami');
 for(const [p,yen,limit] of [[muucho,1300,750],[an,1600,1600]]){
  assert.match(p.conditions,/1人1ドリンク/);
  assert.equal(total(p,{round:0}),yen);
  assert.equal(matches(p,{scope:'all',budget:String(limit-1)}),false);
  assert.equal(matches(p,{scope:'all',budget:String(limit)}),true);
 }
 assert.deepEqual(muucho.items.map(({key})=>total(selectMeal(muucho,key),{round:0})),[1300,1000,750]);
 assert.equal(matches(muucho,{scope:'all',budget:'999',find:'ホットサンド'}),false);
 for(const key of ['kura-yamashina','kura-kyoto-kuze','kura-daigo','kura-fushimi-morimachi']){
  const p=all.find(s=>s.id==='food-'+key);
  assert.equal(total(p,{round:0}),750);
  assert.equal(p.priceSource,'https://www.kurasushi.co.jp/takeout/');
  assert.equal(matches(p,{scope:'all',budget:'749'}),false);
  assert.equal(matches(p,{scope:'all',budget:'750'}),true);
 }
});

test('天丼元亀の代表は丼、800円の麺は別の一食。松屋の共通価格は参考のまま',()=>{
 const moto=all.find(p=>p.id==='food-motokame');
 assert.equal(moto.unit,'野菜天丼');
 assert.equal(total(moto,{round:0}),1100);
 assert.ok(!matches(moto,{scope:'all',budget:'800',genre:'丼'}));
 for(const genre of ['うどん','そば']){
  const option=matchingMeal(moto,{budget:'800',genre});
  assert.equal(total(option,{round:0}),800);
 }
 const matsuya=all.find(p=>p.id==='food-matsuya-ritsumei');
 assert.equal(matsuya.reference.amount,480);
 assert.equal(budgetPrice(matsuya),null);
 assert.equal(total(matsuya,{round:0}),null);
});

test('食事の掲載例は確認済み価格と区別し、通常の単品主食も予算内で選べる',()=>{
  for(const [key,amount,caption] of [
    ['jokigen-oike',980,'昼の席料は要確認'],['tobariya-kyotoeki',1200,'席料込みの試算'],
    ['mcd-aeon-katsuragawa',190,'全国下限'],['bikaen-momo',431,'税込試算'],
    ['kirameki-yokoji',870,'税込要確認'],['kirintei-fukakusa',700,'掲載写真'],
    ['lighthouse-wakuwaku-suzaku',500,'税込要確認'],['asahi-bento-yamashina',500,'2025年'],
  ]){
    const p=shop(key);
    assert.equal(budgetPrice(p),amount);
    assert.ok(priceInfo(p).label.includes(caption),key);
    assert.doesNotMatch(priceInfo(p).label,/支店確認済み/);
    assert.match(mealDetail(p),/食事代の目安/);
    assert.doesNotMatch(mealDetail(p),/支店のメニュー（税/);
  }
  assert.match(priceInfo(shop('kirintei-fukakusa')).label,/提供日時未確認/);
  assert.match(shop('nomidokoro-ai').basis,/店内注文例/);
  assert.match(priceInfo(shop('nakau-kita')).label,/支店確認済み/);
  assert.equal(mealPrice(shop('purukogi')),1300);
});

test('昼のメニューを提供時間外の価格比較に使わない',()=>{
  for(const [id,start,end,price] of [
    ['lighthouse-wakuwaku-suzaku','11:45','14:00',500],
    ['cocon-kyoto','11:00','14:00',1280],
    ['nakamuraya-cafe-iwakura','11:00','15:00',550],
  ]){
    const cost=(mealTime,mealDay=2)=>mealPrice(matchingMeal(shop(id),{mealDay,mealTime}));
    assert.equal(cost('10:59'),null);
    const closed=id==='nakamuraya-cafe-iwakura'&&today()>='2027-01-01'&&today()<='2027-01-03';
    assert.equal(cost(start),closed?null:price);
    assert.equal(cost(end),null);
    if(id==='lighthouse-wakuwaku-suzaku')assert.equal(cost('12:00',6),null);
  }
});

test('ガストは店舗指定の価格表、通常ランチ休止、十条通のグランドメニューを区別',()=>{
  const at=(id,mealDay,mealTime,date='2027-01-05')=>unavailable({...shop(id),plan:{mealDay,mealTime}},date+'T12:00');
  for(const [id,pattern] of [['gusto-nishikyogoku','b'],['gusto-takaragaike','b'],['gusto-sagano','e'],['gusto-tokiwa','e']]){
    const p=shop(id);
    assert.ok(p.priceSource.includes('261222_gt_menu_lunch_'+pattern+'-pattern/'));
    assert.equal(p.items[0].regular,879);
    for(const d of ['2026-12-29','2027-01-03'])assert.match(at(id,2,'12:00',d),/ランチ販売休止/);
    for(const d of ['2026-12-28','2027-01-04'])assert.equal(at(id,1,'10:30',d),'');
    for(const [day,time] of [[1,'10:29'],[5,'17:00'],[0,'12:00'],[6,'12:00']])assert.match(at(id,day,time),/時間外/);
  }
  const id='gusto-kyoto-jujodori',p=shop(id);
  assert.match(p.priceSource,/261222_gt_menu_gm_e-pattern/);
  assert.equal(p.items[0].regular,956);
  assert.equal(at(id,2,'12:00','2026-12-29'),'');
  assert.match(at(id,2,'10:29'),/時間外/);
  assert.equal(at(id,2,'21:59'),'');
  assert.match(at(id,2,'22:00'),/深夜/);
});
test('京都の支店別メニュー、持ち帰り、年始の休業と共通ランチを分ける',()=>{
  for(const [key,amount,from,through] of [
    ['katsuya-kamikatsura',680,'2027-01-01','2027-01-01'],['katsuya-kitayama',682,'2027-01-01','2027-01-01'],
    ['katsuya-kyoto-daigo',682,'2026-12-31','2027-01-02'],['yebisu-enmachi',930,'2026-12-31','2027-01-04'],
    ['yebisu-yamashina-honten',930,'2027-01-01','2027-01-01'],['gohanya-kisshoin',650,'2026-12-31','2027-01-03'],
    ['gohanya-yamashina',650,'2026-12-30','2027-01-03']
  ]){
    const p=shop(key);
    assert.equal(p.items[0].regular,amount);
    assert.deepEqual([p.closure.from,p.closure.through],[from,through]);
    for(const d of [from,through])assert.match(unavailable(p,d+'T12:00'),/休業/);
    assert.equal(unavailable(p,'2027-01-05T12:00'),'');
  }
  assert.match(shop('katsuya-kamikatsura').priceSource,/takeout-1/);
  assert.match(shop('katsuya-kitayama').priceSource,/gm-katsuben/);
  assert.match(shop('hokusai-nishioji').hours,/21:00/);
  for(const id of ['gohanya-kisshoin','gohanya-yamashina','earth-enmachi','earth-doshisha','earth-ichijoji','earth-nakadachiuri']){
    const p=shop(id),at=(mealTime,mealDay=2)=>unavailable({...p,plan:{mealTime,mealDay}},'2027-01-05T12:00');
    assert.match(p.priceCaption,/共通額/);assert.ok(p.priceEstimate);
    assert.equal(at('12:00'),'');
    assert.match(at(id.startsWith('earth')?'15:00':'14:00'),/時間外/);
    if(id==='earth-doshisha')assert.match(at('12:00',0),/時間外/);
  }
});

test('京都の支店別価格表で税込額と別支店、休止期間を区別する',()=>{
  for(const [key,code] of [
    ['maru-city',110843],['marugame-aeon-gojo',110966],['marugame-aeon-katsuragawa',110933],
    ['marugame-aeon-kitaoji',110948],['marugame-fushimi-shimotoba',110584],['marugame-kisshoin',110186],
    ['marugame-kyoto',110452],['marugame-kyoto-family',110038],['marugame-kyotohigashi',111275],
    ['marugame-rakusai',110083],['maru-rakuhoku',111262]
  ]){
    const p=shop(key);
    assert.equal(p.priceSource,'https://stores.marugame.com/'+code);
    assert.equal(p.items[0].regular,code===111262?590:390);
    assert.equal(p.checked,'2026-12-29');
    assert.equal(unavailable(p,'2027-01-03T12:00'),'');
    if([110843,110584,110186,111275,110083,111262].includes(code))assert.match(unavailable(p,'2027-01-02T12:00'),/休業/);
  }
  assert.equal(shop('marugame-aeon-kitaoji').source,'https://stores.marugame.com/110948');
  assert.match(unavailable(shop('marugame-kyoto-family'),'2027-01-01T12:00'),/休業/);
  assert.equal(unavailable(shop('marugame-kyoto-family'),'2027-01-02T12:00'),'');
  for(const [key,code] of [['aeon-gojo',521],['momo',532],['rakunan',695],['kawaramachi-sanjo',744]]){
    const p=shop('saintmarc-'+key);
    assert.ok(p.priceSource.includes('/shop/'+code+'/menu/category/hotsand2/'));
    assert.equal(p.items[0].regular,code===744?550:520);
    assert.match(p.conditions,/単品は休止一覧に記載なし/);
    assert.equal(p.items[0].serviceException,undefined);
  }
});
test('事業者の店内税別表示・日替わり実例・弁当の年末年始休止を分ける',()=>{
  const at=(id,mealDay,mealTime)=>unavailable({...shop(id),plan:{mealDay,mealTime}},'2027-01-19T12:00');
  assert.equal(shop('yoshoku-kobo-omiya').items[0].regular,715);
  assert.equal(at('yoshoku-kobo-omiya',2,'11:30'),'');
  assert.match(at('yoshoku-kobo-omiya',1,'12:00'),/時間外/);
  assert.match(at('yoshoku-kobo-omiya',2,'14:00'),/時間外/);
  assert.equal(at('yoshoku-kobo-omiya',2,'17:00'),'');
  assert.match(at('kiraku-mibu-sai',2,'12:00'),/時間外/);
  assert.equal(at('kiraku-mibu-sai',3,'12:00'),'');
  assert.match(at('nishimura-furukawa',2,'17:30'),/時間外/);
  assert.match(unavailable(shop('sakaetei-nishijin'),'2026-12-31T12:00'),/休業/);
  assert.equal(unavailable(shop('sakaetei-nishijin'),'2027-01-04T12:00'),'');
});

test('大戸屋の支店別定食ときん太の通常ランチ・年末年始休止を区別する',()=>{
  for(const [key,code] of [['ootoya-nishiki',27286],['otoya',22370]]){
    assert.ok(shop(key).priceSource.includes('/'+code));
    assert.equal(shop(key).items[0].regular,980);
  }
  assert.equal(unavailable(shop('otoya'),'2027-01-01T12:00'),'');
  for(const id of ['ootoya-nishiki','tokutoku-rakusai','mcd-racto-yamashina']){
    assert.match(unavailable(shop(id),'2027-01-01T12:00'),/休業/);
    assert.equal(unavailable(shop(id),'2027-01-02T12:00'),'');
  }
  for(const id of ['kinta-akaike','kinta-nagitsuji']){
    const p=shop(id);
    for(const date of ['2026-12-27','2026-12-29','2027-01-03'])assert.match(unavailable(p,date+'T12:00'),/ランチ販売休止/);
    assert.match(unavailable(p,'2027-01-01T12:00'),/休業/);
    assert.equal(unavailable(p,'2027-01-04T12:00'),'');
    const at=(mealDay,mealTime)=>unavailable({...p,plan:{mealDay,mealTime}},'2027-01-16T12:00');
    assert.equal(at(6,'11:00'),'');
    assert.match(at(6,'15:00'),/時間外/);
    assert.match(at(0,'12:00'),/時間外/);
    assert.match(p.conditions,/祝日/);
  }
  assert.match(unavailable(shop('kinta-nagitsuji'),'2027-01-02T12:00'),/休業/);
  assert.match(unavailable(shop('kinta-akaike'),'2027-01-02T12:00'),/ランチ販売休止/);
});
test('京都の通常の一食を残し、税区分・提供時刻・支店差を区別する',()=>{
  for(const [id,amount] of [['kiramekinotori-honten',850],['kirameki-yokoji',870],['ramenfuji-honten',900],['kyoyama-furukawa',690]]){
    assert.equal(shop(id).items[0].regular,amount);
    assert.match(shop(id).priceCaption,/税込要確認/);
  }
  for(const id of ['gyukaku-gojo','gyukaku-aeon-rakunan','gyukaku-katsuragawa','machikadoya-gojo','meshiya-nishikyogoku','gindaco-aeon-katsuragawa']){
    assert.match(shop(id).priceCaption,/店舗適用要確認/);
  }
  assert.match(shop('ramenfuji-honten').hours,/19:00/);
  const at=(id,mealDay,mealTime)=>unavailable({...shop(id),plan:{mealDay,mealTime}},'2027-01-20T12:00');
  assert.equal(at('cafe-moonmoon',3,'11:30'),'');
  assert.match(at('cafe-moonmoon',2,'12:00'),/時間外/);
  assert.match(at('cafe-moonmoon',3,'14:00'),/時間外/);
  assert.match(at('tourbillon-saiin',3,'10:59'),/時間外/);
  assert.match(at('ramenfuji-honten',3,'19:00'),/時間外/);
  assert.match(at('kyoyama-furukawa',0,'12:00'),/時間外/);
});

test('但馬屋の定量ランチは学割の複数人コースと別に扱い、正月は昼の比較を止める',()=>{
  for(const key of ['tajima-donki','tajima-shijo']){
    const p=shop(key);
    assert.equal(p.items[0].regular,1485);
    assert.equal(p.priceEstimate,true);
    assert.match(p.priceCaption,/1人利用は要確認/);
    assert.match(p.conditions,/最低利用人数と最終入店時刻は店舗に要確認/);
    assert.match(p.unit,/豚ロース150g/);
    assert.equal(p.items[0].genre,'定食');
    assert.deepEqual(p.perks,['学割']);
    assert.match(p.conditions,/学生2名以上/);
    assert.equal(selectMeal(p,'meal','student').price,1485);
    assert.equal(p.priceSource,p.benefitSource.replace('student-discount-course','launch'));
    assert.equal(unavailable(p,'2026-12-31T12:00'),'');
    for(const d of ['01','02','03'])assert.match(unavailable(p,'2027-01-'+d+'T12:00'),/定量ランチ休止/);
    assert.equal(unavailable(p,'2027-01-04T12:00'),'');
    assert.equal(p.closure,undefined);
    assert.match(unavailable({...p,plan:{mealTime:'16:00'}},'2027-01-04T12:00'),/時間外/);
  }
});
test('京都の店別価格は一般の一食を使い、子供用・単品のからあげ・別の価格表を除く',()=>{
  const at=(key,mealDay,mealTime)=>unavailable({...shop(key),plan:{mealDay,mealTime}},'2027-01-20T12:00');
  const b=shop('horimaru-horikawa');
  assert.equal(b.price,862);
  assert.match(b.unit,/創業からあげ弁当/);
  assert.equal(b.priceSource,'https://honkinohonpo.com/menu/menu-new-daruma/');
  assert.equal(b.reference,undefined);
  assert.match(at('horimaru-horikawa',5,'10:00'),/時間外/);
  assert.equal(at('horimaru-horikawa',5,'11:00'),'');
  assert.equal(shop('daimin-fushimi-azumacho').price,800);
  assert.match(shop('daimin-fushimi-azumacho').conditions,/子供ラーメン/);
  assert.match(at('daimin-fushimi-azumacho',3,'12:00'),/時間外/);
  assert.equal(shop('jinjyu-shimogamo').price,1300);
  assert.equal(at('jinjyu-shimogamo',2,'12:00'),'');
  assert.match(at('jinjyu-shimogamo',3,'12:00'),/時間外/);
  assert.match(at('jinjyu-shimogamo',2,'15:00'),/時間外/);
  assert.match(at('kakutani-shogoin',2,'17:30'),/時間外/);
  assert.match(shop('stand-shinkyogoku').priceCaption,/公式と差/);
});

test('神座の共通下限は洛南の比較に使わず、祇園の支店掲載額と区別する',()=>{
  const r=shop('kamukura-rakunan'),g=shop('kamukura-gion');
  assert.equal(r.reference.amount,760);
  assert.equal(r.reference.minimum,true);
  assert.equal(r.reference.source,'https://kamukura.co.jp/menu/');
  assert.equal(mealPrice(r),null);
  assert.equal(budgetPrice(r,true),null);
  assert.equal(g.price,820);
  assert.match(g.priceCaption,/現行額要確認/);
});
test('通常の一食とセット飲料・キッズ・持ち帰りを区別し、定休日や昼夜の間は除外する',()=>{
  const at=(key,mealDay,mealTime)=>unavailable({...shop(key),plan:{mealDay,mealTime}},'2027-01-20T12:00');
  const k=shop('karafune-kumano');
  assert.equal(k.price,980);
  assert.match(k.unit,/ビーフカレー/);
  assert.match(k.priceSource,/2612kumano\.pdf#page=8$/);
  assert.match(k.conditions,/一人一品/);
  assert.equal(shop('aburasobada-katsuragawa').price,928);
  assert.match(at('aburasobada-katsuragawa',2,'20:30'),/時間外/);
  assert.equal(at('fuji-otesuji',2,'12:00'),'');
  assert.match(at('fuji-otesuji',3,'12:00'),/時間外/);
  assert.match(at('yukou-honten-oike',2,'16:00'),/時間外/);
  assert.match(at('yukou-honten-oike',4,'12:00'),/時間外/);
  assert.equal(shop('inoue-gyoza-demachi').price,600);
  assert.equal(budgetPrice(shop('takayasu'),true),null);
  assert.match(shop('gokkei').hours,/11:00〜19:00/);
  assert.match(shop('chinyu').hours,/12\/31は11:00〜17:00/);
});

test('店別の昼限定・ラストオーダー・夜のみ営業を区別し、子ども用や学割を通常額に使わない',()=>{
  const at=(key,mealDay,mealTime)=>unavailable({...shop(key),plan:{mealDay,mealTime}},'2027-01-20T12:00');
  for(const [key,amount,end] of [
    ['annapurna-jujo',790,'14:30'],
    ['kiran-konoe',890,'15:00'],['koko-shimogamo',1000,'14:00'],
    ['primavera-kitano',1300,'14:00']
  ]){
    assert.equal(shop(key).price,amount,key);
    assert.equal(at(key,4,'12:00'),'',key);
    assert.match(at(key,4,end),/時間外/,key);
  }
  assert.match(at('koko-shimogamo',2,'12:00'),/時間外/);
  assert.match(at('yosaku-fujinomori',4,'12:00'),/時間外/);
  assert.equal(at('yosaku-fujinomori',4,'17:30'),'');
  assert.match(at('yosaku-fujinomori',1,'18:00'),/時間外/);
  assert.equal(shop('yosaku-fujinomori').price,780);
  assert.match(shop('shorai-gojo').unit,/大人/);
  assert.match(shop('kiran-konoe').conditions,/学生ランチ790円/);
  for(const [key,date] of [['ikeya-ryoanji','2023-06-09'],['taj-shimogamo','2018-03-07']]){
    const p=shop(key);
    assert.equal(p.historical.asOf,date);
    assert.equal(budgetPrice(p,true),null);
    assert.equal(total(p,{round:0}),null);
  }
  assert.match(at('tempura-goen-maru',4,'16:00'),/時間外/);
});

test('税込・商品・入店条件が未確定の店は出典を残して予算と合計から除外',()=>{
  for(const [key,amount] of [
    ['shorai-gojo',700],['menbo-shijo',750],['mendoraku-dai',750],['kinyasu-maru',790],
    ['horin-kuinabashi',825],['chishokufu-enmachi',880],['roman-fujinomori',950],['kanade-maru',950],
    ['umamiryuu-nishikyogoku',750],['raizanken-misasagi',600],['hachi-nishinoyama',850],['tempura-goen-maru',1200]
  ]){
    const p=shop(key);
    assert.equal(p.evidence.amount,amount,key);
    assert.match(p.evidence.source,/^https:/);
    assert.ok(p.evidence.note);
    assert.equal(budgetPrice(p,true),null,key);
    assert.equal(total(p,{round:520}),null,key);
  }
  assert.equal(shop('raizanken-misasagi').evidence.asOf,'2013-12-08');
  assert.match(shop('raizanken-misasagi').unit,/みそラーメン・しおラーメン/);
  assert.match(shop('yosaku-fujinomori').basis,/公式サイト/);
  for(const key of ['koko-shimogamo','primavera-kitano','juju-kamikatsura','annapurna-jujo','kiran-konoe']){
    assert.match(shop(key).basis,/ホットペッパー/);
    assert.doesNotMatch(shop(key).basis,/公式/);
  }
});

test('店別の通常ランチを比較し、定休日・注文締切・持ち帰り額や子ども料金を除く',()=>{
  const at=(key,mealDay,mealTime)=>unavailable({...shop(key),plan:{mealDay,mealTime}},'2027-01-20T12:00');
  for(const [key,amount,end,off] of [
    ['wanon-yamanouchi',850,'13:30',1],['cafe-manoir-saiin',800,'14:30',2],
    ['asotora-fushimi',1080,'14:00',6],['ito-fukakusa',1100,'13:30',4]
  ]){
    assert.equal(shop(key).price,amount,key);
    assert.equal(at(key,3,'12:00'),'',key);
    assert.match(at(key,3,end),/時間外/,key);
    assert.match(at(key,off,'12:00'),/時間外/,key);
  }
  assert.match(shop('wanon-yamanouchi').priceSource,/strJ004698590\/lunch/);
  assert.match(at('wanon-yamanouchi',3,'18:00'),/時間外/);
  const asotora=shop('asotora-fushimi');
  assert.equal(asotora.type,'定食');
  assert.match(asotora.unit,/日替り定食/);
  assert.equal(asotora.priceSource,'https://gohanya-asoko.com/lunch/');
  assert.equal(shop('cafelounge-rin-terrsa').regular,950);
  assert.equal(shop('iwawo-arashiyama').regular,1000);
  assert.equal(shop('orange-house-fukakusa').regular,900);
  assert.match(asotora.unit,/祝日を除く/);
  for(const day of [0,1,6])assert.match(at('asotora-fushimi',day,'12:00'),/時間外/);
  for(const day of [2,3,4,5])assert.equal(at('asotora-fushimi',day,'11:00'),'');
  assert.equal(at('wanon-yamanouchi',3,'13:29'),'');
  assert.equal(at('cafe-manoir-saiin',3,'14:29'),'');
  for(const [key,amount] of [
    ['satonoya-mototanaka',1090],['daimonji-jodoji',780],['kenko-plus-mukaijima',780],
    ['hoanhoan-sagano',1144],['mogura-yoshida',880],['charming-kamishichiken',1000],['anne-ebisugawa',950]
  ]){
    const p=shop(key);
    assert.equal(p.evidence.amount,amount,key);
    assert.ok(p.evidence.note&&p.evidence.source.startsWith('https://'),key);
    assert.equal(budgetPrice(p,true),null,key);
    assert.equal(total(p,{round:520}),null,key);
  }
});

test('店別の改定日・昼夜の中断・休業を区別し、小サイズや割引を通常予算に使わない',()=>{
  const at=(key,mealDay,mealTime)=>unavailable({...shop(key),plan:{mealDay,mealTime}},'2027-01-20T12:00');
  for(const [key,regular,end,night] of [
    ['shimotaya-yamashina',550,'14:30','17:30'],
    ['katsurai-bivi',1290,'14:45','17:00'],
    ['fukunaga-katsura',950,'15:00','17:30']
  ]){
    assert.equal(shop(key).regular,regular,key);
    assert.equal(at(key,5,'12:00'),'',key);
    assert.match(at(key,5,end),/時間外/,key);
    assert.equal(at(key,5,night),'',key);
  }
  assert.match(at('shimotaya-yamashina',4,'18:00'),/時間外/);
  assert.match(at('shimotaya-yamashina',0,'12:00'),/時間外/);
  assert.equal(at('katsurai-bivi',6,'16:00'),'');
  assert.match(at('fukunaga-katsura',1,'12:00'),/時間外/);
  assert.match(shop('fukunaga-katsura').conditions,/2026年8月1日/);
  assert.doesNotMatch(shop('fukunaga-kuze-honten').conditions,/桂店の900円/);
  assert.match(shop('shimotaya-yamashina').priceSource,/shimotaya-kyoto/);
  assert.match(shop('katsurai-bivi').priceSource,/katsurai-nijo/);
  assert.equal(shop('mini-nepal-higashiyama').regular,800);
  assert.equal(shop('briant').regular,1320);
  assert.match(shop('briant').unit,/ミックスサンド/);
  assert.match(at('briant',2,'10:59'),/時間外/);
  assert.equal(at('briant',2,'11:00'),'');
  assert.match(at('briant',2,'17:00'),/時間外/);
  assert.equal(at('coco-kokocafe-fushimi',5,'12:00'),'');
  assert.match(at('coco-kokocafe-fushimi',6,'12:00'),/時間外/);
  assert.match(shop('su-casa-kangetsukyo').conditions,/要予約/);
  assert.equal(mealPrice(shop('su-casa-kangetsukyo')),null);
  for(const [id,amount] of [['elfa-cafe',800],['taj-kamikatsura-morishita',850],['su-casa-kangetsukyo',700]]){
    const p=shop(id);
    assert.equal(p.evidence.amount,amount,id);
    assert.ok(p.evidence.source.startsWith('https://')&&p.evidence.note.includes('税込'));
    assert.equal(budgetPrice(p,true),null,id);
    assert.equal(total(p,{round:520}),null,id);
  }
  assert.match(shop('mini-nepal-higashiyama').conditions,/白ご飯を使わない/);
  assert.match(shop('briant').conditions,/一品料理/);
  assert.doesNotMatch(shop('fukunaga-kuze-honten').conditions,/桂店|8月1日/);
  const ortus=all.find(p=>p.id==='ortus');
  assert.match(unavailable(ortus,'2027-01-06T12:00'),/休業/);
  assert.equal(mealPrice(ortus),null);
});

test('寺町の日替りは普通盛りを比較し、朝食・持ち帰り・金曜割引・休業を分ける',()=>{
  const key='kisoba-tokiwa-teramachi',tokiwa=shop(key);
  assert.equal(tokiwa.regular,980);
  assert.match(tokiwa.unit,/日替り定食.*普通ライス/);
  assert.match(tokiwa.priceSource,/tokiwa\.g3\.xrea/);
  const at=(mealDay,mealTime)=>unavailable({...tokiwa,plan:{mealDay,mealTime}},'2027-01-21T12:00');
  assert.equal(at(4,'12:00'),'');
  assert.match(at(3,'12:00'),/時間外/);
  assert.match(at(4,'15:30'),/時間外/);
  assert.match(shop('sarasa-nishijin').priceCaption,/昼.*要確認/);
  const sakai=shop('misono-sakai'),james=shop('james');
  assert.match(sakai.conditions,/過去.*現行.*店頭で確認/);
  assert.equal(shop('sarasa-nishijin').priceEstimate,true);
  assert.match(shop('sarasa-nishijin').basis,/来店記事/);
  assert.match(james.hours,/14:00.*21:30/);
  assert.equal(mealPrice(sakai),null);
  assert.equal(james.regular,1040);
  assert.match(james.unit,/ハンバーグ.*S・店内/);
  assert.match(james.conditions,/ライス・味噌汁・サラダ付き/);
  assert.equal(mealPrice(james),stopJames?null:1040);
  const order=mealTime=>unavailable({...james,plan:{mealDay:4,mealTime}},'2027-01-07T12:00');
  for(const time of ['11:30','13:59','17:00','21:29'])assert.equal(order(time),'');
  for(const time of ['11:29','14:00','16:59','21:30'])assert.match(order(time),/時間外/);
  for(const day of ['2026-12-30','2027-01-04'])assert.match(unavailable(james,day+'T12:00'),/休業/);
  for(const day of ['2026-12-29','2027-01-05'])assert.doesNotMatch(unavailable(james,day+'T12:00'),/休業/);
});
