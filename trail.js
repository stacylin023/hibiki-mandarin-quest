/* The Learn page: one path of stops, with a short overview of the stop the learner is at.
   The stops are the weeks of the 40-week plan in path.js, so nothing needs changing here when topics are added. */
(function(){
var Q,S,mode='trail',term=null,pick=null,topic=null;
var LEVEL={};
function $(q){return document.querySelector(q)}
function all(q){return [].slice.call(document.querySelectorAll(q))}
function T(en,zh){return Lang.zh?zh:en}
function raw(en,zh){return '<span data-raw>'+T(en,zh)+'</span>'}
function icon(W,i){return i===4?'💬':i===9?'🏆':W.u.words[0].pic}
function xy(i){return [150+[0,62,88,62,0,-62,-88,-62,0,62][i],86+i*108]}
// a chequered flag for the stop the learner is on
var FLAG='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11 5v39" stroke="#2b2f38" stroke-width="4" stroke-linecap="round"/><path d="M13 7h30v24H13z" fill="#fff" stroke="#2b2f38" stroke-width="2"/>'+[0,1,2,3].map(function(r){return [0,1,2,3,4].map(function(c){return (r+c)%2?'':'<path d="M'+(13+c*6)+' '+(7+r*6)+'h6v6h-6z" fill="#2b2f38"/>'}).join('')}).join('')+'</svg>';
// the road: red and white kerbs, white edges, tarmac, then a start line and a finish line
function road(d,p0,p9,h){function line(p){var s='';for(var r=0;r<2;r++)for(var c=0;c<6;c++)s+='<path d="M'+(p[0]-24+c*8)+' '+(p[1]+r*8)+'h8v8h-8z" fill="'+((r+c)%2?'#fff':'#22252c')+'"/>';return s}
 function st(k,w,x){return '<path d="'+d+'" fill="none" stroke="'+k+'" stroke-width="'+w+'" '+(x||'')+'/>'}
 return '<svg viewBox="0 0 300 '+h+'" width="300" height="'+h+'" aria-hidden="true">'+st('#e23b34',62)+st('#fff',62,'stroke-dasharray="15 15"')+st('#fff',52)+st('#454a55',47)+st('#ffffffaa',3,'stroke-dasharray="11 13"')+line([p0[0],14])+line([p9[0],h-30])+'</svg>'}

function overview(P,w){var W=P.week(w),i=w%10,st=w<P.done?'done':w===P.w&&!P.ok?'now':'lock',next=w===P.done&&P.ok;
 var h='<p class="tk">'+raw('Stop '+(i+1)+' of 10 · '+(st==='done'?'✅ Finished':st==='now'?'📍 You are here':'🔒 Coming up'),'第'+(i+1)+'站・'+(st==='done'?'✅ 完成了':st==='now'?'📍 你在這裡':'🔒 還沒到'))+'</p><h3><span aria-hidden="true">'+icon(W,i)+'</span> <span class="zh">'+W.zh+'</span> '+W.en+'</h3>';
 if(W.u){var ws=W.u.words;h+='<p class="tl">'+raw('You will learn '+ws.length+' words, like:','你會學 '+ws.length+' 個字，像：')+'</p><div class="twords">'+ws.slice(0,3).map(function(x){return '<button data-z="'+x.zh+'"><b class="zh">'+x.zh+'</b><i>'+x.py+'</i><span>'+(Lang.zh?x.pic:x.pic+' '+x.en)+'</span></button>'}).join('')+'</div>'+(ws.length>3?'<button class="tlink" id="tAll">'+raw('See all '+ws.length+' words','看全部')+'</button>':'')}
 else h+='<p class="tl">'+(i===4?raw('Time to talk. Use the words from the last four stops in real phrases and chats.','把前面四站的字，用在真的對話裡。'):raw('Show what you remember from this term, then earn a passport stamp.','看看你記得多少，再拿一個護照印章。'))+'</p>';
 if(st==='lock')return h+'<p class="hint">'+(next?raw('Great work this week! This stop opens on Monday.','這個星期很棒！星期一開始這一站。'):raw('Finish the stops before this one to open it.','先完成前面的站，就會開。'))+'</p>';
 if(st==='done')return h+'<div class="row"><button class="btn" id="tRedo">'+raw('🔁 Practise again','🔁 再練習一次')+'</button></div>';
 var K=W.k.map(function(x,k){return{x:x,k:k,n:Math.min(x[1],P.have(W,x[0]))}}),order=[K[1],K[2],K[0]],go=order.filter(function(o){return o.n<o.x[1]})[0];
 return h+'<div class="todo">'+order.map(function(o){return '<button data-k="'+o.k+'"'+(o.n>=o.x[1]?' class="ok"':'')+'><span>'+(o.n>=o.x[1]?'✅':'▶️')+'</span><b>'+o.x[2]+'</b><i>'+o.n+'/'+o.x[1]+'</i></button>'}).join('')+'</div>'+(go?'<button class="btn go" id="tGo" data-k="'+go.k+'">'+(order.some(function(o){return o.n})?raw('▶ Keep going','▶ 繼續'):raw('▶ Start','▶ 開始'))+'</button>':'')}

function trail(){var P=Path.stops(),el=$('#trail');
 if(!P){el.innerHTML='<div class="tcard"><h3>'+raw('Pick your level to start the path','選一個程度，就可以出發')+'</h3><div class="row" id="tLv"></div></div>';levels();return}
 var cur=Math.min(39,P.ok?P.w:P.w),t=term===null?Math.floor(cur/10):term,w=pick===null||Math.floor(pick/10)!==t?(Math.floor(cur/10)===t?cur:t*10):pick,here=P.w<40?P.w:39;
 var pts=[0,1,2,3,4,5,6,7,8,9].map(xy),d='M'+pts[0][0]+' 0V'+pts[0][1];for(var j=1;j<10;j++)d+='C'+pts[j-1][0]+' '+(pts[j-1][1]+52)+' '+pts[j][0]+' '+(pts[j][1]-52)+' '+pts[j][0]+' '+pts[j][1];d+='V'+(pts[9][1]+72);
 el.innerHTML='<div class="row tlev" id="tLv"></div><div class="tterms" role="group" aria-label="Terms">'+P.terms.map(function(x,k){var ok=P.done>=(k+1)*10;return '<button data-t="'+k+'" aria-pressed="'+(k===t)+'">'+raw('Term '+(k+1),'第'+'一二三四'[k]+'學期')+' '+(ok?'✅':k*10<=cur?'📍':'🔒')+'</button>'}).join('')+'</div>'+
 '<div class="tgrid"><div class="tcard" id="tCard" aria-live="polite">'+overview(P,w)+'</div><div class="tpath" style="height:'+(pts[9][1]+72)+'px">'+road(d,pts[0],pts[9],pts[9][1]+72)+
 pts.map(function(p,i){var n=t*10+i,W=P.week(n),c=n<P.done?'done':n===P.w&&!P.ok?'now':'lock',pr=c==='now'?W.k.reduce(function(a,x){return a+Math.min(1,P.have(W,x[0])/x[1])},0)/3*100:0;
  return '<button class="stop '+(c==='now'?'cur':c)+'" data-w="'+n+'" aria-pressed="'+(n===w)+'" style="left:'+p[0]+'px;top:'+p[1]+'px;--p:'+pr+'%" aria-label="'+(Lang.zh?'第'+(i+1)+'站：'+W.zh:'Stop '+(i+1)+': '+W.en+(c==='done'?', finished':c==='now'?', you are here':', locked'))+'"><span>'+(c==='lock'?'🔒':c==='done'?'✓':FLAG)+'</span></button>'+(n===here?'<div class="tpet" style="left:'+(p[0]+(p[0]>150?-104:104))+'px;top:'+p[1]+'px" aria-hidden="true">'+(Pets.rider()||Pets.mini())+'</div>':'')}).join('')+'</div></div>'+
 '<div class="row tmore"><button class="btn ghost" id="tTopics">'+raw('📚 All topics','📚 全部主題')+'</button><button class="btn ghost" id="tSent">'+raw('🧩 Build sentences','🧩 做句子')+'</button></div>';
 levels();
 all('#trail [data-t]').forEach(function(b){b.onclick=function(){term=+b.dataset.t;pick=null;trail();$('#trail [data-t="'+term+'"]').focus()}});
 all('#trail .stop').forEach(function(b){b.onclick=function(){pick=+b.dataset.w;term=t;trail();var c=$('#tCard');$('#trail .stop[data-w="'+pick+'"]').focus({preventScroll:true});if(c.getBoundingClientRect().top<100||c.getBoundingClientRect().bottom>innerHeight+200)scrollTo({top:c.getBoundingClientRect().top+scrollY-140,behavior:'smooth'})}});
 all('#tCard [data-z]').forEach(function(b){b.onclick=function(){Q.speak(b.dataset.z)}});
 var W=P.week(w);all('#tCard [data-k]').forEach(function(b){b.onclick=function(){W.k[b.dataset.k][3]()}});
 on('#tAll',function(){open('topic',W.u.id)});on('#tRedo',function(){W.u?Shell.play('cards',W.u.id):W.k[0][3]()});on('#tTopics',function(){open('all')});on('#tSent',function(){open('sent')})}
function on(q,f){var b=$(q);if(b)b.onclick=f}
function levels(){var b=$('#tLv');if(!b)return;b.innerHTML=all('#bands .chip').filter(function(c){return c.dataset.band!=='all'}).map(function(c){return '<button class="chip" data-b="'+c.dataset.band+'" aria-pressed="'+(S.band===c.dataset.band)+'">'+c.textContent+'</button>'}).join('');
 all('#tLv .chip').forEach(function(c){c.onclick=function(){term=pick=null;$('#bands [data-band="'+c.dataset.b+'"]').click();var n=$('#tLv [data-b="'+c.dataset.b+'"]');if(n)n.focus()}})}

function open(m,id){mode=m;topic=id||null;draw();window.scrollTo(0,0)}
function draw(){if(!Q)return;var u=$('#units'),s=$('#sent');u.classList.toggle('shut',mode==='sent');s.classList.toggle('shut',mode!=='sent');u.setAttribute('data-mode',mode);
 $('#trail').hidden=mode!=='trail';all('.tback').forEach(function(b){b.hidden=mode==='trail'});
 all('#units .unit').forEach(function(a){a.classList.toggle('hide1',mode==='topic'&&a.dataset.unit!==topic)});
 var t=$('#topicGo');t.hidden=mode!=='topic';if(mode==='topic'){t.innerHTML='<button class="btn" id="tgC">'+raw('🃏 Flashcards','🃏 字卡')+'</button><button class="btn" id="tgQ">'+raw('🖼️ Picture quiz','🖼️ 看圖選字')+'</button><button class="btn ghost" id="tgL">'+raw('👂 Listen and pick','👂 聽一聽')+'</button>';on('#tgC',function(){Shell.play('cards',topic)});on('#tgQ',function(){Shell.play('pic',topic)});on('#tgL',function(){Shell.play('listen',topic)})}
 if(mode==='trail')trail()}
window.Trail={start:function(q){Q=q;S=q.S;
 $('#units .h2').innerHTML='Learn <span class="zh">學習</span>';
 $('#units .grid').insertAdjacentHTML('beforebegin','<button class="btn ghost tback" hidden>'+raw('◀ Back to my path','◀ 回到路上')+'</button><div id="trail"></div>');
 $('#units .grid').insertAdjacentHTML('afterend','<div class="row" id="topicGo" hidden></div>');
 $('#sent .wrap').insertAdjacentHTML('afterbegin','<button class="btn ghost tback" hidden>'+raw('◀ Back to my path','◀ 回到路上')+'</button>');
 all('.tback').forEach(function(b){b.onclick=function(){open('trail')}});
 $('.tabsbar [data-v=learn]').addEventListener('click',function(){mode='trail';term=pick=null;setTimeout(draw,0)});draw()},
 draw:draw,open:function(m,id){mode=m;topic=id||null;Shell.go('learn');draw();window.scrollTo(0,0)}};
})();
