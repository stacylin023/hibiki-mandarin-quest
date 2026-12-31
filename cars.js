/* Real vehicles and their brand names in Mandarin.
   BRANDS: the names to learn. CARS: one row per vehicle in the garage and the Car brands game.
   A vehicle with its own cartoon picture has img:'cars/name.webp' (see-through background), cut:[width, height, x of the roof, y of the roof] for where the pet sits,
   and pl:[x, y, width, height, tilt] for where the number plate goes. Without those it uses the drawing named in like, painted in col. */
(function(){
var BRANDS={
 bmw:['寶馬','Bǎomǎ','BMW','德國','🇩🇪','Germany'],
 porsche:['保時捷','Bǎoshíjié','Porsche','德國','🇩🇪','Germany'],
 audi:['奧迪','Àodí','Audi','德國','🇩🇪','Germany'],
 ferrari:['法拉利','Fǎlālì','Ferrari','義大利','🇮🇹','Italy'],
 lamborghini:['藍寶堅尼','Lánbǎojiānní','Lamborghini','義大利','🇮🇹','Italy'],
 toyota:['豐田','Fēngtián','Toyota','日本','🇯🇵','Japan'],
 mazda:['馬自達','Mǎzìdá','Mazda','日本','🇯🇵','Japan'],
 honda:['本田','Běntián','Honda','日本','🇯🇵','Japan'],
 hyundai:['現代','Xiàndài','Hyundai','韓國','🇰🇷','South Korea']
};
var CARS=[
 {id:'corolla',b:'toyota',m:'Corolla',cost:900,like:'hatch',img:'cars/corolla.webp',cut:[640,527,288,2],pl:[536,248,66,51,-7.2]},
 {id:'mazda2',b:'mazda',m:'Mazda2',cost:800,like:'hatch',img:'cars/mazda2.webp',cut:[640,451,396,3],pl:[96,325,58,32,3]},
 {id:'creta',b:'hyundai',m:'Creta',cost:1100,like:'box',img:'cars/creta.webp',cut:[640,652,352,4],pl:[255,517,205,78,2]},
 {id:'rav4',b:'toyota',m:'RAV4 GR Sport',cost:1400,like:'box',img:'cars/rav4.webp',cut:[640,426,352,2],pl:[83,277,54,42,3]},
 {id:'i30n',b:'hyundai',m:'i30 Sedan N',cost:1500,like:'saloon',img:'cars/i30n.webp',cut:[640,647,352,4],pl:[251,505,130,52,2]},
 {id:'cx60',b:'mazda',m:'CX-60',cost:1750,like:'box',img:'cars/cx.webp',cut:[640,635,320,4],pl:[378,494,118,40,0]},
 {id:'r8',b:'audi',m:'R8',cost:3500,like:'nova',img:'cars/r8.webp',cut:[640,359,352,2],pl:[44,250,44,28,12]},
 {id:'revuelto',b:'lamborghini',m:'Revuelto',cost:5500,like:'nova',img:'cars/revuelto.webp',cut:[640,395,320,8]},
 {id:'f80',b:'ferrari',m:'F80',cost:6000,like:'nova',img:'cars/f80.webp',cut:[640,467,300,4]},
 {id:'civic',b:'honda',m:'Civic Type R',cost:1600,like:'hot',img:'cars/civic.webp',cut:[640,511,268,2],pl:[229,337,95,41,6]},
 {id:'m2f',b:'bmw',m:'M2',cost:1800,like:'coupe',img:'cars/m2.webp',cut:[640,486,288,3],pl:[401,342,113,30,0]},
 {id:'gt4',b:'porsche',m:'718 Cayman GT4 RS',cost:2800,like:'apex',img:'cars/gt4.webp',cut:[640,381,357,3],pl:[57,266,52,38,9.6]},
 {id:'gt3',b:'porsche',m:'911 GT3 RS',cost:3200,like:'apex',img:'cars/gt3.webp',cut:[640,391,384,6],pl:[144,287,87,32,1.2]},
 {id:'superone',b:'honda',m:'Super-ONE',cost:1200,like:'box',img:'cars/superone.webp',cut:[640,638,242,8],pl:[490,417,81,47,-9.6]},
 {id:'s3',b:'audi',m:'S3',cost:1700,like:'hot',img:'cars/s3.webp',cut:[640,375,268,7],pl:[556,280,46,31,2.4]},
 {id:'m3t',b:'bmw',m:'M3 Touring',cost:2500,like:'hatch',img:'cars/m3t.webp',cut:[640,382,268,5],pl:[484,259,83,27,1.2]},
 {id:'f40',b:'ferrari',m:'F40',cost:5000,like:'nova',img:'cars/f40.webp',cut:[640,586,274,40]}
];
var QUIZ=Object.keys(BRANDS),bad={},Q,S;
CARS.forEach(function(x){var b=BRANDS[x.b];x.zh=b[0];x.py=b[1];x.en=x.m.indexOf(b[2])===0?x.m:b[2]+' '+x.m});
function $(q){return document.querySelector(q)}
function all(q){return [].slice.call(document.querySelectorAll(q))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function by(id){return CARS.filter(function(x){return x.id===id})[0]}
// a cartoon picture of the vehicle; ones without a picture yet use a drawing with the name under it
function photo(x,w,quiet){return !x.cut||bad[x.id]?standin(x):'<img class="cpic cut" src="'+x.img+'" alt="'+(quiet?'':x.en)+'" data-car="'+x.id+'" loading="lazy" onerror="Cars.miss(this)">'}
function standin(x){return '<span class="cpic cut cno">'+(window.Pets&&Pets.ride?Pets.ride(x.like,x.col):'')+'<em data-raw>'+x.en+'</em></span>'}
function miss(el){var x=by(el.getAttribute('data-car'));bad[x.id]=1;if(el.outerHTML&&el.tagName==='IMG')el.outerHTML=standin(x)}
// two or so models for each brand
function of(k){return CARS.filter(function(x){return x.b===k})}
function land(b){return '<span data-raw>'+b[4]+' '+(Lang.zh?b[3]:b[5])+'</span>'}

/* ---------- lesson: every brand with its cars ---------- */
var LV=[['看一看','See the car','Pick the brand name in Chinese','#1f6fb2'],['聽一聽','Hear the brand','Find the right vehicle','#7a45b8'],['說一說','Say the brand','Answer out loud: what car is this?','#a8480f']];
function menu(){Shell.stop();var st=$('#speedStage');
 st.innerHTML='<h3 style="margin:0">Car brands <span class="zh">汽車品牌</span></h3><p class="hint">Tap a brand to hear its name. When you are ready, pick a level.</p><div class="levels">'+LV.map(function(l,i){return '<button class="level" data-i="'+i+'" style="background:'+l[3]+'"><b><span class="zh">'+l[0]+'</span> '+l[1]+'</b>'+l[2]+'</button>'}).join('')+'</div><div class="brands">'+Object.keys(BRANDS).map(function(k){var b=BRANDS[k];return '<div class="brand"><button class="bname" data-b="'+k+'"><u>🔊</u><b class="zh">'+b[0]+'</b><i>'+b[1]+'</i><em data-raw>'+b[2]+'</em></button><p class="bfrom">'+land(b)+'</p><div class="bcars">'+of(k).map(function(x){return '<figure>'+photo(x)+'<figcaption data-raw>'+x.m+'</figcaption></figure>'}).join('')+'</div></div>'}).join('')+'</div>';
 all('.bname').forEach(function(b){b.onclick=function(){var x=BRANDS[b.dataset.b];Q.speak(x[0])}});
 all('#speedStage .level').forEach(function(b){b.onclick=function(){round(+b.dataset.i)}})}

/* ---------- three ways to practise ---------- */
function round(lv){var me=Shell.stop(),st=$('#speedStage'),order=Q.shuffle(QUIZ.slice()).slice(0,7),n=0,score=0,hp=3;
 function live(){return Shell.id()===me}
 function head(){return '<div id="cH">'+(lv<2?Pets.hearts(hp):'')+'</div><p class="hint">Question '+(n+1)+' of '+order.length+' · score '+score+'</p>'}
 function next(){if(!live())return;if(n>=order.length||!hp)return end();var k=order[n],b=BRANDS[k],x=pick(of(k)),miss=false,lock=false;
  function good(first,wait){lock=true;if(first)score++;S.srs=S.srs||{};if(!S.srs['c:'+b[0]])S.srs['c:'+b[0]]=[0,today()+1];Q.correct('cars');Pets.cheer('yes');$('#speedStage .fb').innerHTML='<span class="zh">'+b[0]+'</span> '+b[1]+' · '+b[2]+'<br>'+land(b);n++;setTimeout(next,wait||2300)}
  function wrong(btn){miss=true;hp--;btn.classList.add('bad');btn.disabled=true;$('#cH').innerHTML=Pets.hearts(hp);Pets.cheer(hp?'no':'out');if(!hp){lock=true;all('#speedStage .opt').forEach(function(o){if(o.dataset.k===k)o.classList.add('good')});setTimeout(next,1800)}}
  var o=Q.shuffle([k].concat(Q.shuffle(QUIZ.filter(function(q){return q!==k})).slice(0,3)));
  if(lv===0){st.innerHTML=head()+'<div class="bigcar">'+photo(x,960)+'<b data-raw>'+x.en+'</b></div><div class="opts">'+o.map(function(q){return '<button class="opt zhopt" data-k="'+q+'">'+BRANDS[q][0]+'<small class="opy">'+BRANDS[q][1]+'</small></button>'}).join('')+'</div><p class="fb" aria-live="polite"></p>'}
  else if(lv===1){var line=pick(['我想買一台','你看，那是','我喜歡'])+b[0]+'。';st.innerHTML=head()+'<div class="row"><button class="btn" id="cL">🔊 Hear it</button><button class="btn ghost" id="cS">🐢 Slowly</button></div><div class="opts">'+o.map(function(q){return '<button class="opt copt" data-k="'+q+'" aria-label="'+BRANDS[q][2]+'">'+photo(pick(of(q)),0,1)+'</button>'}).join('')+'</div><p class="fb" aria-live="polite"></p>';Q.speak(line);$('#cL').onclick=function(){Q.speak(line)};$('#cS').onclick=function(){Q.speak(line,.5)}}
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

window.Cars={data:CARS,land:function(x){return land(BRANDS[x.b])},brands:BRANDS,by:by,photo:photo,miss:miss,bad:bad,menu:menu,start:function(q){Q=q;S=q.S},
 words:function(){return QUIZ.map(function(k){var b=BRANDS[k],x=of(k)[0];return{zh:b[0],py:b[1],en:b[2],pic:photo(x,0,1),u:'cars',b:'brand',k:'c:'+b[0]}})}};
})();
