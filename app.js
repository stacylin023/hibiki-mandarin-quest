/* App shell: top bar, tabs, game lobby, sound effects, weekly certificates and the 60-second speed challenge. */
(function(){
var VIEWS={home:['header'],learn:['#units','#sent'],talk:['#speak','#talks'],taiwan:['#culture'],play:['#lobby','#gbar','#speed','#play','#fest'],sheets:['#sheets','#about']};
var TABS=[['home','🏠','Home'],['learn','📖','Learn'],['talk','🗣️','Speak'],['taiwan','🏮','Taiwan'],['play','🎮','Play'],['sheets','📝','Sheets']];
// id, section, emoji, English, Chinese, tile colour (all dark enough for white text)
var GAMES=[
 ['speed','#speed','⚡','Speed challenge','極速挑戰','#c2322b'],
 ['serve','#speed','👂','Night market stall','夜市老闆','#7a2fb0'],
 ['order','#speed','🍜','Order food','點餐','#a8480f'],
 ['brand','#speed','🚗','Car brands','汽車品牌','#205f8f'],
 ['pic','#play','🖼️','Picture quiz','看圖選字','#1f6fb2'],
 ['listen','#play','👂','Listen and pick','聽一聽','#7a45b8'],
 ['review','#speed','🔁','Daily review','每日複習','#2f6b3f'],
 ['read','#play','📗','Read it','讀一讀','#00696e'],
 ['tone','#play','🎵','Tone detective','聲調偵探','#a3491a'],
 ['memory','#play','🧠','Memory match','記憶配對','#1d7a55'],
 ['cards','#play','🃏','Flashcards','字卡','#a8326e'],
 ['boat','#fest','🐉','Dragon boat race','賽龍舟','#12708a'],
 ['rps','#fest','✌️','Scissors, rock, paper','剪刀石頭布','#8a5a00'],
 ['ring','#fest','⭕','Ring toss','套圈圈','#5a3a86'],
 ['kick','#fest','🪶','Shuttlecock kick','踢毽子','#b3352c'],
 ['lamp','#fest','🏮','Lantern riddles','猜燈謎','#2f3a7d']
];
var CERT=[[150,'🥉','Bronze'],[400,'🥈','Silver'],[800,'🥇','Gold']];
var PET={hibiki:['Hibiki','#c2322b'],lupin:['Lupin','#3d7a32'],mugi:['Mugi','#2b6cb6'],asher:['Asher','#8a5230']};
var LEVELS=[
 {id:'s1',zh:'暖身',en:'Warm-up',how:'See the picture, find the Chinese word',col:'#1d7a55',rate:.22},
 {id:'s2',zh:'快跑',en:'Fast',how:'Read the Chinese, find the meaning',col:'#1f6fb2',rate:.31},
 {id:'s3',zh:'冠軍',en:'Champion',how:'Read the pinyin, find the Chinese word',col:'#c2322b',rate:.42}
];
var Q,S,view='home',game=null,run=0,ac;
function $(q,r){return (r||document).querySelector(q)}
function all(q,r){return [].slice.call((r||document).querySelectorAll(q))}

/* ---------- sound effects ---------- */
function beep(notes,type,vol){if(S&&S.mute)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();notes.forEach(function(n,i){var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;o.type=type||'triangle';o.frequency.value=n;g.gain.setValueAtTime(vol||.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.17)})}catch(e){}}
var SFX={yes:[660,880],no:[220,165],out:[260,196,147],tick:[520],go:[784,988,1175],win:[523,659,784,1047]};
function sfx(k){beep(SFX[k],k==='no'||k==='out'?'sawtooth':'triangle',k==='no'||k==='out'?.05:.12)}

/* ---------- hooks into the pets ---------- */
var cheer0=Pets.cheer,gain0=Pets.gain;
Pets.cheer=function(k){if(SFX[k])sfx(k);cheer0(k)};
Pets.gain=function(n,a,b){var m=gain0(n,a,b),ar=window.TMap?TMap.arrive(Pets.learner(a),Pets.learner(b)):'',w=week();if(ar)m=(m?m+' · ':'')+ar;var t0=tier(w.xp);w.xp+=n;var t1=tier(w.xp);setTimeout(function(){bar();if(window.TMap)TMap.card();if(window.Path&&!$('header').hidden)Path.draw();if(window.Map3D&&!$('header').hidden)Map3D.update()},0);if(note){m=(m?m+' · ':'')+note;note=''}
 if(t1>t0){sfx('win');m=(m?m+' · ':'')+CERT[t1-1][1]+' '+CERT[t1-1][2]+' certificate this week!'}return m};
/* ---------- game levels and stamps ----------
   Every level (one game with one topic, or one difficulty) has a stamp. Clearing it the first time gives the stamp and its coins.
   Playing it again is good practice and still gives XP, but never coins. COIN: what each stamp pays, by difficulty. */
var COIN={cards:[30,45,60],pic:[50,75,100],listen:[50,75,100],read:[50,75,100],tone:[50,75,100],memory:[50,75,100],speed:[80,120,160],serve:[100,160,240],brand:[60,90,120],order:[120],boat:[60,80,100],rps:[60,80,100],ring:[60,80,100],kick:[60,80,100],lamp:[60,80,100],sent:[50,60,70],dial:[80,90,100],talk:[80,90,100]};
var WIN={'speed challenge':['speed',25,'Speed challenge'],'dragon boat':['boat',30,'Dragon boat race'],'scissors, rock, paper':['rps',20,'Scissors, rock, paper'],'ring toss':['ring',17,'Ring toss'],shuttlecock:['kick',12,'Shuttlecock kick'],'lantern riddles':['lamp',16,'Lantern riddles'],review:['review',20,'Daily review'],'board cleared':['memory',0,'Memory match'],speaking:['talk',16,'Everyday speaking'],stall:['serve',19,'Night market stall'],ordering:['order',18,'Order food'],'car brands':['brand',26,'Car brands'],sentences:['sent',10,'Sentence building'],dialogue:['dial',10,'Dialogues']};
var note='';
window.Levels={v:0,last:null,of:function(id){return S&&S.gl&&S.gl[id]?S.gl[id][0]:1},need:function(l){return 2+Math.floor(l/3)},won:function(id){return S&&S.gl&&S.gl[id]?S.gl[id][1]:0},
 // which stamp a game is playing for right now, and how hard it is (0, 1, 2)
 at:function(id){var B=[];Q.UNITS.forEach(function(u){if(B.indexOf(u.band)<0)B.push(u.band)});function hard(b){return Math.max(0,B.indexOf(b))}
  if('cards pic listen read tone memory'.indexOf(id)>-1){var u=$('#gameUnit').value,x=Q.UNITS.filter(function(k){return k.id===u})[0];return[u,hard(x&&x.band)]}
  if(id==='speed'||id==='serve'||id==='brand')return[this.v+(id==='speed'?'-'+S.band:''),this.v];if(id==='order')return['1',0];
  if(id==='sent'||id==='dial')return[this.v,hard(S.band)];return[S.band,hard(S.band)]},
 has:function(id,v){return !!(S.clear||{})[id+':'+v]},worth:function(id,h){var c=COIN[id]||[50];return c[Math.min(h,c.length-1)]},
 stamps:function(id){return Object.keys(S.clear||{}).filter(function(k){return !id||k.indexOf(id+':')===0}).length+(id?0:Object.keys(S.stamps||{}).length)},
 tag:function(id,v,h){return '<small class="lvtag" data-raw>'+(this.has(id,v)?'🏁 '+(Lang.zh?'有印章了':'Stamped'):'🪙 '+this.worth(id,h))+'</small>'},
 clear:function(id,v,h){S.clear=S.clear||{};if(this.has(id,v)){this.last=this.last&&this.last.coins?this.last:{had:1};return 0}var c=this.worth(id,h);S.clear[id+':'+v]=1;Pets.pay(c);this.last={coins:c+(this.last&&this.last.coins||0)};note='🏁 🪙 +'+this.last.coins+' coins';return c},
 did:function(why,n,kind){if(!Q)return;var g=why==='perfect round'||why==='good round'?[kind,0,(GAMES.filter(function(x){return x[0]===kind})[0]||[])[3]]:WIN[why];
  if(why&&why.indexOf('plan week')===0){Pets.pay(150);note='🪙 +150 coins'}if(!g||n<g[1])return;
  if(g[0]!=='review'&&g[0]!=='talk'){var a=this.at(g[0]);this.clear(g[0],a[0],a[1])}
  S.gl=S.gl||{};var r=S.gl[g[0]]||(S.gl[g[0]]=[1,0]);if(r[0]>=20)return;r[1]++;
  if(r[1]>=this.need(r[0])){r[0]++;r[1]=0;note=(note?note+' · ':'')+'🎮 '+g[2]+' level '+r[0]}}};
function tier(x){return CERT.filter(function(c){return x>=c[0]}).length}
function week(){var d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);var k=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();if(!S)S={};if(!S.week||S.week.k!==k)S.week={k:k,xp:0};return S.week}

/* ---------- shell ---------- */
function bar(){if(!Q)return;$('#topFace').innerHTML=Pets.mini();$('#topXp').textContent='⭐ '+S.xp;$('#topCoin').textContent='🪙 '+S.coins;var w=week().xp,n=CERT[tier(w)];
 $('#goal').innerHTML='<h2>This week\'s certificate <span class="zh">獎狀</span></h2><p>'+(n?(n[0]-w)+' XP to go for '+n[1]+' '+n[2]+'. It starts again every Monday.':'🥇 Gold for this week. Amazing work!')+'</p><div class="steps">'+CERT.map(function(c,i){var lo=i?CERT[i-1][0]:0;return '<span><div><i style="width:'+Math.max(0,Math.min(100,(w-lo)/(c[0]-lo)*100))+'%"></i></div>'+c[1]+' '+c[2]+' '+c[0]+'</span>'}).join('')+'</div>'}
/* ---------- the same two buttons at the end of every game: Next (the learner's next task) and Exit (back to where they came from) ---------- */
var from='play',ENDS='#re,#sRe,#cA2,#fRe,#rMore,#sMore,#fA,#bAgain,#tAgain,#cMore';
function exit(){stop();if(view!=='play'||from==='learn')return Trail.open('trail');if(from==='play'){lobby();window.scrollTo(0,0)}else Shell.go(from)}
function doing(b){return view==='play'?game:b.closest('#speak')?'speak':b.closest('#sent')?'sent':b.closest('#talks')?'talk':'stamp'}
function endings(){all(ENDS).forEach(function(b){var row=b.closest('.row')||b.parentNode;if(row.dataset.nav)return;row.dataset.nav=1;b.classList.add('ghost');
 var n=Path.next(doing(b)),h=document.createElement('div');h.className='endnav';h.innerHTML='<button class="btn cnext" data-e="n">Next ▶<small>'+(n?n.t:'See my path')+'</small></button>';
 var id=doing(b),L=Levels.last,s=document.createElement('p');Levels.last=null;s.className='stampline'+(L&&L.coins?' new':'');s.setAttribute('data-raw','');if(id!=='stamp'){s.innerHTML=L&&L.coins?(Lang.zh?'🏁 得到印章！🪙 +'+L.coins:'🏁 Stamp earned! 🪙 +'+L.coins+' coins'):L?(Lang.zh?'🏁 你已經有這個印章了。去新的關卡才有金幣！':'🏁 You already have this stamp. New levels earn more coins!'):id==='review'?(Lang.zh?'複習讓你記得更久。':'Reviews keep your words fresh and earn XP.'):id==='speak'?(Lang.zh?'學完一組句子，就有印章和金幣。':'Learn a whole set of phrases to earn its stamp and coins.'):(Lang.zh?'還沒過關。再試一次，就有印章和金幣！':'Not cleared yet. Try again to earn the stamp and coins!');row.parentNode.insertBefore(s,row)}
 row.parentNode.insertBefore(h,row);var x=document.createElement('button');x.className='btn ghost';x.textContent='✕ Exit';x.onclick=exit;row.appendChild(x);
 h.firstChild.onclick=function(){stop();n?n.go():Trail.open('trail')};setTimeout(Path.claim,2600)})}
window.Shell={exit:exit,play:function(id,unit){var f=view;if(location.hash!=='#play'){view='play';location.hash='play';}show('play');if(unit)$('#gameUnit').value=unit;play(id);if(f!=='play')from=f},go:function(v){location.hash=v;show(v)},id:function(){return run},stop:function(){return ++run}};
function show(v){if(!VIEWS[v])v='home';view=v;stop();
 Object.keys(VIEWS).forEach(function(k){VIEWS[k].forEach(function(s){$(s).hidden=k!==v})});
 if(v==='play')lobby();if(v==='learn'&&window.Trail)Trail.draw();if(v==='taiwan'&&window.TMap&&Q)TMap.draw();
 all('.tabsbar a').forEach(function(a){if(a.dataset.v===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 window.scrollTo(0,0)}
function stop(){run++;var b=$('#festPick [aria-pressed=true]');if(b)b.click()} // also resets any traditional game that is running
function lobby(){game=null;from='play';['#gbar','#speed','#play','#fest'].forEach(function(s){$(s).hidden=true});$('#lobby').hidden=false;
 $('#lobbyGrid').innerHTML=GAMES.map(function(g,i){return '<button class="game'+(i?'':' hero')+'" data-g="'+g[0]+'" style="background:'+g[5]+'"><span aria-hidden="true">'+g[2]+'</span><b>'+g[3]+'</b><i>'+g[4]+'</i>'+(g[0]==='cards'?'':'<small class="glv">Level '+Levels.of(g[0])+' · '+'●'.repeat(Levels.won(g[0]))+'○'.repeat(Math.max(0,Levels.need(Levels.of(g[0]))-Levels.won(g[0])))+'</small>')+(g[0]==='review'?'':'<small class="glv" data-raw>🏁 '+Levels.stamps(g[0])+(Lang.zh?"":" stamped")+'</small>')+(i?'':'<em>60 seconds. Three hearts. Beat the other pets!</em><div class="crew">'+Object.keys(PET).map(function(p){return Pets.mini(p,true)}).join('')+'</div>')+'</button>'}).join('');
 all('.game').forEach(function(b){b.onclick=function(){play(b.dataset.g)}})}
function play(id){var g=GAMES.filter(function(x){return x[0]===id})[0];game=id;run++;sfx('tick');$('#lobby').hidden=true;
 ['#speed','#play','#fest'].forEach(function(s){$(s).hidden=s!==g[1]});$('#gbar').hidden=false;$('#gname').innerHTML=g[2]+' '+g[3]+' <span class="zh">'+g[4]+'</span>';
 if(g[1]==='#play')$('#tabs [data-game="'+id+'"]').click();else if(g[1]==='#fest')$('#festPick [data-g="'+id+'"]').click();else if(id==='review')Path.review();else if(id==='serve')Food.serve();else if(id==='order')Food.order();else if(id==='brand')Cars.menu();else menu();
 worth_();window.scrollTo(0,0);$('#gback').focus({preventScroll:true})}
function worth_(){var e=$('#stampNow');if(!e||!game)return;var x=GAMES.filter(function(g){return g[0]===game})[0];if(!x||x[1]!=='#play'){e.innerHTML='';return}var a=Levels.at(game);e.innerHTML=Levels.tag(game,a[0],a[1])}

/* ---------- speed challenge ---------- */
function best(id){return (S.best&&S.best[id])||0}
function menu(){run++;$('#speedStage').innerHTML='<p class="en">Answer as many as you can in 60 seconds!</p><p class="note" style="margin:0 auto;max-width:52ch">Five right in a row starts <b>double points</b>. A wrong answer costs a heart, then you can try again. The other pets are played by the computer.</p><div class="levels">'+LEVELS.map(function(l,i){return '<button class="level" data-i="'+i+'" style="background:'+l.col+'"><b><span class="zh">'+l.zh+'</span> '+l.en+'</b>'+l.how+(best(l.id)?' · Best: '+best(l.id):'')+Levels.tag('speed',i+'-'+S.band,i)+'</button>'}).join('')+'</div>';
 all('.level').forEach(function(b){b.onclick=function(){count(LEVELS[b.dataset.i])}})}
function count(L){var me=++run,n=3,st=$('#speedStage');(function t(){if(run!==me)return;if(!n){sfx('go');return race(L,me)}
 st.innerHTML='<div class="count" aria-live="assertive">'+['','一','二','三'][n]+'</div><p class="en">'+['','yī','èr','sān'][n]+'</p>';sfx('tick');n--;setTimeout(t,850)})()}
function pool(){var o=[];Q.UNITS.forEach(function(u){if(S.band==='all'||u.band===S.band)u.words.forEach(function(w){o.push({zh:w.zh,py:w.py,en:w.en,pic:w.pic,u:u.id})})});return o}
function race(L,me){var hard=1+.03*(Levels.of('speed')-1),st=$('#speedStage'),ids=[S.buddy].concat(Q.shuffle(Object.keys(PET).filter(function(i){return i!==S.buddy}))),sc=[0,0,0,0],sp=Q.shuffle([.85,1,1.15]),ws=pool(),T=60,left=T,hp=3,combo=0,ok=0,miss=[],last='',tm=performance.now(),acc=0,ended=false;
 st.innerHTML='<div class="board">'+ids.map(function(id,i){return '<div class="rider'+(i?'':' you')+'">'+Pets.mini(id,i>0)+'<span>'+PET[id][0]+'</span><div><i style="background:'+PET[id][1]+'"></i></div><u>0</u></div>'}).join('')+'</div><div class="clock"><i></i></div><div class="srow2"><span id="sHp">'+Pets.hearts(3)+'</span><span id="sCombo"></span><span id="sTime">60</span></div><div id="sq"></div>';
 var R=all('.rider',st);
 function draw(){var m=Math.max.apply(null,[12].concat(sc));R.forEach(function(r,i){$('i',r).style.width=sc[i]/m*100+'%';$('u',r).textContent=sc[i]});$('#sCombo').textContent=combo>=5?'🔥 x2 double points!':combo>1?combo+' in a row':''}
 (function loop(t){if(run!==me||ended)return;var d=Math.max(0,Math.min(250,t-tm))/1000;tm=t;if(!document.hidden){left-=d;acc+=d}
  if(acc>=1){acc-=1;for(var i=1;i<4;i++)if(Math.random()<L.rate*sp[i-1]*hard)sc[i]+=Math.random()<.35?2:1;draw();if(left<6&&left>0)sfx('tick')}
  $('.clock i',st).style.width=Math.max(0,left/T*100)+'%';$('.clock',st).classList.toggle('low',left<10);$('#sTime').textContent=Math.max(0,Math.ceil(left));
  if(left<=0)return end();requestAnimationFrame(loop)})(tm);
 function q(){if(run!==me||ended)return;var w;do{w=ws[Math.floor(Math.random()*ws.length)]}while(w.zh===last);last=w.zh;
  var o=Q.shuffle([w].concat(Q.shuffle(ws.filter(function(x){return x.zh!==w.zh&&x.pic!==w.pic})).slice(0,3))),lock=false,bad=false;
  $('#sq').innerHTML='<p class="ask"'+(L.id==='s3'?' data-raw':'')+'>'+(L.id==='s1'?w.pic+' '+w.en:L.id==='s2'?'<span class="zh">'+w.zh+'</span>':w.py)+'</p><div class="opts" style="margin-top:6px">'+o.map(function(x,i){return '<button class="opt'+(L.id==='s2'?'':' zhopt')+'" data-i="'+i+'">'+(L.id==='s2'?x.pic+' '+x.en:x.zh)+'</button>'}).join('')+'</div>';
  all('#sq .opt').forEach(function(b){b.onclick=function(){if(lock||ended||run!==me)return;
   if(o[b.dataset.i]===w){lock=true;b.classList.add('good');ok++;combo=bad?0:combo+1;sc[0]+=combo>5?2:1;Q.correct(w.u);Pets.cheer('yes');draw();setTimeout(q,260)}
   else{bad=true;combo=0;hp--;b.classList.add('bad');b.disabled=true;$('#sHp').innerHTML=Pets.hearts(hp);if(miss.indexOf(w)<0)miss.push(w);Pets.cheer(hp?'no':'out');draw();
    if(!hp){lock=true;all('#sq .opt').forEach(function(x){if(o[x.dataset.i]===w)x.classList.add('good')});ended=true;setTimeout(function(){if(run===me)end()},1400)}}}})}
 function end(){ended=true;if(run!==me)return;run++;
  if(!hp)for(var t=Math.ceil(left);t>0;t--)for(var j=1;j<4;j++)if(Math.random()<L.rate*sp[j-1])sc[j]++; // the others finish the race
  var ord=[0,1,2,3].sort(function(a,b){return sc[b]-sc[a]||a-b}),pl=ord.indexOf(0),rec=sc[0]>best(L.id);S.best=S.best||{};if(rec)S.best[L.id]=sc[0];Q.save();sfx(pl?'yes':'win');
  st.innerHTML='<h3>'+(hp?'':'Out of hearts! ')+['🏆 You won!','🥈 Second place!','🥉 Third place!','Good try! Fourth place.'][pl]+'</h3><div class="podium3">'+[1,0,2].map(function(k){var i=ord[k],id=ids[i];return '<div>'+Pets.mini(id,i>0,k===0?'happy':'')+(i?PET[id][0]:'You')+'<p style="background:'+PET[id][1]+';height:'+[110,76,54][k]+'px">'+sc[i]+'</p></div>'}).join('')+'</div><p class="en">'+sc[0]+' points · '+ok+' right'+(rec&&sc[0]?' · New record!':'')+'</p>'+(miss.length?'<p class="hint">Practise these. Tap to hear:</p><div class="miss">'+miss.map(function(w){return '<button class="chip" data-z="'+w.zh+'"><span class="zh">'+w.zh+'</span> '+w.py+' · '+w.en+'</button>'}).join('')+'</div>':'')+'<div class="row"><button class="btn" id="sRe">Race again</button><button class="btn ghost" id="sLv">Change level</button></div>';
  all('.miss .chip').forEach(function(b){b.onclick=function(){Q.speak(b.dataset.z)}});$('#sRe').onclick=function(){count(L)};$('#sLv').onclick=menu;
  Levels.v=LEVELS.indexOf(L);if(ok)Q.addXP(Math.min(60,sc[0])+[15,8,5,3][pl],'speed challenge')}
 draw();q()}

window.App={bar:function(){bar()},start:function(q){Q=q;S=q.S;$('#gameUnit').insertAdjacentHTML('afterend','<span id="stampNow"></span>');$('#gameUnit').addEventListener('change',function(){worth_()});new MutationObserver(endings).observe(document.body,{childList:true,subtree:true});week();
 var on=$('header nav');if(on)on.remove();
 document.body.insertAdjacentHTML('afterbegin','<div class="top"><div><span class="face" id="topFace"></span><b>Hibiki and Friends\'<br>Mandarin Quest</b><span class="pill" id="topXp" title="XP"></span><button class="pill coin" id="topCoin" title="Coins: open the special garage"></button><button class="mute" id="mute"></button></div></div><nav class="tabsbar" aria-label="Main">'+TABS.map(function(t){return '<a href="#'+t[0]+'" data-v="'+t[0]+'"><span aria-hidden="true">'+t[1]+'</span>'+t[2]+'</a>'}).join('')+'</nav>');
 $('#play').insertAdjacentHTML('beforebegin','<section id="lobby"><div class="wrap"><h2 class="h2">Choose a game <span class="zh">選遊戲</span></h2><p class="lead">Words come from the level you picked on Home.</p><div class="lobby" id="lobbyGrid"></div></div></section><div id="gbar"><div class="wrap gbar"><button class="btn ghost" id="gback">◀ All games</button><h2 id="gname"></h2></div></div><section id="speed"><div class="wrap"><div class="cheer"></div><div class="stage" id="speedStage"></div></div></section>');
 $('#lvlBadge').parentNode.insertAdjacentHTML('afterend','<div class="goal" id="goal"></div><button class="btn go" id="goPlay">⚡ Play a speed challenge</button>');
 $('#goPlay').onclick=function(){location.hash='play';show('play');play('speed')};
 $('#topCoin').onclick=function(){location.hash='home';show('home');$('[data-s=garage]').click();setTimeout(function(){$('#petSlots').scrollIntoView();window.scrollBy(0,-130)},60)};
 $('#gback').onclick=function(){stop();lobby();window.scrollTo(0,0)};
 var m=$('#mute');function mt(){m.textContent=S.mute?'🔇':'🔊';m.setAttribute('aria-label',S.mute?'Turn game sounds on':'Turn game sounds off')}mt();m.onclick=function(){S.mute=!S.mute;Q.save();mt();sfx('yes')};
 document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#petPick'))setTimeout(bar,0)});
 function route(){var h=location.hash.slice(1);show(VIEWS[h]?h:'home')}
 all('.tabsbar a').forEach(function(a){a.onclick=function(e){e.preventDefault();var v=a.dataset.v;if(location.hash==='#'+v)show(v);else location.hash=v}});
 window.addEventListener('hashchange',function(){var h=location.hash.slice(1);if(h==='play'&&view==='play'&&game)return;route()});
 cheer0('hi');bar();route()}};
})();
