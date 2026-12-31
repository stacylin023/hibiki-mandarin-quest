/* "How to play" guide: a button in the top bar with a ! until it has been opened, a welcome notice, and a checklist that ticks itself off. */
(function(){
var Q,S;
function $(q){return document.querySelector(q)}
var STEPS=[
 ['🙋','Add your name','Everyone gets their own XP, coins and pets, even on a shared device.','Add my name',function(){Users.edit()},function(){return Users.named()}],
 ['🐾','Pick your buddy','Hibiki, Lupin, Mugi or Asher learns with you and levels up.','Choose a pet',function(){Shell.go('home');at('#petPick')},function(){return S.picked}],
 ['🎒','Choose your level','This sets which words, phrases and games you get.','Choose a level',function(){Shell.go('home');at('#bands')},function(){return S.yearset}],
 ['🀄','Choose how much help','Start with pinyin and English. When you feel ready, hide the pinyin, then go all Chinese.','Choose my help',function(){$('#langBtn').click()},function(){return S.help!==undefined}],
 ['🗣️','Speak every day','Listen, repeat, then say it from memory. About five minutes. This is the most important step!','Start speaking',function(){Shell.go('talk');at('#speakBox')},function(){return S.spoke}],
 ['🗺️','Follow your 40-week plan','Each week has three small tasks. Do your Daily review too, so you don\'t forget old words.','See my plan',function(){Shell.go('home');at('#plan')},function(){return S.last||Object.keys(S.path||{}).some(function(k){return S.path[k].w>0||S.path[k].ok})}],
 ['🎮','Play games','You have three hearts. Win rounds to level up a game and earn coins.','Choose a game',function(){Shell.go('play')},function(){return Object.keys(S.gl||{}).length>0}],
 ['🏮','Travel around Taiwan','Your buddy moves across the map when you level up. Learn about each place, the festivals and the food.','Open the map',function(){Shell.go('taiwan')},function(){return Object.keys(S.stamps||{}).length>0}],
 ['🪙','Spend your coins','Every game pays coins. Buy real cars, then add stickers, lights and your own number plate.','Visit the garage',function(){$('#topCoin').click()},function(){return (S.own||[]).length>0}]
];
function at(q){setTimeout(function(){var e=$(q);if(e){e.scrollIntoView();window.scrollBy(0,-130)}},60)}
function left(){return STEPS.filter(function(s){return !s[5]()}).length}
function open(){S.guided=1;Q.save();mark();var d=$('#guide');
 d.innerHTML='<form method="dialog"><button class="gx" aria-label="Close">✕</button></form><h2>How to play <span class="zh">怎麼玩</span></h2><p>A good day is about 10 minutes: <b>speak, review, then play a game</b>.</p><ol>'+STEPS.map(function(s,i){var ok=s[5]();return '<li'+(ok?' class="ok"':'')+'><span aria-hidden="true">'+(ok?'✅':s[0])+'</span><div><b>'+(i+1)+'. '+s[1]+'</b><p>'+s[2]+'</p><button class="btn ghost" data-i="'+i+'">'+s[3]+'</button></div></li>'}).join('')+'</ol><p class="hint">Stars ⭐ are XP. They move you up through 40 levels. Coins 🪙 are pretend money for the garage. You can open this guide again any time with the ❗ button.</p>';
 [].forEach.call(d.querySelectorAll('[data-i]'),function(b){b.onclick=function(){d.close();STEPS[b.dataset.i][4]()}});if(!d.open)d.showModal();d.scrollTop=0}
function mark(){var b=$('#guideBtn');b.classList.toggle('new',!S.guided);var w=$('#welcome');if(w)w.hidden=!!S.guided||S.xp>0}
window.Guide={start:function(q){Q=q;S=q.S;document.body.insertAdjacentHTML('beforeend','<dialog id="guide" aria-label="How to play"></dialog>');
 $('#mute').insertAdjacentHTML('beforebegin','<button class="guidebtn" id="guideBtn"><span aria-hidden="true">❗</span><em>How to play</em></button>');$('#guideBtn').setAttribute('aria-label','How to play');$('#guideBtn').onclick=open;
 $('#mapHome').insertAdjacentHTML('beforebegin','<div class="welcome" id="welcome" role="note"><span aria-hidden="true">❗</span><div><b>New here? Start with this!</b><p>See how to learn, play and unlock things in '+STEPS.length+' quick steps.</p></div><button class="btn" id="welGo">Show me how</button></div>');$('#welGo').onclick=open;
 $('#guide').addEventListener('click',function(e){if(e.target===this)this.close()});
 $('#bands').addEventListener('click',function(e){if(e.target.closest('.chip')){S.yearset=1;Q.save()}});mark()}};
})();
