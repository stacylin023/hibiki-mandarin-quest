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
var SLOTS=[['ride','車','Rides'],['hat','帽子','Hats'],['face','眼鏡','Glasses'],['neck','脖子','Neck'],['top','衣服','Clothes'],['scene','地方','Places']];
// id, slot, XP needed, Chinese, pinyin, English, thumbnail viewBox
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
 ['space','scene',1300,'太空','tàikōng','outer space','0 0 400 300']
].map(function(a){return{id:a[0],slot:a[1],xp:a[2],zh:a[3],py:a[4],en:a[5],vb:a[6]}});
var ITEM={};ITEMS.forEach(function(i){ITEM[i.id]=i});
var PAINT=[['#d23b34','紅色','hóngsè','red'],['#2f6fc4','藍色','lánsè','blue'],['#f1bd2c','黃色','huángsè','yellow'],['#2f9460','綠色','lǜsè','green'],['#f4f4f0','白色','báisè','white'],['#2c2e33','黑色','hēisè','black']];

/* ---------- drawing helpers ---------- */
function p(d,f,x){return '<path d="'+d+'" fill="'+(f||'none')+'" '+(x||'')+'/>'}
function c(x,y,r,f,e){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+(e||'')+'/>'}
function el(x,y,a,b,f,e){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" '+(e||'')+'/>'}
function r(x,y,w,h,f,q){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(q||0)+'" fill="'+f+'"/>'}
function ln(d,s,w,e){return '<path d="'+d+'" fill="none" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+(e||'')+'/>'}

/* ---------- accessories, drawn in the pet's own 200 x 230 space ---------- */
var TOP='M100 122C68 122 53 150 48 188Q100 200 152 188C147 150 132 122 100 122Z';
var DRAW={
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
 var W=function(s){return wear[s]?DRAW[wear[s]]():''};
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
function wheel(x,y,R,rim){return c(x,y,R,'#1f2125')+'<g class="spin">'+c(x,y,R*.62,rim||'#d9dde2')+[0,60,120].map(function(a){return '<path d="M'+(x-R*.55)+' '+y+'H'+(x+R*.55)+'" stroke="#7d848d" stroke-width="'+(R*.13)+'" transform="rotate('+a+' '+x+' '+y+')"/>'}).join('')+'</g>'+c(x,y,R*.14,'#4a4f57')}
function spokes(x,y,R){return '<g class="spin">'+c(x,y,R,'none','stroke="#22252a" stroke-width="7"')+[0,45,90,135].map(function(a){return '<path d="M'+(x-R)+' '+y+'H'+(x+R)+'" stroke="#a9b0b8" stroke-width="1.6" transform="rotate('+a+' '+x+' '+y+')"/>'}).join('')+'</g>'+c(x,y,5,'#555b63')}
// b = behind the pet, f = in front; the pet's own y=a line rests at scene y
var EDGE='stroke="#00000055" stroke-width="2.5" stroke-linejoin="round"';
var RIDES={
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
 park:function(){return r(0,0,400,300,'#bfe6f5')+c(338,50,26,'#ffe07a')+el(90,56,40,14,'#fff')+el(120,46,26,14,'#fff')+p('M0 190Q90 140 200 180T400 160V300H0Z','#9fd08a')+r(38,130,14,70,'#8a5f3c')+c(45,112,38,'#5da25a')+r(346,146,12,56,'#8a5f3c')+c(352,130,30,'#6db066')+r(0,236,400,64,'#7dbd6c')},
 beach:function(){return r(0,0,400,300,'#a8e4f4')+c(66,54,28,'#ffd765')+r(0,150,400,90,'#3fa9cf')+ln('M20 176q14-9 28 0t28 0M250 168q14-9 28 0t28 0M150 200q14-9 28 0t28 0','#dff6ff',4)+p('M0 226Q120 206 400 230V300H0Z','#f6dfa6')+ln('M344 236Q352 170 336 116','#96683e',11)+ln('M336 116Q306 92 284 112M336 116Q352 80 388 96M336 116Q374 120 382 146M336 116Q312 124 304 148','#3f9a5a',12)},
 city:function(){var b='',h=[96,140,70,120,160,90,130,104],i,j;for(i=0;i<8;i++){b+=r(i*50,240-h[i],46,h[i],i%2?'#3b4378':'#4c5592');for(j=0;j<h[i]/30-1;j++)b+=r(i*50+9,252-h[i]+j*28,9,13,(i+j)%3?'#ffdf80':'#6a73ad')+r(i*50+28,252-h[i]+j*28,9,13,(i*j)%2?'#6a73ad':'#ffdf80')}return r(0,0,400,300,'#232a57')+stars(16)+c(332,46,22,'#fff1c2')+b+road},
 track:function(){var s='';for(var i=0;i<14;i++)for(var j=0;j<3;j++)s+=c(14+i*29+(j%2)*14,104+j*22,8,['#d8574c','#4c82cc','#f0bd45','#fff','#57a874'][(i*2+j)%5]);return r(0,0,400,300,'#bfe3f7')+r(0,88,400,76,'#5a6170')+s+r(0,164,400,40,'#fff')+[0,1,2,3,4,5,6,7,8,9].map(function(i){return r(i*40,164,20,20,'#26282d')+r(i*40+20,184,20,20,'#26282d')}).join('')+r(0,204,400,36,'#7dbd6c')+road},
 space:function(){return r(0,0,400,300,'#141338')+stars(46)+c(330,70,34,'#e58a5c')+el(330,70,56,10,'none','stroke="#f6cf9a" stroke-width="5" transform="rotate(-16 330 70)"')+c(56,60,16,'#6cc3d8')+p('M0 250Q200 214 400 250V300H0Z','#a9a7c4')+el(80,268,30,7,'#8b89aa')+el(300,274,40,8,'#8b89aa')}
};

/* ---------- state ---------- */
var S,H,all=false,slot='ride';
function $(q){return document.querySelector(q)}
function open_(it){return all||S.xp>=it.xp}
function wear(id){var w=S.wear[id]||(S.wear[id]={}),o={paint:w.paint||PAINT[0][0]};SLOTS.forEach(function(s){var i=ITEM[w[s[0]]];if(i&&i.slot===s[0]&&open_(i))o[s[0]]=i.id});if(!o.scene)o.scene='park';return o}
function level(x){return Math.min(20,Math.floor(Math.sqrt((x||0)/25))+1)}
function sizeOf(id){return .8+.2*Math.min(1,(level(S.pxp[id])-1)/5)}
function svg(vb,inner,label){return '<svg viewBox="'+vb+'" '+(label?'role="img" aria-label="'+label+'"':'aria-hidden="true"')+'>'+inner+'</svg>'}
function mini(id,plain,mood){id=id||S.buddy;var glow=mood==='happy'?'<g class="glow">'+c(100,64,74,'#ffe36b','opacity=".55"')+c(100,64,58,'#fff3b0','opacity=".7"')+[[34,2],[164,0],[28,108],[172,104]].map(function(q){return p('M'+q[0]+' '+(q[1]-13)+'l4 9 9 4-9 4-4 9-4-9-9-4 9-4Z','#ffc928','stroke="#c98d10" stroke-width="1.2"')}).join('')+'</g>':'';return svg('20 -20 160 160',glow+pet(id,plain?{}:wear(id),true,mood))}
function hearts(n){return '<p class="hearts" role="img" aria-label="'+n+' of 3 hearts left">'+[0,1,2].map(function(i){return '<span'+(i<n?'':' class="lost"')+'>❤️</span>'}).join('')+'</p>'}
var tapT;
function petTap(){var d=PETS[S.buddy].dog;H.speak(d?'汪汪':'喵');cheer('pet');$('#petScene').innerHTML=sceneSvg(S.buddy,'happy');clearTimeout(tapT);tapT=setTimeout(function(){$('#petScene').innerHTML=sceneSvg(S.buddy)},1600)}
function sceneSvg(id,mood){var w=wear(id),R=RIDES[w.ride]||{s:.92,x:200,y:266,a:226},s=R.s*sizeOf(id),spark='';
 if(level(S.pxp[id])>=5)spark=[[52,90],[346,74],[74,190],[330,180]].map(function(q){return p('M'+q[0]+' '+(q[1]-12)+'l4 8 8 4-8 4-4 8-4-8-8-4 8-4Z','#ffe36b','stroke="#c98d10" stroke-width="1.2"')}).join('');
 return svg('0 0 400 300',SCENES[w.scene]()+spark+el(200,268,w.ride==='ship'?0:w.ride?160:70,7,'#000','opacity=".2"')+'<g class="bob">'+(R.b?R.b(w.paint):'')+'<g transform="translate('+(R.x-100*s)+' '+(R.y-R.a*s)+') scale('+s+')">'+pet(id,w,false,mood)+'</g>'+(R.f?R.f(w.paint):'')+'</g>',PETS[id].name+' the '+PETS[id].en+(w.ride?' with a '+ITEM[w.ride].en:''))}
function thumb(it){var k=wear(S.buddy).paint,h=it.slot==='ride'?RIDES[it.id].b(k)+RIDES[it.id].f(k):it.slot==='scene'?SCENES[it.id]():DRAW[it.id]();return svg(it.vb,h)}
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
 $('#petSlots').innerHTML=SLOTS.map(function(s){return '<button data-s="'+s[0]+'" aria-pressed="'+(s[0]===slot)+'"><span class="zh">'+s[1]+'</span> '+s[2]+'</button>'}).join('');
 document.querySelectorAll('#petSlots button').forEach(function(b){b.onclick=function(){slot=b.dataset.s;drawItems();$('#petSlots [data-s="'+slot+'"]').focus()}});
 $('#petItems').innerHTML=ITEMS.filter(function(i){return i.slot===slot}).map(function(i){var ok=open_(i);return '<button class="item'+(ok?'':' lock')+'" data-i="'+i.id+'" aria-pressed="'+(w[slot]===i.id)+'">'+thumb(i)+'<b>'+i.zh+'</b><i>'+i.py+'</i><span>'+i.en+'</span>'+(ok?'':'<span>Unlocks at '+i.xp+' XP</span>')+'</button>'}).join('');
 document.querySelectorAll('#petItems .item').forEach(function(b){b.onclick=function(){tap(b.dataset.i)}});
 var pt=$('#petPaint');pt.hidden=slot!=='ride';
 pt.innerHTML='<span>Paint</span>'+PAINT.map(function(q){return '<button data-p="'+q[0]+'" style="background:'+q[0]+'" aria-label="'+q[3]+' '+q[1]+'" aria-pressed="'+(w.paint===q[0])+'"></button>'}).join('');
 pt.querySelectorAll('button').forEach(function(b,n){b.onclick=function(){S.wear[S.buddy].paint=b.dataset.p;H.save();H.speak(PAINT[n][1]);drawPet();drawItems();say('<span class="zh">'+PAINT[n][1]+'</span> '+PAINT[n][2]+' · '+PAINT[n][3]);$('#petPaint [data-p="'+b.dataset.p+'"]').focus()}})}
function say(t){$('#petSay').innerHTML=t}
function tap(id){var i=ITEM[id];H.speak(i.zh);
 if(!open_(i)){say(word(i)+'. Earn '+(i.xp-S.xp)+' more XP to unlock it.');return}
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
  if(!S.pxp){S.pxp={};S.pxp[S.buddy]=S.xp} // progress made before pets existed goes to the first buddy
  css();theme();
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#petScene'))petTap()});
  $('#petPanel').innerHTML='<div class="pp"><div class="scene"><div id="petScene"></div><div class="petinfo" id="petInfo"></div></div><div class="closet"><h3>Choose your buddy <span class="zh">選寵物</span></h3><div class="picker" id="petPick"></div><h3>Dress up <span class="zh">打扮</span></h3><div class="slots" id="petSlots"></div><div class="items" id="petItems"></div><div class="paint" id="petPaint"></div><p class="say" id="petSay" aria-live="polite">Tap something to hear its name and put it on. Tap again to take it off.</p></div></div>';
  var t=$('#petAll');if(t)t.onclick=function(){all=!all;t.setAttribute('aria-pressed',all);t.textContent=all?'Lock items again':'Preview every item';redraw()};
  redraw()},
 gain:function(n,before,after){var id=S.buddy,a=level(S.pxp[id]);S.pxp[id]=(S.pxp[id]||0)+n;var b=level(S.pxp[id]);
  var got=ITEMS.filter(function(i){return i.xp>before&&i.xp<=after}),m=[];
  if(got.length)m.push('🎁 Unlocked '+got.map(function(i){return '<span class="zh">'+i.zh+'</span> '+i.en}).join(', '));
  if(b>a)m.push('🐾 '+PETS[id].name+' is now level '+b);
  drawPet();drawPicker();if(got.length)drawItems();return m.join(' · ')},
 cheer:cheer,mini:mini,hearts:hearts
};
})();
