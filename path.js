/* The 40-week year plan and the daily review.
   Each year group gets four terms of ten weeks: eight topic weeks, a talking week and a challenge week.
   Every term goes back over the same topics in a harder way. Any new year group with topics gets a plan automatically. */
(function(){
var TERMS=[['pic','Picture quiz','看圖'],['listen','Listen and pick','聽力'],['read','Read it','閱讀'],['tone','Tone detective','聲調']];
var GAPS=[1,3,7,14,30]; // days until a word comes back, by how many times it has been remembered
var PER_WEEK=2; // most plan weeks a learner can finish in one calendar week
var Q,S;
function $(q){return document.querySelector(q)}
function all(q){return [].slice.call(document.querySelectorAll(q))}
function today(){var d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
function monday(){var t=today();return t-(t+3)%7}
function units(){return Q.UNITS.filter(function(u){return u.band===S.band})}
function me(){S.path=S.path||{};var p=S.path[S.band]||(S.path[S.band]={w:0,c:{},m:0,n:0});if(p.m!==monday()){p.m=monday();p.n=0}return p}
function week(w){var U=units(),t=TERMS[Math.floor(w/10)],i=w%10;
 if(i===4)return{zh:'說說看',en:'Talking week',k:[['speak',25,'Say 25 phrases in Everyday speaking',function(){Shell.go('talk')}],['talk',2,'Finish 2 dialogues',function(){Shell.go('talk');$('#talks').scrollIntoView();window.scrollBy(0,-120)}],['sent',1,'Finish a sentence set',function(){Trail.open('sent')}]]};
 if(i===9)return{zh:'大挑戰',en:'Challenge week',k:[['review',20,'Remember 20 words in Daily review',function(){Shell.play('review')}],['speak',20,'Say 20 phrases in Everyday speaking',function(){Shell.go('talk')}],['stamp',1,'Earn a Taiwan passport stamp',function(){Shell.go('taiwan')}]]};
 var u=U[(i>4?i-1:i)%U.length],first=w<10;
 return{zh:u.zh,en:u.en,u:u,mode:t[0],k:[['speak',15,'Say 15 phrases in Everyday speaking',function(){Shell.go('talk')}],first?['cards',u.words.length,'See all '+u.words.length+' flashcards',function(){Shell.play('cards',u.id)}]:['review',10,'Remember 10 words in Daily review',function(){Shell.play('review')}],['mode',10,'Get 10 right in '+t[1],function(){Shell.play(t[0],u.id)}]]}}
function have(W,p,k){return k==='cards'?W.u.words.filter(function(w){return S.seen[W.u.id+':'+w.zh]}).length:p.c[k]||0}
function add(k){if(S.band==='all'||!units().length)return;var p=me();if(p.w>=40)return;p.c[k]=(p.c[k]||0)+1;setTimeout(check,0)}
function check(){if(!Q||S.band==='all'||!units().length)return draw();var p=me();if(p.w<40&&!p.ok){var W=week(p.w);if(W.k.every(function(x){return have(W,p,x[0])>=x[1]})){p.ok=1;p.n++;Q.save();setTimeout(function(){Q.addXP(50,'plan week '+(p.w+1)+' finished');Pets.cheer('yes');if(doneIn(S.band)>=40)setTimeout(claim,2500)},1500)}}
 if(p.ok&&(p.n<PER_WEEK)){p.w++;p.c={};p.ok=0}
 Q.save();draw()}
function draw(){var el=$('#plan');if(!el)return;
 if(S.band==='all'||!units().length){el.innerHTML='<h2>My 40-week plan <span class="zh">學習地圖</span></h2><p>Choose your level below to get a 40-week plan.</p>';return review_()}
 var p=me(),done=p.w+(p.ok?1:0);
 if(p.ok&&p.n<PER_WEEK)return check();
 var h='<h2>My 40-week plan <span class="zh">學習地圖</span></h2>';
 if(done>=40)h+='<p>🎓 You finished all 40 weeks! Keep your words fresh with Daily review, or try the next level.</p>';
 else if(p.ok)h+='<p>⭐ Week '+done+' is finished. The next one opens on Monday. Until then, play any game or do your Daily review.</p>';
 else{var W=week(p.w),t=Math.floor(p.w/10);h+='<p>Term '+(t+1)+' · Week '+(p.w%10+1)+' of 10</p><p class="wk"><span class="zh">'+W.zh+'</span> '+W.en+'</p><div class="todo">'+W.k.map(function(x,i){var n=Math.min(x[1],have(W,p,x[0]));return '<button data-i="'+i+'"'+(n>=x[1]?' class="ok"':'')+'><span>'+(n>=x[1]?'✅':'▶️')+'</span><b>'+x[2]+'</b><i>'+n+'/'+x[1]+'</i></button>'}).join('')+'</div>'}
 h+='<details'+(S.map?' open':'')+'><summary>See my whole year · '+done+' of 40 weeks</summary><div class="map">'+TERMS.map(function(t,k){return '<div><b>Term '+(k+1)+'</b><span class="zh">'+t[2]+'</span>'+[0,1,2,3,4,5,6,7,8,9].map(function(i){var w=k*10+i,W=week(w);return '<i class="'+(w<done?'ok':w===p.w?'now':'')+'" title="Week '+(i+1)+': '+W.en+'">'+(w<done?'🐾':i===9?'🏆':i===4?'💬':i+1)+'</i>'}).join('')+'</div>'}).join('')+'</div></details>';
 el.innerHTML=h;all('#plan .todo button').forEach(function(b){b.onclick=function(){week(p.w).k[b.dataset.i][3]()}});
 var d=$('#plan details');d.ontoggle=function(){S.map=d.open;Q.save()};review_()}
/* ---------- dream cars: pick one special vehicle for each year and win it by finishing that year's 40 weeks ---------- */
function T(en,zh){return Lang.zh?zh:en}
function years(){var o=[];Q.UNITS.forEach(function(u){if(o.indexOf(u.band)<0)o.push(u.band)});return o} // new levels become Year 4, Year 5 and so on
function doneIn(b){var p=(S.path||{})[b];return p?Math.min(40,p.w+(p.ok?1:0)):0}
function prize(b){S.prize=S.prize||{};var z=S.prize[b]||(S.prize[b]={});if(z.id&&!Pets.item(z.id)){delete z.id;delete z.got}if(z.id&&!z.got&&Pets.owns(z.id))delete z.id;return z} // bought with coins already, so choose another
function level_(b){var c=$('[data-band="'+b+'"].chip');return c?c.textContent:''}
function prizes(){var el=$('#prize');if(!el)return;var Y=years();
 el.innerHTML='<h2>'+T('My dream cars ','')+'<span class="zh">夢想車</span></h2><p data-raw>'+T('Pick one everyday car for each year. Finish that year\'s 40 weeks and it\'s yours, free! Supercars are bought with coins.','每一年選一台車。完成四十週，車子就是你的！超級跑車要用金幣買。')+'</p><div class="years">'+Y.map(function(b,i){var z=prize(b),d=doneIn(b),x=z.id&&Pets.item(z.id);
  return '<button data-y="'+b+'" class="'+(b===S.band?'now ':'')+(z.got?'won':'')+'" data-raw><b>'+T('Year '+(i+1),'第'+'零一二三四五六七八九十'[i+1]+'年')+'</b><small>'+level_(b)+'</small>'+(x?Pets.pic(z.id):'<span class="noc" aria-hidden="true">'+(d>=40?'🎁':'❓')+'</span>')+'<em>'+(x?'<span class="zh">'+x.zh+'</span>':d>=40?T('Choose your car now!','快選你的車！'):T('Pick a car','選一台車'))+'</em><div class="ybar"><i style="width:'+d/40*100+'%"></i></div><small>'+(z.got?'🏆 '+T('You won it!','得到了！'):d+'/40 '+T('weeks','週'))+'</small></button>'}).join('')+'</div>';
 all('#prize [data-y]').forEach(function(b){b.onclick=function(){var z=prize(b.dataset.y);if(z.got){Q.speak('這是我的'+Pets.item(z.id).zh);Pets.use(z.id);$('#petScene').scrollIntoView({block:'center',behavior:'smooth'})}else choose(b.dataset.y)}})}
function dlg_(h){var d=$('#dream');if(!d){document.body.insertAdjacentHTML('beforeend','<dialog id="dream" class="dlg wide"></dialog>');d=$('#dream');d.addEventListener('click',function(e){if(e.target===d)d.close()})}
 d.innerHTML='<form method="dialog"><button class="gx" aria-label="Close">✕</button></form>'+h;if(!d.open)d.showModal();d.scrollTop=0;return d}
// prizes are everyday cars; supercars are bought with coins
function pool(){var a=Pets.garage().filter(function(i){return i.car&&i.cost>=800&&!Pets.owns(i.id)}),e=a.filter(function(i){return i.cost<=1700});return e.length?e:a}
function choose(b){var z=prize(b),n=years().indexOf(b)+1,won=doneIn(b)>=40;
 var d=dlg_('<h2 data-raw>'+(won?'🎁 ':'🎯 ')+T('Year '+n+(won?' prize: choose your car':': pick your dream car'),'第'+'零一二三四五六七八九十'[n]+'年：選你的夢想車')+'</h2><p data-raw>'+(won?T('You finished the year. Any one of these is yours!','你完成了！選一台，就是你的！'):T('You can change your mind any time before you finish the year.','完成以前，都可以換。'))+'</p><div class="items gar">'+pool().map(function(i){return '<button class="item" data-i="'+i.id+'" aria-pressed="'+(z.id===i.id)+'" data-raw>'+Pets.pic(i.id)+'<b>'+i.zh+'</b><span>'+T(i.en,'')+'</span></button>'}).join('')+'</div>');
 [].forEach.call(d.querySelectorAll('[data-i]'),function(q){q.onclick=function(){z.id=q.dataset.i;Q.save();d.close();Q.speak('我想要'+Pets.item(z.id).zh+'！');if(won)award(b);else prizes();var y=$('#prize [data-y="'+b+'"]');if(y&&!won)y.focus()}})}
function award(b){var z=prize(b);if(z.got||!z.id||doneIn(b)<40)return;var x=Pets.item(z.id),n=years().indexOf(b)+1;z.got=1;Pets.give(z.id);Q.save();prizes();
 if(document.querySelector('dialog[open]'))return;Pets.cheer('yes');Q.speak('恭喜你！這是你的'+x.zh+'！');
 var d=dlg_('<div class="winc" data-raw><h2>🎉 '+T('Year '+n+' finished! ','')+'<span class="zh">恭喜你！</span></h2>'+Pets.pic(z.id)+'<h3><span class="zh">'+x.zh+'</span>'+T('<br>'+x.en,'')+'</h3><p>'+T('Forty weeks of Mandarin. This one is all yours!','四十週的中文，你做到了！')+'</p><button class="btn" id="dGo">'+T('Take it for a drive','開車去！')+'</button></div>');
 $('#dGo').onclick=function(){d.close();Pets.use(z.id);if($('header').hidden)Shell.go('home');setTimeout(function(){$('#petScene').scrollIntoView({block:'center'})},60)}}
function claim(){if(S.band==='all'||!units().length||doneIn(S.band)<40)return;var z=prize(S.band);if(z.got)return;if(z.id)award(S.band);else if(!z.ask&&!document.querySelector('dialog[open]')){z.ask=1;Q.save();choose(S.band)}}
function review_(){prizes();if(window.Trail)Trail.draw();var b=$('#goReview');if(b){var n=due().length;b.innerHTML='🔁 Daily review'+(n?' · '+n+(n===1?' word':' words')+' ready':'')}}

/* ---------- daily review ---------- */
function words(){var o=[];Q.UNITS.forEach(function(u){u.words.forEach(function(w){o.push({zh:w.zh,py:w.py,en:w.en,pic:w.pic,u:u.id,b:u.band,k:u.id+':'+w.zh})})});return o.concat(window.Culture?Culture.words():[],window.Food?Food.words():[],window.Cars?Cars.words():[])}
function due(){var t=today();S.srs=S.srs||{};return words().filter(function(w){var r=S.srs[w.k];return r?r[1]<=t:S.seen[w.k]})}
function deck(){var d=Q.shuffle(due()).sort(function(a,b){return (S.srs[a.k]||[0])[0]-(S.srs[b.k]||[0])[0]}).slice(0,10);if(d.length>=10)return d;
 // top up with new words from this week's topic, then this year's other topics
 var p=S.band==='all'?null:me(),U=units(),i=p&&p.w<40?p.w%10:0,cur=U.length?U[(i>4?i-1:i)%U.length].id:'';
 var fresh=words().filter(function(w){return !S.srs[w.k]&&!S.seen[w.k]&&(S.band==='all'||w.b===S.band)});
 fresh=fresh.filter(function(w){return w.u===cur}).concat(fresh.filter(function(w){return w.u!==cur}));
 d=d.concat(fresh.slice(0,10-d.length));
 if(d.length<5){var h={};d.forEach(function(w){h[w.k]=1});d=d.concat(Q.shuffle(words().filter(function(w){return S.srs[w.k]&&!h[w.k]&&(S.band==='all'||w.b===S.band)})).slice(0,10-d.length))}
 return d}
function review(){var run=Shell.stop(),d=Q.shuffle(deck()),n=0,first=0,st=$('#speedStage'),pool=words();
 function live(){return Shell.id()===run}
 function ask(){if(!live())return;if(n>=d.length)return end();
  var w=d[n],isNew=!S.srs[w.k]&&!S.seen[w.k];if(isNew)return meet(w);quiz(w)}
 function meet(w){st.innerHTML='<p class="hint">Word '+(n+1)+' of '+d.length+' · a new one!</p><div class="huge">'+w.pic+'</div><span class="big">'+w.zh+'</span><p class="big2">'+w.py+'</p><p class="en">'+w.en+'</p><div class="row"><button class="btn ghost" id="rHear">🔊 Hear it</button><button class="btn" id="rOk">Got it ▶</button></div>';Q.speak(w.zh);$('#rHear').onclick=function(){Q.speak(w.zh)};$('#rOk').onclick=function(){S.seen[w.k]=1;quiz(w)}}
 function quiz(w){var box=(S.srs[w.k]||[0])[0],kind=box<1?'pic':['read','listen','pic'][Math.floor(Math.random()*3)];if(Lang.zh&&w.b==='say')kind='listen';if(kind==='listen'&&!('speechSynthesis' in window))kind='read';
  var o=Q.shuffle([w].concat(Q.shuffle(pool.filter(function(x){return x.b===w.b&&x.zh!==w.zh&&x.en!==w.en&&(x.pic!==w.pic||w.b==='say')})).slice(0,3))),miss=false,lock=false;
  st.innerHTML='<p class="hint">Word '+(n+1)+' of '+d.length+'</p>'+(kind==='pic'?'<div class="huge">'+w.pic+'</div><p class="en">'+w.en+'</p>':kind==='read'?'<span class="big">'+w.zh+'</span>':'<div class="row"><button class="btn" id="rHear">🔊 Play again</button></div><p class="hint">Which word did you hear?</p>')+'<div class="opts">'+o.map(function(x,i){return '<button class="opt'+(kind==='read'?'':' zhopt')+'" data-i="'+i+'">'+(kind==='read'?Lang.mean(x):x.zh)+'</button>'}).join('')+'</div><p class="fb" aria-live="polite"></p>';
  if(kind==='listen'){Q.speak(w.zh);$('#rHear').onclick=function(){Q.speak(w.zh)}}
  all('#speedStage .opt').forEach(function(b){b.onclick=function(){if(lock||!live())return;var fb=$('#speedStage .fb');
   if(o[b.dataset.i]!==w){miss=true;b.classList.add('bad');b.disabled=true;Pets.cheer('no');fb.textContent='Not that one. Take your time and try again.';return}
   lock=true;b.classList.add('good');var g=miss?0:Math.min(GAPS.length,box+1);S.srs[w.k]=[g,today()+(g?GAPS[g-1]:1)];if(!miss)first++;
   Q.correct(w.u,'review');Pets.cheer('yes');Q.speak(w.zh);fb.innerHTML='<span class="zh">'+w.zh+'</span> '+w.py+' · '+w.en;n++;setTimeout(ask,1500)}})}
 function end(){Shell.stop();S.last=today();Q.save();st.innerHTML='<div class="podium">'+Pets.mini(null,false,'happy')+'</div><h3>Review done!</h3><p>You remembered '+first+' of '+d.length+' on the first try. The tricky ones will come back sooner.</p><div class="row"><button class="btn" id="rMore">Review more</button></div>';$('#rMore').onclick=review;Q.addXP(first*4+5,'review');draw()}
 ask()}

window.Path={
 start:function(q){Q=q;S=q.S;var x=$('#goal');x.insertAdjacentHTML('beforebegin','<div class="goal plan" id="plan"></div><div class="goal" id="prize"></div>');$('#goPlay').insertAdjacentHTML('beforebegin','<button class="btn ghost go" id="goReview"></button>');$('#goReview').onclick=function(){Shell.play('review')};
  window.addEventListener('hashchange',function(){draw()});check()},
 right:function(u,kind){if(!Q)return;if(kind==='review'||kind==='speak')return add(kind);if(!kind)return add('game');var p=S.band!=='all'&&units().length?me():null;if(p&&p.w<40){var W=week(p.w);if(W.u&&W.u.id===u&&W.mode===kind)add('mode')}},
 did:function(why){if(!Q)return;var k={sentences:'sent',dialogue:'talk',worksheet:'sheet',stamp:'stamp'}[why];if(k)add(k);if(why==='new word')setTimeout(check,0)},
 draw:function(){if(Q)check()},
 // what the Learn page needs: the week the learner is on and a look at any other week
 stops:function(){if(!Q||S.band==='all'||!units().length)return null;var p=me();return{w:p.w,ok:p.ok,done:Math.min(40,p.w+(p.ok?1:0)),terms:TERMS,week:week,have:function(W,k){return have(W,p,k)}}},dream:function(id){var y=0;years().forEach(function(b,i){var z=prize(b);if(z.id===id&&!z.got)y=i+1});return y},review:review
};
})();
