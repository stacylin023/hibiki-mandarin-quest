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
function check(){if(!Q||S.band==='all'||!units().length)return draw();var p=me();if(p.w<40&&!p.ok){var W=week(p.w);if(W.k.every(function(x){return have(W,p,x[0])>=x[1]})){p.ok=1;p.n++;Q.save();setTimeout(function(){Q.addXP(50,'plan week '+(p.w+1)+' finished');Pets.cheer('yes');setTimeout(claim,2500)},1500)}}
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
/* ---------- dream cars: hard work reaches milestones, and each milestone wins a car the learner picked.
   words = words learned, say = phrases spoken, xp = total XP, top = dearest car allowed (left out: any car) */
var MILES=[
 {id:'m1',pic:'🔰',zh:'新手上路',en:'First drive',words:15,say:30,xp:300,top:1200},
 {id:'m2',pic:'🏙️',zh:'城市駕駛',en:'City driver',words:40,say:100,xp:1000,top:1800},
 {id:'m3',pic:'🌟',zh:'夢想車',en:'Dream car',words:80,say:250,xp:2500},
 {id:'m4',pic:'🏁',zh:'超級車手',en:'Super driver',words:130,say:500,xp:5000},
 {id:'m5',pic:'🎓',zh:'完成一年',en:'Whole year',stops:40}
];
function T(en,zh){return Lang.zh?zh:en}
function goals(M){var y=0;Object.keys(S.path||{}).forEach(function(b){var p=S.path[b];y=Math.max(y,Math.min(40,(p.w||0)+(p.ok?1:0)))});
 return M.stops?[['🐾',y,M.stops,T('stops on the path','站')]]:[['📖',Object.keys(S.seen).length,M.words,T('words learned','個字')],['🗣️',S.said||0,M.say,T('phrases spoken','句中文')],['⭐',S.xp,M.xp,T('XP','分')]]}
function reached(M){return goals(M).every(function(g){return g[1]>=g[2]})}
function part(M){var g=goals(M);return g.reduce(function(a,x){return a+Math.min(1,x[1]/x[2])},0)/g.length}
function prize(M){S.dream=S.dream||{};var z=S.dream[M.id]||(S.dream[M.id]={});if(z.id&&!z.got&&(!Pets.item(z.id)||Pets.owns(z.id)))delete z.id;return z} // bought with coins already, so choose another
function pool(M){var a=Pets.garage().filter(function(i){return i.car&&!Pets.owns(i.id)}),e=a.filter(function(i){return !M.top||i.cost<=M.top});return e.length?e:a}
function prizes(){var el=$('#prize');if(!el)return;var now=MILES.filter(function(M){return !prize(M).got})[0];
 el.innerHTML='<h2>'+T('My dream cars ','')+'<span class="zh">夢想車</span></h2><p data-raw>'+T('Work hard and win cars for free! Pick the car you want for each milestone.','努力學中文，就可以得到車子！每一關選一台。')+'</p>'+
 (now?'<div class="goalrow" data-raw><b>'+now.pic+' '+T('Next: '+now.en,'下一關：'+now.zh)+'</b>'+goals(now).map(function(g){return '<div class="g3"><span>'+g[0]+' '+Math.min(g[1],g[2])+' / '+g[2]+' '+g[3]+(g[1]>=g[2]?' ✅':'')+'</span><div class="ybar"><i style="width:'+Math.min(100,g[1]/g[2]*100)+'%"></i></div></div>'}).join('')+'</div>':'')+
 '<div class="years">'+MILES.map(function(M){var z=prize(M),ok=reached(M),x=z.id&&Pets.item(z.id);
  return '<button data-y="'+M.id+'" class="'+(M===now?'cur ':'')+(z.got?'won':'')+'" data-raw><b>'+M.pic+' '+T(M.en,M.zh)+'</b>'+(x?Pets.pic(z.id):'<span class="noc" aria-hidden="true">'+(ok?'🎁':'❓')+'</span>')+'<em>'+(x?'<span class="zh">'+x.zh+'</span><br>'+(x.car?x.car.m:''):ok?T('Choose your car now!','快選你的車！'):T('Pick a car','選一台車'))+'</em><div class="ybar"><i style="width:'+(z.got?100:part(M)*100)+'%"></i></div><small>'+(z.got?'🏆 '+T('You won it!','得到了！'):Math.floor(part(M)*100)+'%')+'</small></button>'}).join('')+'</div>';
 all('#prize [data-y]').forEach(function(b){b.onclick=function(){var M=MILES.filter(function(m){return m.id===b.dataset.y})[0],z=prize(M);if(z.got){Q.speak('這是我的'+Pets.item(z.id).zh);Pets.use(z.id);$('#petScene').scrollIntoView({block:'center',behavior:'smooth'})}else choose(M)}})}
function dlg_(h){var d=$('#dream');if(!d){document.body.insertAdjacentHTML('beforeend','<dialog id="dream" class="dlg wide"></dialog>');d=$('#dream');d.addEventListener('click',function(e){if(e.target===d)d.close()})}
 d.innerHTML='<form method="dialog"><button class="gx" aria-label="Close">✕</button></form>'+h;if(!d.open)d.showModal();d.scrollTop=0;return d}
function choose(M){var z=prize(M),won=reached(M);
 var d=dlg_('<h2 data-raw>'+(won?'🎁 ':'🎯 ')+T(M.en+(won?': choose your prize!':': pick the car you want to win'),M.zh+'：選一台車')+'</h2><p data-raw>'+(won?T('You did it! Any one of these is yours.','你做到了！選一台，就是你的！'):T('You can change your mind any time before you reach it.','還沒到以前，都可以換。')+(M.top?' '+T('Faster cars open at later milestones, or you can buy them with coins.','更快的車在後面的關卡，也可以用金幣買。'):''))+'</p><div class="items gar">'+pool(M).map(function(i){return '<button class="item" data-i="'+i.id+'" aria-pressed="'+(z.id===i.id)+'" data-raw>'+Pets.pic(i.id)+'<b>'+i.zh+'</b><span>'+T(i.en,'')+'</span></button>'}).join('')+'</div>');
 [].forEach.call(d.querySelectorAll('[data-i]'),function(q){q.onclick=function(){z.id=q.dataset.i;Q.save();d.close();Q.speak('我想要'+Pets.item(z.id).zh+'！');if(won)award(M);else prizes();var y=$('#prize [data-y="'+M.id+'"]');if(y&&!won)y.focus()}})}
function award(M){var z=prize(M);if(z.got||!z.id||!reached(M)||document.querySelector('dialog[open]'))return;var x=Pets.item(z.id);z.got=1;Pets.give(z.id);Q.save();prizes();
 Pets.cheer('yes');Q.speak('恭喜你！這是你的'+x.zh+'！');
 var d=dlg_('<div class="winc" data-raw><h2>'+M.pic+' '+T(M.en+'! ','')+'<span class="zh">恭喜你！</span></h2>'+Pets.pic(z.id)+'<h3><span class="zh">'+x.zh+'</span>'+T('<br>'+x.en,'')+'</h3><p>'+T('You worked hard for this one. It\'s all yours!','你很努力，這台車是你的了！')+'</p><button class="btn" id="dGo">'+T('Take it for a drive','開車去！')+'</button></div>');
 $('#dGo').onclick=function(){d.close();Pets.use(z.id);if($('header').hidden)Shell.go('home');setTimeout(function(){$('#petScene').scrollIntoView({block:'center'})},60)}}
// called between games, never in the middle of one
function claim(){if(!Q||document.querySelector('dialog[open]'))return;var M=MILES.filter(function(m){return !prize(m).got&&reached(m)})[0];if(!M)return;var z=prize(M);if(z.id)award(M);else if(!z.ask){z.ask=1;Q.save();choose(M)}}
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
  if(S.said===undefined)S.said=Object.keys(S.path||{}).reduce(function(a,b){var p=S.path[b];return a+15*(p.w||0)+((p.c||{}).speak||0)},0);delete S.prize; // phrases from stops already finished
  window.addEventListener('hashchange',function(){draw();if(!$('header').hidden)setTimeout(claim,900)});check();setTimeout(function(){if(!$('header').hidden)claim()},1800)},
 right:function(u,kind){if(!Q)return;if(kind==='speak'){S.said=(S.said||0)+1;Q.save()}if(kind==='review'||kind==='speak')return add(kind);if(!kind)return add('game');var p=S.band!=='all'&&units().length?me():null;if(p&&p.w<40){var W=week(p.w);if(W.u&&W.u.id===u&&W.mode===kind)add('mode')}},
 did:function(why){if(!Q)return;var k={sentences:'sent',dialogue:'talk',worksheet:'sheet',stamp:'stamp'}[why];if(k)add(k);if(why==='new word')setTimeout(check,0)},
 draw:function(){if(Q)check()},
 // the next unfinished task at this stop, leaving out the one just played
 next:function(skip){if(!Q||S.band==='all'||!units().length)return null;var p=me();if(p.w>=40||p.ok)return null;var W=week(p.w),x=[W.k[1],W.k[2],W.k[0]].filter(function(k){return have(W,p,k[0])<k[1]&&(k[0]==='mode'?W.mode:k[0])!==skip})[0];return x?{t:x[2],go:x[3]}:null},
 // what the Learn page needs: the week the learner is on and a look at any other week
 stops:function(){if(!Q||S.band==='all'||!units().length)return null;var p=me();return{w:p.w,ok:p.ok,done:Math.min(40,p.w+(p.ok?1:0)),terms:TERMS,week:week,have:function(W,k){return have(W,p,k)}}},dream:function(id){return MILES.filter(function(M){var z=prize(M);return z.id===id&&!z.got}).map(function(M){return T(M.en,M.zh)})[0]||''},claim:claim,review:review
};
})();
