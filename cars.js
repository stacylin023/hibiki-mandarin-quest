/* Real vehicles and their brand names in Mandarin.
   BRANDS: the names to learn. CARS: one row per vehicle in the garage and the Car brands game.
   To use your own photo, put it in the cars folder and write by:'Our own photo', img:'cars/your-photo.jpg' instead of by, lic and src. A 960 x 640 picture fits best. Cover number plates first.
   The cartoon cut-outs also have cut:[width, height, x of the roof, y of the roof], where the pet sits, and pl:[x, y, width, height, tilt], where the number plate goes.
   Other photos are free-licence pictures from Wikimedia Commons. Each one keeps its photographer and licence, so leave those in. */
(function(){
var BRANDS={
 bmw:['寶馬','Bǎomǎ','BMW','德國','Déguó','Germany','It means "treasure horse". In Taiwan you will also hear people just say B-M-W.','「寶貴的馬」。在台灣，也有很多人直接說 BMW。'],
 porsche:['保時捷','Bǎoshíjié','Porsche','德國','Déguó','Germany','The last character, 捷, means quick. A good name for a fast car!','「捷」就是很快。很適合跑車！'],
 audi:['奧迪','Àodí','Audi','德國','Déguó','Germany','Chosen because it sounds like the original name.','聽起來跟原來的名字很像。'],
 ferrari:['法拉利','Fǎlālì','Ferrari','義大利','Yìdàlì','Italy','Another name that copies the sound: Fa-la-li.','聽起來跟原來的名字很像：法、拉、利。'],
 toyota:['豐田','Fēngtián','Toyota','日本','Rìběn','Japan','豐 is plentiful and 田 is a rice field. These are the same characters Japan uses.','「田」是種米的地方。日本也寫這兩個字。'],
 mazda:['馬自達','Mǎzìdá','Mazda','日本','Rìběn','Japan','It starts with 馬, horse, because of the sound "ma".','第一個字是「馬」，因為聲音很像。'],
 honda:['本田','Běntián','Honda','日本','Rìběn','Japan','The Civic has its own Taiwan name: 喜美 (Xǐměi).','在台灣，Civic 叫「喜美」。'],
 kymco:['光陽','Guāngyáng','KYMCO','台灣','Táiwān','Taiwan','A Taiwan scooter brand. The characters mean light and sun.','台灣的機車。「光」和「陽」都亮亮的！'],
 gogoro:['Gogoro','Gogoro','Gogoro','台灣','Táiwān','Taiwan','An electric scooter from Taiwan. Everyone uses the English name.','台灣的電動機車。大家都說英文名字。'],
 lime:['Lime','Lime','Lime','美國','Měiguó','the USA','Shared e-bikes and e-scooters. People use the English name.','可以在路上租的電動車。大家都說英文名字。']
};
var CARS=[
 {id:'jazz',b:'honda',m:'Jazz',cost:800,like:'small',by:'Charles from Port Chester, New York',lic:'CC BY 2.0',src:'4/48/Honda_Jazz_e_HEV_(2022)_(53322700161).jpg'},
 {id:'corolla',b:'toyota',m:'Corolla',cost:900,like:'hatch',by:'OSX',lic:'Public domain',img:'cars/corolla.webp',cut:[760,501,342,2],pl:[636,236,74,46,-6],src:'x/xx/2007-2009_Toyota_Corolla_(ZRE152R)_Levin_ZR_5-door_hatchback_04.jpg'},
 {id:'mazda3',b:'mazda',m:'Mazda3',cost:1000,like:'hatch',by:'Tokumeigakarinoaoshima',lic:'CC BY-SA 4.0',src:'c/c5/Mazda3_FASTBACK_15S_Touring_(6BA-BP5P)_front.jpg'},
 {id:'nbox',b:'honda',m:'N-BOX',cost:1100,like:'box',by:'Tokumeigakarinoaoshima',lic:'CC BY-SA 4.0',src:'2/26/Honda_N-BOX_(6BA-JF5)_front.jpg'},
 {id:'civic',b:'honda',m:'Civic Type R',cost:1600,like:'hot',by:'Our own photo',img:'cars/civic.webp',cut:[760,485,319,2],pl:[272,320,108,36,5]},
 {id:'m2f',b:'bmw',m:'M2 (F87)',cost:1800,like:'coupe',by:'Our own photo',img:'cars/m2.webp',cut:[760,461,342,3],pl:[476,324,130,26,0]},
 {id:'m2g',b:'bmw',m:'M2 (G87)',cost:2000,like:'coupe',by:'Ethan Llamas',lic:'CC BY-SA 4.0',src:'1/11/2024_BMW_M2_G87,_front_left,_05-31-2024.jpg'},
 {id:'m3f',b:'bmw',m:'M3 (F80)',cost:2100,like:'saloon',by:'Charles from Port Chester, New York',lic:'CC0',src:'c/c2/BMW_M3_(F80,_2016)_(55207495748).jpg'},
 {id:'m3g',b:'bmw',m:'M3 (G80)',cost:2300,like:'saloon',by:'Charles from Port Chester, New York',lic:'CC BY 2.0',src:'2/2d/BMW_M3_(G80,_2022)_(52226831912).jpg'},
 {id:'gt4',b:'porsche',m:'718 Cayman GT4 RS',cost:2800,like:'apex',by:'Our own photo',img:'cars/gt4.webp',cut:[760,360,425,3],pl:[68,251,57,33,8]},
 {id:'gt3',b:'porsche',m:'911 GT3 RS',cost:3200,like:'apex',by:'Our own photo',img:'cars/gt3.webp',cut:[760,370,456,6],pl:[171,272,98,27,1]},
 {id:'r8',b:'audi',m:'R8',cost:3500,like:'nova',by:'1994McLarenF1',lic:'CC BY-SA 4.0',src:'8/87/Audi-R8-V10-Front.jpg'},
 {id:'superone',b:'honda',m:'Super-ONE',cost:1200,like:'box',by:'Our own photo',img:'cars/superone.webp',cut:[760,610,288,8],pl:[582,399,92,42,-8]},
 {id:'s3',b:'audi',m:'S3',cost:1700,like:'hot',by:'Our own photo',img:'cars/s3.webp',cut:[760,357,319,10],pl:[660,267,50,27,2]},
 {id:'m3t',b:'bmw',m:'M3 Touring (G81)',cost:2500,like:'hatch',by:'Our own photo',img:'cars/m3t.webp',cut:[760,360,319,5],pl:[575,244,94,23,1]},
 {id:'f40',b:'ferrari',m:'F40',cost:5000,like:'nova',by:'Our own photo',img:'cars/f40.webp',cut:[760,558,326,39]},
 {id:'limes',b:'lime',m:'e-scooter',cost:400,like:'escoot',by:'Ser Amantio di Nicolao',lic:'CC BY-SA 4.0',src:'a/af/Lime_scooter_in_rainbow_colors.jpg'},
 {id:'limeb',b:'lime',m:'e-bike',cost:500,like:'ebike',by:'MB-one',lic:'CC BY-SA 4.0',src:'9/9e/Lime-E,_Berlin_2018.jpeg'},
 {id:'kymco',b:'kymco',m:'scooter',cost:600,like:'moped',by:'JohnHoHoHo',lic:'Public domain',src:'6/66/Kymco_scooter.jpg',full:1},
 {id:'gogoro',b:'gogoro',m:'electric scooter',cost:700,like:'moped',by:'Howard Guo',lic:'CC BY-SA 4.0',src:'b/b8/Gogoro_1_Plus_Blue.jpg'}
];
var QUIZ=['bmw','porsche','ferrari','audi','toyota','mazda','honda','kymco'],bad={},Q,S;
var KIND={limes:['電動滑板車','diàndòng huábǎnchē'],limeb:['電動腳踏車','diàndòng jiǎotàchē'],kymco:['機車','jīchē'],gogoro:['電動機車','diàndòng jīchē']};
CARS.forEach(function(x){var b=BRANDS[x.b],k=KIND[x.id];x.zh=b[0]+' '+(k?k[0]:x.m.replace(/ \(.*/,''));x.py=b[1]+' '+(k?k[1]:x.m.replace(/ \(.*/,''));x.en=x.m.indexOf(b[2])===0?x.m:b[2]+' '+x.m;x.card=k?[x.zh,x.py]:[b[0],b[1]];x.say=k&&b[0]===b[2]?k[0]:x.zh});
function $(q){return document.querySelector(q)}
function all(q){return [].slice.call(document.querySelectorAll(q))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function by(id){return CARS.filter(function(x){return x.id===id})[0]}
function url(x,w){var U='https://upload.wikimedia.org/wikipedia/commons/';return x.img||(x.full?U+x.src:U+'thumb/'+x.src+'/'+w+'px-'+x.src.split('/').pop())}
function photo(x,w,quiet){return bad[x.id]?standin(x,quiet):'<img class="cpic '+(x.cut?'cut':'toon')+'" src="'+url(x,w||500)+'" alt="'+(quiet?'':x.en)+'" data-car="'+x.id+'" loading="lazy" onerror="Cars.miss(this)">'}
// when a photo can't load (offline, for example) show the drawn vehicle with its name
function standin(x){return '<span class="cpic cno">'+(window.Pets&&Pets.ride?Pets.ride(x.like):'')+'<em data-raw>'+x.en+'</em></span>'}
function miss(el){var x=by(el.getAttribute('data-car'));bad[x.id]=1;if(el.outerHTML&&el.tagName==='IMG')el.outerHTML=standin(x)}
function credit(x){return !x.src?'📷 '+(window.Lang&&Lang.zh?'自己拍的':x.by):'📷 <a href="https://commons.wikimedia.org/wiki/File:'+x.src.split('/').pop()+'" target="_blank" rel="noopener">'+x.by+'</a>, '+x.lic}
function credits(){return '<details class="cred" data-raw><summary>📷 '+(window.Lang&&Lang.zh?'照片是誰拍的':'Photo credits')+'</summary><p>'+(window.Lang&&Lang.zh?'有的是自己拍的，有的來自 Wikimedia Commons。照片有裁切，也變成卡通的樣子，車牌有遮住。':'Some photos are our own and some are from Wikimedia Commons. They are cropped and shown with a cartoon effect, and number plates on our copies are covered. This site is not connected with any of these brands.')+'</p><ul>'+CARS.map(function(x){return '<li>'+x.en+': '+credit(x)+'</li>'}).join('')+'</ul></details>'}
function note(b){return '<span data-raw>'+(Lang.zh?b[7]:b[6])+'</span>'}

/* ---------- lesson: every brand with its cars ---------- */
var LV=[['看一看','See the car','Pick the brand name in Chinese','#1f6fb2'],['聽一聽','Hear the brand','Find the right vehicle','#7a45b8'],['說一說','Say the brand','Answer out loud: what car is this?','#a8480f']];
function menu(){Shell.stop();var st=$('#speedStage');
 st.innerHTML='<h3 style="margin:0">Car brands <span class="zh">汽車品牌</span></h3><p class="hint">Tap a brand to hear its name. When you are ready, pick a level.</p><div class="levels">'+LV.map(function(l,i){return '<button class="level" data-i="'+i+'" style="background:'+l[3]+'"><b><span class="zh">'+l[0]+'</span> '+l[1]+'</b>'+l[2]+'</button>'}).join('')+'</div><div class="brands">'+Object.keys(BRANDS).map(function(k){var b=BRANDS[k],a=CARS.filter(function(x){return x.b===k});return '<div class="brand"><button class="bname" data-b="'+k+'"><u>🔊</u><b class="zh">'+b[0]+'</b>'+(b[0]===b[2]?'':'<i>'+b[1]+'</i><em data-raw>'+b[2]+'</em>')+'<small><span class="zh">'+b[3]+'</span> '+b[4]+' · '+b[5]+'</small></button><div class="bcars">'+a.map(function(x){return '<figure>'+photo(x)+'<figcaption data-raw>'+x.m+'</figcaption></figure>'}).join('')+'</div><p>'+note(b)+'</p></div>'}).join('')+'</div>'+credits();
 all('.bname').forEach(function(b){b.onclick=function(){var x=BRANDS[b.dataset.b];Q.speak(x[0]+'。'+x[3]+'的車。')}});
 all('#speedStage .level').forEach(function(b){b.onclick=function(){round(+b.dataset.i)}})}

/* ---------- three ways to practise ---------- */
function round(lv){var me=Shell.stop(),st=$('#speedStage'),order=Q.shuffle(QUIZ.slice()),n=0,score=0,hp=3;
 function live(){return Shell.id()===me}
 function head(){return '<div id="cH">'+(lv<2?Pets.hearts(hp):'')+'</div><p class="hint">Question '+(n+1)+' of '+order.length+' · score '+score+'</p>'}
 function next(){if(!live())return;if(n>=order.length||!hp)return end();var k=order[n],b=BRANDS[k],x=pick(CARS.filter(function(c){return c.b===k})),miss=false,lock=false;
  function good(first,wait){lock=true;if(first)score++;S.srs=S.srs||{};if(!S.srs['c:'+b[0]])S.srs['c:'+b[0]]=[0,today()+1];Q.correct('cars');Pets.cheer('yes');$('#speedStage .fb').innerHTML='<span class="zh">'+b[0]+'</span> '+b[1]+' · '+b[2]+'<br>'+note(b);n++;setTimeout(next,wait||2300)}
  function wrong(btn){miss=true;hp--;btn.classList.add('bad');btn.disabled=true;$('#cH').innerHTML=Pets.hearts(hp);Pets.cheer(hp?'no':'out');if(!hp){lock=true;all('#speedStage .opt').forEach(function(o){if(o.dataset.k===k)o.classList.add('good')});setTimeout(next,1800)}}
  var o=Q.shuffle([k].concat(Q.shuffle(QUIZ.filter(function(q){return q!==k})).slice(0,3)));
  if(lv===0){st.innerHTML=head()+'<div class="bigcar">'+photo(x,960)+'<b data-raw>'+x.en+'</b></div><div class="opts">'+o.map(function(q){return '<button class="opt zhopt" data-k="'+q+'">'+BRANDS[q][0]+'<small class="opy">'+BRANDS[q][1]+'</small></button>'}).join('')+'</div><p class="fb" aria-live="polite"></p>'}
  else if(lv===1){var line=pick(['我想買一台','你看，那是','我喜歡'])+b[0]+'。';st.innerHTML=head()+'<div class="row"><button class="btn" id="cL">🔊 Hear it</button><button class="btn ghost" id="cS">🐢 Slowly</button></div><div class="opts">'+o.map(function(q){return '<button class="opt copt" data-k="'+q+'" aria-label="'+BRANDS[q][2]+'">'+photo(pick(CARS.filter(function(c){return c.b===q})),500,1)+'</button>'}).join('')+'</div><p class="fb" aria-live="polite"></p>';Q.speak(line);$('#cL').onclick=function(){Q.speak(line)};$('#cS').onclick=function(){Q.speak(line,.5)}}
  else return talk(b,x,good);
  all('#speedStage .opt').forEach(function(q){q.onclick=function(){if(lock||!live())return;if(q.dataset.k!==k)return wrong(q);q.classList.add('good');Q.speak(b[0]);good(!miss)}})}
 function talk(b,x,good){var y=['這是'+b[0]+'。','zhè shì '+b[1],'This is a '+b[2]+'.'],seen=false,done=false;
  st.innerHTML=head()+'<div class="bigcar">'+photo(x,960)+'<b data-raw>'+x.en+'</b></div><p class="q"><span class="zh">這是什麼車？</span> zhè shì shénme chē · What car is this?</p><div class="row">'+(Speak.mic()?'<button class="btn mic" id="cM">🎤 Say it</button>':'')+'<button class="btn'+(Speak.mic()?' ghost':'')+'" id="cC">💡 I said it. Check</button></div><div id="cA"></div><p class="fb" aria-live="polite"></p>';Q.speak('這是什麼車？');
  function fin(f){if(done||!live())return;done=true;good(f)}
  function show(){if(seen)return;seen=true;$('#cC').remove();$('#cA').innerHTML='<p class="say1 zh" style="font-size:30px">'+y[0]+'</p><p class="py2">'+y[1]+'</p><div class="row"><button class="btn ghost" id="cR">🔊 Hear it</button><button class="btn" id="cY">👍 I said that</button><button class="btn ghost" id="cN">🤔 Not quite</button></div>';Q.speak(y[0]);$('#cR').onclick=function(){Q.speak(y[0])};$('#cY').onclick=function(){Path.right(null,'speak');fin(true)};$('#cN').onclick=function(){$('#speedStage .fb').textContent='Good to know! Say it with me one more time.';Q.speak(y[0],.55);$('#cN').remove();$('#cY').textContent='👍 Said it';$('#cY').onclick=function(){Path.right(null,'speak');fin(false)}}}
  $('#cC').onclick=show;var m=$('#cM');if(m)m.onclick=function(){m.disabled=true;m.textContent='👂 Listening…';Speak.hear(y,function(sc,said){if(!live()||!document.body.contains(m))return;m.disabled=false;m.textContent='🎤 Say it again';var f=$('#speedStage .fb');
   if(sc===-1){m.remove();f.textContent="The microphone isn't available here. Say it out loud, then check.";return}if(sc===-2){f.textContent="I didn't hear anything. Try a bit louder.";return}
   f.textContent='I heard '+said+(sc>=.65?'. Perfect!':'. Have a look and try once more.');if(sc>=.65){Path.right(null,'speak');fin(!seen)}else show()})}}
 function end(){Shell.stop();Q.save();st.innerHTML='<div class="podium">'+Pets.mini(null,false,hp?'happy':'')+'</div><h3>'+(hp?'':'Out of hearts this time. ')+'You got '+score+' out of '+order.length+' on the first try</h3><div class="row"><button class="btn" id="cA2">Play again</button><button class="btn ghost" id="cB">Change level</button></div>';$('#cA2').onclick=function(){round(lv)};$('#cB').onclick=menu;if(score)Q.addXP(score*4+6,'car brands')}
 next()}
function today(){var d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}

window.Cars={data:CARS,brands:BRANDS,by:by,url:url,photo:photo,credits:credits,credit:credit,miss:miss,bad:bad,menu:menu,start:function(q){Q=q;S=q.S},
 words:function(){return QUIZ.map(function(k){var b=BRANDS[k],x=CARS.filter(function(c){return c.b===k}).pop();return{zh:b[0],py:b[1],en:b[2],pic:'<img class="cpic '+(x.cut?'cut':'toon')+'" src="'+url(x,500)+'" alt="'+b[2]+'">',u:'cars',b:'brand',k:'c:'+b[0]}})}};
})();
