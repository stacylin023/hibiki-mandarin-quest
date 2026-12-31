/* Everyday speaking: listen, repeat, then recall from memory. Phrases come back on later days (1, 3, 7, 14, 30).
   Add phrases to SETS: [Chinese, pinyin, English]. */
(function(){
var SETS=[
 {id:'meet',band:'p2',pic:'👋',zh:'打招呼',en:'Meeting people',l:[
  ['早安！你好嗎？',"zǎo'ān! nǐ hǎo ma",'Good morning! How are you?'],['我很好，謝謝。','wǒ hěn hǎo, xièxie',"I'm good, thanks."],['你叫什麼名字？','nǐ jiào shénme míngzi',"What's your name?"],['很高興認識你。','hěn gāoxìng rènshi nǐ','Nice to meet you.'],['我六歲。','wǒ liù suì',"I'm six years old."],['明天見！','míngtiān jiàn','See you tomorrow!']]},
 {id:'home',band:'p2',pic:'🏠',zh:'在家',en:'At home',l:[
  ['我回來了！','wǒ huílái le',"I'm home!"],['我肚子餓了。','wǒ dùzi è le',"I'm hungry."],['我可以看電視嗎？','wǒ kěyǐ kàn diànshì ma','May I watch TV?'],['等一下。','děng yíxià','Wait a moment.'],['我想睡覺。','wǒ xiǎng shuìjiào','I want to sleep.'],['晚安！',"wǎn'ān",'Good night!']]},
 {id:'class',band:'p2',pic:'🏫',zh:'上課',en:'In class',l:[
  ['老師，我不懂。','lǎoshī, wǒ bù dǒng',"Teacher, I don't understand."],['請再說一次。','qǐng zài shuō yí cì','Please say it again.'],['我可以去廁所嗎？','wǒ kěyǐ qù cèsuǒ ma','May I go to the toilet?'],['這個怎麼說？','zhège zěnme shuō','How do you say this?'],['我知道了。','wǒ zhīdào le','I get it now.'],['我寫完了。','wǒ xiěwán le',"I've finished writing."]]},
 {id:'play',band:'p2',pic:'⚽',zh:'一起玩',en:'Playing together',l:[
  ['我們一起玩吧！','wǒmen yìqǐ wán ba',"Let's play together!"],['換你了。','huàn nǐ le',"It's your turn."],['輪到我了。','lún dào wǒ le',"It's my turn."],['好好玩喔！','hǎo hǎowán o','This is so fun!'],['等等我！','děngděng wǒ','Wait for me!'],['對不起，你還好嗎？','duìbuqǐ, nǐ hái hǎo ma','Sorry, are you okay?']]},
 {id:'eat',band:'34',pic:'🍜',zh:'吃東西',en:'Eating',l:[
  ['你吃飽了嗎？','nǐ chībǎo le ma','Have you eaten? (a friendly hello)'],['我要這個。','wǒ yào zhège',"I'd like this one."],['好好吃喔！','hǎo hǎochī o',"It's so yummy!"],['我吃飽了。','wǒ chībǎo le',"I'm full."],['可以再給我一杯水嗎？','kěyǐ zài gěi wǒ yì bēi shuǐ ma','Could I have another glass of water?'],['我不要辣。','wǒ bú yào là','Not spicy, please.']]},
 {id:'shop',band:'34',pic:'🛍️',zh:'買東西',en:'Shopping',l:[
  ['這個多少錢？','zhège duōshǎo qián','How much is this?'],['太貴了！','tài guì le',"That's too expensive!"],['可以便宜一點嗎？','kěyǐ piányi yìdiǎn ma','Could it be a bit cheaper?'],['我只是看看。','wǒ zhǐshì kànkan',"I'm just looking."],['我要買這個。','wǒ yào mǎi zhège','I want to buy this.'],['不用袋子，謝謝。','búyòng dàizi, xièxie','No bag, thank you.']]},
 {id:'feel',band:'34',pic:'😊',zh:'我的感覺',en:'How I feel',l:[
  ['我今天很開心。','wǒ jīntiān hěn kāixīn',"I'm happy today."],['我有一點累。','wǒ yǒu yìdiǎn lèi',"I'm a little tired."],['我不舒服。','wǒ bù shūfu',"I don't feel well."],['我頭痛。','wǒ tóu tòng','I have a headache.'],['你怎麼了？','nǐ zěnme le',"What's wrong?"],['沒關係，加油！','méi guānxi, jiāyóu',"It's okay, you can do it!"]]},
 {id:'out',band:'34',pic:'🚌',zh:'出門',en:'Going out',l:[
  ['我們要去哪裡？','wǒmen yào qù nǎlǐ','Where are we going?'],['我準備好了。','wǒ zhǔnbèi hǎo le',"I'm ready."],['走吧！','zǒu ba',"Let's go!"],['外面在下雨。','wàimiàn zài xià yǔ',"It's raining outside."],['記得帶雨傘。','jìde dài yǔsǎn','Remember to bring an umbrella.'],['我們坐公車去。','wǒmen zuò gōngchē qù',"We're going by bus."]]},
 {id:'way',band:'56',pic:'🗺️',zh:'問路',en:'Asking the way',l:[
  ['請問，捷運站在哪裡？','qǐngwèn, jiéyùn zhàn zài nǎlǐ','Excuse me, where is the metro station?'],['往前走。','wǎng qián zǒu','Go straight ahead.'],['在這裡右轉。','zài zhèlǐ yòu zhuǎn','Turn right here.'],['離這裡遠嗎？','lí zhèlǐ yuǎn ma','Is it far from here?'],['我迷路了。','wǒ mílù le',"I'm lost."],['謝謝你的幫忙。','xièxie nǐ de bāngmáng','Thank you for your help.']]},
 {id:'plans',band:'56',pic:'📱',zh:'約朋友',en:'Making plans',l:[
  ['你週末有空嗎？','nǐ zhōumò yǒu kòng ma','Are you free on the weekend?'],['要不要一起去看電影？','yào bú yào yìqǐ qù kàn diànyǐng','Do you want to go and see a movie together?'],['好啊，沒問題！','hǎo a, méi wèntí','Sure, no problem!'],['我們幾點見面？','wǒmen jǐ diǎn jiànmiàn','What time shall we meet?'],['我可能會晚一點到。','wǒ kěnéng huì wǎn yìdiǎn dào','I might be a bit late.'],['到了打給我。','dào le dǎ gěi wǒ','Call me when you get there.']]},
 {id:'help',band:'56',pic:'🙋',zh:'請人幫忙',en:'Asking for help',l:[
  ['可以幫我一下嗎？','kěyǐ bāng wǒ yíxià ma','Could you help me for a moment?'],['我聽不懂。','wǒ tīng bù dǒng',"I don't understand what I'm hearing."],['可以說慢一點嗎？','kěyǐ shuō màn yìdiǎn ma','Could you speak more slowly?'],['這是什麼意思？','zhè shì shénme yìsi','What does this mean?'],['我在學中文。','wǒ zài xué Zhōngwén',"I'm learning Chinese."],['我的中文不太好。','wǒ de Zhōngwén bú tài hǎo',"My Chinese isn't very good."]]},
 {id:'chat',band:'56',pic:'💬',zh:'聊天',en:'Chatting',l:[
  ['你平常喜歡做什麼？','nǐ píngcháng xǐhuan zuò shénme','What do you usually like to do?'],['我也是！','wǒ yě shì','Me too!'],['真的嗎？太棒了！','zhēnde ma? tài bàng le',"Really? That's great!"],['你覺得呢？','nǐ juéde ne','What do you think?'],['我覺得很有趣。','wǒ juéde hěn yǒuqù',"I think it's interesting."],['下次再聊！','xià cì zài liáo',"Let's chat again next time!"]]}
];
var GAPS=[1,3,7,14,30],Q,S,cur=null,run=0,SR=window.SpeechRecognition||window.webkitSpeechRecognition,rec=null,micBroken=false;
function $(q){return document.querySelector(q)}
function all(q){return [].slice.call(document.querySelectorAll(q))}
function today(){var d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
function key(p){return 'p:'+p[0]}
function box(p){return (S.srs[key(p)]||[0])[0]}
function sets(){var l=SETS.filter(function(s){return S.band==='all'||s.band===S.band});return l.length?l:SETS}
function due(){var t=today(),o=[];SETS.forEach(function(s){s.l.forEach(function(p){var r=S.srs[key(p)];if(r&&r[1]<=t)o.push(p)})});return Q.shuffle(o).sort(function(a,b){return box(a)-box(b)})}
function micOn(){return SR&&!micBroken&&S.mic===1}

/* ---------- comparing what was heard with the phrase ---------- */
var D={'0':'零','1':'一','2':'二','3':'三','4':'四','5':'五','6':'六','7':'七','8':'八','9':'九','兩':'二','妳':'你','她':'他','牠':'他','它':'他','哦':'喔','噢':'喔','裏':'裡','里':'裡'};
// what to show when asking for a phrase from memory: the English, or in all-Chinese mode a picture and the first characters
function cue(p){if(!Lang.zh)return p[2];var s=SETS.filter(function(x){return x.l.indexOf(p)>-1})[0],c=Array.from(p[0]),n=c.length>6?2:1;return s.pic+' <span class="zh">'+c.slice(0,n).join('')+c.slice(n).map(function(x){return /[\u4e00-\u9fff]/.test(x)?'＿':x}).join(' ')+'</span>'}
function clean(s){return Array.from(s).map(function(c){return D[c]||c}).filter(function(c){return /[\u4e00-\u9fff]/.test(c)&&c!=='喔'})}
function score(a,b){a=clean(a);b=clean(b);var m=[],i,j;for(i=0;i<=a.length;i++){m[i]=[0];for(j=1;j<=b.length;j++)m[i][j]=!i?0:a[i-1]===b[j-1]?m[i-1][j-1]+1:Math.max(m[i-1][j],m[i][j-1])}return a.length?m[a.length][b.length]/Math.max(a.length,b.length):0}
function hear(p,cb){ // cb(best score, what was heard) or cb(-1) when the microphone can't be used
 try{if(rec)rec.abort()}catch(e){}
 var over=false,best=-2,said='';function fin(){if(!over){over=true;rec=null;cb(best,said)}}
 try{window.speechSynthesis&&speechSynthesis.cancel();rec=new SR();rec.lang='zh-TW';rec.maxAlternatives=5;rec.interimResults=false;
  rec.onresult=function(e){var r=e.results[0];for(var i=0;i<r.length;i++){var s=score(p[0],r[i].transcript);if(s>best){best=s;said=r[i].transcript}}};
  rec.onerror=function(e){if(e.error==='not-allowed'||e.error==='service-not-allowed'||e.error==='audio-capture'||e.error==='language-not-supported'){best=-1;micBroken=true}};
  rec.onend=fin;rec.start();setTimeout(function(){try{rec&&rec.stop()}catch(e){}},9000)}catch(e){best=-1;micBroken=true;fin()}}

/* ---------- a speaking session ---------- */
function session(set){var me=++run,ds=set?[]:due().slice(0,4),pool=(set?[set]:sets()),fresh=[];
 pool.forEach(function(s){s.l.forEach(function(p){if(!S.srs[key(p)])fresh.push(p)})});
 fresh=fresh.slice(0,Math.max(set?3:1,5-ds.length));
 if(set&&fresh.length<3)ds=Q.shuffle(set.l.filter(function(p){return fresh.indexOf(p)<0})).slice(0,5-fresh.length);
 if(!set&&!fresh.length&&ds.length<5){var h=ds.map(key);sets().forEach(function(s){s.l.forEach(function(p){if(h.indexOf(key(p))<0&&ds.length<5){h.push(key(p));ds.push(p)}})})}
 // new phrases: learn, then recall two steps later; everything is recalled once more at the end
 var steps=[];ds.forEach(function(p){steps.push(['r',p])});
 fresh.forEach(function(p,i){steps.push(['l',p]);if(i)steps.push(['r',fresh[i-1]])});if(fresh.length)steps.push(['r',fresh[fresh.length-1]]);
 var allp=Q.shuffle(ds.concat(fresh));if(fresh.length)allp.forEach(function(p){steps.push(['f',p])});else steps.forEach(function(s){s[0]='f'});
 var n=0,good=0,finals=0,retry={},box0=$('#speakBox');
 function live(){return run===me&&!$('#speak').hidden}
 function top(t){return '<div class="clock"><i style="width:'+(n/steps.length*100)+'%"></i></div><p class="hint" style="margin-top:8px">'+t+'</p>'}
 function next(){if(!live())return;if(n>=steps.length)return end();var s=steps[n];s[0]==='l'?learn(s[1],1):recall(s[1],s[0]==='f')}
 function micBtn(){return micOn()?'<button class="btn mic" id="sMic">🎤 Say it</button>':''}
 function listen(p,ok,try_){var b=$('#sMic');if(!b)return;var tries=0;b.onclick=function(){b.disabled=true;b.textContent='👂 Listening…';hear(p,function(sc,said){if(!live()||!document.body.contains(b))return;b.disabled=false;b.textContent='🎤 Say it again';var f=$('#sFb');
   if(sc===-1){f.textContent='The microphone isn\'t available here, so say it out loud and choose for yourself.';b.remove();return}
   if(sc===-2){f.textContent="I didn't hear anything. Try again a bit louder.";return}
   if(sc>=.7){Pets.cheer('yes');f.innerHTML='🌟 I heard <span class="zh">'+esc(said)+'</span>. Well said!';b.disabled=true;setTimeout(function(){if(live()&&document.body.contains(b))ok()},1300)}
   else{tries++;Pets.cheer('hi');f.innerHTML=(sc>=.4?'So close! ':'')+'I heard <span class="zh">'+esc(said)+'</span>. '+(tries>1?'Listen again, or move on when you are ready.':'Listen once more and try again.');if(try_)try_()}})}}
 function sound(p){$('#sHear').onclick=function(){Q.speak(p[0])};$('#sSlow').onclick=function(){Q.speak(p[0],.45)}}
 function phrase(p){return '<p class="say1 zh">'+p[0]+'</p><p class="big2" style="font-size:22px;margin:2px 0">'+p[1]+'</p><p class="en">'+p[2]+'</p>'}
 function hearRow(){return '<div class="row"><button class="btn ghost" id="sHear">🔊 Hear it</button><button class="btn ghost" id="sSlow">🐢 Slowly</button></div>'}
 function learn(p,k){box0.innerHTML=top(k===1?'New phrase. Listen, then say it out loud.':'Now say it once more, a little faster.')+phrase(p)+hearRow()+'<div class="row">'+micBtn()+'<button class="btn'+(micOn()?' ghost':'')+'" id="sOk">'+(k===1?'I said it ✓':'Said it twice ✓')+'</button></div><p class="fb" id="sFb" aria-live="polite"></p>';
  Q.speak(p[0]);sound(p);function ok(){if(k===1)return learn(p,2);if(!S.srs[key(p)])S.srs[key(p)]=[0,today()];Path.right(null,'speak');Q.save();n++;next()}$('#sOk').onclick=ok;listen(p,ok)}
 function recall(p,final){box0.innerHTML=top(final?'Final round. Say it from memory!':'Do you remember? Say it in Chinese.')+'<p class="ask">'+cue(p)+'</p><p class="hint">Say it out loud first, then check.</p><div class="row">'+micBtn()+'<button class="btn'+(micOn()?' ghost':'')+'" id="sShow">💡 Check</button></div><div id="sAns"></div><p class="fb" id="sFb" aria-live="polite"></p>';
  var shown=false;function got(){done(true)}
  function done(y){if(final){finals++;if(y&&!retry[key(p)])good++;var g=y&&!retry[key(p)]?Math.min(5,box(p)+1):0;S.srs[key(p)]=[g,today()+(g?GAPS[g-1]:1)]}
   if(y)Path.right(null,'speak');else if(!retry[key(p)]){retry[key(p)]=1;steps.splice(Math.min(steps.length,n+3),0,['r',p])}
   Q.save();n++;next()}
  function show(){if(shown)return;shown=true;$('#sShow').remove();$('#sAns').innerHTML=phrase(p)+hearRow()+'<p class="hint" style="margin-top:12px">Did you say it?</p><div class="row"><button class="btn" id="sYes">👍 Yes!</button><button class="btn ghost" id="sNo">🤔 Not yet</button></div>';Q.speak(p[0]);sound(p);$('#sYes').onclick=function(){Pets.cheer('yes');done(true)};$('#sNo').onclick=function(){done(false)}}
  $('#sShow').onclick=show;listen(p,function(){if(!shown)Q.speak(p[0]);got()},function(){if(!shown)show()})}
 function end(){run++;S.spoke=today();box0.innerHTML='<div class="podium">'+Pets.mini(null,false,'happy')+'</div><h3>Great speaking! <span class="zh">說得好！</span></h3><p>You remembered '+good+' of '+finals+' in the final round. They will come back tomorrow, then less and less often as you remember them.</p><div class="row"><button class="btn" id="sMore">Learn more phrases</button><button class="btn ghost" id="sBack">All phrases</button></div>';
  $('#sMore').onclick=function(){session()};$('#sBack').onclick=menu;SETS.forEach(function(s,i){if(s.l.every(function(p){return S.srs[key(p)]})&&!Levels.has('talk',s.id))Levels.clear('talk',s.id,{p2:0,'34':1}[s.band]===undefined?2:{p2:0,'34':1}[s.band])});Q.addXP(good*6+10,'speaking');draw();label()}
 $('#speak').scrollIntoView();window.scrollBy(0,-120);
 if(SR&&!micBroken&&S.mic===undefined){box0.innerHTML='<div class="huge">🎤</div><h3>Shall I listen to you speak?</h3><p class="note" style="margin:0 auto">With the microphone on, the page can check what you say. Your browser may send the sound to Google or Apple to turn it into text. Children should ask a grown-up first. This website doesn\'t record or keep it.</p><div class="row"><button class="btn" id="mY">Use the microphone</button><button class="btn ghost" id="mN">No, I\'ll just say it</button></div>';
  $('#mY').onclick=function(){S.mic=1;Q.save();micLabel();next()};$('#mN').onclick=function(){S.mic=0;Q.save();micLabel();next()}}else next()}
function esc(s){return s.replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}

/* ---------- menu ---------- */
function menu(){run++;var d=due().length;$('#speakBox').innerHTML='<h3>Today\'s phrases <span class="zh">今天說中文</span></h3><p class="note" style="margin:0 auto">Listen, repeat, then say it from memory. About five minutes.'+(d?' <b>'+d+(d===1?' phrase is':' phrases are')+' ready to come back.</b>':'')+'</p><div class="row"><button class="btn" id="sGo" style="font-size:20px;padding:12px 26px">🗣️ Start speaking</button></div>';$('#sGo').onclick=function(){session()}}
function draw(){$('#speakSets').innerHTML=sets().map(function(s){var k=s.l.filter(function(p){return box(p)>0}).length;return '<button class="chip" data-s="'+s.id+'" aria-pressed="'+(cur===s.id)+'">'+s.pic+' <span class="zh">'+s.zh+'</span> <small>'+s.en+' · '+k+'/'+s.l.length+'</small></button>'}).join('');
 all('#speakSets .chip').forEach(function(b){b.onclick=function(){cur=cur===b.dataset.s?null:b.dataset.s;draw();var x=$('#speakSets [data-s="'+b.dataset.s+'"]');if(x)x.focus()}});
 var s=SETS.filter(function(x){return x.id===cur})[0];$('#speakList').innerHTML=!s?'':'<div class="panel phr">'+s.l.map(function(p,i){return '<button data-i="'+i+'"><b class="zh">'+p[0]+'</b><i>'+p[1]+'</i><span>'+p[2]+'</span><u>'+(box(p)>0?'⭐'.repeat(Math.min(3,box(p))):'🔊')+'</u></button>'}).join('')+'<div class="row"><button class="btn" id="setGo">🗣️ Practise these</button></div></div>';
 if(s){all('.phr button[data-i]').forEach(function(b){b.onclick=function(){Q.speak(s.l[b.dataset.i][0])}});$('#setGo').onclick=function(){session(s)}}}
function label(){var b=$('#goSpeak');if(b){var d=due().length;b.innerHTML='🗣️ Today\'s speaking'+(S.spoke===today()?' ✓':'')+(d?' · '+d+' to remember':'')}}
function micLabel(){var b=$('#micBtn');b.hidden=!SR;b.textContent='Speaking check with the microphone: '+(S.mic===1?'on':'off');b.setAttribute('aria-pressed',S.mic===1)}
window.Speak={start:function(q){Q=q;S=q.S;S.srs=S.srs||{};
 $('#goPlay').className='btn ghost go';$('#plan').insertAdjacentHTML('afterend','<button class="btn go" id="goSpeak"></button>');$('#goSpeak').onclick=function(){Shell.go('talk');session()};
 $('#micBtn').onclick=function(){S.mic=S.mic===1?0:1;Q.save();micLabel()};micLabel();this.band();
 window.addEventListener('hashchange',function(){if($('#speak').hidden&&run)menu();label()})},
 band:function(){if(!Q)return;cur=null;draw();menu();label()},data:SETS,score:score,mic:micOn,hear:hear};
})();
