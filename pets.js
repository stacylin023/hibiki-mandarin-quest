/* Pet buddies for Mandarin Quest.
   To match a pet to its photo, change its colours in PETS or its markings in coat().
   To add an item, add a row to ITEMS and a drawing to DRAW (or RIDES / SCENES). */
(function(){
var PETS={
 hibiki:{name:'Hibiki',zh:'胡麻柴犬',py:'húmá cháiquǎn',en:'sesame Shiba Inu',dog:1,fur:'#b1804f',dark:'#3b332f',light:'#fbf3e6',eye:'#2a1a12',leg:'#cfa06c',paw:'#f3e2c6',ear:'#94653f',earIn:'#d9c3a6',nose:'#1c1412',
  L:['#fdf3ea','#f9e2d2','#eccdb8','#b23c2c'],D:['#1f1714','#3a2a24','#54403a','#f29480']},
 lupin:{name:'Lupin',zh:'虎斑緬因貓',py:'hǔbān miǎnyīnmāo',en:'tabby Maine Coon',fluffy:1,fur:'#94765a',dark:'#3a2b20',light:'#ffffff',eye:'#8fae62',leg:'#ffffff',paw:'#ffffff',ear:'#7d624b',earIn:'#d8b9a6',nose:'#ef9a9a',
  L:['#f3f6ea','#e2ebd2','#c9d6b4','#3d6a32'],D:['#161b13','#28321f','#414e35','#a3d08c']},
 mugi:{name:'Mugi',zh:'布偶貓',py:"bù'ǒu māo",en:'Ragdoll',fluffy:1,fur:'#ead3b0',dark:'#33211a',light:'#fbeed8',eye:'#a9cfec',leg:'#7d5a43',paw:'#33211a',ear:'#33211a',earIn:'#6b4a3a',nose:'#150d0a',
  L:['#eef4fc','#dbe8f8','#bdd2ec','#2b5da6'],D:['#131a24','#22303f','#3a4c63','#94bdf4']},
 asher:{name:'Asher',zh:'孟加拉貓',py:'mèngjiālā māo',en:'Bengal',fur:'#7b563c',dark:'#1f1511',light:'#d9b78e',eye:'#a6cfd8',leg:'#a58362',paw:'#6b4e3a',ear:'#5b4030',earIn:'#d99a7c',nose:'#b5664e',
  L:['#f8f1ea','#eadccd','#d6c0aa','#7a4526'],D:['#1b1512','#342821','#4d3c32','#e0ab84']}
};
var IDS=Object.keys(PETS);
var SLOTS=[['ride','交通工具','Transport'],['hat','帽子','Hats'],['face','眼鏡','Glasses'],['neck','脖子','Neck'],['top','衣服','Clothes'],['scene','地方','Places']];
// learner level that unlocks each of the first items
var LV={tie: 2, glasses: 2, skate: 3, cap: 4, tee: 5, bike: 6, beach: 7, scarf: 8, party: 9, shades: 12, moto: 13, knit: 14, sedan: 17, city: 19, helmet: 21, medal: 22, suit: 23, sport: 24, track: 25, race: 30, crown: 35, space: 38, ship: 40, bow: 1, harness: 1, park: 1};
// id, slot, old XP rule (kept so nobody loses an item they already earned), Chinese, pinyin, English, thumbnail viewBox, learner level, pet level
var ITEMS=[
 ['skate','ride',40,'滑板','huábǎn','skateboard','90 215 220 60'],
 ['bike','ride',100,'腳踏車','jiǎotàchē','bicycle','55 115 290 155'],
 ['moto','ride',250,'機車','jīchē','motorbike','50 120 300 150'],
 ['sedan','ride',450,'轎車','jiàochē','sedan','15 110 370 160'],
 ['sport','ride',700,'跑車','pǎochē','sports car','10 130 380 140'],
 ['race','ride',1000,'賽車','sàichē','race car','10 140 380 130'],
 ['ship','ride',1500,'太空船','tàikōngchuán','spaceship','60 10 280 260'],
 ['bow','hat',0,'蝴蝶結','húdiéjié','bow','100 14 50 44'],
 ['cap','hat',60,'棒球帽','bàngqiúmào','baseball cap','50 6 116 60'],
 ['party','hat',200,'派對帽','pàiduìmào','party hat','60 -22 80 80'],
 ['helmet','hat',400,'安全帽','ānquánmào','helmet','38 2 124 82'],
 ['crown','hat',900,'皇冠','huángguān','crown','58 2 84 56'],
 ['glasses','face',30,'眼鏡','yǎnjìng','glasses','48 62 104 44'],
 ['shades','face',300,'太陽眼鏡','tàiyáng yǎnjìng','sunglasses','48 62 104 44'],
 ['tie','neck',15,'領結','lǐngjié','bow tie','70 124 60 32'],
 ['scarf','neck',150,'圍巾','wéijīn','scarf','52 118 96 72'],
 ['medal','neck',550,'獎牌','jiǎngpái','medal','62 124 76 66'],
 ['harness','top',0,'胸背帶','xiōngbēidài','harness','36 116 128 78'],
 ['tee','top',80,'T恤','T xù','T-shirt','36 116 128 78'],
 ['knit','top',350,'毛衣','máoyī','jumper','36 116 128 78'],
 ['suit','top',650,'賽車服','sàichēfú','racing suit','36 116 128 78'],
 ['park','scene',0,'公園','gōngyuán','park','0 0 400 300'],
 ['beach','scene',120,'海邊','hǎibiān','beach','0 0 400 300'],
 ['city','scene',380,'城市','chéngshì','city','0 0 400 300'],
 ['track','scene',800,'賽車場','sàichēchǎng','race track','0 0 400 300'],
 ['space','scene',1300,'太空','tàikōng','outer space','0 0 400 300'],
 ['bus','ride',1e9,'公車','gōngchē','bus','15 80 370 190',10,0],
 ['train','ride',1e9,'火車','huǒchē','train','15 90 370 180',20,0],
 ['balloon','ride',1e9,'熱氣球','rèqìqiú','hot-air balloon','100 -10 200 285',28,0],
 ['plane','ride',1e9,'飛機','fēijī','plane','15 110 370 150',33,0],
 ['straw','hat',1e9,'草帽','cǎomào','straw hat','36 4 128 62',11,0],
 ['chef','hat',1e9,'廚師帽','chúshīmào','chef\'s hat','50 -26 100 86',16,0],
 ['phones','hat',1e9,'耳機','ěrjī','headphones','34 14 132 92',31,0],
 ['wizard','hat',1e9,'巫師帽','wūshīmào','wizard hat','34 -44 132 108',34,0],
 ['grad','hat',1e9,'博士帽','bóshìmào','graduation cap','36 2 128 62',39,0],
 ['hearts','face',1e9,'愛心眼鏡','àixīn yǎnjìng','heart glasses','48 62 104 46',26,0],
 ['flowers','neck',1e9,'花圈','huāquān','flower garland','50 118 100 60',18,0],
 ['tang','top',1e9,'唐裝','tángzhuāng','Tang jacket','36 116 128 78',29,0],
 ['astro','top',1e9,'太空衣','tàikōngyī','space suit','36 116 128 78',37,0],
 ['night','scene',1e9,'夜市','yèshì','night market','0 0 400 300',15,0],
 ['snow','scene',1e9,'雪山','xuěshān','snowy mountains','0 0 400 300',27,0],
 ['sea','scene',1e9,'海底','hǎidǐ','under the sea','0 0 400 300',32,0],
 ['rainbow','scene',1e9,'彩虹','cǎihóng','rainbow','0 0 400 300',36,0],
 // the last number is the pet level that earns it
 ['collar','neck',1e9,'金項圈','jīn xiàngquān','gold collar','50 122 100 50',99,10],
 ['cape','top',1e9,'披風','pīfēng','cape','20 112 160 116',99,15],
 ['wings','top',1e9,'翅膀','chìbǎng','wings','-20 90 240 130',99,20],
 // special garage: the last number is the price in coins
 ['blades','ride',1e9,'直排輪','zhípáilún','roller blades','130 190 140 80',999,0,300],
 ['escoot','ride',1e9,'電動滑板車','diàndòng huábǎnchē','e-scooter','90 90 240 180',999,0,400],
 ['ebike','ride',1e9,'電動腳踏車','diàndòng jiǎotàchē','e-bike','55 115 290 155',999,0,500],
 ['moped','ride',1e9,'輕型機車','qīngxíng jīchē','moped','60 115 290 155',999,0,600],
 ['city','ride',1e9,'小型車','xiǎoxíng chē','Bean city car','55 110 290 160',999,0,800],
 ['small','ride',1e9,'小轎車','xiǎo jiàochē','Sunny sedan','15 120 370 150',999,0,900],
 ['hatch','ride',1e9,'掀背車','xiānbèi chē','Breeze hatchback','25 118 365 152',999,0,1000],
 ['box','ride',1e9,'方塊車','fāngkuài chē','Toast box car','65 92 275 178',999,0,1100],
 ['hot','ride',1e9,'小鋼砲','xiǎo gāngpào','Pepper hot hatch','20 108 370 162',999,0,1600],
 ['coupe','ride',1e9,'雙門跑車','shuāngmén pǎochē','Comet coupé','10 122 380 148',999,0,1800],
 ['saloon','ride',1e9,'性能房車','xìngnéng fángchē','Thunder saloon','10 118 380 152',999,0,2000],
 ['apex','ride',1e9,'賽道跑車','sàidào pǎochē','Apex track car','5 122 385 148',999,0,3000],
 ['nova','ride',1e9,'超級跑車','chāojí pǎochē','Nova supercar','10 128 385 142',999,0,3500]
].map(function(a){return{id:a[0],slot:a[1],xp:a[2],zh:a[3],py:a[4],en:a[5],vb:a[6],lv:a[7]||LV[a[0]],pl:a[8]||0,cost:a[9]||0}}).sort(function(a,b){return (a.lv+a.pl+a.cost)-(b.lv+b.pl+b.cost)});
// real vehicles from cars.js
ITEMS=ITEMS.concat(Cars.data.map(function(x){return{id:'r-'+x.id,slot:'ride',xp:1e9,zh:x.zh,py:x.py,en:x.en,lv:999,pl:0,cost:x.cost,car:x}}).sort(function(a,b){return a.cost-b.cost}));
var ITEM={};ITEMS.forEach(function(i){ITEM[i.id]=i});
var SWAP={city:'jazz',small:'corolla',hatch:'mazda3',box:'nbox',hot:'civic',coupe:'m2f',saloon:'m3f',apex:'gt4',nova:'r8',escoot:'limes',ebike:'limeb',moped:'kymco'}; // earlier cartoon vehicle -> real one
ITEMS=ITEMS.filter(function(i){return !SWAP[i.id]});
var PAINT=[['#d23b34','紅色','hóngsè','red'],['#2f6fc4','藍色','lánsè','blue'],['#f1bd2c','黃色','huángsè','yellow'],['#2f9460','綠色','lǜsè','green'],['#f4f4f0','白色','báisè','white'],['#2c2e33','黑色','hēisè','black'],
 ['#e8792b','橘色','júsè','orange'],['#7d4fc4','紫色','zǐsè','purple'],['#ef7fa6','粉紅色','fěnhóngsè','pink'],['#8a5a38','咖啡色','kāfēisè','brown'],['#8d959f','灰色','huīsè','grey'],['#d9a520','金色','jīnsè','gold']];
// the main colour of each piece of clothing, so it can be changed
var MAIN={bow:'#ef5a7a',cap:'#2f6fc4',party:'#8b5bd0',helmet:'#e8473c',phones:'#2f6fc4',wizard:'#4a3a9c',shades:'#17181c',hearts:'#d8325f',tie:'#d23b34',scarf:'#36a0a8',harness:'#1f5f86',tee:'#ffcf40',knit:'#3f8f6a',tang:'#b8262b',cape:'#7a2fb0'};
// extras for special garage cars: [id, price, Chinese, pinyin, English]
var PARTS={wh:['Wheels','輪子',[['',0,'標準','biāozhǔn','standard'],['star',100,'星星','xīngxing','star'],['gold',200,'金色','jīnsè','gold'],['neon',250,'霓虹','níhóng','neon']]],
 st:['Stickers','貼紙',[['',0,'沒有','méiyǒu','none'],['race',100,'條紋','tiáowén','stripes'],['paw',150,'腳印','jiǎoyìn','paw prints'],['flame',200,'火焰','huǒyàn','flames'],['sakura',250,'櫻花','yīnghuā','cherry blossoms']]],
 sp:['Wing','尾翼',[['',0,'沒有','méiyǒu','none'],['duck',120,'小尾翼','xiǎo wěiyì','small wing'],['big',250,'大尾翼','dà wěiyì','big wing']]],
 gl:['Glow','燈光',[['',0,'沒有','méiyǒu','none'],['blue',200,'藍光','lánguāng','blue glow'],['pink',200,'粉紅光','fěnhóngguāng','pink glow']]]};

/* ---------- drawing helpers ---------- */
function p(d,f,x){return '<path d="'+d+'" fill="'+(f||'none')+'" '+(x||'')+'/>'}
function c(x,y,r,f,e){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+(e||'')+'/>'}
function el(x,y,a,b,f,e){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" '+(e||'')+'/>'}
function r(x,y,w,h,f,q){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(q||0)+'" fill="'+f+'"/>'}
function ln(d,s,w,e){return '<path d="'+d+'" fill="none" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+(e||'')+'/>'}

/* ---------- accessories, drawn in the pet's own 200 x 230 space ---------- */
var TOP='M100 122C68 122 53 150 48 188Q100 200 152 188C147 150 132 122 100 122Z';
var DRAW={
 straw:function(){return el(100,52,60,11,'#e2b65a','stroke="#b98a30" stroke-width="2"')+p('M68 50Q68 12 100 12T132 50Q100 58 68 50Z','#efca75','stroke="#b98a30" stroke-width="2"')+p('M67 42Q100 52 133 42L133 51Q100 60 67 51Z','#d23b34')},
 chef:function(){return p('M72 26Q50 22 58 2Q66 -14 82 -8Q100 -30 118 -8Q134 -14 142 2Q150 22 128 26V54Q100 62 72 54Z','#fff','stroke="#c9ccd2" stroke-width="2.5"')+ln('M84 32V50M100 32V52M116 32V50','#d9dce1',2.5)},
 phones:function(){return ln('M48 82Q44 22 100 22T152 82','#2f6fc4',9)+r(36,70,20,34,'#ffcf40',9)+r(144,70,20,34,'#ffcf40',9)},
 wizard:function(){return p('M100 -40L136 50Q100 60 64 50Z','#4a3a9c')+el(100,53,62,10,'#3a2c80')+p('M100 6L104 16L115 16L106 23L109 34L100 27L91 34L94 23L85 16L96 16Z','#ffd34d')+c(84,40,3,'#ffd34d')+c(118,38,3,'#ffd34d')},
 grad:function(){return p('M68 36H132V56Q100 66 68 56Z','#23262b')+p('M100 8L162 32L100 54L38 32Z','#33373e')+ln('M100 32L150 38V58','#ffcf40',3)+c(150,60,4.5,'#ffcf40')},
 hearts:function(){var H=function(x){return p('M'+x+' 100Q'+(x-22)+' 84 '+(x-16)+' 73Q'+(x-6)+' 64 '+x+' 75Q'+(x+6)+' 64 '+(x+16)+' 73Q'+(x+22)+' 84 '+x+' 100Z','#ff9fb8','fill-opacity=".45" stroke="#d8325f" stroke-width="4" stroke-linejoin="round"')};return ln('M96 80H104M62 78L52 76M138 78L148 76','#d8325f',4)+H(79)+H(121)},
 flowers:function(){return [[62,132,'#ef5a7a'],[74,144,'#ffd34d'],[88,151,'#8b5bd0'],[103,153,'#ef5a7a'],[118,149,'#36a0a8'],[130,141,'#ffd34d'],[140,130,'#ef5a7a']].map(function(f){return [0,72,144,216,288].map(function(a){return c(f[0]+6*Math.cos(a/57.3),f[1]+6*Math.sin(a/57.3),4.6,f[2])}).join('')+c(f[0],f[1],3.4,'#fff6d8')}).join('')},
 tang:function(){return p(TOP,'#b8262b')+p('M76 126Q100 146 124 126L120 122Q100 130 80 122Z','#f4bd2f')+ln('M100 140V194M90 152H110M90 168H110M90 184H110','#f4bd2f',4)+c(66,166,7,'none','stroke="#f4bd2f" stroke-width="2.5"')+c(134,166,7,'none','stroke="#f4bd2f" stroke-width="2.5"')},
 astro:function(){return p(TOP,'#eef1f5','stroke="#b9c0ca" stroke-width="2"')+ln('M74 128Q100 146 126 128','#8d949c',9)+r(82,154,36,24,'#5d636b',5)+c(91,162,3.5,'#ff6a5a')+c(101,162,3.5,'#5fe0a0')+c(111,162,3.5,'#ffcf40')+ln('M88 172H112','#bfe0f2',3)+ln('M52 172L66 176M148 172L134 176','#2f6fc4',5)},
 collar:function(){return ln('M62 134Q100 158 138 134','#d99a10',11)+ln('M62 133Q100 156 138 133','#ffd95e',6)+c(100,157,11,'#ffcf40','stroke="#b97f0a" stroke-width="2.5"')+p('M100 149L103 155L109 156L104 160L106 166L100 163L94 166L96 160L91 156L97 155Z','#fff')},
 cape:function(){return p('M66 128Q30 170 26 226Q46 216 58 224Q58 170 78 136ZM134 128Q170 170 174 226Q154 216 142 224Q142 170 122 136Z','#7a2fb0','stroke="#ffcf40" stroke-width="3"')+ln('M66 130Q100 152 134 130','#7a2fb0',10)+c(100,144,8,'#ffcf40','stroke="#b97f0a" stroke-width="2"')},
 wings:function(){var w=p('M58 160Q30 96 -14 100Q-6 116 2 122Q-10 124 -14 132Q0 142 10 144Q2 150 2 158Q30 176 60 178Z','#fff','stroke="#ffcf40" stroke-width="3.5" stroke-linejoin="round"')+ln('M46 158Q26 132 4 122M48 166Q30 152 12 146','#f1dfa0',3);return w+'<g transform="translate(200 0) scale(-1 1)">'+w+'</g>'},
 bow:function(){return p('M124 36L104 22Q100 36 106 50ZM124 36L146 22Q150 36 144 50Z','#ef5a7a')+c(125,36,6,'#c8385a')},
 cap:function(){return p('M62 54Q62 12 100 12T138 54Z','#2f6fc4')+p('M96 54Q140 42 160 58Q130 64 96 58Z','#1f4f94')+c(100,12,4,'#1f4f94')+ln('M100 14V52','#1f4f94',2)},
 party:function(){return p('M100 -14L126 50Q100 60 74 50Z','#8b5bd0')+ln('M88 18L112 30M80 36L120 48','#ffd34d',6)+c(100,-14,7,'#ffd34d')},
 helmet:function(){return p('M44 76Q40 8 100 8T156 76Q130 62 100 62T44 76Z','#e8473c')+p('M88 9Q100 7 112 9V62H88Z','#fff')+ln('M46 74Q72 60 100 60T154 74','#23262b',6)},
 crown:function(){return p('M64 52L60 16L82 32L100 6L118 32L140 16L136 52Q100 60 64 52Z','#f4bd2f','stroke="#b97f0a" stroke-width="2"')+c(100,40,5,'#e0455a')+c(80,42,4,'#3b84dc')+c(120,42,4,'#3b84dc')},
 glasses:function(){return ln('M96 84Q100 80 104 84M62 82L52 78M138 82L148 78','#2b2b30',4)+c(79,84,16,'#cfe8ff','fill-opacity=".35" stroke="#2b2b30" stroke-width="4"')+c(121,84,16,'#cfe8ff','fill-opacity=".35" stroke="#2b2b30" stroke-width="4"')},
 shades:function(){return ln('M62 78L52 76M138 78L148 76M94 78H106','#17181c',5)+p('M60 72H97Q98 100 79 100T60 72ZM103 72H140Q140 100 121 100T103 72Z','#17181c')+ln('M68 80L76 78M111 80L119 78','#7f8a99',3)},
 tie:function(){return p('M100 140L78 128V152ZM100 140L122 128V152Z','#d23b34')+c(100,140,6,'#97231e')},
 scarf:function(){return p('M112 140L134 182L114 186L100 146Z','#2b7f86')+ln('M120 172L132 168','#ffe08a',4)+p('M60 126Q100 146 140 126L142 142Q100 164 58 142Z','#36a0a8')+ln('M78 136L76 150M100 141V155M122 136L124 150','#ffe08a',4)},
 medal:function(){return ln('M74 130L100 164L126 130','#d23b34',7)+c(100,170,14,'#f4bd2f','stroke="#b97f0a" stroke-width="3"')+p('M100 161L103 168L110 168L104 173L106 180L100 176L94 180L96 173L90 168L97 168Z','#fff6d8')},
 harness:function(){return p('M64 134Q100 158 136 134L132 150Q122 164 118 186Q100 194 82 186Q78 164 68 150Z','#1f5f86','stroke="#143f5b" stroke-width="2"')+c(100,158,4,'none','stroke="#dfe5ea" stroke-width="2"')+c(100,170,9,'#25935a','stroke="#fff" stroke-width="1.5"')+el(100,172,3.6,3,'#fff')+c(95.5,168,1.5,'#fff')+c(100,166,1.5,'#fff')+c(104.5,168,1.5,'#fff')},
 tee:function(){return p(TOP,'#ffcf40')+p('M78 126Q100 142 122 126Q100 118 78 126Z','#e09b13')+'<text x="100" y="178" text-anchor="middle" font-size="26" font-weight="800" fill="#8a4b00" font-family="PingFang TC,Noto Sans TC,Microsoft JhengHei,sans-serif">好</text>'},
 knit:function(){return p(TOP,'#3f8f6a')+ln('M58 158Q100 172 142 158M53 174Q100 188 147 174','#fff3d6',5,'stroke-dasharray="7 7"')+ln('M76 128Q100 142 124 128','#2b684c',8)},
 suit:function(){return p(TOP,'#f7f7f4')+p('M58 146Q74 130 86 126L78 192Q62 192 48 188Z','#d23b34')+p('M142 146Q126 130 114 126L122 192Q138 192 152 188Z','#2f6fc4')+ln('M100 134V192','#444',3)+ln('M80 128Q100 140 120 128','#23262b',7)}
};

/* ---------- coats ---------- */
function coat(id){var P=PETS[id],d=P.dark,h='',b='',f='',t='';
 if(id==='hibiki'){ // sesame: tan face, white muzzle and cheeks, black-tipped back, two white chest patches
  h=p('M66 34H134Q132 66 108 80L100 92L92 80Q68 66 66 34Z','#6b4630','opacity=".55"')+ln('M84 48l2 8M100 45v10M116 48l-2 8M92 58l1 7M108 58l-1 7',d,2.4,'opacity=".7"')+
   p('M44 96Q62 92 76 102Q86 92 100 92Q114 92 124 102Q138 92 156 96V140H44Z',P.light)+p('M90 98Q100 74 110 98Q100 92 90 98Z','#c5884f');
  b=p('M40 226V150Q56 126 80 118Q58 150 64 226ZM160 226V150Q144 126 120 118Q142 150 136 226Z',d,'opacity=".72"')+ln('M54 160l3 9M50 180l3 9M60 146l3 8M146 160l-3 9M150 180l-3 9M140 146l-3 8M54 202l2 8M146 202l-2 8','#17110f',2.4)+
   p('M66 150Q82 144 97 156Q92 176 72 176Q64 166 66 150ZM134 150Q118 144 103 156Q108 176 128 176Q136 166 134 150Z',P.light)}
 if(id==='lupin'){ // brown tabby and white: white blaze, muzzle, bib and legs
  h=el(100,60,46,22,d,'opacity=".3"')+ln('M78 66L82 48M90 58L92 44M110 58L108 44M122 66L118 48',d,5)+ln('M50 84l14 6M50 96l14 4M52 108l12 2M150 84l-14 6M150 96l-14 4M148 108l-12 2',d,4)+
   el(79,74,11,4,'#d9b083')+el(121,74,11,4,'#d9b083')+p('M100 58Q106 74 110 94Q130 100 126 118Q120 136 100 136Q80 136 74 118Q70 100 90 94Q94 74 100 58Z','#fff');
  b=ln('M46 172q12-2 18 6M44 190q12-2 18 6M44 208q12-2 18 6M154 172q-12-2-18 6M156 190q-12-2-18 6M156 208q-12-2-18 6',d,5)+el(100,186,30,60,'#fff');t='9 13'}
 if(id==='mugi'){ // seal point: near-black mask, ears, legs and tail on cream
  h=p('M66 40Q100 52 134 40L142 80Q140 122 100 136Q60 122 58 80Z','#8a6047','opacity=".75"')+el(100,96,40,26,d,'opacity=".93"')+el(100,116,22,16,d,'opacity=".93"')+p('M88 52Q100 48 112 52L108 84H92Z',d,'opacity=".6"');
  b=p('M40 226V160Q54 130 70 124Q56 170 66 226ZM160 226V160Q146 130 130 124Q144 170 134 226Z','#8f7461','opacity=".6"')}
 if(id==='asher'){ // dark marbled Bengal: black forehead stripes, swirled chocolate coat
  h=el(79,84,18,16,P.light,'opacity=".75"')+el(121,84,18,16,P.light,'opacity=".75"')+ln('M100 40V70M91 42L93 66M109 42L107 66M80 48L84 64M120 48L116 64',d,5)+ln('M50 88q10 0 14 8M50 100q10 0 16 6M150 88q-10 0-14 8M150 100q-10 0-16 6',d,4)+p('M95 74H105L107 102H93Z','#4a3123');
  b=ln('M52 158q18-8 16 10t-16 14M48 200q16-10 18 6M148 158q-18-8-16 10t16 14M152 200q-16-10-18 6M78 144q8 8 2 18M122 144q-8 8-2 18',d,6)+ln('M58 168q6 0 4 8M142 168q-6 0-4 8','#b08a66',4);t='12 9'}
 return{h:h,b:b,f:f,t:t}}

/* mood 'happy' = smiling eyes, big grin, pink cheeks; 'hurt' = squeezed eyes, frown, tear and a plaster */
function moodFace(id,m){var P=PETS[id],k=id==='mugi'?'#f3dcc6':'#1c1412',o='',happy=m==='happy';
 if(!P.dog&&id!=='mugi')o+=el(89,112,15,11,P.light)+el(111,112,15,11,P.light);
 if(id==='lupin'||id==='asher')k='#1c1412';
 o+=happy?ln('M69 88Q79 73 90 88M110 88Q121 73 131 88',k,5):ln('M71 76L88 85L71 94M129 76L112 85L129 94',k,5);
 o+=P.dog?el(100,103,9,6.5,P.nose):p('M93 101H107Q105 109 100 110Q95 109 93 101Z',P.nose,id==='mugi'?'stroke="#8a6c5b"':'');
 o+=happy?p('M83 112Q100 119 117 112Q115 132 100 132Q85 132 83 112Z','#7a2430',id==='mugi'?'stroke="#f3dcc6" stroke-width="2"':'')+el(100,127,9,5,'#f0868c')+el(62,104,9,6,'#ff8f9c','opacity=".75"')+el(138,104,9,6,'#ff8f9c','opacity=".75"')
  :ln('M89 123Q100 112 111 123',k,4)+'<g class="tear">'+p('M61 96Q52 110 61 113Q70 110 61 96Z','#5db7ee','stroke="#fff" stroke-width="1.5"')+'</g><g transform="rotate(-24 122 54)">'+r(106,48,32,12,'#f6c79a',6)+r(116,48,12,12,'#fbe3c6')+'</g>';
 return o}
var uid=0;
/* wear: {hat,face,neck,top}; headOnly draws a portrait */
function pet(id,wear,headOnly,mood){
 var P=PETS[id],k=coat(id),u='pc'+(++uid),d=P.dark,o='',pts=id==='mugi'?d:P.fur;
 var W=function(s){return wear[s]?dress(wear[s],wear):''};
 var HEAD=P.dog?'M100 40C132 40 153 62 153 92C153 118 126 135 100 135C74 135 47 118 47 92C47 62 68 40 100 40Z':'M100 42C134 42 152 62 152 90C152 118 126 134 100 134C74 134 48 118 48 90C48 62 66 42 100 42Z';
 var BODY='M100 118C58 118 42 168 42 204Q42 226 66 226H134Q158 226 158 204C158 168 142 118 100 118Z';
 o+='<defs><clipPath id="'+u+'h"><path d="'+HEAD+'"/></clipPath><clipPath id="'+u+'b"><path d="'+BODY+'"/></clipPath></defs>';
 if(!headOnly){
  var T=P.dog?'M144 206C184 204 192 152 162 146C146 144 142 164 156 168':'M146 210C194 216 202 172 184 134',w=P.dog?26:P.fluffy?32:17;
  o+='<g class="wag">'+ln(T,pts,w)+(P.dog?ln('M150 204C180 198 184 160 164 154',d,8,'opacity=".55"'):'')+(k.t?ln(T,d,w+.5,'stroke-dasharray="'+k.t+'" style="stroke-linecap:butt"'):'')+'</g>';
 }
 o+=p(BODY,P.fur)+'<g clip-path="url(#'+u+'b)">'+k.b+'</g>';
 if(P.fluffy)o+=p('M52 122L46 140L60 142L62 160L76 156L84 174L100 162L116 174L124 156L138 160L140 142L154 140L148 122Z',P.light);
 else if(!P.dog)o+=el(100,150,14,20,'#a58362');
 // front legs and paws
 [80,120].forEach(function(x){o+=r(x-13,166,26,58,P.leg,13)+(id==='asher'?ln('M'+(x-9)+' 178h18M'+(x-9)+' 190h18M'+(x-9)+' 202h18',d,4.5):'')+el(x,219,16,10,P.paw,id==='lupin'?'stroke="#d8cec4"':'')+ln('M'+(x-5)+' 216v6M'+(x+5)+' 216v6',id==='mugi'?'#8a6c5b':d,2)});
 o+=W('top');
 // ears
 var ear=P.dog?['M54 70L58 18Q60 12 66 16L96 46Z','M62 56L65 30L82 46Z']:P.fluffy?['M48 76L48 10L94 46Z','M56 58L56 26L78 46Z']:['M52 72L54 20Q56 14 62 18L92 46Z','M60 56L62 30L80 46Z'];
 var ec=P.ear;
 var E=p(ear[0],ec,'stroke="'+ec+'" stroke-width="5" stroke-linejoin="round"')+p(ear[1],P.earIn);
 if(id==='lupin')E+=ln('M48 12L41 -8M49 12L48 -10M51 12L54 -4','#1d1613',3);
 o+=E+'<g transform="translate(200 0) scale(-1 1)">'+E+'</g>';
 // head
 if(P.fluffy)o+=p('M52 82L36 100L48 104L40 120L56 120L60 134L140 134L144 120L160 120L152 104L164 100L148 82Z',id==='mugi'?P.fur:'#a88a6c');
 o+=p(HEAD,P.fur)+'<g clip-path="url(#'+u+'h)">'+k.h+'</g>'+k.f;
 // face
 if(mood)o+=moodFace(id,mood);
 else if(P.dog){
  [80,120].forEach(function(x){o+=el(x,84,6.5,7.5,P.eye)+c(x+2,81,2.4,'#fff')});
  o+=el(100,103,9,6.5,P.nose)+el(98,101,3,1.6,'#fff','opacity=".5"')+ln('M100 109V114M86 113Q92 122 100 115Q108 122 114 113','#1c1412',3)+p('M94 119Q100 132 106 119Q100 115 94 119Z','#ee7f86');
 }else{
  if(id==='asher')o+=el(89,112,15,11,P.light)+el(111,112,15,11,P.light);
  [79,121].forEach(function(x){o+=el(x,85,12.5,12,'#241812')+el(x,85,10.5,10.5,P.eye)+el(x,85,4.6,8.5,'#17110d')+c(x+3.5,81,2.8,'#fff')});
  o+=p('M93 101H107Q105 109 100 110Q95 109 93 101Z',P.nose)+ln('M100 110V114M88 114Q94 121 100 114Q106 121 112 114',id==='mugi'?'#8a6c5b':'#3a241a',2.6)+ln('M72 108L42 102M72 113L42 116M128 108L158 102M128 113L158 116','#fff',1.8);
 }
 o+=W('neck')+W('face')+W('hat');
 return o}

/* ---------- rides, drawn in the 400 x 300 scene ---------- */
var CO=null; // the outfit being drawn, so wheels can follow the chosen style
function wheel(x,y,R,rim){var h=CO&&CO.car&&CO.wh;if(h){var m={star:['#f4f4f0','#23262b'],gold:['#f1bd2c','#8a5f00'],neon:['#23262b','#3ff0d0']}[h];return c(x,y,R,'#1f2125')+(h==='neon'?c(x,y,R*.72,'none','stroke="#3ff0d0" stroke-width="3"'):'')+'<g class="spin">'+c(x,y,R*.64,m[0])+[0,72,144,216,288].map(function(a){return '<path d="M'+x+' '+y+'V'+(y-R*.58)+'" stroke="'+m[1]+'" stroke-width="'+(R*.2)+'" stroke-linecap="round" transform="rotate('+a+' '+x+' '+y+')"/>'}).join('')+'</g>'+c(x,y,R*.15,m[1])}
 return c(x,y,R,'#1f2125')+'<g class="spin">'+c(x,y,R*.62,rim||'#d9dde2')+[0,60,120].map(function(a){return '<path d="M'+(x-R*.55)+' '+y+'H'+(x+R*.55)+'" stroke="#7d848d" stroke-width="'+(R*.13)+'" transform="rotate('+a+' '+x+' '+y+')"/>'}).join('')+'</g>'+c(x,y,R*.14,'#4a4f57')}
function spokes(x,y,R){return '<g class="spin">'+c(x,y,R,'none','stroke="#22252a" stroke-width="7"')+[0,45,90,135].map(function(a){return '<path d="M'+(x-R)+' '+y+'H'+(x+R)+'" stroke="#a9b0b8" stroke-width="1.6" transform="rotate('+a+' '+x+' '+y+')"/>'}).join('')+'</g>'+c(x,y,5,'#555b63')}
// b = behind the pet, f = in front; the pet's own y=a line rests at scene y
var EDGE='stroke="#00000055" stroke-width="2.5" stroke-linejoin="round"';
var RIDES={
 bus:{s:.62,x:150,y:108,a:140,b:function(){return ''},f:function(k){return r(22,100,356,136,k,20)+r(22,196,356,40,'#00000026',10)+[40,102,164,226].map(function(x){return r(x,120,52,46,'#bfe0f2',7)}).join('')+r(292,120,70,60,'#bfe0f2',8)+ln('M22 184H378','#fff',6)+r(360,196,18,14,'#fff3b8',4)+r(22,196,12,14,'#ff6a5a',3)+wheel(96,236,27)+wheel(304,236,27)}},
 train:{s:.64,x:104,y:158,a:172,b:function(k){return r(38,84,8,80,'#33363c')+r(160,84,8,80,'#33363c')},f:function(k){return r(26,74,154,14,'#33363c',6)+r(34,152,138,76,k,8)+r(168,150,178,72,k,30)+r(168,150,178,22,'#ffffff44',11)+p('M292 152L286 112H330L324 152Z','#33363c')+r(282,104,52,12,'#f4bd2f',5)+c(228,146,14,'#f4bd2f')+c(346,186,14,'#fff3b8',EDGE)+r(30,222,330,12,'#33363c',4)+p('M352 222L384 250H352Z','#f4bd2f')+wheel(72,236,24,'#f4bd2f')+wheel(138,236,24,'#f4bd2f')+wheel(224,240,19,'#f4bd2f')+wheel(274,240,19,'#f4bd2f')+wheel(322,240,19,'#f4bd2f')}},
 balloon:{s:.46,x:200,y:222,a:172,b:function(k){return ln('M150 126L164 218M250 126L236 218','#7a5a3a',3)+p('M200 -8Q292 -4 290 68Q286 108 244 140H156Q114 108 110 68Q108 -4 200 -8Z',k,EDGE)+p('M200 -8Q236 60 220 140H180Q164 60 200 -8Z','#fff3d6')+p('M156 -2Q120 60 156 140H166Q136 60 176 -7ZM244 -2Q280 60 244 140H234Q264 60 224 -7Z','#ffffff55')},f:function(){return p('M158 214H242L234 262H166Z','#b9773f',EDGE)+ln('M162 228H238M164 244H236M184 216V260M216 216V260','#8a5228',3)+r(154,208,92,10,'#8a5228',5)}},
 plane:{s:.7,x:186,y:180,a:172,b:function(k){return p('M34 196L22 132H54L88 180Z',k,EDGE)},f:function(k){return p('M24 192Q40 176 120 172H262Q346 176 352 204Q346 236 250 238H140Q50 232 24 192Z',k,EDGE)+p('M240 174L258 146L266 148L268 176Z','#bfe0f2',EDGE)+p('M128 206H262L232 228H96Z','#fff',EDGE)+ln('M292 192H336','#ffffff88',5)+c(354,204,9,'#33363c')+'<g class="spin">'+el(360,204,5,42,'#8d949c')+'</g>'+ln('M160 236V250M236 236V250','#33363c',6)+c(160,254,9,'#1f2125')+c(236,254,9,'#1f2125')}},
 skate:{s:.9,x:200,y:238,a:226,b:function(){return ''},f:function(k){return ln('M106 232Q114 240 126 240H274Q286 240 294 232',k,11)+c(142,254,9,'#fff',EDGE)+c(258,254,9,'#fff',EDGE)}},
 bike:{s:.66,x:166,y:176,a:226,b:function(k){return spokes(108,224,38)+spokes(290,224,38)+ln('M108 224L160 180L196 224ZM160 180H262M196 224L266 176',k,8)+ln('M290 224L258 146',k,8)+ln('M258 146Q246 134 276 136','#33363c',7)+ln('M142 176H182','#33363c',11)+c(196,224,11,'#8d949c')},f:function(){return p('M272 150H322L314 184H280Z','#c89a5c',EDGE)+ln('M276 161H318M279 172H316','#94683a',2.5)}},
 moto:{s:.66,x:164,y:182,a:226,b:function(){return ln('M296 226L262 146','#9aa1aa',10)+ln('M262 146L240 136','#2b2e33',8)+p('M96 176Q150 192 214 178L212 194H104Z','#2b2e33')},f:function(k){return p('M88 190Q92 178 116 186H206Q222 154 256 164L276 190Q244 226 204 230H146Q110 226 88 190Z',k,EDGE)+c(186,222,20,'#8d949c',EDGE)+c(186,222,9,'#5d636b')+ln('M176 240H84','#a9b0b8',9)+wheel(104,228,34)+wheel(300,228,34)+c(276,160,12,'#fff3b8',EDGE)}},
 sedan:{s:.74,x:204,y:128,a:140,b:function(){return ''},f:function(k){return p('M26 234Q20 192 58 184L108 176L142 132Q149 122 162 122H246Q258 122 266 131L306 174L352 182Q380 188 378 234Z',k,EDGE)+p('M124 174L152 137Q155 134 160 134H198V174ZM208 134H244Q250 134 255 139L286 174H208Z','#bfe0f2',EDGE)+ln('M203 134V230M214 188H228M118 188H132','#00000055',3)+p('M26 234Q24 220 26 212H378V234Z','#000','opacity=".18"')+p('M356 192Q374 194 376 206H352Z','#fff3b8')+r(24,196,16,12,'#ff6a5a',3)+wheel(102,234,29)+wheel(304,234,29)}},
 sport:{s:.84,x:178,y:186,a:172,b:function(){return p('M112 194Q104 150 126 142H142L150 194Z','#3a3027')},f:function(k){return ln('M44 186L30 162M20 160H70',k,8)+p('M20 238Q14 198 52 190L118 184Q180 196 238 184Q318 186 356 208Q386 218 382 238Z',k,EDGE)+p('M236 186L262 148L270 150L262 187Z','#bfe0f2','opacity=".9" '+EDGE)+p('M128 206H222L212 220H140Z','#000','opacity=".22"')+p('M330 206Q356 208 364 218H334Z','#fff3b8')+r(20,206,14,9,'#ff6a5a',3)+ln('M70 230H262','#ffffff88',4)+wheel(92,236,29,'#eceff2')+wheel(306,236,29,'#eceff2')}},
 race:{s:.8,x:176,y:192,a:172,b:function(k){return ln('M54 206V160','#33363c',8)+r(22,150,62,13,k,4)+p('M108 200Q112 158 136 158L146 200Z',k,EDGE)},f:function(k){return p('M36 238L58 202L112 194Q170 206 232 194L300 206L384 230V240Z',k,EDGE)+p('M232 194L252 176L256 200Z','#bfe0f2',EDGE)+r(334,236,54,8,'#33363c',3)+c(208,220,15,'#fff')+'<text x="208" y="227" text-anchor="middle" font-size="20" font-weight="800" fill="#222" font-family="PingFang TC,Noto Sans TC,Microsoft JhengHei,sans-serif">八</text>'+wheel(92,230,33,'#f4bd2f')+wheel(306,232,31,'#f4bd2f')}},
 ship:{s:.72,x:200,y:186,a:196,b:function(){return p('M104 186Q96 22 200 22T296 186Z','#cdefff','opacity=".35"')},f:function(k){return p('M104 186Q96 22 200 22T296 186Z','none','stroke="#e9fbff" stroke-width="4"')+ln('M126 96Q138 56 170 42','#fff',6,'opacity=".8"')+p('M150 220L132 262H268L250 220Z','#ffe98a','opacity=".45"')+el(200,196,132,32,k,EDGE)+el(200,184,98,14,'#000','opacity=".18"')+[96,148,200,252,304].map(function(x,i){return c(x,[198,208,212,208,198][i],7,'#ffe98a')}).join('')}}
};
var road=r(0,240,400,60,'#6c7078')+ln('M10 280H390','#fff',5,'stroke-dasharray="34 24"');
function stars(n){var s='';for(var i=0;i<n;i++)s+=c((i*97+31)%400,(i*53+17)%230,i%4?1.4:2.6,'#fff');return s}
var SCENES={
 night:function(){var o=r(0,0,400,300,'#2a1f4d')+stars(18)+ln('M0 60Q100 96 200 62T400 60','#e8c98a',2.5),i;for(i=0;i<8;i++){var x=22+i*51,y=70+(i%2?14:4);o+=el(x,y+12,13,15,'#ef5340')+r(x-7,y-4,14,4,'#ffcf40')+r(x-7,y+25,14,4,'#ffcf40')}['#d8574c','#36a0a8','#e0a02a'].forEach(function(k,j){var x=6+j*133;o+=r(x+6,150,110,90,'#f6e3bd')+r(x+14,176,94,30,'#7a4b2a')+[0,1,2,3,4].map(function(n){return p('M'+(x+n*24.4)+' 132h24.4v22q-12.2 12-24.4 0Z',n%2?'#fff':k)}).join('')});return o+r(0,238,400,62,'#5b4a6b')},
 snow:function(){return r(0,0,400,300,'#cfe6f7')+p('M-20 240L90 70L200 240Z','#8fa9c9')+p('M58 120L90 70L122 120L106 112L92 126L76 112Z','#fff')+p('M130 240L270 40L420 240Z','#7b97bb')+p('M228 100L270 40L316 100L294 92L272 112L250 92Z','#fff')+p('M0 228Q110 204 220 226T400 218V300H0Z','#fff')+[[40,214],[354,206],[320,222]].map(function(t){return p('M'+t[0]+' '+(t[1]-54)+'l20 40h-40Z','#3d7a5c')+p('M'+t[0]+' '+(t[1]-34)+'l25 42h-50Z','#3d7a5c')+r(t[0]-4,t[1]+6,8,12,'#7a5a3a')}).join('')+stars(30)},
 sea:function(){return r(0,0,400,300,'#1f86b5')+p('M60 0L20 240H90L110 0ZM230 0L250 240H330L280 0Z','#ffffff18')+p('M0 250Q100 230 200 248T400 244V300H0Z','#efd9a0')+ln('M36 254Q24 220 40 196T34 146M60 256Q74 230 60 206','#3f9a6a',9)+ln('M356 252V206M356 226L336 208M356 220L376 200','#ef6f7f',10)+[[70,70,'#ffcf40',1],[322,104,'#ff8a5a',-1],[300,50,'#f4f4f0',-1]].map(function(f){return '<g transform="translate('+f[0]+' '+f[1]+') scale('+f[3]+' 1)">'+el(0,0,20,12,f[2])+p('M-16 0L-32 -11V11Z',f[2])+c(9,-3,2.5,'#222')+'</g>'}).join('')+[[120,60,6],[132,36,4],[260,150,6],[270,120,4],[24,110,5]].map(function(b){return c(b[0],b[1],b[2],'none','stroke="#d6f1ff" stroke-width="2"')}).join('')},
 rainbow:function(){return r(0,0,400,300,'#bfe6f5')+['#e8504a','#f39a3d','#f7d54a','#5cb86a','#4a90d9','#8b5bd0'].map(function(k,i){return ln('M'+(18+i*13)+' 230A'+(182-i*13)+' '+(190-i*13)+' 0 0 1 '+(382-i*13)+' 230',k,13.5,'style="stroke-linecap:butt"')}).join('')+[[40,224],[360,224]].map(function(q){return el(q[0],q[1],56,22,'#fff')+el(q[0]-16,q[1]-14,26,18,'#fff')+el(q[0]+16,q[1]-16,28,20,'#fff')}).join('')+p('M0 238Q200 214 400 238V300H0Z','#7dbd6c')},
 park:function(){return r(0,0,400,300,'#bfe6f5')+c(338,50,26,'#ffe07a')+el(90,56,40,14,'#fff')+el(120,46,26,14,'#fff')+p('M0 190Q90 140 200 180T400 160V300H0Z','#9fd08a')+r(38,130,14,70,'#8a5f3c')+c(45,112,38,'#5da25a')+r(346,146,12,56,'#8a5f3c')+c(352,130,30,'#6db066')+r(0,236,400,64,'#7dbd6c')},
 beach:function(){return r(0,0,400,300,'#a8e4f4')+c(66,54,28,'#ffd765')+r(0,150,400,90,'#3fa9cf')+ln('M20 176q14-9 28 0t28 0M250 168q14-9 28 0t28 0M150 200q14-9 28 0t28 0','#dff6ff',4)+p('M0 226Q120 206 400 230V300H0Z','#f6dfa6')+ln('M344 236Q352 170 336 116','#96683e',11)+ln('M336 116Q306 92 284 112M336 116Q352 80 388 96M336 116Q374 120 382 146M336 116Q312 124 304 148','#3f9a5a',12)},
 city:function(){var b='',h=[96,140,70,120,160,90,130,104],i,j;for(i=0;i<8;i++){b+=r(i*50,240-h[i],46,h[i],i%2?'#3b4378':'#4c5592');for(j=0;j<h[i]/30-1;j++)b+=r(i*50+9,252-h[i]+j*28,9,13,(i+j)%3?'#ffdf80':'#6a73ad')+r(i*50+28,252-h[i]+j*28,9,13,(i*j)%2?'#6a73ad':'#ffdf80')}return r(0,0,400,300,'#232a57')+stars(16)+c(332,46,22,'#fff1c2')+b+road},
 track:function(){var s='';for(var i=0;i<14;i++)for(var j=0;j<3;j++)s+=c(14+i*29+(j%2)*14,104+j*22,8,['#d8574c','#4c82cc','#f0bd45','#fff','#57a874'][(i*2+j)%5]);return r(0,0,400,300,'#bfe3f7')+r(0,88,400,76,'#5a6170')+s+r(0,164,400,40,'#fff')+[0,1,2,3,4,5,6,7,8,9].map(function(i){return r(i*40,164,20,20,'#26282d')+r(i*40+20,184,20,20,'#26282d')}).join('')+r(0,204,400,36,'#7dbd6c')+road},
 space:function(){return r(0,0,400,300,'#141338')+stars(46)+c(330,70,34,'#e58a5c')+el(330,70,56,10,'none','stroke="#f6cf9a" stroke-width="5" transform="rotate(-16 330 70)"')+c(56,60,16,'#6cc3d8')+p('M0 250Q200 214 400 250V300H0Z','#a9a7c4')+el(80,268,30,7,'#8b89aa')+el(300,274,40,8,'#8b89aa')}
};

/* ---------- special garage: original vehicles ---------- */
// d = body outline, win = windows, w = wheels [x, x, size], roof = roof height, x = where the pet sits, tail = wing position, more = details
var CARS={
 city:{d:'M72 234Q66 186 76 160L90 132Q96 122 112 122H214Q232 122 244 134L280 170L314 180Q334 188 332 234Z',win:'M100 164L110 138Q113 134 120 134H156V166H100ZM166 134H212Q226 134 234 142L258 166H166Z',w:[122,284,26],roof:122,x:162,s:.66,tail:[84,138],door:161},
 small:{d:'M28 234Q24 194 54 185L102 177L136 143Q144 134 160 134H228Q242 134 252 143L288 177L346 185Q374 192 372 234Z',win:'M120 175L144 149Q148 145 156 145H188V175ZM198 145H228Q238 145 244 151L268 175H198Z',w:[100,302,28],roof:134,x:194,s:.7,tail:[56,182],door:193},
 hatch:{d:'M38 234Q32 192 44 172L62 142Q70 130 90 130H212Q232 130 246 142L286 177L346 186Q374 194 372 234Z',win:'M68 170L80 148Q84 141 94 141H142V172H68ZM152 141H210Q224 141 234 149L262 172H152Z',w:[96,302,29],roof:130,x:158,s:.72,tail:[62,146],door:147},
 box:{d:'M80 234V120Q80 102 98 102H268Q284 102 290 116L306 164Q324 168 324 188V234Z',win:'M94 116H150V160H94ZM160 116H216V160H160ZM226 116H262Q272 116 276 124L290 160H226Z',w:[122,282,25],roof:102,x:180,s:.58,tail:[84,112],door:188,more:function(){return r(80,170,244,5,'#ffffff66')}},
 hot:{d:'M34 234Q26 192 40 172L60 144Q68 132 88 132H210Q232 132 246 144L286 178L350 188Q380 196 378 234Z',win:'M66 172L78 150Q82 143 92 143H142V174H66ZM152 143H208Q222 143 232 151L260 174H152Z',w:[96,304,31],roof:132,x:156,s:.72,tail:[54,144],door:147,more:function(){return p('M34 226H378V234H34Z','#23262b')+p('M286 178L322 172L330 184Z','#23262b')+ln('M40 224H374','#e0453a',3)}},
 coupe:{d:'M24 234Q16 198 46 187L98 179Q142 140 188 135H212Q246 138 276 176L346 187Q382 195 380 234Z',win:'M122 176Q154 149 192 145H204V176ZM214 146Q236 150 256 176H214Z',w:[96,308,30],roof:135,x:198,s:.72,tail:[50,184],door:209,more:function(){return ln('M60 206Q180 196 340 208','#00000033',3)}},
 saloon:{d:'M24 234Q16 194 48 184L88 177L128 140Q138 130 156 130H222Q240 130 254 141L294 176L354 187Q382 195 380 234Z',win:'M108 175L138 147Q142 142 150 142H176V175ZM184 142H222Q234 142 242 149L272 175H184Z',w:[94,308,31],roof:130,x:188,s:.72,tail:[50,181],door:180,more:function(){return p('M24 226H380V234H24Z','#23262b')+p('M300 214H330L322 224H296Z','#23262b')+ln('M56 200H350','#00000033',3)}},
 apex:{d:'M18 234Q12 202 44 191L92 183Q130 147 178 142H206Q242 145 280 183L350 197Q386 207 384 234Z',win:'M116 180Q144 156 182 152H198V180ZM208 153Q232 157 256 180H208Z',w:[92,310,31],roof:142,x:192,s:.72,tail:[52,186],door:202,big:1,more:function(){return p('M18 227H384V236H18Z','#23262b')+ln('M296 190L306 198M308 192L318 200M320 195L330 203','#23262b',4)+c(262,206,13,'#fff')+'<text x="262" y="212" text-anchor="middle" font-size="17" font-weight="800" fill="#222">8</text>'}},
 nova:{d:'M20 234Q14 200 36 188L112 174Q160 146 206 144Q246 146 284 182L356 202Q388 211 386 234Z',win:'M150 172Q178 155 206 154Q236 157 258 180L160 178Z',w:[90,312,31],roof:144,x:206,s:.72,tail:[44,184],door:214,more:function(){return p('M110 192L146 186L132 206Z','#23262b')+ln('M56 184L100 176M52 192L92 185','#23262b',4)+ln('M150 214Q250 204 352 216','#ffffff66',3)}}
};
function decal(st,d){var id='dc'+(++uid),h='';
 if(st==='race')h=p('M150 90H176L140 260H114ZM186 90H196L160 260H150Z','#fff');
 if(st==='paw')h=[[70,206],[128,196],[250,204],[330,212]].map(function(q){return el(q[0],q[1]+4,8,7,'#fff')+[[-9,-5],[-3,-10],[4,-10],[10,-5]].map(function(t){return c(q[0]+t[0],q[1]+t[1],3.2,'#fff')}).join('')}).join('');
 if(st==='flame')h=p('M390 236V196Q340 190 300 202Q320 206 326 210Q270 204 226 214Q262 218 270 222Q230 222 190 232L190 240H390Z','#ff8a1f')+p('M390 238V210Q350 206 322 216Q336 220 338 224Q300 222 268 234V240H390Z','#ffd95e');
 if(st==='sakura')h=[[62,204],[112,214],[150,196],[236,212],[290,200],[338,212]].map(function(q){return [0,72,144,216,288].map(function(a){return c(q[0]+6*Math.cos(a/57.3),q[1]+6*Math.sin(a/57.3),4.6,'#ffc2d6')}).join('')+c(q[0],q[1],3,'#e0557f')}).join('');
 return '<defs><clipPath id="'+id+'"><path d="'+d+'"/></clipPath></defs><g clip-path="url(#'+id+')">'+h+'</g>'}
// shine along the shoulder, shade near the ground and dark wheel arches
function gloss(C,W){var id='gl'+(++uid),y=262-W[2];return '<defs><clipPath id="'+id+'"><path d="'+C.d+'"/></clipPath><linearGradient id="'+id+'g" x1="0" y1="'+C.roof+'" x2="0" y2="236" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".42" stop-color="#fff" stop-opacity=".04"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient></defs><g clip-path="url(#'+id+')"><path d="'+C.d+'" fill="url(#'+id+'g)"/>'+ln('M20 201Q120 185 210 190T392 199','#ffffff99',3)+p('M'+(W[0]+W[2]+8)+' 226Q200 218 '+(W[1]-W[2]-8)+' 226V240H'+(W[0]+W[2]+8)+'Z','#1f2125','opacity=".75"')+[W[0],W[1]].map(function(x){return c(x,y,W[2]+6,'#15171a')}).join('')+'</g>'}
function glass(C){var id='gs'+(++uid);return '<defs><clipPath id="'+id+'"><path d="'+C.win+'"/></clipPath></defs><g clip-path="url(#'+id+')">'+p('M60 200L150 90H190L100 200ZM118 200L208 90H218L128 200ZM190 200L280 90H306L216 200Z','#9fd3ee','opacity=".55"')+'</g>'}
function safe(t){return String(t).replace(/[&<>"']/g,function(x){return '&#'+x.charCodeAt(0)+';'})}
Object.keys(CARS).forEach(function(id){var C=CARS[id];RIDES[id]={s:C.s,x:C.x,y:C.roof+4,a:140,b:function(k,w){var t=C.tail,sp=w&&w.sp||(C.big?'big':''),g=w&&w.gl;return (g?el(200,258,176,15,g==='blue'?'#3fc4ff':'#ff6fc0','opacity=".75"'):'')+(sp==='big'?ln('M'+(t[0]+6)+' '+(t[1]+6)+'L'+t[0]+' '+(t[1]-28)+'M'+(t[0]+26)+' '+(t[1]+4)+'L'+(t[0]+20)+' '+(t[1]-28),'#23262b',5)+r(t[0]-26,t[1]-38,74,11,k,4):sp==='duck'?p('M'+(t[0]-20)+' '+(t[1]-12)+'L'+(t[0]+34)+' '+(t[1]-4)+'V'+(t[1]+8)+'H'+(t[0]-6)+'Z',k,EDGE):'')},
 f:function(k,w){var W=C.w,e=Number(C.d.match(/Q(\d+) \d+ (\d+) 234Z/)?C.d.match(/Q\d+ \d+ (\d+) 234Z/)[1]:C.w[1]+40),x0=Number(C.d.match(/^M(\d+)/)[1]),t=w&&w.plate;
  return p(C.d,k,EDGE)+(w&&w.st?decal(w.st,C.d):'')+gloss(C,W)+(C.more?C.more():'')+p(C.win,'#23303d',EDGE)+glass(C)+ln('M'+C.door+' '+(C.roof+12)+'V228','#00000044',2.5)+ln('M'+(C.door+8)+' 188H'+(C.door+22),'#00000066',3)+p('M'+(e-34)+' 196Q'+(e-12)+' 194 '+(e-3)+' 209L'+(e-28)+' 207Z','#fffbe0','stroke="#23303d" stroke-width="2.5" stroke-linejoin="round"')+ln('M'+(e-26)+' 203L'+(e-9)+' 205','#7fd0ff',2.5)+p('M'+(x0+3)+' 197H'+(x0+24)+'L'+(x0+17)+' 208H'+(x0+2)+'Z','#e0302a','stroke="#7a1512" stroke-width="1.5"')+
   p('M'+(C.door+(id==='box'?34:46))+' '+(C.roof+34)+'q12 -7 19 1l-2 9h-17Z',k,EDGE)+(C.s>.7&&id!=='small'?ln('M'+(x0+2)+' 236h-9M'+(x0+4)+' 229h-9','#8d949c',5):'')+
   (t?r((W[0]+W[1])/2-38,205,76,21,'#fff',4)+r((W[0]+W[1])/2-36,207,72,17,'none',3)+'<text x="'+(W[0]+W[1])/2+'" y="221" text-anchor="middle" font-size="15" font-weight="800" fill="#1d2126" font-family="Nunito,PingFang TC,Noto Sans TC,sans-serif">'+safe(t)+'</text>':'')+wheel(W[0],262-W[2],W[2])+wheel(W[1],262-W[2],W[2])}}});
RIDES.blades={s:.88,x:200,y:236,a:226,b:function(){return ''},f:function(k,w,S1){var s=S1||.88;return [-1,1].map(function(d){var x=200+d*20*s;return p('M'+(x-15)+' 214H'+(x+12)+'L'+(x+18)+' 230V240H'+(x-15)+'Z',k,EDGE)+ln('M'+(x-9)+' 221H'+(x+9)+'M'+(x-9)+' 228H'+(x+11),'#fff',2.5)+r(x-15,240,33,5,'#33363c',2)+[-10,1,12].map(function(q){return c(x+q,251,6,'#ffcf40','stroke="#33363c" stroke-width="2"')}).join('')}).join('')}};
RIDES.escoot={s:.78,x:180,y:230,a:226,b:function(k){return ln('M292 240L272 118','#8d949c',8)+ln('M250 116H292','#33363c',8)+ln('M282 178L276 140',k,12)},f:function(k){return ln('M112 236H262L292 226',k,12)+r(120,226,120,7,'#33363c',3)+c(110,248,14,'#1f2125')+c(110,248,6,'#d9dde2')+c(296,248,14,'#1f2125')+c(296,248,6,'#d9dde2')+c(274,128,6,'#fff3b8')}};
RIDES.ebike={s:.66,x:166,y:176,a:226,b:function(k){return [108,290].map(function(x){return c(x,224,37,'none','stroke="#1f2125" stroke-width="12"')+spokes(x,224,32)}).join('')+ln('M108 224L160 182H258L200 226ZM258 182L200 226L150 180',k,11)+ln('M290 224L258 144',k,10)+ln('M258 144Q246 134 276 134','#33363c',8)+ln('M140 176H186','#33363c',13)+c(200,226,15,'#33363c')+c(200,226,6,'#5fe0a0')},f:function(){return p('M196 190L238 188L212 214L186 206Z','#33363c')+p('M214 192L206 201H212L208 209L220 199H213Z','#ffe36b')+c(280,152,8,'#fff3b8',EDGE)}};
RIDES.moped={s:.66,x:154,y:180,a:226,b:function(){return ln('M296 232L262 134','#9aa1aa',9)+ln('M262 134L236 130','#2b2e33',8)+r(108,174,92,13,'#5a3d2a',6)},f:function(k){return p('M84 232Q80 188 112 186H196Q206 200 204 222H246Q256 178 252 146L272 142Q292 190 286 222Q276 240 240 240H180Q120 244 84 232Z',k,EDGE)+p('M248 146L276 138L284 172L256 180Z',k,EDGE)+c(272,152,10,'#fff3b8',EDGE)+r(204,222,46,8,'#33363c',3)+ln('M104 206H176','#ffffff88',4)+wheel(112,238,24)+wheel(302,238,24)+p('M276 224Q302 198 328 224Z',k,EDGE)}};

/* ---------- coins ---------- */
var DG='零一二三四五六七八九';
function price(n){var a=Math.floor(n/1000),b=Math.floor(n/100)%10,d=Math.floor(n/10)%10,o='';if(a)o+=(a===2?'兩':DG[a])+'千';if(b)o+=(b===2&&!a?'兩':DG[b])+'百';if(d)o+=(b?'':'零')+DG[d]+'十';return o+'塊'}
function pay(n){S.coins=(S.coins||0)+n;H.save();return n}

/* ---------- state ---------- */
var S,H,all=false,slot='ride';
function $(q){return document.querySelector(q)}
function xpFor(L){return Math.round((100*(L-1)+18*(L-1)*(L-2))/10)*10} // XP needed for learner level L
function learner(x){var l=1;while(l<40&&x>=xpFor(l+1))l++;return l}
function open_(it){return all||S.own.indexOf(it.id)>-1||!it.cost&&(S.keep.indexOf(it.id)>-1||(it.pl?level(S.pxp[S.buddy])>=it.pl:learner(S.xp)>=it.lv))}
function need(it){return it.cost?'🪙 '+it.cost:it.pl?'Pet level '+it.pl:'Level '+it.lv}
function part(w,k){var v=w[k]||'';return v&&!all&&S.own.indexOf(k+':'+v)<0?'':v}
function dress(id,w){var h=DRAW[id](),t=w&&w.tint&&w.tint[id];return t&&MAIN[id]?h.split(MAIN[id]).join(t):h}
function wear(id){var w=S.wear[id]||(S.wear[id]={}),o={paint:w.paint||PAINT[0][0],wh:part(w,'wh'),st:part(w,'st'),sp:part(w,'sp'),gl:part(w,'gl'),plate:w.plate||'',tint:w.tint||{}};SLOTS.forEach(function(s){var i=ITEM[w[s[0]]];if(i&&i.slot===s[0]&&open_(i))o[s[0]]=i.id});if(!o.scene)o.scene='park';return o}
function level(x){return Math.min(20,Math.floor(Math.sqrt((x||0)/25))+1)}
function sizeOf(id){return .8+.2*Math.min(1,(level(S.pxp[id])-1)/5)}
function svg(vb,inner,label){return '<svg viewBox="'+vb+'" '+(label?'role="img" aria-label="'+label+'"':'aria-hidden="true"')+'>'+inner+'</svg>'}
function mini(id,plain,mood){id=id||S.buddy;var glow=mood==='happy'?'<g class="glow">'+c(100,64,74,'#ffe36b','opacity=".55"')+c(100,64,58,'#fff3b0','opacity=".7"')+[[34,2],[164,0],[28,108],[172,104]].map(function(q){return p('M'+q[0]+' '+(q[1]-13)+'l4 9 9 4-9 4-4 9-4-9-9-4 9-4Z','#ffc928','stroke="#c98d10" stroke-width="1.2"')}).join('')+'</g>':'';return svg('20 -20 160 160',glow+pet(id,plain?{}:wear(id),true,mood))}
function hearts(n){return '<p class="hearts" role="img" aria-label="'+n+' of 3 hearts left">'+[0,1,2].map(function(i){return '<span'+(i<n?'':' class="lost"')+'>❤️</span>'}).join('')+'</p>'}
var tapT;
function petTap(){var d=PETS[S.buddy].dog;H.speak(d?'汪汪':'喵');cheer('pet');$('#petScene').innerHTML=sceneSvg(S.buddy,'happy');clearTimeout(tapT);tapT=setTimeout(function(){$('#petScene').innerHTML=sceneSvg(S.buddy)},1600)}
// the vehicle with the pet riding it, on a 400 x 300 board. o.bare leaves out pictures, so the 3D map can paint the car itself
function carBox(X){var k=Math.min(322/X.cut[0],158/X.cut[1]),W=X.cut[0]*k,H=X.cut[1]*k;return{k:k,x:200-W/2,y:276-H,w:W,h:H}}
function tag(X,B,t){if(!t)return '';var q=X.pl;if(!q)return r(146,264,120,28,'#23262b',6)+r(149,267,114,22,'#f7f7f2',4)+'<text x="206" y="284" text-anchor="middle" font-size="17" font-weight="800" fill="#1d2a4a">'+safe(t)+'</text>';
 var w=q[2]*B.k,h=q[3]*B.k;return '<g transform="translate('+(B.x+q[0]*B.k)+' '+(B.y+q[1]*B.k)+') rotate('+q[4]+')">'+r(-w/2,-h/2,w,h,'#fdfdf8',1.5)+'<text y="'+h*.32+'" text-anchor="middle" font-size="'+Math.min(h*.86,w*1.55/Math.max(3,String(t).length))+'" font-weight="800" fill="#1d2a4a">'+safe(t)+'</text></g>'}
function riding(id,w,mood,o){o=o||{};var X=w.ride&&ITEM[w.ride].car,R,s,P;CO=null;
 if(X&&X.cut&&!Cars.bad[X.id]){var B=carBox(X),px=B.x+X.cut[2]*B.k,py=B.y+X.cut[3]*B.k+5;s=.6*sizeOf(id);
  P='<g transform="translate('+(px-100*s)+' '+(py-140*s)+') scale('+s+')">'+pet(id,w,false,mood)+'</g>';
  return el(200,274,w.gl?186:160,w.gl?17:8,w.gl?(w.gl==='blue'?'#3fc4ff':'#ff6fc0'):'#000',w.gl?'opacity=".75"':'opacity=".22"')+(o.bare?P:'<g class="bob">'+P+'<image href="'+X.img+'" x="'+B.x+'" y="'+B.y+'" width="'+B.w+'" height="'+B.h+'" data-car="'+X.id+'" onerror="Cars.miss(this);Pets.redraw()"/>'+tag(X,B,w.plate)+'</g>')}
 var q=X?X.like:w.ride;R=RIDES[q]||{s:.92,x:200,y:266,a:226};s=R.s*sizeOf(id);w=Object.assign({},w,{ride:q});CO=Object.assign({car:CARS[q]||q==='sedan'||q==='sport'},w);
 return el(200,268,q==='ship'?0:q?160:70,7,'#000','opacity=".2"')+'<g class="bob">'+(R.b?R.b(w.paint,w):'')+'<g transform="translate('+(R.x-100*s)+' '+(R.y-R.a*s)+') scale('+s+')">'+pet(id,w,false,mood)+'</g>'+(R.f?R.f(w.paint,w,s):'')+'</g>'}
// stickers around a cut-out car
function around(st){var h='',i,at=[[28,60],[66,120],[30,190],[118,34],[372,56],[340,116],[374,186],[290,30]];
 if(st==='race')for(i=0;i<34;i++)h+=r(i*12,i%2?284:292,12,8,'#23262b')+r(i*12,i%2?292:284,12,8,'#fff');
 if(st==='paw')h=at.map(function(q){return el(q[0],q[1]+4,8,7,'#fff')+[[-9,-5],[-3,-10],[4,-10],[10,-5]].map(function(t){return c(q[0]+t[0],q[1]+t[1],3.3,'#fff')}).join('')}).join('');
 if(st==='flame')for(i=0;i<9;i++)h+=p('M'+(18+i*44)+' 292q-6 -26 14 -44q2 16 10 20q6 -8 6 -18q18 20 12 42Z','#ff8a1f')+p('M'+(28+i*44)+' 292q0 -14 8 -22q10 8 12 22Z','#ffd95e');
 if(st==='sakura')h=at.map(function(q){return [0,72,144,216,288].map(function(a){return c(q[0]+7*Math.cos(a/57.3),q[1]+7*Math.sin(a/57.3),5.4,'#ffb3cd')}).join('')+c(q[0],q[1],3.2,'#e0557f')}).join('');
 return h}
function sceneSvg(id,mood){var w=wear(id),X=w.ride&&ITEM[w.ride].car;if(X&&!Cars.bad[X.id])return X.cut?svg('0 0 400 300',SCENES[w.scene]()+(w.st==='flame'?'':around(w.st))+riding(id,w,mood)+(w.st==='flame'?'<g opacity=".95">'+around('flame')+'</g>':''),PETS[id].name+' the '+PETS[id].en+' riding in a '+X.en):photoScene(id,w,X,mood);if(X)w.ride=X.like;var R=RIDES[w.ride]||{s:.92,x:200,y:266,a:226},s=R.s*sizeOf(id),spark='';
 if(level(S.pxp[id])>=5)spark=[[52,90],[346,74],[74,190],[330,180]].map(function(q){return p('M'+q[0]+' '+(q[1]-12)+'l4 8 8 4-8 4-4 8-4-8-8-4 8-4Z','#ffe36b','stroke="#c98d10" stroke-width="1.2"')}).join('');
 return svg('0 0 400 300',SCENES[w.scene]()+spark+el(200,268,w.ride==='ship'?0:w.ride?160:70,7,'#000','opacity=".2"')+'<g class="bob">'+(CO=Object.assign({car:CARS[w.ride]||w.ride==='sedan'||w.ride==='sport'},w),R.b?R.b(w.paint,w):'')+'<g transform="translate('+(R.x-100*s)+' '+(R.y-R.a*s)+') scale('+s+')">'+pet(id,w,false,mood)+'</g>'+(R.f?R.f(w.paint,w,s):'')+'</g>',PETS[id].name+' the '+PETS[id].en+(w.ride?' with a '+ITEM[w.ride].en:''))}
// a real vehicle: its photo stands in the scene with the pet in front
function photoScene(id,w,X,mood){var s=.4*sizeOf(id)+.06,u='ph'+(++uid),W=S.wear[id]||{},g=w.gl==='blue'?'#3fc4ff':'#ff6fc0';CO=null;
 return svg('0 0 400 300',SCENES[w.scene]()+(w.gl?r(-2,-2,404,262,g,20)+r(3,3,394,252,'#fff',18):'')+r(8,8,384,250,W.paint||'#fff',14)+trim(w.st)+'<defs><clipPath id="'+u+'"><rect x="22" y="22" width="356" height="222" rx="8"/></clipPath></defs><image href="'+Cars.url(X,960)+'" x="22" y="22" width="356" height="222" preserveAspectRatio="xMidYMid slice" clip-path="url(#'+u+')" data-car="'+X.id+'" onerror="Cars.miss(this);Pets.redraw()" class="toon"/>'+(w.plate?r(146,250,120,30,'#23262b',6)+r(149,253,114,24,'#f7f7f2',4)+'<text x="206" y="271" text-anchor="middle" font-size="18" font-weight="800" fill="#1d2a4a" letter-spacing="1.5">'+safe(w.plate)+'</text>':'')+el(58,290,34,6,'#000','opacity=".25"')+'<g class="bob"><g transform="translate('+(58-100*s)+' '+(292-226*s)+') scale('+s+')">'+pet(id,w,false,mood)+'</g></g>',PETS[id].name+' the '+PETS[id].en+' with a '+X.en)}
// stickers around the photo frame
function trim(st){var h='',i,at=[[15,15],[110,15],[205,15],[300,15],[385,15],[385,90],[385,170],[385,250],[15,90],[15,170],[300,251]];
 if(st==='race')for(i=0;i<32;i++)h+=r(8+i*12,i%2?8:14,12,6,'#23262b')+r(8+i*12,i%2?246:252,12,6,'#23262b');
 if(st==='paw')h=at.map(function(q){return el(q[0],q[1]+2,4,3.4,'#23262b')+[[-5,-2],[-2,-5],[2,-5],[5,-2]].map(function(t){return c(q[0]+t[0],q[1]+t[1],1.7,'#23262b')}).join('')}).join('');
 if(st==='flame')for(i=0;i<16;i++)h+=p('M'+(10+i*24)+' 256q-2 -12 7 -20q1 7 5 9q3 -4 3 -8q8 9 6 19Z','#ff8a1f')+p('M'+(15+i*24)+' 256q0 -6 4 -10q5 4 6 10Z','#ffd95e');
 if(st==='sakura')h=at.map(function(q){return [0,72,144,216,288].map(function(a){return c(q[0]+3.6*Math.cos(a/57.3),q[1]+3.6*Math.sin(a/57.3),3,'#ff9dbd')}).join('')+c(q[0],q[1],1.8,'#e0557f')}).join('');
 return h}
function thumb(it){if(it.car)return Cars.photo(it.car,500,1);var o=wear(S.buddy),k=o.paint,h;CO=null;h=it.slot==='ride'?RIDES[it.id].b(k)+RIDES[it.id].f(k):it.slot==='scene'?SCENES[it.id]():dress(it.id,o);return svg(it.vb,h)}
function word(i){return '<span class="zh">'+i.zh+'</span> '+i.py+' · '+i.en}

function theme(){document.documentElement.setAttribute('data-pet',S.buddy)}
function css(){var s='';IDS.forEach(function(id){var P=PETS[id],q=':root[data-pet="'+id+'"]',v=function(a,ink,bad){return '{--bg:'+a[0]+';--surface2:'+a[1]+';--line:'+a[2]+';--red:'+a[3]+';--blue:'+a[3]+';--red-ink:'+ink+';--bad:'+bad+'}'};
 s+=q+v(P.L,'#fff','#c0332a')+'@media (prefers-color-scheme:dark){'+q+':not([data-theme="light"])'+v(P.D,'#1b1512','#ff8f84')+'}'+q+'[data-theme="dark"]'+v(P.D,'#1b1512','#ff8f84')});
 var e=document.createElement('style');e.textContent=s;document.head.appendChild(e)}

function drawPet(){var id=S.buddy,P=PETS[id],x=S.pxp[id]||0,l=level(x),lo=25*(l-1)*(l-1),hi=25*l*l;
 $('#petScene').innerHTML=sceneSvg(id);
 $('#petInfo').innerHTML='<h2>'+P.name+'</h2><p><span class="zh">'+P.zh+'</span> '+P.py+' · '+P.en+'</p><div class="plv"><span>Pet level '+l+'</span><span>'+(l<20?(hi-x)+' XP to level '+(l+1):'Top level!')+'</span></div><div class="pbar"><div style="width:'+(l<20?Math.max(4,(x-lo)/(hi-lo)*100):100)+'%"></div></div>'}
function drawPicker(){$('#petPick').innerHTML=IDS.map(function(id){return '<button data-pet="'+id+'" aria-pressed="'+(id===S.buddy)+'">'+mini(id)+PETS[id].name+'<small>Level '+level(S.pxp[id])+'</small></button>'}).join('');
 document.querySelectorAll('#petPick button').forEach(function(b){b.onclick=function(){pick(b.dataset.pet)}})}
function drawItems(){var w=wear(S.buddy);
 $('#petSlots').innerHTML=SLOTS.concat([['garage','特別車庫','Special garage']]).map(function(s){return '<button data-s="'+s[0]+'" aria-pressed="'+(s[0]===slot)+'"><span class="zh">'+s[1]+'</span> '+s[2]+'</button>'}).join('');
 document.querySelectorAll('#petSlots button').forEach(function(b){b.onclick=function(){slot=b.dataset.s;drawItems();$('#petSlots [data-s="'+slot+'"]').focus()}});
 $('#petItems').classList.toggle('gar',slot==='garage');
 $('#petItems').innerHTML=(slot==='garage'?[1]:[0]).map(function(g){return (g?'<p class="ghead hint">Every game pays coins: 2 for each XP, plus 100 for your first game each day.</p>':'')+ITEMS.filter(function(i){return g?i.cost:i.slot===slot&&!i.cost}).map(function(i){var ok=open_(i);return '<button class="item'+(ok?'':' lock')+'" data-i="'+i.id+'" aria-pressed="'+(w[i.slot]===i.id)+'">'+thumb(i)+'<b>'+(i.car?i.car.card[0]:i.zh)+'</b><i>'+(i.car?i.car.card[1]:i.py)+'</i><span>'+i.en+'</span>'+(ok?'':'<span>'+need(i)+'</span>')+'</button>'}).join('')}).join('')+(slot==='garage'?'<div class="ghead"><button class="btn ghost" id="toBrand">🚗 Learn the car brands</button>'+Cars.credits()+'</div>':'');
 if($('#toBrand'))$('#toBrand').onclick=function(){Shell.play('brand')};
 document.querySelectorAll('#petItems .item').forEach(function(b){b.onclick=function(){tap(b.dataset.i)}});
 custom(w)}
function swatches(cur,key){return PAINT.map(function(q){return '<button class="sw" data-'+key+'="'+q[0]+'" style="background:'+q[0]+'" aria-label="'+q[3]+' '+q[1]+'" aria-pressed="'+(cur===q[0])+'"></button>'}).join('')}
// colours, wheels, stickers, wings, glow and number plate for whatever is being worn
function custom(w){var pt=$('#petPaint'),W=S.wear[S.buddy]||{},car=(slot==='ride'||slot==='garage')&&w.ride,h='',it=w[slot];
 if(car&&ITEM[w.ride].car){var B=Cars.brands[ITEM[w.ride].car.b],L=[['這是我的'+B[0]+'。','zhè shì wǒ de '+B[1],'This is my '+B[2]+'.'],['我的'+B[0]+'很漂亮。','wǒ de '+B[1]+' hěn piàoliang','My '+B[2]+' looks great.']];
  h='<h4>Say it <span class="zh">說說看</span></h4>'+L.map(function(l,i){return '<button class="ownsay" data-o="'+i+'"><b class="zh">🔊 '+l[0]+'</b><span>'+l[1]+'</span> <span>'+l[2]+'</span></button>'}).join('')+'<p class="hint" data-raw>'+Cars.credit(ITEM[w.ride].car)+'</p>'}
 if(car){if(!(ITEM[w.ride].car&&ITEM[w.ride].car.cut))h+='<h4>Colour <span class="zh">顏色</span></h4><div class="sws">'+swatches(w.paint,'p')+'</div>';
  if(ITEM[w.ride].car){['st','gl'].forEach(function(k){var P=PARTS[k];h+='<h4>'+P[0]+' <span class="zh">'+P[1]+'</span></h4><div class="slots">'+P[2].map(function(o){var own=!o[0]||all||S.own.indexOf(k+':'+o[0])>-1;return '<button data-k="'+k+'" data-v="'+o[0]+'" aria-pressed="'+(w[k]===o[0])+'"><span class="zh">'+o[2]+'</span> '+o[4]+(own?'':' 🪙'+o[1])+'</button>'}).join('')+'</div>'});
   h+='<h4><label for="plate">Number plate <span class="zh">車牌</span></label></h4><input id="plate" maxlength="7" autocomplete="off" placeholder="HIBIKI" value="'+safe(w.plate)+'">'}}
 else if(it&&MAIN[it])h='<h4>Colour <span class="zh">顏色</span></h4><div class="sws">'+swatches((w.tint||{})[it]||MAIN[it],'t')+'</div>';
 pt.innerHTML=h;pt.hidden=!h;
 function q(sel,f){pt.querySelectorAll(sel).forEach(function(b){b.onclick=function(){f(b)}})}
 function colour(v){var n=PAINT.filter(function(x){return x[0]===v})[0];H.speak(n[1]);say('<span class="zh">'+n[1]+'</span> '+n[2]+' · '+n[3])}
 q('[data-o]',function(b){H.speak(['這是我的'+B[0]+'。','我的'+B[0]+'很漂亮。'][b.dataset.o])});
 q('[data-p]',function(b){W.paint=b.dataset.p;H.save();drawPet();drawItems();colour(b.dataset.p);refocus('[data-p="'+b.dataset.p+'"]')});
 q('[data-t]',function(b){(W.tint=W.tint||{})[it]=b.dataset.t;H.save();redraw();colour(b.dataset.t);refocus('[data-t="'+b.dataset.t+'"]')});
 q('[data-k]',function(b){var k=b.dataset.k,o=PARTS[k][2].filter(function(x){return x[0]===b.dataset.v})[0];H.speak(o[2]);
  if(o[0]&&!all&&S.own.indexOf(k+':'+o[0])<0)return offer({id:k+':'+o[0],zh:o[2],py:o[3],en:o[4],cost:o[1],part:[k,o[0]]});W[k]=o[0];H.save();drawPet();drawItems();say(word({zh:o[2],py:o[3],en:o[4]}));refocus('[data-k="'+k+'"][data-v="'+o[0]+'"]')});
 var n=$('#plate');if(n)n.oninput=function(){W.plate=n.value.trim();H.save();drawPet()}}
function refocus(s){var b=document.querySelector('#petPaint '+s);if(b)b.focus()}
// buying: say the price in Chinese, then ask once before spending
function offer(i){var short=i.cost-S.coins,yr=window.Path&&Path.dream?Path.dream(i.id):0;H.speak(i.zh+'，'+price(i.cost));
 say(word(i)+' · <span class="zh">'+price(i.cost)+'</span> · 🪙 '+i.cost+'<br>'+(yr?'<span data-raw>🎯 '+(Lang.zh?'這是你的夢想車。完成那一年，就是你的！':'This is your Year '+yr+' dream car. Finish the year to win it for free.')+'</span><br>':'')+(short>0?'You have '+S.coins+' coins. Earn '+short+' more by playing games.':'<button class="btn" id="buy" style="margin-top:8px">Buy it <span class="zh">我要買這個</span></button>'));
 var b=$('#buy');if(b){b.focus();b.onclick=function(){if(S.coins<i.cost||S.own.indexOf(i.id)>-1)return;S.coins-=i.cost;S.own.push(i.id);var W=S.wear[S.buddy];if(i.part)W[i.part[0]]=i.part[1];else W.ride=i.id;H.save();redraw();cheer('yes');H.speak('我要買這個，謝謝');say('🎉 It\'s yours! '+word(i)+' · 🪙 '+S.coins+' left');if(i.car)$('#petScene').scrollIntoView({block:'center'});if(window.Path)Path.draw();if(window.App&&App.bar)App.bar()}}}
function say(t){$('#petSay').innerHTML=t}
function tap(id){var i=ITEM[id];H.speak(i.zh);
 if(!open_(i)&&i.cost)return offer(i);
 if(!open_(i)){say(word(i)+'. '+(i.pl?'Get '+PETS[S.buddy].name+' to level '+i.pl+' to earn it.':'Reach level '+i.lv+' to unlock it. That is '+(xpFor(i.lv)-S.xp)+' more XP.'));return}
 var w=S.wear[S.buddy];if(w[i.slot]===id&&i.slot!=='scene')delete w[i.slot];else w[i.slot]=id;
 H.save();redraw();say(word(i));var b=$('#petItems [data-i="'+id+'"]');if(b)b.focus()}
function pick(id){if(!S.picked){S.picked=1;S.pxp={};S.pxp[id]=S.xp}S.buddy=id;H.save();theme();redraw();say('You chose '+PETS[id].name+'! XP you earn now levels up '+PETS[id].name+'.');$('#petPick [data-pet="'+id+'"]').focus()}
var cheerT;
function cheer(k){var m={hi:['加油','jiāyóu','You can do it!'],yes:['好棒','hǎo bàng','Great job!'],no:['好痛','hǎo tòng','Ouch! Try again!'],out:['再來一次','zài lái yí cì',"Let's go again!"],pet:PETS[S.buddy].dog?['汪汪','wāng wāng','Woof!']:['喵','miāo','Meow!']}[k],mood=k==='yes'||k==='pet'?'happy':k==='no'||k==='out'?'hurt':'';
 document.querySelectorAll('.cheer').forEach(function(x){var f=x.contains(document.activeElement);x.className='cheer '+mood;x.innerHTML='<button class="petbtn '+(mood==='happy'?'hop':mood?'no':'')+'" aria-label="Pat '+PETS[S.buddy].name+'">'+mini(null,false,mood)+'</button><p>'+PETS[S.buddy].name+': <span class="zh">'+m[0]+'！</span> '+m[1]+' · '+m[2]+'</p>';x.firstChild.onclick=petTap;if(f)x.firstChild.focus({preventScroll:true})});
 clearTimeout(cheerT);if(k!=='hi')cheerT=setTimeout(function(){cheer('hi')},2600)}
function redraw(){drawPet();drawPicker();drawItems();cheer('hi')}

window.Pets={
 start:function(h){H=h;S=h.S;
  if(!PETS[S.buddy])S.buddy='hibiki';if(!S.wear)S.wear={};
  if(!S.own)S.own=[];
  if(S.coins===undefined)S.coins=200+100*(learner(S.xp)-1); // a welcome gift, plus coins for levels already reached
  // cartoon vehicles bought earlier become the real make and model, and wheels and wings are paid back
  S.own=S.own.filter(function(k){var a=k.split(':'),o=a[1]&&(a[0]==='wh'||a[0]==='sp')&&({wh:{star:100,gold:200,neon:250},sp:{duck:120,big:250}})[a[0]][a[1]];if(o)S.coins+=o;return !o}).map(function(k){return SWAP[k]?'r-'+SWAP[k]:k}).filter(function(k,i,a){return a.indexOf(k)===i});
  Object.keys(S.wear).forEach(function(k){var w=S.wear[k];if(SWAP[w.ride])w.ride='r-'+SWAP[w.ride];delete w.wh;delete w.sp});
  if(!S.keep)S.keep=ITEMS.filter(function(i){return S.xp>=i.xp}).map(function(i){return i.id}); // items earned under the earlier, faster rules
  if(!S.pxp){S.pxp={};S.pxp[S.buddy]=S.xp} // progress made before pets existed goes to the first buddy
  css();theme();
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#petScene'))petTap()});
  $('#petPanel').innerHTML='<div class="pp"><div class="scene"><div id="petScene"></div><div class="petinfo" id="petInfo"></div></div><div class="closet"><h3>Choose your buddy <span class="zh">選寵物</span></h3><div class="picker" id="petPick"></div><h3>Dress up <span class="zh">打扮</span></h3><div class="slots" id="petSlots"></div><div class="items" id="petItems"></div><div class="paint" id="petPaint"></div><p class="say" id="petSay" aria-live="polite">Tap something to hear its name and put it on. Tap again to take it off.</p></div></div>';
  var t=$('#petAll');if(t)t.onclick=function(){all=!all;t.setAttribute('aria-pressed',all);t.textContent=all?'Lock items again':'Preview every item';redraw();if(window.TMap)TMap.draw();if(window.Map3D)Map3D.update()};
  redraw()},
 gain:function(n,before,after){var id=S.buddy,a=level(S.pxp[id]);S.pxp[id]=(S.pxp[id]||0)+n;var b=level(S.pxp[id]);
  var l0=learner(before),l1=learner(after),got=ITEMS.filter(function(i){return S.keep.indexOf(i.id)<0&&(i.pl?i.pl>a&&i.pl<=b:i.lv>l0&&i.lv<=l1)}),m=[];
  if(got.length)m.push('🎁 Unlocked '+got.map(function(i){return '<span class="zh">'+i.zh+'</span> '+i.en}).join(', '));
  if(b>a)m.push('🐾 '+PETS[id].name+' is now level '+b);
  var cash=100*(l1-l0)+50*(b-a);if(cash){pay(cash);m.push('🪙 +'+cash+' coins')}
  drawPet();drawPicker();if(got.length)drawItems();return m.join(' · ')},
 garage:function(){return ITEMS.filter(function(i){return i.cost})},item:function(id){return ITEM[id]},owns:function(id){return S.own.indexOf(id)>-1},pic:function(id){return thumb(ITEM[id])},give:function(id){if(S.own.indexOf(id)<0)S.own.push(id);S.wear[S.buddy]=S.wear[S.buddy]||{};S.wear[S.buddy].ride=id;H.save();redraw()},use:function(id){S.wear[S.buddy].ride=id;H.save();redraw()},rider:function(){var w=wear(S.buddy);return w.ride?svg('0 0 400 300',riding(S.buddy,w)):''},
 // the same picture on a canvas, for the 3D map: cb(canvas), or false when the pet is on foot
 riderCanvas:function(cb){var id=S.buddy,w=wear(id);if(!w.ride)return false;var X=ITEM[w.ride].car,cut=X&&X.cut&&!Cars.bad[X.id],cv=document.createElement('canvas'),x=cv.getContext('2d');cv.width=800;cv.height=600;
  function put(h,next){var i=new Image();i.onload=function(){x.drawImage(i,0,0,800,600);next()};i.onerror=next;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg('0 0 400 300',h).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" ').replace(/class="[^"]*"/g,''))}
  put(riding(id,w,'',{bare:cut}),function(){if(!cut)return cb(cv);var im=new Image(),B=carBox(X);im.onload=function(){x.drawImage(im,B.x*2,B.y*2,B.w*2,B.h*2);var g=tag(X,B,w.plate);g?put(g,function(){cb(cv)}):cb(cv)};im.onerror=function(){Cars.bad[X.id]=1;Pets.riderCanvas(cb)};im.src=X.img});return true},
 redraw:redraw,ride:function(id){CO=null;return svg(ITEM[id].vb,RIDES[id].b('#2f6fc4')+RIDES[id].f('#2f6fc4'))},cheer:cheer,mini:mini,hearts:hearts,xpFor:xpFor,pay:pay,learner:learner,all:function(){return all},name:function(){return PETS[S.buddy].name}
};
})();
