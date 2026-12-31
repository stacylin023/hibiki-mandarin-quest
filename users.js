/* Learner profiles: everyone who uses this device gets their own XP, coins, pets, outfits and year plan.
   Profiles live in this browser only. The first profile keeps the save that existed before profiles were added. */
(function(){
var LIST='mandarin-quest-learners',BASE='mandarin-quest-v1',D={cur:'a',list:[{id:'a',name:''}]},Q,S,asked;
try{var x=JSON.parse(localStorage.getItem(LIST)||'null');if(x&&x.list&&x.list.length)D=x}catch(e){}
if(!me())D.cur=D.list[0].id;
function me(){return D.list.filter(function(u){return u.id===D.cur})[0]}
function key(id){return id==='a'?BASE:BASE+'-'+id}
function keep(){try{localStorage.setItem(LIST,JSON.stringify(D))}catch(e){}}
function read(id){try{return JSON.parse(localStorage.getItem(key(id))||'null')||{}}catch(e){return {}}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function tidy(s){return s.replace(/[<>&"']/g,'').trim().slice(0,14)}
function $(q){return document.querySelector(q)}
function swap(id){D.cur=id;keep();try{sessionStorage.setItem('mq-who','1')}catch(e){}location.hash='home';location.reload()}
function label(){$('#whoName').textContent=me().name||Lang.t('Add name');$('#who').setAttribute('aria-label','Learner: '+(me().name||'no name yet')+'. Change learner')}
function open(ask){var d=$('#users');asked=ask;
 d.innerHTML=(ask?'':'<form method="dialog"><button class="gx" aria-label="Close">✕</button></form>')+'<h2>Who is learning? <span class="zh">你是誰？</span></h2><p>Everyone has their own XP, coins, pets and plan.</p><div class="ulist">'+D.list.map(function(u){var s=u.id===D.cur?S:read(u.id),n=Pets.learner(s.xp||0);return '<div class="urow'+(u.id===D.cur?' on':'')+'"><button data-u="'+u.id+'"><span>'+Pets.mini({hibiki:1,lupin:1,mugi:1,asher:1}[s.buddy]?s.buddy:'hibiki',true)+'</span><b>'+(esc(u.name)||Lang.t('No name yet'))+'</b><small>Level '+n+' · ⭐ '+(+s.xp||0)+' · 🪙 '+(+s.coins||0)+'</small></button>'+(ask?'':'<button class="ed" data-e="'+u.id+'" aria-label="Change '+(esc(u.name)||'this learner')+'">✏️</button>')+'</div>'}).join('')+'</div><div id="uform"></div>'+(D.list.length<8?'<button class="btn ghost" id="uNew">➕ Add a learner</button> ':'')+(ask?'':'<button class="btn ghost" id="uMove">📲 Move to another device</button>');
 all('#users [data-u]').forEach(function(b){b.onclick=function(){if(b.dataset.u===D.cur){try{sessionStorage.setItem('mq-who','1')}catch(e){}d.close();if(!me().name)edit(D.cur)}else swap(b.dataset.u)}});
 all('#users [data-e]').forEach(function(b){b.onclick=function(){edit(b.dataset.e)}});
 var n=$('#uNew');if(n)n.onclick=function(){form('What is the new learner\'s name?','',function(v){var id='u'+Date.now().toString(36);D.list.push({id:id,name:v});swap(id)})};
 var m=$('#uMove');if(m)m.onclick=move;if(!d.open)d.showModal()}
function all(q){return [].slice.call(document.querySelectorAll(q))}
function form(t,v,ok,extra){$('#uform').innerHTML='<form class="uf"><label for="uName">'+t+'</label><div class="row" style="justify-content:flex-start"><input id="uName" maxlength="14" autocomplete="off" value="'+esc(v)+'"><button class="btn">Save</button></div><p class="hint">A first name or nickname is best. It stays on this device.</p>'+(extra||'')+'</form>';
 $('#uName').focus();$('.uf').onsubmit=function(e){e.preventDefault();var n=tidy($('#uName').value);if(n)ok(n)}}
function edit(id){if(!$('#users').open)open();var u=D.list.filter(function(x){return x.id===id})[0];
 form('Name',u.name,function(v){u.name=v;keep();label();open(asked)},D.list.length>1?'<button type="button" class="btn ghost" id="uDel">Delete this learner</button>':'');
 var b=$('#uDel');if(b)b.onclick=function(){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Really delete '+(u.name||'this learner')+' and all their progress?';return}
  D.list=D.list.filter(function(x){return x.id!==id});try{localStorage.removeItem(key(id))}catch(e){}if(D.cur===id)swap(D.list[0].id);else{keep();open()}}}
// a progress code carries one learner to another phone or computer
function clean(o){if(typeof o==='string')return o.replace(/[<>&"']/g,'').slice(0,60);if(Array.isArray(o))return o.slice(0,500).map(clean);if(o&&typeof o==='object'){var r={};Object.keys(o).slice(0,2000).forEach(function(k){if(k!=='__proto__')r[k.replace(/[<>&"]/g,'')]=clean(o[k])});return r}return typeof o==='number'&&isFinite(o)||typeof o==='boolean'?o:0}
function move(){var code=btoa(unescape(encodeURIComponent(JSON.stringify({n:me().name,s:S}))));
 $('#uform').innerHTML='<div class="uf"><label for="uOut"><b>1. On this device:</b> copy '+(esc(me().name)||'this learner')+'\'s progress code</label><textarea id="uOut" readonly rows="2">'+code+'</textarea><button class="btn" id="uCopy">Copy the code</button><label for="uIn" style="margin-top:14px"><b>2. On the other device:</b> open this same window and paste it here</label><textarea id="uIn" rows="2" placeholder="Paste a progress code"></textarea><button class="btn" id="uLoad">Add this learner</button><p class="hint" id="uMsg" aria-live="polite">This makes a copy. Progress after that is separate on each device.</p></div>';
 $('#uCopy').onclick=function(){var t=$('#uOut');t.select();var done=function(){$('#uMsg').textContent='Copied! Send it to the other device, for example in a message to yourself.'};if(navigator.clipboard)navigator.clipboard.writeText(code).then(done,function(){$('#uMsg').textContent='Press and hold the code above to copy it.'});else done()};
 $('#uLoad').onclick=function(){try{var o=JSON.parse(decodeURIComponent(escape(atob($('#uIn').value.trim()))));if(!o.s||typeof o.s.xp!=='number')throw 0;if(D.list.length>=8){$('#uMsg').textContent='There are already 8 learners here. Delete one first.';return}
  var id='u'+Date.now().toString(36);localStorage.setItem(key(id),JSON.stringify(clean(o.s)));D.list.push({id:id,name:tidy(String(o.n||''))||'Learner'});swap(id)}catch(e){$('#uMsg').textContent='That code doesn\'t look right. Copy the whole code and try again.'}}}
window.Users={key:function(){return key(D.cur)},named:function(){return !!me().name},open:function(){open()},edit:function(){edit(D.cur)},
 start:function(q){Q=q;S=q.S;document.body.insertAdjacentHTML('beforeend','<dialog id="users" class="dlg" aria-label="Who is learning"></dialog>');
  $('#topFace').outerHTML='<button class="who" id="who"><span class="face" id="topFace">'+Pets.mini()+'</span><em id="whoName"></em></button>';$('#who').onclick=function(){open()};label();
  var d=$('#users');d.addEventListener('click',function(e){if(e.target===d&&!asked)d.close()});d.addEventListener('cancel',function(e){if(asked)e.preventDefault()});
  var seen;try{seen=sessionStorage.getItem('mq-who')}catch(e){seen=1}if(D.list.length>1&&!seen)open(true)}}; // on a shared device, ask each time the site is opened
})();
