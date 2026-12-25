{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),now=()=>Date.now();
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const POS={'':'Все',a:'Прилагательные',p:'Предлоги',v:'Глаголы',n:'Существительные',r:'Наречия и связки',f:'Выражения'};
const PREP={on:'на, в (день, дата)',in:'в, внутри; в (месяц, год)',at:'в, у (точка, точное время)',to:'к, в (куда)',for:'для, за, в течение',by:'к (сроку), посредством, автором',during:'во время (+ существительное)',while:'пока (+ действие)',since:'с (какого-то момента)',until:'до (всё это время)',within:'в пределах',from:'от, из, с',of:'родительный падеж: чего, кого',with:'с, вместе с',about:'о, про, из-за',over:'над, через',into:'внутрь','out of':'из, наружу',through:'сквозь',across:'через, поперёк',along:'вдоль',towards:'по направлению к',past:'мимо',behind:'за, позади',between:'между',opposite:'напротив','next to':'рядом с'};
// ---- слова
const W=new Map(),T=new Map();
{let t;for(const l of window.WORDS_SRC.trim().split('\n')){if(!l)continue;
 if(l[0]=='#'){const[id,name]=l.slice(2).split('|');t=id;if(!T.has(id))T.set(id,name);continue}
 const f=l.slice(2).split('|'),x=f[3]||'',w={id:f[0].replace('@',''),pos:l[0],ru:f[1],ex:f[2],t};w.en=w.id;
 if(w.pos=='p'){const r=f[0].split('@')[1];w.ans=(r.match(/^(next to|out of)\b/)||[r.split(' ')[0]])[0];w.gap=f[0].replace('@'+w.ans,'___');w.no=x.slice(1).split(',')}
 else{w.ant=(x.match(/=([^~]+)/)||[])[1]?.trim();w.g=(x.match(/~(\w+)/)||[])[1]}
 W.set(w.id,w)}}
const toks=w=>w.toks||(w.toks=w.ru.toLowerCase().replace(/\(.*?\)/g,'').split(/[,;]/).map(s=>s.trim()).filter(Boolean));
const same=(a,b)=>a.id==b.id||a.en.toLowerCase()==b.en.toLowerCase()||(a.g&&a.g==b.g)||toks(a).some(x=>toks(b).some(y=>x==y||(x.length>4&&y.includes(x))||(y.length>4&&x.includes(y))));
// ---- данные ученика: у каждой записи метка t, при слиянии устройств побеждает новая
const KEY='slovarik1',PARTS=['p','tests','words','log'];
let S={p:{},tests:{},words:{},log:{}},cfg={pos:'',topic:'',dir:'mix',time:7,n:20,nb:true};
const merge=o=>{let ch=false;for(const k of PARTS)for(const i in o?.[k]||{}){const r=o[k][i];if(r&&(!S[k][i]||r.t>S[k][i].t)){S[k][i]=r;ch=true}}return ch};
const ahead=o=>PARTS.some(k=>Object.keys(S[k]).some(i=>!o?.[k]?.[i]||S[k][i].t>o[k][i].t));
try{merge(JSON.parse(localStorage[KEY]||'{}'));Object.assign(cfg,JSON.parse(localStorage[KEY+'cfg']||'{}'))}catch{}
let doc=null,ready=false,tm=0,busy=false;
const say=s=>$('sync').textContent=s;
const LOCAL='Прогресс хранится в этом браузере';
async function push(){if(!doc||!ready)return;if(busy){tm=setTimeout(push,1500);return}busy=true;
 try{await doc.set({json:JSON.stringify(S),t:now()});say('Прогресс сохранён в аккаунте')}catch{say(LOCAL)}busy=false}
function save(){const l=Object.keys(S.log).sort((a,b)=>S.log[b].t-S.log[a].t);l.slice(400).forEach(i=>delete S.log[i]);
 try{localStorage[KEY]=JSON.stringify(S)}catch{}clearTimeout(tm);tm=setTimeout(push,1500)}
const saveCfg=()=>{try{localStorage[KEY+'cfg']=JSON.stringify(cfg)}catch{}};
async function connect(){say(LOCAL);try{const[db,u]=await Promise.all([window.claude?.use?.('db'),window.claude?.use?.('user')]);const id=await u?.id?.();if(!db||!id)return;
 doc=db.doc('data/users/'+id+'/progress');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache&&!s.exists)return;let r={};try{if(s.exists)r=JSON.parse(s.data().json)}catch{}
  const ch=merge(r);if(!s.metadata?.fromCache){ready=true;say('Прогресс сохраняется в аккаунте');if(ahead(r))save()}
  if(ch){try{localStorage[KEY]=JSON.stringify(S)}catch{}own();if(!Q)render()}},()=>say(LOCAL))}catch{say(LOCAL)}}
function own(){for(const[k,w]of W)if(w.own)W.delete(k);for(const i in S.words){const o=S.words[i];if(!o.d)W.set(i,{id:i,en:o.en,ru:o.ru,ex:o.ex||'',pos:o.pos,t:'own',own:1})}
 if([...W.values()].some(w=>w.own))T.set('own','Добавленные мной');else T.delete('own')}
const P=i=>S.p[i]||{n:0,ok:0,s:0,e:0},learned=i=>P(i).s>=3,errs=()=>[...W.keys()].filter(i=>P(i).e);
const pool=(pos,t)=>[...W.values()].filter(w=>(!pos||w.pos==pos)&&(!t||w.t==t));
const plural=(n,a,b,c)=>n+' '+(n%10==1&&n%100!=11?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c),words=n=>plural(n,'слово','слова','слов');
// ---- озвучка
const canSay='speechSynthesis'in window;
const speak=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/\(.*?\)/g,''));u.lang='en-GB';u.rate=.9;speechSynthesis.speak(u)}catch{}};
const sayBtn=t=>canSay?`<button class="x" data-say="${esc(t)}" aria-label="Послушать ${esc(t)}">Слушать</button>`:'';
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say)});
let toastT;function toast(m,undo){clearTimeout(toastT);const t=$('toast');t.textContent=m;if(undo){const b=document.createElement('button');b.textContent='Вернуть';b.onclick=()=>{undo();t.hidden=true};t.append(b)}t.hidden=false;toastT=setTimeout(()=>t.hidden=true,6000)}
// ---- инфографика
const ring=(p,t,c='var(--red)',bg='var(--line)')=>`<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="${bg}" stroke-width="12"/>${p>0?`<circle cx="50" cy="50" r="42" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.max(1,Math.min(100,p))} 100" transform="rotate(-90 50 50)"/>`:''}<text x="50" y="51" text-anchor="middle" dominant-baseline="middle">${t}</text></svg>`;
const box=(x,y=24)=>`<rect x="${x}" y="${y}" width="28" height="28" rx="4" fill="#fff"/>`,dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="8" fill="#ffd23f"/>`,open=x=>`<path d="M${x} 24v24a4 4 0 0 0 4 4h20a4 4 0 0 0 4-4V24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
const SCENE=[['in','внутри',open(26)+dot(40,41)],['on','на',box(26,28)+dot(40,19)],['next to','рядом',box(16)+dot(56,44)],['behind','за',dot(54,26)+box(26)],['between','между',box(2)+box(50)+dot(40,44)],['into','внутрь',open(26)+dot(40,12)+'<path d="M40 24v16m-6-6 6 7 6-7" fill="none" stroke="#ffd23f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>']];
const DUOS=[];{const s=new Set();for(const w of W.values())if(w.pos=='a'&&w.ant&&!s.has(w.id)&&W.get(w.ant)?.ant==w.id){s.add(w.ant);DUOS.push(w)}}
function info(){const day=Math.floor((now()-new Date().getTimezoneOffset()*6e4)/864e5),d=DUOS[day*37%DUOS.length],e=W.get(d.ant);
 $('side').innerHTML=`<div class="glass"><h3>Предлоги места</h3><div class="pp">${SCENE.map(([p,t,s])=>`<div><svg viewBox="0 0 80 58" aria-hidden="true">${s}</svg><b>${p}</b>${t}</div>`).join('')}</div></div><div class="glass"><h3>Антонимы дня</h3><div class="duo">${[d,e].map(x=>`<div><b>${esc(x.en)}</b>${esc(x.ru)}</div>`).join('')}</div><button id="duo-go">Тест на антонимы</button></div>`;
 $('duo-go').onclick=()=>start(pick(pool('a','').filter(w=>w.ant),cfg.n||20),'Антонимы','ant');
 const C={};for(const l of Object.values(S.log)){const k=new Date(l.t).toDateString();C[k]=(C[k]||0)+l.n}
 const back=i=>{const x=new Date();x.setDate(x.getDate()-i);return x};let st=0,i=C[back(0).toDateString()]?0:1;while(C[back(i).toDateString()]){st++;i++}
 const wk=[6,5,4,3,2,1,0].map(i=>[back(i).toLocaleDateString('ru',{weekday:'short'}),C[back(i).toDateString()]||0]),mx=Math.max(1,...wk.map(x=>x[1])),L=[...W.keys()].filter(learned).length,pc=L/W.size*100,any=Object.keys(S.log).length;
 const tp=[...T].filter(([k])=>k!='basic').map(([k,n])=>{const l=pool('',k);return{k,n,c:l.length,d:l.filter(w=>learned(w.id)).length,e:l.filter(w=>P(w.id).e).length}}).filter(x=>x.c).sort((a,b)=>b.e-a.e).slice(0,8);
 $('under').innerHTML=`<div class="dash"><div class="pan rg">${ring(pc,pc&&pc<1?'<1%':Math.round(pc)+'%')}<div><h3 style="margin:0">Выучено ${words(L)}</h3><p class="mut">из ${W.size}. Слово выучено после трёх верных ответов подряд.</p></div></div><div class="pan"><h3>${any?'Ответы за неделю':'Здесь будет ваша неделя'}</h3><div class="wk">${wk.map(([d,v])=>`<div>${v||''}<i class="${v?'':'z'}" style="height:${v/mx*62}px"></i>${d}</div>`).join('')}</div></div><div class="pan wide"><h3>Дней подряд</h3><p class="big">${st}</p><p class="mut">${st?(C[back(0).toDateString()]?'Сегодня вы уже занимались.':'Пройдите тест сегодня, чтобы не прервать серию.'):'Серия начнётся с первого теста.'}</p></div></div><h2>Быстрый тест по теме</h2><div class="tiles">${tp.map(x=>`<button class="tile" data-tp="${x.k}">${ring(x.d/x.c*100,Math.round(x.d/x.c*100))}<span>${esc(x.n)}<small>${x.e?plural(x.e,'слово','слова','слов')+' в ошибках':words(x.c)}</small></span></button>`).join('')}</div>`}
$('under').onclick=e=>{const k=e.target.closest('[data-tp]')?.dataset.tp;if(k){start(pick(pool('',k),cfg.n),T.get(k),cfg.dir=='ant'?'mix':cfg.dir);scrollTo(0,0)}};
function sides(){const h=Q.hist||[],ok=h.filter(Boolean).length;let s=0;for(let i=h.length-1;i>=0&&h[i];i--)s++;const p=Q.done/Q.all.length*100;
 $('q-l').innerHTML=`<div class="glass"><h3>Пройдено</h3>${ring(p,Math.round(p)+'%','#ffd23f','#ffffff2e')}<div class="sc"><div><b>${Q.done}</b>готово</div><div><b>${Q.all.length-Q.done}</b>осталось</div></div></div>`;
 $('q-r').innerHTML=`<div class="glass"><h3>Ваши ответы</h3>${h.length?`<div class="dots">${h.slice(-60).map(x=>`<i class="${x?'y':'n'}" title="${x?'Верно':'Ошибка'}"></i>`).join('')}</div>`:'<p style="margin:0">Квадрат — верно, жёлтый круг — ошибка.</p>'}<div class="sc"><div><b>${ok}</b>верно</div><div><b>${h.length-ok}</b>с ошибкой</div><div><b>${s}</b>верно подряд</div></div></div>`}
const MIXN=()=>{$('w-side').innerHTML=`<div class="pan mix"><h3>Из чего состоит словарь</h3>${Object.entries(POS).filter(([k])=>k).map(([k,n])=>[n,pool(k,'').length]).sort((a,b)=>b[1]-a[1]).map(([n,c],i,l)=>`<div><p><span>${n}</span><b>${c}</b></p><div class="bar" style="margin-bottom:0"><i style="width:${c/l[0][1]*100}%"></i></div></div>`).join('')}<p class="mut">Отметьте слова галочками, и из них получится свой тест.</p></div>`};
// ---- настройка теста
const seg=(id,opts,get,set)=>{const el=$(id),d=()=>el.innerHTML=opts.map(([v,n])=>`<button type="button" data-v="${v}" aria-pressed="${String(get())==String(v)}">${n}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(!b)return;set(b.dataset.v);d();el.querySelector(`[data-v="${b.dataset.v}"]`)?.focus()};d();return d};
const topics=(sel,v)=>{$(sel).innerHTML='<option value="">Все темы</option>'+[...T].map(([k,n])=>`<option value="${k}">${esc(n)} (${pool('',k).length})</option>`).join('');$(sel).value=T.has(v)?v:''};
const DIR={mix:'Вперемешку',er:'Английский → русский',re:'Русский → английский',ant:'Антонимы'};
const upd=()=>{saveCfg();setup()};
const base=()=>pool(cfg.pos,cfg.topic).filter(w=>(cfg.dir!='ant'||w.ant)&&(cfg.topic||!cfg.nb||w.t!='basic'));$('s-nb').checked=cfg.nb;$('s-nb').onchange=e=>{cfg.nb=e.target.checked;upd()};
seg('s-dir',Object.entries(DIR),()=>cfg.dir,v=>{cfg.dir=v;upd()});
seg('s-time',[[5,'5 секунд'],[7,'7 секунд'],[10,'10 секунд'],[0,'Без таймера']],()=>cfg.time,v=>{cfg.time=+v;upd()});
seg('s-n',[[10,10],[20,20],[40,40],[0,'Все']],()=>cfg.n,v=>{cfg.n=+v;upd()});
seg('s-pos',Object.entries(POS),()=>cfg.pos,v=>{cfg.pos=v;upd()});
$('s-topic').onchange=e=>{cfg.topic=e.target.value;upd()};
let sample=null;
function setup(){topics('s-topic',cfg.topic);const b=base(),k=errs().length;
 if(!b.includes(sample))sample=shuf(b.filter(w=>w.pos!='p'||cfg.pos=='p'))[0]||b[0];
 $('p-top').textContent=sample?'Слово из этого набора':'';$('p-en').textContent=sample?sample.en:'Слов не нашлось';$('p-en').className='big'+(sample?.en.length>14?' long':'');info();$('p-ru').textContent=sample?sample.ru:'';$('p-ex').textContent=sample?sample.ex:'';
 $('go').disabled=!b.length;$('goerr').textContent=k?'Тест из ошибок ('+k+')':'Ошибок пока нет';$('goerr').disabled=!k;
 $('p-cnt').textContent=b.length?`В наборе ${words(b.length)}, в тест попадёт ${cfg.n?Math.min(cfg.n,b.length):b.length}`:'Поменяйте тему, часть речи или направление'}
// сначала ошибки, потом новые, потом давно не повторявшиеся
const pick=(l,n)=>{const r=w=>{const p=P(w.id);return(p.e?3:!p.n?2:p.s<3?1.5:Math.min(1.4,(now()-p.t)/6e8))+Math.random()*1.2};const a=l.map(w=>[r(w),w.id]).sort((x,y)=>y[0]-x[0]).map(x=>x[1]);return shuf(n?a.slice(0,n):a)};
// ---- тест
let Q=null,timer=0;
function start(ids,name,dir=cfg.dir){ids=ids.filter(i=>W.has(i));if(!ids.length)return;
 Q={id:'s'+now(),name,dir,all:ids,queue:ids.map(i=>({i})),hist:[],done:0,n:0,ok:0,bad:[],cur:null};location.hash='train';show('train');next()}
function make(it){const w=W.get(it.i);let d=Q.dir;if(d=='ant'&&!w.ant)d='mix';if(d=='mix')d=Math.random()<.5?'er':'re';if(w.pos=='p')d='p';
 let o;if(d=='p')o=[w.ans,...w.no];else{const a=d=='ant'?W.get(w.ant):w,l=[a],near=x=>x.pos==a.pos&&x.pos!='p';
  const fit=x=>!l.some(y=>same(x,y))&&!same(x,w)&&(d!='ant'||x.id!=w.ant);
  for(const x of[...shuf([...W.values()].filter(x=>near(x)&&x.t==a.t)),...shuf([...W.values()].filter(near)),...shuf([...W.values()].filter(x=>x.pos!='p'))]){if(l.length>2)break;if(fit(x))l.push(x)}
  o=l.map(x=>x.id)}
 return{i:it.i,d,right:o[0],o:shuf(o),left:cfg.time*1000,again:it.again}}
function next(){if(!Q.queue.length)return finish();Q.cur=make(Q.queue.shift());draw()}
function draw(){clearInterval(timer);$('setup').hidden=$('under').hidden=true;$('quiz').hidden=false;sides();$('q-stop').hidden=false;const c=Q.cur,w=W.get(c.i);
 $('q-n').textContent=`${Q.name?Q.name+': ':''}пройдено ${Q.done} из ${Q.all.length}`;
 const ask={er:'Выберите перевод',re:'Как это по-английски?',ant:'Выберите антоним',p:'Какой предлог пропущен?'}[c.d];
 const lab=o=>c.d=='p'?o:c.d=='er'?W.get(o).ru:W.get(o).en;
 $('q').innerHTML=`${cfg.time?'<div class="bar"><i id="q-t"></i></div>':''}<p class="mut">${c.again?'Повтор ошибки. ':''}${ask}</p><p class="big${(c.d=='re'?w.ru:c.d=='p'?w.gap:w.en).length>14?' long':''}">${esc(c.d=='re'?w.ru:c.d=='p'?w.gap:w.en)}</p>${c.d=='p'?`<p>${esc(w.ru)}</p>`:c.d=='er'||c.d=='ant'?sayBtn(w.en):''}<div class="opt">${c.o.map((o,k)=>`<button data-k="${k}">${esc(lab(o))}</button>`).join('')}</div><div id="q-f" role="status"></div>`;
 if(c.did!==undefined)return reveal();
 let last=now();const tick=()=>{const t=now();if(!document.hidden&&!$('v-train').hidden)c.left-=t-last;last=t;const b=$('q-t');if(b)b.style.transform=`scaleX(${Math.max(0,c.left/cfg.time/1000)})`;if(c.left<=0)answer(-1)};
 if(cfg.time)timer=setInterval(tick,80)}
function answer(k){const c=Q?.cur;if(!c||c.did!==undefined)return;clearInterval(timer);c.did=k;const ok=k>=0&&c.o[k]==c.right;
 const p={...P(c.i)};p.n++;p.t=now();if(ok){p.ok++;p.s++;if(p.s>=2)p.e=0}else{p.s=0;p.e=1;p.w=(p.w||0)+1}S.p[c.i]=p;
 (Q.hist??=[]).push(ok);Q.n++;if(ok){Q.ok++;Q.done++}else{if(!Q.bad.includes(c.i))Q.bad.push(c.i);Q.queue.splice(Math.min(Q.queue.length,3+Math.floor(Math.random()*3)),0,{i:c.i,again:1})}
 S.log[Q.id]={t:now(),name:Q.name||'',n:Q.n,ok:Q.ok};save();reveal()}
function reveal(){sides();const c=Q.cur,w=W.get(c.i),ok=c.did>=0&&c.o[c.did]==c.right;
 document.querySelectorAll('#q .opt button').forEach((b,k)=>{const o=c.o[k],r=o==c.right;b.disabled=true;if(r)b.className='ok';else if(k==c.did)b.className='bad';
  const tag=r?' <em>Верно</em>':k==c.did?' <em>Ваш ответ</em>':'';
  if(c.d=='p')b.innerHTML=`${esc(o)}${tag}<small>${esc(PREP[o]||'')}</small>`;else{const x=W.get(o);b.innerHTML=`<b>${esc(x.en)}</b> — ${esc(x.ru)}${tag}<small>${esc(x.ex)}</small>`}});
 $('q-n').textContent=`${Q.name?Q.name+': ':''}пройдено ${Q.done} из ${Q.all.length}`;
 $('q-f').innerHTML=`<p style="font-weight:800;font-size:19px;margin:18px 0 4px">${ok?'Правильно!':c.did<0?'Время вышло. Слово скоро появится снова.':'Ошибка. Слово скоро появится снова.'}</p>${c.d=='p'?`<p><b>${esc(w.en)}</b> — ${esc(w.ru)}<br>${esc(w.ex)}</p>`:c.d=='ant'?`<p><b>${esc(w.en)}</b> — ${esc(w.ru)}<br>${esc(w.ex)}</p>`:''}<div class="row"><button class="pri" id="q-next">Дальше</button>${sayBtn(w.ex||w.en)}</div>`;
 $('q-next').onclick=next;$('q-next').focus()}
$('q').onclick=e=>{const b=e.target.closest('[data-k]');if(b)answer(+b.dataset.k)};
document.addEventListener('keydown',e=>{if(!Q?.cur||$('v-train').hidden||e.ctrlKey||e.metaKey||e.altKey)return;if('123'.includes(e.key)&&e.key<=Q.cur.o.length)answer(e.key-1)});
$('q-stop').onclick=()=>Q&&(Q.cur?finish():close());
const close=()=>{clearInterval(timer);Q=null;$('quiz').hidden=true;$('setup').hidden=$('under').hidden=false;$('q-stop').hidden=false;setup()};
function finish(){clearInterval(timer);const r=Q;r.cur=null;$('q-stop').hidden=true;$('q-n').textContent=r.name||'Итог';
 $('q').innerHTML=`<p class="mut">Верных ответов</p><p class="big">${r.ok} из ${r.n}</p>${r.bad.length?`<p><b>Ошибки в этом тесте</b></p>${r.bad.map(i=>{const w=W.get(i);return`<p style="margin:8px 0"><b>${esc(w.en)}</b> — ${esc(w.ru)}</p>`}).join('')}`:`<p>${r.n?'Без ошибок.':'Вы не ответили ни на один вопрос.'}</p>`}<div class="row" style="margin-top:20px">${r.bad.length?'<button class="pri" id="f-e">Повторить ошибки</button><button id="f-s">Сохранить ошибки как тест</button>':''}<button id="f-n">Новый тест</button></div>`;
 if(r.bad.length){$('f-e').onclick=()=>{$('q-stop').hidden=false;start(r.bad,'Ошибки',r.dir)};$('f-s').onclick=e=>{addTest('Ошибки '+new Date().toLocaleDateString('ru'),r.bad);e.target.disabled=true;toast('Тест сохранён в разделе «Тесты»')}}
 $('f-n').onclick=close}
$('go').onclick=()=>start(pick(base(),cfg.n),cfg.topic?T.get(cfg.topic):'');
const goErr=()=>start(pick(errs().map(i=>W.get(i)),cfg.n),'Ошибки',cfg.dir=='ant'?'mix':cfg.dir);$('goerr').onclick=goErr;
const addTest=(name,ids)=>{S.tests['t'+now()]={t:now(),name,ids:[...ids]};save()};
// ---- словарь
const F={pos:'',topic:'',q:'',lim:60},sel=new Set();
const found=()=>{const q=F.q.trim().toLowerCase();return pool(F.pos,F.topic).filter(w=>!q||w.en.toLowerCase().includes(q)||w.ru.toLowerCase().includes(q))};
const posSeg=seg('w-pos',Object.entries(POS),()=>F.pos,v=>{F.pos=v;F.lim=60;list()});
$('w-q').oninput=e=>{F.q=e.target.value;F.lim=60;list()};$('w-topic').onchange=e=>{F.topic=e.target.value;F.lim=60;list()};$('more').onclick=()=>{F.lim+=60;list()};
function list(){const l=found();$('w-n').textContent=l.length?'Найдено: '+words(l.length):'Ничего не нашлось. Попробуйте другое слово или тему.';$('w-all').hidden=!l.length;$('more').hidden=l.length<=F.lim;
 const seen=new Set(),pr=F.pos=='a'?l.filter(w=>{if(!w.ant||seen.has(w.id)||W.get(w.ant)?.pos!='a'||seen.has(w.ant))return false;seen.add(w.id);seen.add(w.ant);return true}):[];
 const h=x=>`<div><b>${esc(x.en)}</b>${esc(x.ru)}</div>`;const op=$('pairs').querySelector('details')?.open??true;
 $('pairs').innerHTML=pr.length?`<details ${op?'open':''}><summary>Пары антонимов: ${pr.length}</summary>${pr.map(w=>`<div class="pr">${h(w)}${h(W.get(w.ant))}</div>`).join('')}<p><button class="pri" id="pr-go">Тест на антонимы</button></p></details>`:'';
 if(pr.length)$('pr-go').onclick=()=>start(pick(pr.flatMap(w=>[w,W.get(w.ant)].filter(x=>x.ant)),cfg.n),'Антонимы','ant');
 $('list').innerHTML=l.slice(0,F.lim).map(w=>`<div class="wd"><input type="checkbox" data-id="${esc(w.id)}" ${sel.has(w.id)?'checked':''} aria-label="Выбрать ${esc(w.en)}"><p><b>${esc(w.en)}</b></p><div class="ru"><p>${esc(w.ru)}</p><p class="mut">${esc(w.ex)}${w.ant?` Антоним: ${esc(w.ant)}.`:''}${P(w.id).e?' В ошибках.':learned(w.id)?' Выучено.':''}</p></div><div>${w.own?`<button data-del="${esc(w.id)}">Удалить</button>`:sayBtn(w.en)}</div></div>`).join('');dock()}
$('list').onchange=e=>{const i=e.target.dataset.id;if(i){e.target.checked?sel.add(i):sel.delete(i);dock()}};
$('list').onclick=e=>{const i=e.target.dataset.del;if(!i)return;const o=S.words[i];S.words[i]={...o,d:1,t:now()};sel.delete(i);save();own();render();toast('Слово удалено',()=>{S.words[i]={...o,t:now()};save();own();render()})};
$('w-all').onclick=()=>{found().forEach(w=>sel.add(w.id));list()};
function dock(){$('dock').hidden=!sel.size||$('v-words').hidden;$('d-n').textContent='Выбрано: '+sel.size}
$('d-x').onclick=()=>{sel.clear();list()};$('d-go').onclick=()=>start(shuf([...sel]),'Свой набор');
$('d-save').onclick=()=>{addTest($('d-name').value.trim()||'Мой тест от '+new Date().toLocaleDateString('ru'),sel);$('d-name').value='';sel.clear();list();toast('Тест создан, он в разделе «Тесты»')};
$('a-go').onclick=()=>{const en=$('a-en').value.trim(),ru=$('a-ru').value.trim();if(!en||!ru){$('a-msg').textContent='Нужны слово и перевод';return}
 if([...W.values()].some(w=>w.en.toLowerCase()==en.toLowerCase())){$('a-msg').textContent='Такое слово уже есть в словаре';return}
 S.words['u'+now()]={t:now(),en,ru,ex:$('a-ex').value.trim(),pos:$('a-pos').value};['a-en','a-ru','a-ex'].forEach(i=>$(i).value='');save();own();$('a-msg').textContent='Добавлено: '+en;topics('w-topic',F.topic);list()};
// ---- тесты и статистика
function tests(){const my=Object.entries(S.tests).filter(([,t])=>!t.d).sort((a,b)=>b[1].t-a[1].t),e=errs().length;
 $('t-body').innerHTML=`<div class="t"><div class="row"><div><b>Мои ошибки</b><p class="mut">${e?words(e)+'. Слово уходит отсюда после двух верных ответов подряд.':'Пусто. Сюда попадут слова, в которых вы ошибётесь.'}</p></div><button class="pri" data-err ${e?'':'disabled'}>Начать</button></div></div><h2>Созданные мной</h2>${my.length?my.map(([i,t])=>`<div class="t"><div class="row"><div><b>${esc(t.name)}</b><p class="mut">${words(t.ids.filter(x=>W.has(x)).length)}</p></div><div class="row"><button data-dt="${esc(i)}">Удалить</button><button class="pri" data-my="${esc(i)}">Начать</button></div></div></div>`).join(''):'<p>Своих тестов пока нет. Отметьте слова в словаре и дайте набору название.</p><p><a href="#words" style="color:var(--link);font-weight:600">Выбрать слова</a></p>'}<h2>По темам</h2><div class="tiles">${[...T].map(([k,n])=>{const l=pool('',k),d=l.filter(w=>learned(w.id)).length;return`<button class="tile" data-tp="${k}">${ring(d/l.length*100,Math.round(d/l.length*100))}<span>${esc(n)}<small>Выучено ${d} из ${l.length}</small></span></button>`}).join('')}</div>`}
$('t-body').onclick=e=>{const b=e.target.closest('button'),d=b?.dataset;if(!d)return;if('err'in d)goErr();else if(d.my)start(shuf(S.tests[d.my].ids),S.tests[d.my].name);else if(d.tp)start(pick(pool('',d.tp),cfg.n),T.get(d.tp),cfg.dir=='ant'?'mix':cfg.dir);else if(d.dt){const o=S.tests[d.dt];S.tests[d.dt]={...o,d:1,t:now()};save();tests();toast('Тест удалён',()=>{S.tests[d.dt]={...o,t:now()};save();tests()})}};
function stats(){const ps=[...W.keys()].map(i=>[W.get(i),P(i)]).filter(x=>x[1].n),n=ps.reduce((a,x)=>a+x[1].n,0),ok=ps.reduce((a,x)=>a+x[1].ok,0);
 $('share').hidden=!n;if(!n){$('st').innerHTML='<p>Здесь появятся точность, ошибки и график по дням. Пройдите первый тест, хватит и десяти слов.</p><p><a href="#train" style="color:var(--link);font-weight:600">К тренировке</a></p>';return}
 const dk=t=>new Date(t).toLocaleDateString('ru',{day:'numeric',month:'numeric'}),D=[...Array(14)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-13+i);return[dk(d),0]});
 const lg=Object.values(S.log).sort((a,b)=>b.t-a.t);for(const l of lg)if(now()-l.t<14*864e5){const x=D.find(y=>y[0]==dk(l.t));if(x)x[1]+=l.n}const mx=Math.max(1,...D.map(x=>x[1]));
 const tp=[...T].map(([k,name])=>{const l=ps.filter(x=>x[0].t==k),a=l.reduce((s,x)=>s+x[1].n,0);return[name,a?Math.round(l.reduce((s,x)=>s+x[1].ok,0)/a*100):null,a]}).filter(x=>x[2]).sort((a,b)=>a[1]-b[1]);
 const bad=ps.filter(x=>x[1].w).sort((a,b)=>b[1].e-a[1].e||b[1].w-a[1].w).slice(0,40);
 $('st').innerHTML=`<div class="nums"><div><b>${Math.round(ok/n*100)}%</b>верных ответов</div><div><b>${n}</b>ответов всего</div><div><b>${ps.filter(x=>x[1].s>=3).length}</b>выучено из ${W.size}</div><div><b>${errs().length}</b>в ошибках</div></div>
 <h2>Ответы за 14 дней</h2><div class="days">${D.map(([d,v])=>`<div>${v||''}<i style="height:${v/mx*115}px"></i><span>${d}</span></div>`).join('')}</div>
 <div class="cols eq"><div><h2>Ошибки</h2>${bad.length?`<p><button class="pri" id="st-e" ${errs().length?'':'disabled'}>Тест из ошибок</button></p>`+bad.map(([w,p])=>`<div class="t"><b>${esc(w.en)}</b> — ${esc(w.ru)}<p class="mut">${plural(p.w,'ошибка','ошибки','ошибок')}, верно ${p.ok} из ${p.n}${p.e?'':'. Исправлено'}</p></div>`).join(''):'<p>Ошибок ещё не было.</p>'}</div><div>
 <h2>Точность по темам</h2><div class="acc tests">${tp.map(([a,b])=>`<div class="t"><div class="row"><b>${esc(a)}</b><span>${b}%</span></div><div class="bar"><i style="width:${b}%"></i></div></div>`).join('')}</div>
 <h2>Последние тесты</h2>${lg.slice(0,10).map(l=>`<div class="t"><div class="row"><span>${esc(l.name||'Общий тест')}, ${new Date(l.t).toLocaleString('ru',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}</span><b>${l.ok} из ${l.n}</b></div></div>`).join('')}</div></div>`;
 if($('st-e'))$('st-e').onclick=goErr}
// отчёт для репетитора: данные целиком лежат в ссылке после #r=
const HOSTED=/^https?:$/.test(location.protocol)&&!window.claude;
const dayKey=t=>new Date(t).toLocaleDateString('ru',{day:'numeric',month:'numeric'}),days14=t=>[...Array(14)].map((_,i)=>{const d=new Date(t);d.setDate(d.getDate()-13+i);return dayKey(d)});
function collect(){const ps=[...W.values()].map(w=>[w,P(w.id)]).filter(x=>x[1].n),sum=(l,k)=>l.reduce((s,x)=>s+x[1][k],0),D=days14(now()),d=D.map(()=>0);
 for(const l of Object.values(S.log))if(now()-l.t<14*864e5){const i=D.indexOf(dayKey(l.t));if(i>=0)d[i]+=l.n}
 const w=ps.filter(x=>x[1].w).sort((a,b)=>b[1].e-a[1].e||b[1].w-a[1].w).slice(0,20).map(([w,p])=>[w.en,w.own?w.ru.slice(0,80):0,p.w,p.ok,p.n,p.e?1:0]);
 const tp=[...T.keys()].map(k=>{const l=ps.filter(x=>x[0].t==k),n=sum(l,'n');return[k,n?Math.round(sum(l,'ok')/n*100):0,n]}).filter(x=>x[2]).sort((a,b)=>a[1]-b[1]).slice(0,12);
 return{v:1,who:$('r-who').value.trim().slice(0,40),t:now(),n:sum(ps,'n'),ok:sum(ps,'ok'),l:ps.filter(x=>x[1].s>=3).length,e:errs().length,d,w,tp}}
const enc=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const num=x=>typeof x=='number'&&isFinite(x)&&x>=0;
function dec(s){try{const o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
 return o.v==1&&[o.t,o.n,o.ok,o.l,o.e].every(num)&&o.n>0&&o.d.length==14&&o.d.every(num)&&Array.isArray(o.w)&&o.w.every(w=>typeof w[0]=='string'&&w.slice(2).every(num))&&Array.isArray(o.tp)&&o.tp.every(t=>num(t[1])&&t[1]<=100)?o:null}catch{return null}}
const ruOf=w=>w[1]||W.get(w[0])?.ru||'',dateOf=t=>new Date(t).toLocaleDateString('ru',{day:'numeric',month:'long',year:'numeric'});
const asText=r=>`Словарик${r.who?', '+r.who:''}, ${dateOf(r.t)}\nВерных ответов: ${Math.round(r.ok/r.n*100)}% (${r.ok} из ${r.n})\nВыучено слов: ${r.l}, сейчас в ошибках: ${r.e}\n${r.w.length?'\nТрудные слова:\n'+r.w.map(w=>`${w[0]} — ${ruOf(w)} (${plural(w[2],'ошибка','ошибки','ошибок')})`).join('\n')+'\n':''}\nСлабые темы:\n${r.tp.slice(0,5).map(t=>`${T.get(t[0])||'Другое'}: ${t[1]}%`).join('\n')}`;
async function give(text,done){const o=$('r-out');o.value=text;try{await navigator.clipboard.writeText(text);o.hidden=true;$('r-m').textContent=done}catch{o.hidden=false;o.select();$('r-m').textContent='Скопируйте отчёт из поля ниже'}}
$('r-link').hidden=!HOSTED;
$('r-link').onclick=async()=>{const url=location.href.split('#')[0]+'#r='+enc(collect());if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:'Моя статистика по словам',url});return}catch(e){if(e.name=='AbortError')return}}give(url,'Ссылка на отчёт скопирована, отправьте её репетитору')};
$('r-text').onclick=()=>give(asText(collect()),'Отчёт скопирован, вставьте его в сообщение');
let R=null;
function report(){if(!R){$('rp').innerHTML='<h1>Отчёт не открылся</h1><p>Ссылка неполная. Попросите прислать её ещё раз.</p><p><a href="#train" style="color:var(--link);font-weight:600">Открыть словарик</a></p>';return}
 const D=days14(R.t),mx=Math.max(1,...R.d),known=R.w.map(w=>w[0]).filter(i=>W.has(i));
 $('rp').innerHTML=`<h1>${R.who?'Статистика: '+esc(R.who):'Статистика ученика'}</h1><p>Отчёт на ${dateOf(R.t)}</p><div class="nums"><div><b>${Math.round(R.ok/R.n*100)}%</b>верных ответов</div><div><b>${R.n}</b>ответов всего</div><div><b>${R.l}</b>слов выучено</div><div><b>${R.e}</b>сейчас в ошибках</div></div>
 <h2>Трудные слова</h2>${R.w.length?R.w.map(w=>`<div class="t"><div class="row"><span><b>${esc(w[0])}</b> — ${esc(ruOf(w))}</span><span>${w[2]} из ${w[4]}</span></div><div class="bar"><i style="width:${Math.min(100,w[2]/Math.max(1,w[4])*100)}%"></i></div></div>`).join('')+'<p class="mut">Число справа: сколько раз ошибка из всех ответов на это слово.</p>':'<p>Ошибок пока нет.</p>'}${known.length?'<p><button class="pri" id="rp-go">Пройти тест по этим словам</button></p>':''}
 <h2>Точность по темам</h2><div class="acc tests">${R.tp.map(t=>`<div class="t"><div class="row"><b>${esc(T.get(t[0])||'Другое')}</b><span>${t[1]}%</span></div><div class="bar"><i style="width:${t[1]}%"></i></div></div>`).join('')}</div>
 <h2>Ответы за 14 дней</h2><div class="days">${R.d.map((v,i)=>`<div>${v||''}<i style="height:${v/mx*115}px"></i><span>${D[i]}</span></div>`).join('')}</div>`;
 if(known.length)$('rp-go').onclick=()=>start(known,'Трудные слова','mix')}
$('x-c').onclick=async()=>{const t=$('x-t');t.value=JSON.stringify(S);t.select();try{await navigator.clipboard.writeText(t.value);$('x-m').textContent='Код скопирован'}catch{$('x-m').textContent='Код выделен, скопируйте его вручную'}};
$('x-l').onclick=()=>{let o;try{o=JSON.parse($('x-t').value)}catch{}const good=o&&typeof o=='object'&&PARTS.every(k=>o[k]&&typeof o[k]=='object'&&Object.values(o[k]).every(r=>r&&typeof r.t=='number'))&&Object.values(o.tests).every(t=>Array.isArray(t.ids))&&Object.values(o.words).every(w=>w.en&&w.ru&&POS[w.pos]);
 if(!good){$('x-m').textContent='Код не подошёл. Скопируйте его целиком и вставьте ещё раз';return}merge(o);save();own();render();$('x-t').value='';$('x-m').textContent='Прогресс загружен'};
// ---- разделы
const V=['train','words','tests','stats','report'];let view='train';
function show(v){view=v;if(Q&&!Q.cur&&!Q.queue.length)close();V.forEach(x=>$('v-'+x).hidden=x!=v);document.querySelectorAll('#nav a').forEach(a=>a.hash=='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));render()}
function render(){if(view=='train'){if(!Q)setup()}else if(view=='words'){topics('w-topic',F.topic);MIXN();list()}else if(view=='tests')tests();else if(view=='report')report();else stats();dock()}
const openReport=()=>{if(!location.hash.startsWith('#r='))return false;R=dec(location.hash.slice(3));show('report');scrollTo(0,0);return true};
addEventListener('hashchange',()=>{if(openReport())return;const v=location.hash.slice(1);if(V.includes(v)&&v!='report'&&v!=view){show(v);scrollTo(0,0)}});
const IN=['a-en','a-ru','a-ex','a-pos','d-name'],hot=window.claude?.hot;
hot?.snapshot?.(()=>({Q,F,sel:[...sel],f:IN.map(i=>$(i).value),add:$('addbox').open}));
const boot=d=>{own();if(d?.F){Object.assign(F,d.F);$('w-q').value=F.q;posSeg();d.sel?.forEach(i=>sel.add(i));d.f?.forEach((x,k)=>$(IN[k]).value=x);$('addbox').open=d.add}
 const h=location.hash.slice(1);if(!openReport())show(V.includes(h)&&h!='report'?h:'train');if(d?.Q?.cur&&W.has(d.Q.cur.i)){Q=d.Q;draw()}connect()};
hot?.ready?hot.ready(boot):boot(hot?.data);
}
