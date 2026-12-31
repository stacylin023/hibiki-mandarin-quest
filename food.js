/* Taiwan food: a menu to explore, a stall game for listening, and an ordering game for speaking.
   Add a dish to FOOD: [Chinese, pinyin, English, picture, counting word, sample price, group, what it is]. */
(function(){
var FOOD=[
 ['地瓜球','dìguāqiú','sweet potato balls','🍠','份',50,'night','Crispy outside, bouncy and hollow inside.'],
 ['大腸包小腸','dàcháng bāo xiǎocháng','sausage in a sticky rice bun','🌭','份',60,'night','A grilled pork sausage tucked inside a bigger sticky rice sausage.'],
 ['雞排','jīpái','fried chicken cutlet','🍗','份',90,'night','Often as big as your face!'],
 ['臭豆腐','chòu dòufu','stinky tofu','🫕','份',70,'night','Smelly, crunchy and much loved. It comes with pickled cabbage.'],
 ['珍珠奶茶','zhēnzhū nǎichá','bubble tea','🧋','杯',60,'night','Milk tea with chewy tapioca pearls.'],
 ['蛋餅','dànbǐng','egg pancake roll','🥚','份',35,'morning','A thin pancake rolled up with egg, then sliced.'],
 ['飯糰','fàntuán','breakfast rice roll','🍙','個',45,'morning','Sticky rice around crunchy fried dough, pickles and pork floss.'],
 ['豆漿','dòujiāng','soy milk','🥛','杯',25,'morning','Hot or cold, sweet or plain.'],
 ['米漿','mǐjiāng','peanut rice milk','🥜','杯',25,'morning','A thick, toasty drink made from rice and roasted peanuts.'],
 ['紅燒牛肉麵','hóngshāo niúròu miàn','braised beef noodle soup','🍜','碗',160,'noodle','Slow-cooked beef in a rich, dark soup. A Taiwan favourite.'],
 ['炒飯','chǎofàn','fried rice','🍚','份',80,'noodle','Rice tossed in a hot wok with egg.'],
 ['酸辣湯','suānlà tāng','hot and sour soup','🥣','碗',40,'noodle','Thick, tangy and a little spicy.'],
 ['貢丸湯','gòngwán tāng','pork ball soup','🍲','碗',40,'noodle','Springy pork balls in clear soup. The city of Hsinchu, 新竹 (Xīnzhú), is famous for them.'],
 ['水餃','shuǐjiǎo','dumplings','🥟','份',70,'noodle','Boiled dumplings, often dipped in soy sauce.'],
 ['玉米濃湯','yùmǐ nóngtāng','creamy corn soup','🌽','碗',40,'eatout','A favourite with children, sold at breakfast shops and burger shops.'],
 ['漢堡','hànbǎo','burger','🍔','個',70,'eatout','Breakfast shops sell these too.'],
 ['薯條','shǔtiáo','hot chips','🍟','份',45,'eatout','Just like at home!'],
 ['麥當勞','Màidāngláo',"McDonald's",'🍟','',0,'place','How people in Taiwan say the name.'],
 ['肯德基','Kěndéjī','KFC','🍗','',0,'place','How people in Taiwan say the name.'],
 ['日式料理','rìshì liàolǐ','Japanese food','🍣','',0,'place','Very popular in Taiwan, from sushi to ramen.']
].map(function(a){return{zh:a[0],py:a[1],en:a[2],pic:a[3],m:a[4],nt:a[5],g:a[6],t:a[7]}});
var GROUP={night:['🏮','夜市','Night market'],morning:['🌅','早餐店','Breakfast shop'],noodle:['🥢','小吃店','Noodle and rice shop'],eatout:['🍔','速食','Burgers and sides'],place:['📍','去哪裡吃','Where to eat']};
var MW={'份':'fèn','杯':'bēi','碗':'wǎn','個':'ge'},NUM=['','一','兩','三'],PET={hibiki:'Hibiki',lupin:'Lupin',mugi:'Mugi',asher:'Asher'};
var SUGAR=[['全糖','quán táng','full sugar'],['半糖','bàn táng','half sugar'],['無糖','wú táng','no sugar']],ICE=[['正常冰','zhèngcháng bīng','normal ice'],['少冰','shǎo bīng','less ice'],['去冰','qù bīng','no ice']],WAY=[['內用','nèiyòng','eat here'],['外帶','wàidài','takeaway']];
var Q,S,grp='night';
function $(q){return document.querySelector(q)}
function all(q){return [].slice.call(document.querySelectorAll(q))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function today(){var d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
function cn(n){var D='零一二三四五六七八九',h=Math.floor(n/100),t=Math.floor(n/10)%10,o=n%10,s='';if(h)s+=(h===2?'兩':D[h])+'百';if(t)s+=(t===1&&!h?'':D[t])+'十';else if(h&&o)s+='零';if(o)s+=D[o];return s}
function qty(f,n){return NUM[n]+f.m}
function qpy(f,n){return (n===1?(f.m==='份'||f.m==='個'?'yí':'yì'):n===2?'liǎng':'sān')+' '+MW[f.m]}
function learn(f){S.srs=S.srs||{};var k='f:'+f.zh;if(!S.srs[k])S.srs[k]=[0,today()+1]}
function foods(g){return FOOD.filter(function(f){return f.m&&(!g||f.g===g)})}

/* ---------- menu to explore, on the Taiwan page ---------- */
function draw(){var el=$('#foodMenu');if(!el)return;
 el.innerHTML='<div class="row" style="justify-content:flex-start;margin:0 0 12px"><button class="btn" id="fServe">👂 Run a stall</button><button class="btn" id="fOrder">🗣️ Order food</button></div><div class="pick">'+Object.keys(GROUP).map(function(k){var g=GROUP[k];return '<button class="chip" data-f="'+k+'" aria-pressed="'+(k===grp)+'">'+g[0]+' <span class="zh">'+g[1]+'</span> <small>'+g[2]+'</small></button>'}).join('')+'</div><div class="life">'+FOOD.filter(function(f){return f.g===grp}).map(function(f){return '<button class="sayit" data-z="'+f.zh+'"><u>🔊</u><b class="zh">'+f.pic+' '+f.zh+'</b><i>'+f.py+'</i><span>'+f.en+'. '+f.t+'</span></button>'}).join('')+'</div>';
 all('#foodMenu [data-f]').forEach(function(b){b.onclick=function(){grp=b.dataset.f;draw();$('#foodMenu [data-f="'+grp+'"]').focus()}});
 all('#foodMenu [data-z]').forEach(function(b){b.onclick=function(){Q.speak(b.dataset.z)}});$('#fServe').onclick=function(){Shell.play('serve')};$('#fOrder').onclick=function(){Shell.play('order')}}

function serve(){Stall.menu()} // the cooking game is in stall.js

/* ---------- 2. order food: listen to the seller and answer out loud ---------- */
function order(){var me=Shell.stop(),st=$('#speedStage'),g=pick(['night','morning','noodle']),m=Q.shuffle(foods(g)),a=m[0],na=1+Math.floor(Math.random()*2),b=m[1],tea=a.zh==='珍珠奶茶'?a:b.zh==='珍珠奶茶'?b:null,way=pick(WAY),su=pick(SUGAR),ic=pick(ICE);
 if(a===tea)na=1;var total=a.nt*na+b.nt,score=0,asked=0,log=[];
 function live(){return Shell.id()===me}
 function dish(f,n){return [qty(f,n)+f.zh,qpy(f,n)+' '+f.py,n+' × '+f.en,f.pic+' × '+n]}
 var SI={'全糖':'🍬🍬','半糖':'🍬','無糖':'🚫🍬'},II={'正常冰':'🧊🧊','少冰':'🧊','去冰':'🚫🧊'},WI={'內用':'🪑','外帶':'🛍️'}; // picture prompts for all-Chinese mode
 var A=dish(a,na),B=dish(b,1),steps=[
  {s:['歡迎光臨！要點什麼？','huānyíng guānglín! yào diǎn shénme','Welcome! What would you like?'],y:['我要'+A[0]+'。','wǒ yào '+A[1],"I'd like "+A[2].replace(' ×','')+'.',A[3]]},
  {s:['還要什麼嗎？','hái yào shénme ma','Anything else?'],y:['還要'+B[0]+'。','hái yào '+B[1],'Also '+B[2].replace(' ×','')+'.',B[3]]}];
 if(tea)steps.push({s:['甜度冰塊呢？','tiándù bīngkuài ne','How sweet, and how much ice?'],y:[su[0]+ic[0]+'，謝謝。',su[1]+' '+ic[1]+', xièxie',su[2]+' and '+ic[2]+', thanks.',SI[su[0]]+' '+II[ic[0]]]});
 steps.push({s:['內用還是外帶？','nèiyòng háishì wàidài','Eat here or take away?'],y:[way[0]+'，謝謝。',way[1]+', xièxie',way[2]+', thanks.',WI[way[0]]]});
 steps.push({s:['一共'+cn(total)+'塊。','yígòng … kuài','That is … dollars altogether.'],price:1});
 steps.push({s:['謝謝！請稍等。','xièxie! qǐng shāo děng','Thank you! Just a moment, please.'],y:['好，謝謝老闆！','hǎo, xièxie lǎobǎn','Okay, thank you!','🙏 👨‍🍳']});
 var place=GROUP[g];
 function bub(l,mine){return '<div class="msg'+(mine?' me':'')+'">'+(mine?Pets.mini():'<span class="boss">🧑‍🍳</span>')+'<button class="bub" data-z="'+l[0]+'"><b>'+l[0]+'</b><span>'+l[1]+'</span><span>'+l[2]+'</span></button></div>'}
 function step(i){if(!live())return;if(i>=steps.length)return end();var x=steps[i],seen=false,lock=false,help=false;
  st.innerHTML='<p class="hint">'+place[0]+' <span class="zh">'+place[1]+'</span> '+place[2]+'</p><div class="card6"><b>Your order</b> '+(Lang.zh?A[3]+'　'+B[3]+(tea?'　'+SI[su[0]]+' '+II[ic[0]]:'')+'　'+WI[way[0]]:a.pic+' '+A[2]+' · '+b.pic+' '+B[2]+(tea?' · '+su[2]+', '+ic[2]:'')+' · '+way[2])+'</div><div class="chat">'+log.slice(-2).join('')+'<div class="msg"><span class="boss">🧑‍🍳</span><button class="bub" id="oL"><b>🔊 …</b><span>Tap to hear it again</span></button></div></div><div class="row"><button class="btn ghost" id="oSl">🐢 Slowly</button><button class="btn ghost" id="oSee">👀 Show words</button></div><div id="oAct"></div><p class="fb" aria-live="polite"></p>';
  function hearIt(r){Q.speak(x.s[0],r)}hearIt(.8);$('#oL').onclick=function(){hearIt(.8)};$('#oSl').onclick=function(){hearIt(.45)};$('#oSee').onclick=function(){help=true;$('#oL').innerHTML='<b>'+x.s[0]+'</b><span>'+x.s[1]+'</span><span>'+x.s[2]+'</span>'};
  all('#speedStage .bub[data-z]').forEach(function(q){q.onclick=function(){Q.speak(q.dataset.z)}});asked++;
  function ok(first,l){if(lock)return;lock=true;if(first)score++;Pets.cheer('yes');log.push(bub(x.s));if(l)log.push(bub(l,true));setTimeout(function(){step(i+1)},900)}
  if(x.price){var os=[total],t;while(os.length<4){t=Math.max(20,total+pick([-60,-50,-40,-20,-10,10,20,30,40,50,100]));if(os.indexOf(t)<0)os.push(t)}
   $('#oAct').innerHTML='<p class="q">How much is it?</p><div class="opts">'+Q.shuffle(os).map(function(v){return '<button class="opt" data-v="'+v+'">$'+v+'</button>'}).join('')+'</div>';var miss=false;
   all('#oAct .opt').forEach(function(q){q.onclick=function(){if(lock)return;if(+q.dataset.v!==total){miss=true;q.classList.add('bad');q.disabled=true;Pets.cheer('no');$('#speedStage .fb').textContent='Listen to the number again.';hearIt(.6);return}q.classList.add('good');x.s[2]='That is '+total+' dollars altogether.';x.s[1]='yígòng '+total+' kuài';ok(!miss&&!help,['好，給你。','hǎo, gěi nǐ','Okay, here you are.'])}});return}
  $('#oAct').innerHTML='<p class="q">'+(Lang.zh?'🗣️ '+x.y[3]:'Say: “'+x.y[2]+'”')+'</p><div class="row">'+(Speak.mic()?'<button class="btn mic" id="oMic">🎤 Say it</button>':'')+'<button class="btn'+(Speak.mic()?' ghost':'')+'" id="oChk">💡 I said it. Check</button></div><div id="oAns"></div>';
  function reveal(){if(seen)return;seen=true;$('#oChk').remove();$('#oAns').innerHTML='<p class="say1 zh" style="font-size:30px">'+x.y[0]+'</p><p class="py2">'+x.y[1]+'</p><div class="row"><button class="btn ghost" id="oRe">🔊 Hear it</button><button class="btn" id="oY">👍 I said that</button><button class="btn ghost" id="oN">🤔 Not quite</button></div>';Q.speak(x.y[0]);$('#oRe').onclick=function(){Q.speak(x.y[0])};$('#oY').onclick=function(){Path.right(null,'speak');ok(true,x.y)};$('#oN').onclick=function(){$('#speedStage .fb').textContent='Good to know! Say it with me one more time.';Q.speak(x.y[0],.55);$('#oN').remove();$('#oY').textContent='👍 Said it';$('#oY').onclick=function(){Path.right(null,'speak');ok(false,x.y)}}}
  $('#oChk').onclick=reveal;var mic=$('#oMic');if(mic)mic.onclick=function(){mic.disabled=true;mic.textContent='👂 Listening…';Speak.hear(x.y,function(sc,said){if(!live()||!document.body.contains(mic))return;mic.disabled=false;mic.textContent='🎤 Say it again';var f=$('#speedStage .fb');
   if(sc===-1){mic.remove();f.textContent="The microphone isn't available here. Say it out loud, then check.";return}if(sc===-2){f.textContent="I didn't hear anything. Try a bit louder.";return}
   f.textContent='I heard '+said+(sc>=.65?'. Perfect!':'. Have a look and try once more.');if(sc>=.65){Path.right(null,'speak');ok(!seen,x.y)}else reveal()})}}
 function end(){Shell.stop();[a,b].forEach(learn);Q.save();st.innerHTML='<div class="podium">'+Pets.mini(null,false,'happy')+'</div><div class="huge">'+a.pic+b.pic+'</div><h3>Your food is ready! <span class="zh">請慢用！</span></h3><p>You managed '+score+' of '+asked+' steps by yourself.</p><div class="row"><button class="btn" id="fA">Order something else</button></div>';Q.speak('請慢用');$('#fA').onclick=order;Q.addXP(score*4+6,'ordering')}
 step(0)}

window.Food={learn:learn,start:function(q){Q=q;S=q.S;draw()},draw:function(){if(Q)draw()},serve:serve,order:order,data:FOOD,cn:cn,
 words:function(){return FOOD.map(function(f){return{zh:f.zh,py:f.py,en:f.en,pic:f.pic,u:'food',b:'dish',k:'f:'+f.zh}})}};
})();
