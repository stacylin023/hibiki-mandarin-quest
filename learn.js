/* Sentence patterns, dialogues and traditional games for Mandarin Quest.
   Add a pattern to PATTERNS, a conversation to TALKS or a riddle to RIDDLES. */
(function(){
/* A pattern's parts are fixed words [zh, pinyin, punctuation after] or {o:[[zh, pinyin, English], ...]} for a word you can swap. */
var PATTERNS=[
 {id:'this',band:'p2',zh:'這是…',en:'This is…',note:'是 (shì) means "is". Chinese doesn\'t need a word for "a" or "an" here.',
  p:[['這','zhè'],['是','shì'],{o:[['狗','gǒu','a dog'],['貓','māo','a cat'],['書','shū','a book'],['蘋果','píngguǒ','an apple']]}],e:function(a){return 'This is '+a+'.'}},
 {id:'like',band:'p2',zh:'我喜歡…',en:'I like…',note:'Same order as English: who, then "like", then the thing.',
  p:[['我','wǒ'],['喜歡','xǐhuan'],{o:[['貓','māo','cats'],['紅色','hóngsè','red'],['水果','shuǐguǒ','fruit'],['牛奶','niúnǎi','milk']]}],e:function(a){return 'I like '+a+'.'}},
 {id:'have',band:'p2',zh:'我有…隻…',en:'I have… (counting animals)',note:'Animals need the counting word 隻 (zhī) after the number. For "two" of something, say 兩 (liǎng), not 二.',
  p:[['我','wǒ'],['有','yǒu'],{o:[['一隻','yì zhī','one'],['兩隻','liǎng zhī','two'],['三隻','sān zhī','three']]},{o:[['貓','māo','cat'],['狗','gǒu','dog'],['鳥','niǎo','bird']]}],e:function(a,b){return 'I have '+a+' '+b+(a==='one'?'':'s')+'.'}},
 {id:'ma',band:'34',zh:'你喜歡…嗎？',en:'Do you like…?',note:'Add 嗎 (ma) to the end of a sentence to make a yes-or-no question. The other words stay in the same order.',end:'？',
  p:[['你','nǐ'],['喜歡','xǐhuan'],{o:[['狗','gǒu','dogs'],['米飯','mǐfàn','rice'],['藍色','lánsè','blue'],['學校','xuéxiào','school']]},['嗎','ma']],e:function(a){return 'Do you like '+a+'?'}},
 {id:'bu',band:'34',zh:'我不…',en:"I don't…",note:'Put 不 (bù) in front of the action to say "don\'t". The one exception is 有 (have), which uses 沒: 我沒有.',
  p:[['我','wǒ'],['不','bù'],{o:[['喝牛奶','hē niúnǎi','drink milk'],['吃蘋果','chī píngguǒ','eat apples'],['喜歡魚','xǐhuan yú','like fish']]}],e:function(a){return "I don't "+a+'.'}},
 {id:'hen',band:'34',zh:'我的…很…',en:'My … is …',note:'To describe something, use 很 (hěn), not 是. 的 (de) works like the \'s in "Mum\'s".',
  p:[['我的','wǒ de'],{o:[['小狗','xiǎogǒu','puppy'],['姐姐','jiějie','older sister'],['老師','lǎoshī','teacher']]},['很','hěn'],{o:[['可愛','kě\'ài','cute'],['高','gāo','tall'],['開心','kāixīn','happy']]}],e:function(a,b){return 'My '+a+' is '+b+'.'}},
 {id:'where',band:'34',zh:'…在哪裡？',en:'Where is…?',note:'The question word goes at the end, right where the answer would go: 老師在學校 (The teacher is at school).',end:'？',
  p:[{o:[['老師','lǎoshī','the teacher'],['廁所','cèsuǒ','the toilet'],['我的書','wǒ de shū','my book']]},['在','zài'],['哪裡','nǎlǐ']],e:function(a){return 'Where is '+a+'?'}},
 {id:'want',band:'56',zh:'我想…',en:'I want to…',note:'想 (xiǎng) goes before an action to say what you would like to do.',
  p:[['我','wǒ'],['想','xiǎng'],{o:[['吃麵','chī miàn','eat noodles'],['喝水','hē shuǐ','drink water'],['看書','kàn shū','read a book'],['回家','huí jiā','go home']]}],e:function(a){return 'I want to '+a+'.'}},
 {id:'when',band:'56',zh:'時間 + 我要…',en:"When + I'm going to…",note:'Time words go near the front, never at the end. 今天我要… and 我今天要… are both correct.',alt:[1,0,2,3],
  p:[{o:[['今天','jīntiān','Today'],['明天','míngtiān','Tomorrow'],['週末','zhōumò','On the weekend']]},['我','wǒ'],['要','yào'],{o:[['去學校','qù xuéxiào','go to school'],['踢足球','tī zúqiú','play soccer'],['寫功課','xiě gōngkè','do homework']]}],e:function(a,b){return a+" I'm going to "+b+'.'}},
 {id:'because',band:'56',zh:'因為…，所以…',en:'Because…, so…',note:'English uses "because" or "so". Chinese often uses both: 因為 (because) and 所以 (so).',
  p:[['因為','yīnwèi'],{o:[['下雨了','xià yǔ le',"it's raining"],['今天很熱','jīntiān hěn rè',"it's very hot today"]],after:'，'},['所以','suǒyǐ'],['我','wǒ'],{o:[['在家','zài jiā',"I'm at home"],['想喝水','xiǎng hē shuǐ','I want to drink water'],['不去公園','bú qù gōngyuán',"I'm not going to the park"]]}],e:function(a,b){return 'Because '+a+', '+b+'.'}}
];
/* Dialogue lines: b = buddy, y = [right reply, then two wrong ones]. Each line is [zh, pinyin, English, picture]. */
var TALKS=[
 {id:'meet',band:'p2',pic:'👋',zh:'認識朋友',en:'Making a friend',l:[
  {b:['你好！','nǐ hǎo','Hello!']},{y:[['你好！','nǐ hǎo','Hello!'],['再見！','zàijiàn','Goodbye!'],['謝謝！','xièxie','Thank you!']]},
  {b:['你叫什麼名字？','nǐ jiào shénme míngzi',"What's your name?"]},{y:[['我叫小明。','wǒ jiào Xiǎomíng','My name is Xiaoming.'],['對不起。','duìbuqǐ','Sorry.'],['我喜歡紅色。','wǒ xǐhuan hóngsè','I like red.']]},
  {b:['你喜歡貓嗎？','nǐ xǐhuan māo ma','Do you like cats?']},{y:[['我喜歡！','wǒ xǐhuan','I do!'],['五！','wǔ','Five!'],['早安！',"zǎo'ān",'Good morning!']]},
  {b:['再見！','zàijiàn','Goodbye!']},{y:[['再見！','zàijiàn','Goodbye!'],['你好！','nǐ hǎo','Hello!'],['老師好！','lǎoshī hǎo','Hello, teacher!']]}]},
 {id:'park',band:'p2',pic:'🌳',zh:'在公園',en:'At the park',l:[
  {b:['你看！那是什麼？','nǐ kàn! nà shì shénme',"Look! What's that?",'🐟']},{y:[['那是魚。','nà shì yú',"That's a fish."],['那是鳥。','nà shì niǎo',"That's a bird."],['那是馬。','nà shì mǎ',"That's a horse."]]},
  {b:['有幾隻狗？','yǒu jǐ zhī gǒu','How many dogs are there?','🐶🐶🐶']},{y:[['三隻。','sān zhī','Three.'],['一隻。','yì zhī','One.'],['八隻。','bā zhī','Eight.']]},
  {b:['球是什麼顏色？','qiú shì shénme yánsè','What colour is the ball?','🔵']},{y:[['藍色。','lánsè','Blue.'],['紅色。','hóngsè','Red.'],['綠色。','lǜsè','Green.']]}]},
 {id:'market',band:'34',pic:'🏮',zh:'逛夜市',en:'At the night market',l:[
  {b:['你好！你要吃什麼？','nǐ hǎo! nǐ yào chī shénme','Hello! What would you like to eat?']},{y:[['我要一碗麵。','wǒ yào yì wǎn miàn',"I'd like a bowl of noodles."],['我叫小明。','wǒ jiào Xiǎomíng','My name is Xiaoming.'],['我有一隻貓。','wǒ yǒu yì zhī māo','I have a cat.']]},
  {b:['你要喝什麼？','nǐ yào hē shénme','What would you like to drink?']},{y:[['我要喝水，謝謝。','wǒ yào hē shuǐ, xièxie','Water, thank you.'],['我要去學校。','wǒ yào qù xuéxiào',"I'm going to school."],['我的姐姐很高。','wǒ de jiějie hěn gāo','My older sister is tall.']]},
  {b:['一共五十塊。','yígòng wǔshí kuài',"That's fifty dollars altogether."]},{y:[['好，給你。','hǎo, gěi nǐ','Okay, here you are.'],['早安！',"zǎo'ān",'Good morning!'],['我不喜歡魚。','wǒ bù xǐhuan yú',"I don't like fish."]]},
  {b:['謝謝！','xièxie','Thank you!']},{y:[['不客氣！','bú kèqi',"You're welcome!"],['對不起！','duìbuqǐ','Sorry!'],['你好！','nǐ hǎo','Hello!']]}]},
 {id:'family',band:'34',pic:'👨‍👩‍👧',zh:'我的家人',en:'My family',l:[
  {b:['這是誰？','zhè shì shéi',"Who's this?",'👩']},{y:[['這是我媽媽。','zhè shì wǒ māma','This is my mum.'],['這是我爸爸。','zhè shì wǒ bàba','This is my dad.'],['這是我弟弟。','zhè shì wǒ dìdi','This is my younger brother.']]},
  {b:['你有哥哥嗎？','nǐ yǒu gēge ma','Do you have an older brother?']},{y:[['沒有，我有一個妹妹。','méiyǒu, wǒ yǒu yí ge mèimei','No, I have a younger sister.'],['有，我有一本書。','yǒu, wǒ yǒu yì běn shū','Yes, I have a book.'],['我不喝牛奶。','wǒ bù hē niúnǎi',"I don't drink milk."]]},
  {b:['她幾歲？','tā jǐ suì','How old is she?']},{y:[['她六歲。','tā liù suì','She is six.'],['她很可愛。',"tā hěn kě'ài",'She is cute.'],['她喜歡貓。','tā xǐhuan māo','She likes cats.']]}]},
 {id:'lost',band:'56',pic:'🎒',zh:'書不見了',en:'My book is missing',l:[
  {b:['你怎麼了？','nǐ zěnme le',"What's wrong?"]},{y:[['我找不到我的書。','wǒ zhǎo bú dào wǒ de shū',"I can't find my book."],['我是澳洲人。','wǒ shì Àozhōu rén',"I'm Australian."],['好，給你。','hǎo, gěi nǐ','Okay, here you are.']]},
  {b:['是這本嗎？','shì zhè běn ma','Is it this one?','📘']},{y:[['不是，我的書是紅色的。','bú shì, wǒ de shū shì hóngsè de','No, my book is red.'],['沒有，我有兩隻狗。','méiyǒu, wǒ yǒu liǎng zhī gǒu','No, I have two dogs.'],['是，今天很熱。','shì, jīntiān hěn rè',"Yes, it's very hot today."]]},
  {b:['你看，在桌子下面！','nǐ kàn, zài zhuōzi xiàmian',"Look, it's under the table!",'📕']},{y:[['太好了，謝謝你！','tài hǎo le, xièxie nǐ','Great, thank you!'],['對不起，我不會。','duìbuqǐ, wǒ bú huì',"Sorry, I can't do it."],['你叫什麼名字？','nǐ jiào shénme míngzi',"What's your name?"]]}]},
 {id:'weekend',band:'56',pic:'⚽',zh:'週末做什麼',en:'Weekend plans',l:[
  {b:['你週末想做什麼？','nǐ zhōumò xiǎng zuò shénme','What do you want to do on the weekend?']},{y:[['我想去公園踢足球。','wǒ xiǎng qù gōngyuán tī zúqiú','I want to go to the park and play soccer.'],['我昨天吃了麵。','wǒ zuótiān chī le miàn','I ate noodles yesterday.'],['我的老師很高。','wǒ de lǎoshī hěn gāo','My teacher is tall.']]},
  {b:['可是下雨了，怎麼辦？','kěshì xià yǔ le, zěnme bàn',"But it's raining. What shall we do?",'🌧️']},{y:[['那我們在家看書吧。','nà wǒmen zài jiā kàn shū ba',"Then let's stay home and read."],['因為我很開心。','yīnwèi wǒ hěn kāixīn',"Because I'm happy."],['廁所在哪裡？','cèsuǒ zài nǎlǐ','Where is the toilet?']]},
  {b:['好主意！幾點見？','hǎo zhǔyì! jǐ diǎn jiàn','Good idea! What time shall we meet?']},{y:[['兩點見！','liǎng diǎn jiàn','See you at two!'],['兩個人。','liǎng ge rén','Two people.'],['我兩歲。','wǒ liǎng suì',"I'm two years old."]]}]}
];
var RIDDLES=[
 ['牠喜歡吃魚，會說「喵」。','tā xǐhuan chī yú, huì shuō "miāo"','It likes eating fish and says "meow".','貓'],
 ['牠住在水裡，不會走路。','tā zhù zài shuǐ lǐ, bú huì zǒulù',"It lives in water and can't walk.",'魚'],
 ['牠會飛，也會唱歌。','tā huì fēi, yě huì chànggē','It can fly, and it can sing too.','鳥'],
 ['牠跳得很高，住在澳洲。','tā tiào de hěn gāo, zhù zài Àozhōu','It jumps very high and lives in Australia.','袋鼠'],
 ['牠很愛睡覺，住在樹上。','tā hěn ài shuìjiào, zhù zài shù shàng','It loves sleeping and lives in trees.','無尾熊'],
 ['紅紅的，圓圓的，很好吃。','hónghóng de, yuányuán de, hěn hǎochī','Red, round and yummy.','蘋果'],
 ['白白的，可以喝。','báibái de, kěyǐ hē','It is white and you can drink it.','牛奶'],
 ['它不會說話，可是有很多故事。','tā bú huì shuōhuà, kěshì yǒu hěn duō gùshi',"It can't talk, but it has many stories.",'書'],
 ['寫字的時候要用它。','xiě zì de shíhou yào yòng tā','You use it when you write.','筆'],
 ['很多老師跟學生在這裡。','hěn duō lǎoshī gēn xuéshēng zài zhèlǐ','Many teachers and students are here.','學校']
];
var NAMES={hibiki:'Hibiki',lupin:'Lupin',mugi:'Mugi',asher:'Asher'};
var Q,S,run=0;
function $(q,r){return (r||document).querySelector(q)}
function all(q,r){return [].slice.call((r||document).querySelectorAll(q))}
function sh(a){return Q.shuffle(a.slice())}
function rivals(){return Object.keys(NAMES).filter(function(i){return i!==S.buddy})}
// redraw, keeping keyboard focus inside the box
function put(el,h){var had=el.contains(document.activeElement);el.innerHTML=h;if(had){var f=$('.opt,.tile,.btn',el);if(f)f.focus({preventScroll:true})}}
function forBand(list){var l=list.filter(function(x){return S.band==='all'||x.band===S.band});return l.length?l:list} // a year with none of its own yet shows them all
function done(k,id){return S[k]&&S[k][id]}
function mark(k,id){(S[k]||(S[k]={}))[id]=1;Q.save()}
function chips(box,list,cur,k,cb){box.innerHTML=forBand(list).map(function(x){return '<button class="chip" data-id="'+x.id+'" aria-pressed="'+(x===cur)+'">'+(x.pic?x.pic+' ':'')+'<span class="zh">'+x.zh+'</span> <small>'+x.en+(done(k,x.id)?' ✓':'')+'</small></button>'}).join('');
 all('.chip',box).forEach(function(b){b.onclick=function(){cb(list.filter(function(x){return x.id===b.dataset.id})[0]);var n=$('[data-id="'+b.dataset.id+'"]',box);if(n)n.focus()}})}

/* ---------- sentences ---------- */
var pat,sel;
function make(P,s){var n=0,parts=P.p.map(function(x){if(!x.o)return{zh:x[0],py:x[1],after:''};var o=x.o[s[n]];n++;return{zh:o[0],py:o[1],en:o[2],slot:n,after:x.after||''}});
 return{parts:parts,zh:parts.map(function(x){return x.zh+x.after}).join('')+(P.end||'。'),en:P.e.apply(null,parts.filter(function(x){return x.slot}).map(function(x){return x.en}))}}
function slots(P){return P.p.filter(function(x){return x.o})}
function openPat(P){pat=P;sel=slots(P).map(function(){return 0});chips($('#patPick'),PATTERNS,P,'pat',openPat);
 $('#patBox').innerHTML='<h3><span class="zh">'+P.zh+'</span> '+P.en+'</h3><p class="note">'+P.note+'</p><div id="swap"></div><h4>Now build it yourself</h4><div id="build"></div>';swap();build(0,0)}
function swap(){var m=make(pat,sel);
 $('#swap').innerHTML='<div class="sline">'+m.parts.map(function(x){return '<span class="word'+(x.slot?' slot':'')+'"><i>'+x.py+'</i><b>'+x.zh+x.after+'</b></span>'}).join('')+'<button class="btn" id="patHear">🔊 Hear it</button></div><p class="en" aria-live="polite">'+m.en+'</p><p class="hint">Swap the words in the dotted boxes:</p>'+slots(pat).map(function(x,i){return '<div class="swap">'+x.o.map(function(o,j){return '<button class="chip" data-i="'+i+'" data-j="'+j+'" aria-pressed="'+(sel[i]===j)+'"><span class="zh">'+o[0]+'</span> '+o[2]+'</button>'}).join('')+'</div>'}).join('');
 $('#patHear').onclick=function(){Q.speak(m.zh)};
 all('#swap .chip').forEach(function(b){b.onclick=function(){sel[b.dataset.i]=+b.dataset.j;swap();Q.speak(make(pat,sel).zh);$('#swap [data-i="'+b.dataset.i+'"][data-j="'+b.dataset.j+'"]').focus()}})}
function build(n,score,last){var P=pat,el=$('#build');
 if(n>=3){mark('pat',P.id);chips($('#patPick'),PATTERNS,P,'pat',openPat);put(el,'<p class="q">You built '+score+' of 3 on the first try! '+'⭐'.repeat(score)+'</p><div class="row"><button class="btn" id="bAgain">Build 3 more</button></div>');$('#bAgain').onclick=function(){build(0,0)};Levels.v=P.id;Q.addXP(5+score*5,'sentences');return}
 var s,m,g=0;do{s=slots(P).map(function(x){return Math.floor(Math.random()*x.o.length)});m=make(P,s)}while(m.zh===last&&g++<9);
 var sl=slots(P),k=sl.length-1,ex=sl[k].o[(s[k]+1)%sl[k].o.length]; // one extra tile that doesn't belong
 var T=sh(m.parts.map(function(x){return[x.zh,x.py]}).concat([[ex[0],ex[1]]])),use=[],tries=0;
 var words=m.parts.map(function(x){return x.zh}),ok=[words.join('|')];if(P.alt)ok.push(P.alt.map(function(i){return words[i]}).join('|'));
 function tile(i){return '<button class="tile" data-t="'+i+'"><small>'+T[i][1]+'</small>'+T[i][0]+'</button>'}
 function draw(msg){put(el,'<p class="hint">Sentence '+(n+1)+' of 3 · one tile doesn\'t belong</p><p class="q">'+(Lang.zh?'<button class="btn" id="bHear">🔊 聽一聽，排出句子</button>':m.en)+'</p><div class="tiles tray">'+use.map(tile).join('')+'</div><div class="tiles">'+T.map(function(_,i){return use.indexOf(i)<0?tile(i):''}).join('')+'</div><div class="row"><button class="btn" id="bCheck"'+(use.length?'':' disabled')+'>Check</button></div><p class="fb" aria-live="polite">'+(msg||'')+'</p>');
  all('.tile',el).forEach(function(b){b.onclick=function(){var i=+b.dataset.t,at=use.indexOf(i);if(at<0){use.push(i);Q.speak(T[i][0])}else use.splice(at,1);draw()}});
  if(Lang.zh)$('#bHear').onclick=function(){Q.speak(m.zh)};
  $('#bCheck').onclick=function(){if(ok.indexOf(use.map(function(i){return T[i][0]}).join('|'))>-1){Q.speak(m.zh);
    put(el,'<p class="q">✅ <span class="zh">'+m.zh+'</span></p><p>'+m.en+'</p><div class="row"><button class="btn" id="bNext">Next ▶</button></div>');$('#bNext').onclick=function(){build(n+1,score+(tries?0:1),m.zh)}}
   else{tries++;draw(tries<2?'Not quite. Tap a tile to take it back and try again.':'Hint: it starts with <span class="zh">'+words.slice(0,2).join('')+'</span>')}}}
 draw()}

/* ---------- dialogues ---------- */
var talk,playT;
function openTalk(t){talk=t;clearTimeout(playT);chips($('#talkPick'),TALKS,t,'talks',openTalk);talkStep(0,0,true)}
function bubble(l,me,i){return '<div class="msg'+(me?' me':'')+'">'+(me?'':Pets.mini())+'<button class="bub" data-l="'+i+'" aria-label="Hear '+l[0]+'">'+(l[3]?'<span style="font-size:30px">'+l[3]+'</span>':'')+'<b>'+l[0]+'</b><span class="py">'+l[1]+'</span><span class="en2">'+l[2]+'</span></button></div>'}
function react(m){var a=all('#talkBox .msg:not(.me)').pop();if(a)$('svg',a).outerHTML=Pets.mini(null,false,m)}
function lineOf(i){var x=talk.l[i];return x.b||x.y[0]}
function talkStep(i,score,quiet){var el=$('#talkBox'),t=talk,L=t.l,end=i>=L.length;
 if(!end&&L[i].b)i++; // show the buddy's line together with the reply it needs
 var h='<h3>'+t.pic+' <span class="zh">'+t.zh+'</span> '+t.en+'</h3><p class="hint">You\'re talking with '+NAMES[S.buddy]+'. Tap any speech bubble to hear it again.</p><div class="chat">';
 for(var k=0;k<i;k++)h+=bubble(lineOf(k),!L[k].b,k);
 h+='</div>';
 if(end){mark('talks',t.id);chips($('#talkPick'),TALKS,t,'talks',openTalk);
  h+='<p class="q">You finished the chat! '+score+' of '+L.length/2+' right on the first try.</p><p>Now play it and say the coloured lines out loud.</p><div class="row"><button class="btn" id="tPlay">🔊 Play the whole chat</button><button class="btn ghost" id="tAgain">Start again</button></div>'}
 else h+='<p class="hint" style="text-align:right">What do you say?</p><div class="replies">'+sh(L[i].y.map(function(r,j){return '<button class="opt" data-r="'+j+'">'+r[0]+'<small class="py">'+r[1]+'</small></button>'})).join('')+'</div>';
 put(el,h+'<p class="fb" id="tFb" aria-live="polite"></p>');
 all('.bub',el).forEach(function(b){b.onclick=function(){Q.speak(lineOf(+b.dataset.l)[0])}});
 if(end){Levels.v=t.id;Q.addXP(score*5+5,'dialogue');$('#tAgain').onclick=function(){openTalk(t)};$('#tPlay').onclick=function(){clearTimeout(playT);var n=0;(function go(){if(talk!==t||n>=L.length)return;var s=lineOf(n);all('.bub',el).forEach(function(b){b.style.outline=+b.dataset.l===n?'3px solid var(--gold)':''});Q.speak(s[0]);n++;playT=setTimeout(go,1300+s[0].length*330)})()};return}
 if(!quiet)Q.speak(lineOf(i-1)[0]);
 var miss=0,lock=false;all('.opt',el).forEach(function(b){b.onclick=function(){if(lock)return;var r=L[i].y[b.dataset.r];
  if(b.dataset.r==='0'){lock=true;b.classList.add('good');react('happy');Q.speak(r[0]);$('#tFb').textContent='Yes! "'+r[2]+'" Say it out loud too.';setTimeout(function(){if(talk===t&&el.contains(b))talkStep(i+1,score+(miss?0:1))},1500+r[0].length*200)}
  else{miss=1;react('hurt');b.classList.add('bad');b.disabled=true;$('#tFb').textContent='That one means "'+r[2]+'" Try another reply.'}}})}

/* ---------- traditional games ---------- */
var GAMES=[
 {id:'boat',ic:'🐉',zh:'賽龍舟',py:'sài lóngzhōu',en:'Dragon boat race',how:'Race the other three pets. Each right answer is one big paddle stroke.',about:'Dragon boats race at the Dragon Boat Festival 端午節 (Duānwǔjié), in the fifth month of the lunar calendar.',f:boat},
 {id:'rps',ic:'✌️',zh:'剪刀石頭布',py:'jiǎndāo shítou bù',en:'Scissors, rock, paper',how:'Answer right to earn a throw. First to 3 wins. Lose all three hearts and your rival takes the match.',about:'In Taiwan the order is scissors, rock, paper: 剪刀、石頭、布!',f:rps},
 {id:'ring',ic:'⭕',zh:'套圈圈',py:'tào quānquān',en:'Ring toss',how:'Wait until the ring is above the right word, then toss. Land all 6 words before you run out of hearts.',about:'A favourite stall at Taiwan\'s night markets 夜市 (yèshì).',f:ring},
 {id:'kick',ic:'🪶',zh:'踢毽子',py:'tī jiànzi',en:'Shuttlecock kick',how:'Pick the meaning before the shuttlecock lands. It falls faster each time. Three drops and it\'s over.',about:'Players keep a feathered shuttlecock in the air using only their feet.',f:kick},
 {id:'lamp',ic:'🏮',zh:'猜燈謎',py:'cāi dēngmí',en:'Lantern riddles',how:'Choose a lantern, solve its riddle and light it up. Light all five.',about:'Riddles hang on lanterns at the Lantern Festival 元宵節 (Yuánxiāojié), the end of Lunar New Year.',f:lamp}
],gm=GAMES[0];
function words(){var id=$('#festUnit').value,us=Q.UNITS.filter(function(u){return id==='mix'?(S.band==='all'||u.band===S.band):u.id===id}),o=[];us.forEach(function(u){u.words.forEach(function(w){o.push({zh:w.zh,py:w.py,en:w.en,pic:w.pic,u:u.id})})});return o}
var lastW;
function ask(n){var ws=words(),w;do{w=ws[Math.floor(Math.random()*ws.length)]}while(w.zh===lastW);lastW=w.zh;return{w:w,o:sh([w].concat(sh(ws.filter(function(x){return x.zh!==w.zh})).slice(0,n-1)))}}
function xpDone(n,t){Q.addXP(n,t)}
function openGame(g){gm=g;run++;
 $('#festPick').innerHTML=GAMES.map(function(x){return '<button class="chip" data-g="'+x.id+'" aria-pressed="'+(x===g)+'">'+x.ic+' <span class="zh">'+x.zh+'</span> <small>'+x.en+'</small></button>'}).join('');
 all('#festPick .chip').forEach(function(b){b.onclick=function(){openGame(GAMES.filter(function(x){return x.id===b.dataset.g})[0]);$('#festPick [data-g="'+b.dataset.g+'"]').focus()}});
 $('#festUnitBox').hidden=g.id==='lamp';
 var best=S.best&&S.best[g.id];
 $('#festStage').innerHTML='<div class="huge">'+g.ic+'</div><h3><span class="zh">'+g.zh+'</span> '+g.en+'</h3><p class="big2" style="font-size:22px">'+g.py+'</p><p class="note" style="margin:0 auto 8px">'+g.how+'</p><p class="note" style="margin:0 auto;color:var(--muted)">'+g.about+'</p>'+(best?'<p class="en">Best so far: '+best+'</p>':'')+'<div class="row"><button class="btn" id="fGo">Start 開始</button></div>';
 $('#fGo').onclick=function(){Q.speak(g.zh);run++;g.f(run)}}
function over(h,xp,why){run++;put($('#festStage'),h+'<div class="row"><button class="btn" id="fRe">Play again</button></div>');$('#fRe').onclick=function(){run++;gm.f(run)};if(xp)xpDone(xp,why)}
function opts(o,f){return '<div class="opts">'+o.map(function(x,i){return '<button class="opt'+(f?'':' zhopt')+'" data-i="'+i+'">'+(f?f(x):x.zh)+'</button>'}).join('')+'</div>'}
function best(id,v,low){S.best=S.best||{};if(!S.best[id]||(low?v<S.best[id]:v>S.best[id])){S.best[id]=v;Q.save();return true}}

function setH(st,n){var h=$('.hearts',st);if(h)h.outerHTML=Pets.hearts(n)}
function outOf(extra,xp,why){over('<div class="podium">'+Pets.mini()+'</div><h3>Out of hearts this time!</h3><p>'+extra+'</p>',xp,why)}
function left(n){return 'Not that one. '+n+(n===1?' heart':' hearts')+' left. Try again!'}
function hull(col){return '<svg class="hull" viewBox="0 0 104 44" aria-hidden="true"><path d="M8 14Q50 24 80 16L90 4Q102 2 102 12L94 16Q88 34 70 34H26Q8 32 8 14Z" fill="'+col+'" stroke="#00000055" stroke-width="2"/><path d="M8 14L2 4L14 10ZM88 5L84 -1L92 2Z" fill="#ffcf40"/><circle cx="93" cy="8" r="2.4" fill="#fff"/><path d="M22 25H70" stroke="#ffcf40" stroke-width="3" stroke-dasharray="7 5"/><path d="M34 22L26 42M52 23L44 43M68 22L60 42" stroke="#6b4424" stroke-width="3" stroke-linecap="round"/></svg>'}
function boat(me){var st=$('#festStage'),ids=[S.buddy].concat(sh(rivals())),pos=[0,0,0,0],col=['#d23b34','#2f6fc4','#2f9460','#8b5bd0'],spd=sh([.3,.36,.42]).map(function(v){return v*(1+.03*(Levels.of('boat')-1))}),right=0,lock=false,END=12,hp=3;
 st.innerHTML=Pets.hearts(3)+'<div class="river" role="img" aria-label="Dragon boat race">'+ids.map(function(id,i){return '<div class="lane'+(i?'':' you')+'"><div class="boat">'+Pets.mini(id,i>0)+hull(col[i])+'</div></div>'}).join('')+'<div class="finish"></div></div><div id="rq"></div><p class="fb" id="rf" aria-live="polite"></p>';
 var B=all('.boat',st);
 function move(){B.forEach(function(b,i){b.style.left='calc((100% - 108px)*'+Math.min(1,pos[i]/END)+')'})}
 function check(){if(run!==me)return true;var w=[0,1,2,3].filter(function(i){return pos[i]>=END});if(!w.length)return false;
  var place=1+[1,2,3].filter(function(i){return pos[i]>pos[0]}).length,pr=['🥇 You won the race!','🥈 Second place!','🥉 Third place!','Fourth place. Paddle faster next time!'][place-1];
  var t=run;run++;setTimeout(function(){if(run===t+1)over('<div class="podium">'+Pets.mini(ids[w.sort(function(a,b){return pos[b]-pos[a]})[0]])+'</div><h3>'+pr+'</h3><p>You got '+right+' words right.</p>',right*2+[15,8,5,3][place-1],'dragon boat')},900);return true}
 var iv=setInterval(function(){if(run!==me)return clearInterval(iv);if(document.hidden)return;[1,2,3].forEach(function(i){pos[i]+=spd[i-1]*(.5+Math.random())});move();check()},1000);
 function q(){if(run!==me)return;lock=false;var k=ask(4);put($('#rq'),'<p class="q">'+k.w.pic+' '+k.w.en+'</p>'+opts(k.o));
  all('#rq .opt').forEach(function(b){b.onclick=function(){if(lock||run!==me)return;lock=true;var ok=k.o[b.dataset.i]===k.w;
   if(!ok){hp--;setH(st,hp);b.classList.add('bad');b.disabled=true;Pets.cheer(hp?'no':'out');face('hurt');if(hp){$('#rf').textContent=left(hp);lock=false;return}
    run++;var t=run;$('#rf').innerHTML='It was <span class="zh">'+k.w.zh+'</span> '+k.w.py;setTimeout(function(){if(run===t)outOf('You got '+right+' words right.',right*2+2,'dragon boat')},2000);return}
   Pets.cheer('yes');face('happy');all('#rq .opt').forEach(function(x){if(k.o[x.dataset.i]===k.w)x.classList.add('good')});
   right++;Q.correct(k.w.u);pos[0]+=1.2;move();$('#rf').innerHTML='<span class="zh">加油！</span> '+k.w.py;
   Q.speak(k.w.zh);if(!check())setTimeout(q,550)}})}
 var fT;function face(m){$('svg',B[0]).outerHTML=Pets.mini(null,false,m);clearTimeout(fT);fT=setTimeout(function(){if(run===me)$('svg',B[0]).outerHTML=Pets.mini()},1300)}
 q()}

function rps(me){var st=$('#festStage'),foe=sh(rivals())[0],a=0,b=0,hp=3,H=[['✌️','剪刀','jiǎndāo','scissors'],['✊','石頭','shítou','rock'],['🖐️','布','bù','paper']];
 function top(x,y){return Pets.hearts(hp)+'<div class="duel"><div>'+Pets.mini()+NAMES[S.buddy]+' '+a+'<div class="hand">'+(x||'')+'</div></div><div>'+Pets.mini(foe,true)+NAMES[foe]+' '+b+'<div class="hand">'+(y||'')+'</div></div></div>'}
 function fin(){return a>2||b>2}
 function end(){if(!hp)return outOf(NAMES[foe]+' wins this match.',4+a*2,'scissors, rock, paper');over(top()+'<h3>'+(a>2?'🏆 You beat '+NAMES[foe]+'!':NAMES[foe]+' won this time. Play again!')+'</h3>',a>2?20:6+a*2,'scissors, rock, paper')}
 function next(d){setTimeout(function(){if(run!==me)return;fin()?end():q()},d)}
 function q(){var k=ask(4),lock=false;put(st,top()+'<p class="q">'+k.w.pic+' '+k.w.en+'</p>'+opts(k.o)+'<p class="fb" aria-live="polite"></p>');
  all('.opt',st).forEach(function(z){z.onclick=function(){if(lock)return;lock=true;var ok=k.o[z.dataset.i]===k.w;if(!ok){hp--;setH(st,hp);z.classList.add('bad');z.disabled=true;Pets.cheer(hp?'no':'out');if(hp){$('.fb',st).textContent=left(hp);lock=false;return}}all('.opt',st).forEach(function(x){if(k.o[x.dataset.i]===k.w)x.classList.add('good')});Q.speak(k.w.zh);
   if(ok){Q.correct(k.w.u);Pets.cheer('yes');setTimeout(function(){if(run===me)thr()},900)}else{b=3;$('.fb',st).innerHTML='It was <span class="zh">'+k.w.zh+'</span> '+k.w.py+'.';next(2200)}}})}
 function thr(){put(st,top()+'<p class="q">Choose your throw!</p><div class="opts">'+H.map(function(h,i){return '<button class="opt" data-i="'+i+'">'+h[0]+' <span class="zh">'+h[1]+'</span><br><small>'+h[2]+' · '+h[3]+'</small></button>'}).join('')+'</div>');
  all('.opt',st).forEach(function(z){z.onclick=function(){var x=+z.dataset.i,y=Math.floor(Math.random()*3),r=(x-y+3)%3;Q.speak('剪刀石頭布');if(r===1)a++;if(r===2)b++;
   put(st,top(H[x][0],H[y][0])+'<p class="q" aria-live="polite">'+(r===1?'You win this one! <span class="zh">我贏了</span> wǒ yíng le':r===2?NAMES[foe]+' wins this one.':'A tie! <span class="zh">平手</span> píngshǒu. Go again.')+'</p>');setTimeout(function(){if(run!==me)return;fin()?end():r?q():thr()},2200)}})}
 q()}

function ring(me){var st=$('#festStage'),n=0,hit=0,hp=3;
 function q(again){if(run!==me)return;if(!hp)return outOf('You landed '+hit+' of 6 words.',hit*5+2,'ring toss');if(!again&&n>=6){var nb=best('ring',hit+' of 6');return over('<div class="podium">'+Pets.mini(null,false,'happy')+'</div><h3>'+hit+' of 6 words landed!</h3>',hit*5+2,'ring toss')}
  if(!again)n++;var k=again||ask(4),t0=performance.now()-Math.random()*2000,x=50,go=true;
  put(st,Pets.hearts(hp)+'<p class="hint">Word '+n+' of 6 · landed '+hit+'</p><p class="q">'+k.w.pic+' '+k.w.en+'</p><div class="booth">'+k.o.map(function(o,i){return '<div class="peg" style="left:'+(1+i*25)+'%">'+o.zh+'</div>'}).join('')+'<div class="ring"></div></div><div class="row"><button class="btn" id="toss" style="font-size:20px;padding:12px 28px">Toss <span class="zh">丟！</span></button></div><p class="fb" aria-live="polite"></p>');
  var R=$('.ring',st);$('#toss').focus({preventScroll:true});
  (function step(t){if(run!==me||!go)return;x=50+43*Math.sin((t-t0)/(1500-n*70-25*(Levels.of('ring')-1)));R.style.left=x+'%';requestAnimationFrame(step)})(performance.now());
  $('#toss').onclick=function(){if(!go)return;go=false;var i=Math.max(0,Math.min(3,Math.floor(x/25))),ok=k.o[i]===k.w;R.classList.add('fall');R.style.left=(12.5+i*25)+'%';R.style.top='116px';
   if(ok){hit++;Q.correct(k.w.u);all('.peg',st)[i].classList.add('hit')}else{hp--;setH(st,hp)}Pets.cheer(ok?'yes':hp?'no':'out');Q.speak(k.w.zh);
   $('.fb',st).innerHTML=(ok?'⭕ Got it! ':'That was <span class="zh">'+k.o[i].zh+'</span> ('+k.o[i].en+'). You needed ')+'<span class="zh">'+k.w.zh+'</span> '+k.w.py;setTimeout(function(){q(ok?null:k)},ok?1500:2600)}}
 q()}

var JZ='<svg class="jz" viewBox="0 0 46 64" aria-hidden="true"><path d="M23 48Q2 20 10 2Q20 14 23 48Q26 14 36 2Q44 20 23 48Z" fill="#e8473c"/><path d="M23 48Q17 18 23 0Q29 18 23 48Z" fill="#ffcf40"/><ellipse cx="23" cy="52" rx="11" ry="5" fill="#8d949c"/><ellipse cx="23" cy="56" rx="11" ry="5" fill="#5d636b"/></svg>';
function kick(me){var st=$('#festStage'),n=0,life=3;
 function q(){if(run!==me)return;if(life<1){var rec=n&&best('kick',n);return over('<div class="podium">'+Pets.mini(null,false,rec?'happy':'')+'</div><h3>'+n+(n===1?' kick':' kicks')+' in a game'+(rec?'. A new record!':'!')+'</h3>',n*2+2,'shuttlecock')}
  var k=ask(3),T=Math.max(3000,8000-n*300-100*(Levels.of('kick')-1)),el=0,last=performance.now(),go=true;
  put(st,Pets.hearts(life)+'<p class="hint">Kicks '+n+'</p><div class="sky">'+Pets.mini()+JZ+'</div><p class="q"><span class="zh">'+k.w.zh+'</span></p>'+opts(k.o,function(x){return x.pic+' '+x.en})+'<p class="fb" aria-live="polite"></p>');
  Q.speak(k.w.zh);var J=$('.jz',st);
  function face(m){$('.sky>svg',st).outerHTML=Pets.mini(null,false,m)}
  function drop(b){go=false;life--;setH(st,life);Pets.cheer(life?'no':'out');face('hurt');if(b)b.classList.add('bad');J.style.top='166px';all('.opt',st).forEach(function(x){if(k.o[x.dataset.i]===k.w)x.classList.add('good')});$('.fb',st).innerHTML='<span class="zh">'+k.w.zh+'</span> '+k.w.py+' means '+k.w.en;setTimeout(q,2300)}
  (function step(t){if(run!==me||!go)return;if(!document.hidden)el+=Math.min(100,Math.max(0,t-last));last=t;J.style.top=Math.min(1,el/T)*140+'px';if(el>=T)return drop();requestAnimationFrame(step)})(last);
  all('.opt',st).forEach(function(b){b.onclick=function(){if(!go)return;if(k.o[b.dataset.i]!==k.w)return drop(b);go=false;n++;Q.correct(k.w.u);Pets.cheer('yes');face('happy');b.classList.add('good');J.style.transition='top .5s ease-out';J.style.top='-10px';$('.fb',st).textContent=k.w.py+' ✓';setTimeout(q,800)}})}
 q()}

function lampSvg(on){return '<svg viewBox="0 0 74 96" aria-hidden="true"><path d="M37 0V12M37 78V94M31 80V92M43 80V92" stroke="#ffcf40" stroke-width="3"/><ellipse cx="37" cy="45" rx="34" ry="30" fill="'+(on?'#ff6b45':'#8b3a3f')+'"/><path d="M37 15V75M20 19Q6 45 20 71M54 19Q68 45 54 71" fill="none" stroke="'+(on?'#ffc46b':'#a9565a')+'" stroke-width="2.5"/><rect x="22" y="10" width="30" height="8" rx="3" fill="#ffcf40"/><rect x="22" y="72" width="30" height="8" rx="3" fill="#ffcf40"/><text x="37" y="54" text-anchor="middle" font-size="24" font-weight="800" fill="'+(on?'#fff7d6':'#d9a9a6')+'" font-family="PingFang TC,Noto Sans TC,Microsoft JhengHei,sans-serif">'+(on?'福':'謎')+'</text></svg>'}
function lamp(me){var st=$('#festStage'),rs=sh(RIDDLES).slice(0,5),lit=[],hp=3,cur=-1,first=0,miss=false,ans=RIDDLES.map(function(r){return r[3]}),o=[];
 function draw(msg){if(run!==me)return;
  if(lit.length===5)return over('<div class="lans">'+rs.map(function(){return '<span class="lan">'+lampSvg(1)+'</span>'}).join('')+'</div><h3>All the lanterns are lit!</h3><p>You solved '+first+' of 5 on the first try.</p>',first*4+8,'lantern riddles');
  var r=rs[cur];
  put(st,Pets.hearts(hp)+'<div class="lans">'+rs.map(function(x,i){return '<button class="lan" data-n="'+i+'" aria-pressed="'+(i===cur)+'" aria-label="Lantern '+(i+1)+(lit.indexOf(i)>-1?', lit':'')+'">'+lampSvg(lit.indexOf(i)>-1)+'</button>'}).join('')+'</div>'+(r&&lit.indexOf(cur)<0?'<p class="q"><span class="zh" style="font-size:26px">'+r[0]+'</span></p><p style="margin:4px 0;color:var(--red);font-weight:800">'+r[1]+'</p><details><summary>Show English</summary>'+r[2]+'</details>'+opts(o.map(function(z){return{zh:z}})):'<p class="q">Choose a lantern</p>')+'<p class="fb" aria-live="polite">'+(msg||'')+'</p>');
  all('.lan',st).forEach(function(b){b.onclick=function(){var i=+b.dataset.n;if(lit.indexOf(i)>-1)return;cur=i;miss=false;o=sh([rs[i][3]].concat(sh(ans.filter(function(z){return z!==rs[i][3]})).slice(0,3)));Q.speak(rs[i][0]);draw()}});
  all('.opt',st).forEach(function(b){b.onclick=function(){var z=o[b.dataset.i];if(z===r[3]){lit.push(cur);if(!miss)first++;Q.speak(z);Pets.cheer('yes');draw('🏮 <span class="zh">答對了！</span> dá duì le! It was <span class="zh">'+z+'</span>.')}else{miss=true;b.classList.add('bad');b.disabled=true;hp--;setH(st,hp);Pets.cheer(hp?'no':'out');if(hp)$('.fb',st).textContent=left(hp);else{run++;var t=run;$('.fb',st).innerHTML='It was <span class="zh">'+r[3]+'</span>.';all('.opt,.lan',st).forEach(function(x){x.disabled=true});setTimeout(function(){if(run===t)outOf('You lit '+lit.length+' of 5 lanterns.',lit.length*4+2,'lantern riddles')},2200)}}}})}
 draw()}

function fillUnits(){var s=$('#festUnit'),v=s.value;s.innerHTML='<option value="mix">Mixed words for my level</option>'+Q.UNITS.map(function(u){return '<option value="'+u.id+'">'+u.en+' '+u.zh+'</option>'}).join('');if(v)s.value=v;if(!s.value)s.value='mix'}
window.Learn={
 start:function(q){Q=q;S=q.S;fillUnits();$('#festUnit').onchange=function(){openGame(gm)};
  [['tPy','nopy'],['tEn','noen']].forEach(function(x){var c=$('#'+x[0]);c.onchange=function(){$('#talkBox').classList.toggle(x[1],!c.checked)}})},
 band:function(){openPat(forBand(PATTERNS)[0]);openTalk(forBand(TALKS)[0]);openGame(gm)},
 data:{PATTERNS:PATTERNS,TALKS:TALKS,RIDDLES:RIDDLES}
};
})();
