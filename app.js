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
const KEY='slovarik1',PARTS=['p','tests','words','log','ach'];
let S={p:{},tests:{},words:{},log:{},ach:{}},cfg={pos:'',topic:'',dir:'mix',time:7,n:20,nb:true};
const merge=o=>{let ch=false;for(const k of PARTS)for(const i in o?.[k]||{}){const r=o[k][i];if(r&&(!S[k][i]||r.t>S[k][i].t)){S[k][i]=r;ch=true}}return ch};
const ahead=o=>PARTS.some(k=>Object.keys(S[k]).some(i=>!o?.[k]?.[i]||S[k][i].t>o[k][i].t));
try{merge(JSON.parse(localStorage[KEY]||'{}'));Object.assign(cfg,JSON.parse(localStorage[KEY+'cfg']||'{}'))}catch{}
let doc=null,ready=false,tm=0,busy=false;
async function push(){if(!doc||!ready)return;if(busy){tm=setTimeout(push,1500);return}busy=true;
 try{await doc.set({json:JSON.stringify(S),t:now()});}catch{}busy=false}
function save(){const l=Object.keys(S.log).sort((a,b)=>S.log[b].t-S.log[a].t);l.slice(400).forEach(i=>delete S.log[i]);
 try{localStorage[KEY]=JSON.stringify(S)}catch{}clearTimeout(tm);tm=setTimeout(push,1500)}
const saveCfg=()=>{try{localStorage[KEY+'cfg']=JSON.stringify(cfg)}catch{}};
async function connect(){try{const[db,u]=await Promise.all([window.claude?.use?.('db'),window.claude?.use?.('user')]);const id=await u?.id?.();if(!db||!id)return;
 doc=db.doc('data/users/'+id+'/progress');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache&&!s.exists)return;let r={};try{if(s.exists)r=JSON.parse(s.data().json)}catch{}
  const ch=merge(r);if(!s.metadata?.fromCache){ready=true;if(ahead(r))save()}
  if(ch){try{localStorage[KEY]=JSON.stringify(S)}catch{}own();if(!Q)render()}},()=>{})}catch{}}
function own(){for(const[k,w]of W)if(w.own)W.delete(k);for(const i in S.words){const o=S.words[i];if(!o.d)W.set(i,{id:i,en:o.en,ru:o.ru,ex:o.ex||'',pos:o.pos,t:'own',own:1})}
 if([...W.values()].some(w=>w.own))T.set('own','Добавленные мной');else T.delete('own');gput()}
// ---- словарик из Google-документа: ссылка и слова лежат только в этом браузере
const HOSTED=/^https?:$/.test(location.protocol)&&!window.claude;
const GK=KEY+'doc',gnorm=s=>s.toLowerCase().replace(/\(.*?\)/g,'').replace(/^to\s+(be\s+)?(?=\w)/,'').replace(/[.…]+/g,' ').replace(/\s+/g,' ').trim();
// эти строки уже есть в словаре, там они выправлены и с примерами
const GOLD=new Set(`choose|catch|enjoy|agree|invite|i am sick and tired|carb|fats|protein|acquire knowledge|wisdom|put|whenever|disrupting|vice versa opposite|suggest|is less likely to be|according to|carried out|whites and yolks|this coming fall|mentally alert|miserable|overcast|be/feel under the weather|lungs|scale|oblique projection|proposal|commit|agree in principle|expire|pork|beef|ill|stomach|sick|headache|get well soon|roasted|rest of|obviously|bill|mortgage|lent|owed|borrower|worth smth|afford|filthy|hilarious|starving|delighted|terrified|boiling|enormous|owe his success|both and|neither or|either or|by the way|personality|appearance|mean`.split('|'));
let G=null;try{G=JSON.parse(localStorage[GK]||'null')}catch{}
const gsave=()=>{try{G?localStorage[GK]=JSON.stringify(G):localStorage.removeItem(GK)}catch{}};
const gpos=(en,ru)=>/^to\s/i.test(en)?'v':/\s/.test(en.trim())?'f':/(ть|ться|ти|чь)(?=$|[,;\s(])/.test(ru)?'v':/^\S+(ый|ий|ой|ая|ое|ые|ие)(?=$|[,;\s(])/.test(ru)&&!/(ние|тие|вие|ие)$/.test(ru.split(/[,;\s(]/)[0])?'a':/^\S+о$/.test(ru)&&/ly$/.test(en)?'r':'n';
function gput(){for(const[k,w]of W){if(w.gd)W.delete(k);else delete w.my}if(!G)return;
 const by=new Map();for(const w of W.values())if(w.pos!='p'){const k=gnorm(w.en.replace(/ \((noun|verb|adj).*/,''));if(!by.has(k))by.set(k,w)}
 for(const[en,ru]of G.rows){const k=gnorm(en);if(!k||GOLD.has(k))continue;const o=by.get(k);if(o){o.my=1;continue}
  const w={id:'g:'+k,en:en.replace(/^to\s+/i,''),ru,ex:'',pos:gpos(en,ru),t:'doc',gd:1};W.set(w.id,w);by.set(k,w)}}
const gref=s=>{const d=s.match(/(?:\/d\/|^)([\w-]{25,})/),t=s.match(/(?:tab=|:)(t\.\w+)/);return d?{id:d[1],tab:t?t[1]:''}:null};
function gread(html){const D=new DOMParser().parseFromString(html.replace(/src="data:[^"]*"/g,'').replace(/<\/p>|<br[^>]*>/g,' $&'),'text/html'),tx=e=>(e?.textContent||'').replace(/\s+/g,' ').trim(),out=[];
 for(const t of D.querySelectorAll('table')){const rows=[...t.rows].map(r=>[...r.cells].map(tx)),hd=rows[0]||[],cs=hd.map((c,i)=>/^(слово|word)/i.test(c)&&/^(перевод|translation)/i.test(hd[i+1]||'')?i:-1).filter(i=>i>=0);
  if(cs.length)for(const r of rows.slice(1))for(const i of cs){const en=(r[i]||'').slice(0,80),ru=(r[i+1]||'').slice(0,160);if(/[a-z]/i.test(en)&&ru)out.push([en,ru])}}
 return out}
async function gload(ref){const get=async tab=>{const c=new AbortController(),k=setTimeout(()=>c.abort(),45000);try{const q=await fetch(`https://docs.google.com/document/d/${ref.id}/export?format=html${tab?'&tab='+tab:''}`,{credentials:'omit',signal:c.signal});if(!q.ok)throw Error('http');return gread(await q.text())}finally{clearTimeout(k)}};
 let rows=await get(ref.tab);if(!rows.length&&ref.tab){rows=await get('');ref={...ref,tab:''}}return{...ref,rows,t:now()}}
let gbusy=false;
async function gsync(ref,first){if(gbusy)return;gbusy=true;$('g-m').textContent='Читаю документ…';$('g-go').disabled=true;const was=new Set((G?.rows||[]).map(r=>gnorm(r[0])));
 try{const g=await gload(ref);if(!g.rows.length)$('g-m').textContent='Не нашлось таблицы, где столбцы называются «Слово» и «Перевод».';
  else{G=g;gsave();own();const nw=g.rows.filter(r=>{const k=gnorm(r[0]);return!was.has(k)&&!GOLD.has(k)}).length;$('g-u').value='';gshow();if(!Q)render();if(first)toast('Словарик подключён: '+words(g.rows.length));else if(nw)toast('Из документа добавлено: '+words(nw))}}
 catch{$('g-m').textContent=first?'Документ не открылся. Проверьте ссылку и доступ: «Все, у кого есть ссылка».':'Не получилось обновить, слова остались прежними.'}
 gbusy=false;$('g-go').disabled=false}
function gshow(){$('docbox').hidden=!HOSTED;$('g-off').hidden=!G;$('g-u').hidden=!!G;$('g-go').textContent=G?'Обновить сейчас':'Подключить';
 $('g-h').textContent=G?'Словарик из Google-документа подключён':'Подключить словарик из Google-документа';
 if(G){$('g-p').textContent='Новые строки таблицы появляются в теме «Мой словарик».';$('g-m').textContent=`В таблице ${words(G.rows.length)}. Обновлено ${new Date(G.t).toLocaleString('ru',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}`}else $('g-p').textContent='Вставьте ссылку на документ. Сайт найдёт в нём таблицу «Слово — Перевод» и будет сам забирать новые слова при каждом открытии.'}
$('g-go').onclick=()=>{if(G)return gsync({id:G.id,tab:G.tab});const x=gref($('g-u').value.trim());if(!x){$('g-m').textContent='Это не похоже на ссылку на Google-документ.';return}gsync(x,true)};
$('g-off').onclick=()=>{const o=G;G=null;gsave();own();gshow();$('g-m').textContent='';render();toast('Документ отключён',()=>{G=o;gsave();own();gshow();render()})};
const hunt=w=>'https://wooordhunt.ru/word/'+encodeURIComponent((w.en||w).replace(/\(.*?\)|\b(smth|sth|sb|somebody|something)\b/g,'').replace(/[^A-Za-zА-Яа-яЁё' -]/g,' ').trim().replace(/\s+/g,' ').toLowerCase()).replace(/%20/g,'+');
const huntA=w=>`<a class="lnk" href="${esc(hunt(w))}" target="_blank" rel="noopener" aria-label="${esc(w.en)} на wooordhunt">Перевод</a>`;
const P=i=>S.p[i]||{n:0,ok:0,s:0,e:0},learned=i=>P(i).s>=3,errs=()=>[...W.keys()].filter(i=>P(i).e);
const pool=(pos,t)=>[...W.values()].filter(w=>(!pos||w.pos==pos)&&(!t||w.t==t||(t=='doc'&&w.my)));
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
 const nm=nearest();const tp=[...T].filter(([k])=>k!='basic').map(([k,n])=>{const l=pool('',k);return{k,n,c:l.length,d:l.filter(w=>learned(w.id)).length,e:l.filter(w=>P(w.id).e).length}}).filter(x=>x.c).sort((a,b)=>b.e-a.e).slice(0,8);
 $('under').innerHTML=`<div class="dash"><div class="pan rg">${ring(pc,pc&&pc<1?'<1%':Math.round(pc)+'%')}<div><h3 style="margin:0">Выучено ${words(L)}</h3><p class="mut">из ${W.size}. Слово выучено после трёх верных ответов подряд.</p></div></div><div class="pan"><h3>${any?'Ответы за неделю':'Здесь будет ваша неделя'}</h3><div class="wk">${wk.map(([d,v])=>`<div>${v||''}<i class="${v?'':'z'}" style="height:${v/mx*62}px"></i>${d}</div>`).join('')}</div></div><div class="pan"><h3>Дней подряд</h3><p class="big">${st}</p><p class="mut">${st?(C[back(0).toDateString()]?'Сегодня вы уже занимались.':'Пройдите тест сегодня, чтобы не прервать серию.'):'Серия начнётся с первого теста.'}</p></div>${nm?`<div class="pan"><h3>Ближайшая медаль</h3><div class="nm">${medal(nm.n,nm.tier)}<div><b>${nm.name}</b><p class="mut">${nm.f(nm.n)}</p><a class="lnk" style="padding:0" href="#medals">Все медали</a></div></div></div>`:''}</div><h2>Быстрый тест по теме</h2><div class="tiles">${tp.map(x=>`<button class="tile" data-tp="${x.k}">${ring(x.d/x.c*100,Math.round(x.d/x.c*100))}<span>${esc(x.n)}<small>${x.e?plural(x.e,'слово','слова','слов')+' в ошибках':words(x.c)}</small></span></button>`).join('')}</div>`}
// ---- медали
const MED=[['Тесты','test',[[1,'Первый шаг'],[5,'Разминка'],[10,'Десятка'],[20,'Вошло в привычку'],[50,'Марафон'],[100,'Сотня']],n=>plural(n,'пройденный тест','пройденных теста','пройденных тестов')],
 ['Выученные слова','word',[[10,'Первые слова'],[50,'Копилка'],[100,'Словарный запас'],[300,'Эрудит'],[1000,'Ходячий словарь']],n=>plural(n,'выученное слово','выученных слова','выученных слов')],
 ['Дни подряд','day',[[3,'Три дня'],[7,'Неделя'],[14,'Две недели'],[30,'Месяц']],n=>plural(n,'день','дня','дней')+' подряд'],
 ['Работа над ошибками','fix',[[1,'Исправлено'],[25,'Упорство'],[100,'Ошибок не боюсь']],n=>plural(n,'исправленная ошибка','исправленные ошибки','исправленных ошибок')],
 ['Тесты без ошибок','top',[[1,'Чисто'],[5,'Точность'],[20,'Снайпер']],n=>plural(n,'тест','теста','тестов')+' без ошибок'],
 ['Ответы','ans',[[100,'Разогрев'],[1000,'Тысяча'],[5000,'Не остановить']],n=>plural(n,'ответ','ответа','ответов')]];
const TIER=[['#c9763f','#f0b387'],['#8391a5','#d5dee9'],['#e0a100','#ffe07a'],['#d0142f','#ff9dab'],['#5a35d6','#c7b6ff'],['#0a7d55','#8fe3c0']];
const medal=(n,t)=>{const[c,l]=TIER[t],s=String(n);return`<svg viewBox="0 0 100 116" aria-hidden="true"><path d="M28 4h18l10 34H40zM72 4H54L44 38h16z" fill="${c}"/><path d="M28 4h9l10 34h-7zM72 4h-9L53 38h7z" fill="${l}"/><circle cx="50" cy="74" r="38" fill="${c}"/><circle cx="50" cy="74" r="31" fill="${l}"/><circle cx="50" cy="74" r="26" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round"/><text x="50" y="75" text-anchor="middle" dominant-baseline="middle" style="font:700 ${[0,28,24,18,14][s.length]}px var(--hd)" fill="#1d1214">${s}</text></svg>`};
const full=l=>l.f||l.n>=10;
function score(){const L=Object.values(S.log),pp=Object.values(S.p),dn=[...new Set(L.map(l=>{const d=new Date(l.t);return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5}))].sort((a,b)=>a-b);let best=0,c=0;dn.forEach((d,i)=>{c=i&&d-dn[i-1]==1?c+1:1;best=Math.max(best,c)});
 return{test:L.filter(full).length,word:[...W.keys()].filter(learned).length,day:best,fix:pp.filter(p=>p.w&&!p.e).length,top:L.filter(l=>l.n>=10&&l.ok==l.n).length,ans:pp.reduce((s,p)=>s+p.n,0)}}
const ALLM=MED.flatMap(([g,k,l,f])=>l.map(([n,name],i)=>({id:k+n,k,n,name,f,tier:i})));
// полученная медаль остаётся навсегда, даже если счётчик потом уменьшится
function award(){const s=score(),nw=ALLM.filter(m=>s[m.k]>=m.n&&!S.ach[m.id]);nw.forEach(m=>S.ach[m.id]={t:now()});if(nw.length)save();return nw}
const nearest=()=>{const s=score();return ALLM.filter(m=>!S.ach[m.id]).map(m=>({...m,v:Math.min(s[m.k],m.n)})).filter((m,i,l)=>l.findIndex(x=>x.k==m.k)==i).sort((a,b)=>b.v/b.n-a.v/a.n||a.n-b.n)[0]};
function medals(){award();const s=score(),got=ALLM.filter(m=>S.ach[m.id]).length,x=nearest();
 $('m-top').innerHTML=`<div class="next">${x?`${medal(x.n,x.tier)}<div><p class="big" style="margin:0">${got} из ${ALLM.length} медалей</p><p style="margin:6px 0 0">Ближайшая: <b>${x.name}</b>, ${x.f(x.n)}. Сейчас ${x.v} из ${x.n}.</p><div class="bar"><i style="width:${x.v/x.n*100}%"></i></div></div>`:'<p class="big">Собраны все медали</p>'}</div>`;
 $('m-body').innerHTML=zoo()+'<div class="mg">'+MED.map(([g,k])=>`<div><h2>${g}</h2><div class="mds">${ALLM.filter(m=>m.k==k).map(m=>{const a=S.ach[m.id];return`<div class="md${a?'':' off'}">${medal(m.n,m.tier)}<b>${m.name}</b>${m.f(m.n)}${a?`<br><span class="mut">Получена ${new Date(a.t).toLocaleDateString('ru',{day:'numeric',month:'long'})}</span>`:`<div class="bar"><i style="width:${Math.min(1,s[k]/m.n)*100}%"></i></div><span class="mut">${Math.min(s[k],m.n)} из ${m.n}</span>`}</div>`}).join('')}</div></div>`).join('')+'</div><p class="mut" style="margin-top:24px">Тест засчитывается, если пройти его до конца или ответить хотя бы на 10 вопросов.</p>'}
// ---- зверушки: рисунок собирается из ушей, головы и мордочки, настроение меняет глаза и рот
const PETS=[['cat','Кот Дедлайн',0,'Начнёт учить завтра. Честно.'],['dog','Пёс Окей',10,'Ничего не понял, но очень рад.'],['frog','Жаба Среда',30,'It is Wednesday, my dudes.'],['hog','Ёж Артикль',75,'Колется, когда забывают the.'],['coon','Енот Словарь',150,'Тащит в нору всё, что плохо лежит. Даже неправильные глаголы.'],['peng','Пингвин Present Perfect',300,'Никто не знает, когда он пришёл, но он уже здесь.'],['capy','Капибара Дзен',600,'Ошибка? Бывает. Чай будешь?'],['goose','Гусь Экзаменатор',1000,'Мир, дружба, контрольная.']];
const PCOL={cat:['#f6a04d','#ffe3c2'],dog:['#d98b45','#fff1dc'],frog:['#6cc04a','#d9f5b8'],hog:['#8a6242','#f7dcb9'],coon:['#8d94a3','#e9ecf2'],peng:['#2b3350','#fff'],capy:['#a9713f','#c98f58'],goose:['#fff','#fff']};
function pet(k,m='ok'){const[c,l]=PCOL[k],d='#1d1214',dy=k=='frog'?-14:0,ex=k=='frog'?22:16,ln=(p,w=3.5)=>`<path d="${p}" fill="none" stroke="${d}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,two=f=>f(60-ex)+f(60+ex),ey=62+dy;
 const ears={cat:`<path d="M26 52 24 16l28 18zM94 52l2-36-28 18z" fill="${c}"/><path d="M32 42l-2-16 13 9zM88 42l2-16-13 9z" fill="#ff9dab"/>`,dog:`<path d="M30 34C12 30 8 56 16 74c8 6 16-6 20-20zM90 34c18-4 22 22 14 40-8 6-16-6-20-20z" fill="#9c5a24"/>`,frog:`<circle cx="38" cy="44" r="18" fill="${c}"/><circle cx="82" cy="44" r="18" fill="${c}"/>`,hog:`<polygon points="${[...Array(36)].map((_,i)=>{const q=i*Math.PI/18,R=i%2?43:55;return(60+R*Math.sin(q)).toFixed(1)+','+(64-R*Math.cos(q)).toFixed(1)}).join(' ')}" fill="#5a3d28"/>`,coon:`<circle cx="30" cy="34" r="14" fill="${c}"/><circle cx="90" cy="34" r="14" fill="${c}"/><circle cx="30" cy="35" r="7" fill="#3c4250"/><circle cx="90" cy="35" r="7" fill="#3c4250"/>`,peng:`<path d="M60 32c-8-4-9-12-5-17 1 5 4 5 5 0 2 5 5 5 8 1 1 7-2 13-8 16z" fill="#2b3350"/>`,capy:`<ellipse cx="32" cy="34" rx="10" ry="9" fill="#7d4f28"/><ellipse cx="88" cy="34" rx="10" ry="9" fill="#7d4f28"/>`,goose:`<path d="M60 34c-12-3-18-14-15-23 3 5 7 6 9 1 0-5 3-9 7-11 0 6 3 9 7 7 3-1 5 0 8 3-6 2-4 18-16 23z" fill="#fff" stroke="#cfd6e2" stroke-width="3" stroke-linejoin="round"/>`}[k];
 const head=k=='capy'?`<rect x="20" y="28" width="80" height="82" rx="32" fill="${c}"/>`:k=='goose'?`<ellipse cx="60" cy="66" rx="36" ry="42" fill="#fff" stroke="#cfd6e2" stroke-width="3"/>`:k=='frog'?`<ellipse cx="60" cy="72" rx="46" ry="36" fill="${c}"/>`:`<ellipse cx="60" cy="68" rx="${k=='hog'?36:42}" ry="${k=='hog'?34:40}" fill="${k=='hog'?l:c}"/>`;
 const face={cat:`<ellipse cx="60" cy="82" rx="20" ry="15" fill="${l}"/>${ln('M12 74l16 3M12 86l16-2M108 74l-16 3M108 86l-16-2',2)}`,dog:`<ellipse cx="60" cy="84" rx="24" ry="19" fill="${l}"/><circle cx="44" cy="48" r="4" fill="${l}"/><circle cx="76" cy="48" r="4" fill="${l}"/>`,frog:`<ellipse cx="60" cy="86" rx="32" ry="17" fill="${l}"/><circle cx="38" cy="48" r="12" fill="#fff"/><circle cx="82" cy="48" r="12" fill="#fff"/>`,hog:'',coon:`<path d="M22 60c10-14 28-8 34 2l-6 14c-10 6-24 2-28-16zM98 60c-10-14-28-8-34 2l6 14c10 6 24 2 28-16z" fill="#3c4250"/><ellipse cx="60" cy="86" rx="18" ry="14" fill="${l}"/><circle cx="44" cy="62" r="8" fill="#fff"/><circle cx="76" cy="62" r="8" fill="#fff"/>`,peng:`<path d="M60 56c-8-16-34-10-32 14 2 20 16 34 32 34s30-14 32-34c2-24-24-30-32-14z" fill="#fff"/>`,capy:`<rect x="34" y="72" width="52" height="34" rx="16" fill="${l}"/><circle cx="60" cy="19" r="11" fill="#ff9a1f"/><path d="M60 9c3-6 9-6 12-4-3 5-8 6-12 4z" fill="#3f9c3a"/>`,goose:`<circle cx="34" cy="78" r="6" fill="#ffc2cb"/><circle cx="86" cy="78" r="6" fill="#ffc2cb"/>`}[k];
 const bird=k=='peng'||k=='goose',eye=m=='cool'?`<path d="M${60-ex-15} ${ey-9}h${ex*2+30}v5c0 11-5 15-13 15s-13-5-14-13h-${Math.max(4,ex*2-24)}c-1 8-6 13-14 13s-13-4-13-15z" fill="${d}"/>${ln(`M${60-ex-7} ${ey-3}l6 6M${60+ex-7} ${ey-3}l6 6`,2.5).replace(d,'#fff')}`:m=='joy'?two(x=>ln(`M${x-7} ${ey+3}q7-10 14 0`)):m=='shock'?two(x=>`<circle cx="${x}" cy="${ey}" r="9" fill="#fff" stroke="${d}" stroke-width="3"/><circle cx="${x}" cy="${ey}" r="3" fill="${d}"/>`):two(x=>`<circle cx="${x}" cy="${ey}" r="6" fill="${d}"/><circle cx="${x+2}" cy="${ey-2}" r="2" fill="#fff"/>`)+(m=='sad'?ln(`M${60-ex-9} ${ey-10}l12-5M${60+ex+9} ${ey-10}l-12-5`,3)+`<path d="M${60+ex+4} ${ey+9}c5 7 5 11 0 11s-5-4 0-11z" fill="#4aa8ff"/>`:'');
 const my=k=='frog'?82:90,nose=bird?`<path d="M44 76q16-10 32 0-4 ${m=='joy'||m=='shock'?24:12}-16 ${m=='joy'||m=='shock'?24:12}t-16-${m=='joy'||m=='shock'?24:12}z" fill="#ff8a1f"/>${ln('M46 77q14 5 28 0',2.5)}`:k=='frog'?ln('M56 68v1M64 68v1',3):`<path d="M53 ${my-14}h14q-1 8-7 8t-7-8z" fill="${d}"/>`;
 const mouth=bird?'':m=='joy'?`<path d="M48 ${my-3}h24q-1 16-12 16T48 ${my-3}z" fill="${d}"/><path d="M53 ${my+8}q7-6 14 0-3 5-7 5t-7-5z" fill="#ff7d92"/>`:m=='shock'?`<ellipse cx="60" cy="${my+3}" rx="6" ry="8" fill="${d}"/>`:m=='sad'?ln(`M50 ${my+6}q10-9 20 0`):ln(k=='frog'?`M36 ${my}q24 14 48 0`:`M49 ${my}q5 7 11 0 6 7 11 0`);
 return`<svg class="pet" viewBox="0 0 120 120" aria-hidden="true">${ears}${head}${face}${eye}${nose}${mouth}</svg>`}
const MEME={ok:['Изи.','Хорош!','Мозг: включён.','Репетитор прослезился.','Плюс слово, плюс вайб.','Это было красиво.','London is the capital, а ты молодец.','Так, а кто это у нас такой умный?','Чётко, как в словаре.','Записал в резюме: Advanced.','Спикаю с уважением.','Вот это поворот. Верный.'],
 hot:['Кто-нибудь, остановите это!','Носитель языка нервно курит в сторонке.','Словарь просит автограф.','Серия! Не дышим.','Это уже не удача, это английский.'],
 no:['Ну, почти. Нет.','Let me speak from my heart… мимо.','Это не ошибка, это сюжет.','Мозг: вышел, буду через 5 минут.','Бывает. Делаем вид, что так и надо.','Слово обиделось и ещё вернётся.','Уверенно! Неправильно, но уверенно.','Шекспир бы понял. Но это не точно.','Минус слово, плюс опыт.','Звучало убедительно.'],
 late:['Ты тут? Моргни два раза.','Время ушло. По-английски, не прощаясь.','Загрузка… 99%.','Пока думали, слово состарилось.','Таймер: 1. Мозг: 0.'],
 r0:['Главное не победа. Повторим?','План был другой, но план был.','Дальше только вверх, проверено.'],r1:['Нормально. Жить можно, заказать кофе тоже.','Половина мозга уже в Лондоне.','Крепкий середнячок, уважаемо.'],r2:['Royal family одобряет.','Вот это уровень. Чай уже остывает в Букингеме.','Можно ставить «fluent» в профиль. Почти.'],
 hi:['Десять слов, и можно мемы.','Один тестик, и всё. Ну два.','Слова сами себя не выучат. Я проверял.','Дуолингова сова уже нервничает.','Завтра = never. Давай сегодня.','Учим, пока чай горячий.']};
const lastM={},meme=k=>{const l=MEME[k].filter(x=>x!=lastM[k]);return lastM[k]=l[Math.floor(Math.random()*l.length)]};
const rights=()=>Object.values(S.p).reduce((s,p)=>s+p.ok,0),mine=()=>PETS.filter(p=>!p[2]||S.ach['z'+p[0]]),anyPet=()=>{const l=mine();return l[Math.floor(Math.random()*l.length)][0]};
function tame(){const n=rights(),nw=PETS.filter(p=>p[2]&&n>=p[2]&&!S.ach['z'+p[0]]);nw.forEach(p=>S.ach['z'+p[0]]={t:now()});if(nw.length)save();return nw}
const say2=(k,m,t,b='')=>`<div class="say">${pet(k,m)}<div>${b?`<b>${b}</b>`:''}<p>${esc(t)}</p></div></div>`;
const zoo=()=>{tame();const n=rights();return`<h2>Зверушки</h2><p style="margin-top:0">Открываются за верные ответы. Сейчас их ${n}. Потом зверушки сами комментируют ваши тесты.</p><div class="zoo">${PETS.map(([k,name,need,bio])=>!need||S.ach['z'+k]?`<div class="md">${pet(k,'joy')}<b>${name}</b>${bio}</div>`:`<div class="md shy">${pet(k)}<b>Кто это?</b>${plural(need,'верный ответ','верных ответа','верных ответов')}<div class="bar"><i style="width:${n/need*100}%"></i></div><span class="mut">${n} из ${need}</span></div>`).join('')}</div>`};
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
let sample=null;$('hi').innerHTML=say2(anyPet(),'ok',meme('hi'));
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
 const row=(Q.hist||[]).slice(-5),hot=ok&&row.length==5&&row.every(Boolean);c.pet??=ok?hot?[anyPet(),'cool',meme('hot')]:[anyPet(),'joy',meme('ok')]:c.did<0?[anyPet(),'shock',meme('late')]:[anyPet(),'sad',meme('no')];
 $('q-f').innerHTML=`${say2(...c.pet,ok?'Правильно!':c.did<0?'Время вышло. Слово скоро появится снова.':'Ошибка. Слово скоро появится снова.')}${c.d=='p'?`<p><b>${esc(w.en)}</b> — ${esc(w.ru)}<br>${esc(w.ex)}</p>`:c.d=='ant'?`<p><b>${esc(w.en)}</b> — ${esc(w.ru)}<br>${esc(w.ex)}</p>`:''}<div class="row" style="margin-top:14px"><button class="pri" id="q-next">Дальше</button>${sayBtn(w.ex||w.en)}${c.d=='p'?'':huntA(w)}</div>`;
 $('q-next').onclick=next;$('q-next').focus()}
$('q').onclick=e=>{const b=e.target.closest('[data-k]');if(b)answer(+b.dataset.k)};
document.addEventListener('keydown',e=>{if(!Q?.cur||$('v-train').hidden||e.ctrlKey||e.metaKey||e.altKey)return;if('123'.includes(e.key)&&e.key<=Q.cur.o.length)answer(e.key-1)});
$('q-stop').onclick=()=>Q&&(Q.cur?finish():close());
const close=()=>{clearInterval(timer);Q=null;$('quiz').hidden=true;$('setup').hidden=$('under').hidden=false;$('hi').innerHTML=say2(anyPet(),'ok',meme('hi'));$('q-stop').hidden=false;setup()};
function finish(){clearInterval(timer);const r=Q,end=r.n&&r.done>=r.all.length;r.cur=null;if(end&&S.log[r.id]){S.log[r.id]={...S.log[r.id],f:1,t:now()};save()}const nw=award(),nz=tame(),rt=r.n?r.ok/r.n:0,rk=rt>=.85?'r2':rt>=.5?'r1':'r0';$('q-stop').hidden=true;$('q-n').textContent=r.name||'Итог';
 $('q').innerHTML=`<p class="mut">Верных ответов</p><p class="big">${r.ok} из ${r.n}</p>${r.n?say2(anyPet(),{r0:'sad',r1:'ok',r2:'cool'}[rk],meme(rk)):''}${nz.length?`<div class="got"><p>${nz.length>1?'К вам пришли новые зверушки':'К вам пришла новая зверушка'}</p>${nz.map(p=>`<div>${pet(p[0],'joy')}<b>${p[1]}</b><br>${p[3]}</div>`).join('')}</div>`:''}${nw.length?`<div class="got"><p>${nw.length>1?'Новые медали':'Новая медаль'}</p>${nw.map(m=>`<div>${medal(m.n,m.tier)}<b>${m.name}</b><br>${m.f(m.n)}</div>`).join('')}</div>`:''}${r.bad.length?`<p><b>Ошибки в этом тесте</b></p>${r.bad.map(i=>{const w=W.get(i);return`<p style="margin:8px 0"><b>${esc(w.en)}</b> — ${esc(w.ru)}</p>`}).join('')}`:`<p>${r.n?'Без ошибок.':'Вы не ответили ни на один вопрос.'}</p>`}<div class="row" style="margin-top:20px">${r.bad.length?'<button class="pri" id="f-e">Повторить ошибки</button><button id="f-s">Сохранить ошибки как тест</button>':''}<button id="f-n">Новый тест</button></div>`;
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
function list(){const l=found();$('w-n').textContent=l.length?'Найдено: '+words(l.length):'Ничего не нашлось. Попробуйте другое слово или тему.';$('w-all').hidden=!l.length;$('more').hidden=l.length<=F.lim;$('list').hidden=!l.length;
 const seen=new Set(),pr=F.pos=='a'?l.filter(w=>{if(!w.ant||seen.has(w.id)||W.get(w.ant)?.pos!='a'||seen.has(w.ant))return false;seen.add(w.id);seen.add(w.ant);return true}):[];
 const h=x=>`<div><b>${esc(x.en)}</b>${esc(x.ru)}</div>`;const op=$('pairs').querySelector('details')?.open??true;
 $('pairs').innerHTML=pr.length?`<details ${op?'open':''}><summary>Пары антонимов: ${pr.length}</summary>${pr.map(w=>`<div class="pr">${h(w)}${h(W.get(w.ant))}</div>`).join('')}<p><button class="pri" id="pr-go">Тест на антонимы</button></p></details>`:'';
 if(pr.length)$('pr-go').onclick=()=>start(pick(pr.flatMap(w=>[w,W.get(w.ant)].filter(x=>x.ant)),cfg.n),'Антонимы','ant');
 $('list').innerHTML=l.slice(0,F.lim).map(w=>`<div class="wd"><input type="checkbox" data-id="${esc(w.id)}" ${sel.has(w.id)?'checked':''} aria-label="Выбрать ${esc(w.en)}"><p><b>${esc(w.en)}</b></p><div class="ru"><p>${esc(w.ru)}</p><p class="mut">${esc(w.ex||(w.gd?'Из Google-документа.':''))}${w.ant?` Антоним: ${esc(w.ant)}.`:''}${P(w.id).e?' В ошибках.':learned(w.id)?' Выучено.':''}</p></div><div class="act">${w.own?`<button data-del="${esc(w.id)}">Удалить</button>`:sayBtn(w.en)}${huntA(w)}</div></div>`).join('');dock()}
$('list').onchange=e=>{const i=e.target.dataset.id;if(i){e.target.checked?sel.add(i):sel.delete(i);dock()}};
$('list').onclick=e=>{const i=e.target.dataset.del;if(!i)return;const o=S.words[i];S.words[i]={...o,d:1,t:now()};sel.delete(i);save();own();render();toast('Слово удалено',()=>{S.words[i]={...o,t:now()};save();own();render()})};
$('w-all').onclick=()=>{found().forEach(w=>sel.add(w.id));list()};
function dock(){$('dock').hidden=!sel.size||$('v-words').hidden;$('d-n').textContent='Выбрано: '+sel.size}
$('d-x').onclick=()=>{sel.clear();list()};$('d-go').onclick=()=>start(shuf([...sel]),'Свой набор');
$('d-save').onclick=()=>{addTest($('d-name').value.trim()||'Мой тест от '+new Date().toLocaleDateString('ru'),sel);$('d-name').value='';sel.clear();list();toast('Тест создан, он в разделе «Тесты»')};
$('a-en').oninput=()=>$('a-tr').href=$('a-en').value.trim()?hunt($('a-en').value):'https://wooordhunt.ru/';
$('a-go').onclick=()=>{const en=$('a-en').value.trim(),ru=$('a-ru').value.trim();if(!en||!ru){$('a-msg').textContent='Нужны слово и перевод';return}
 if([...W.values()].some(w=>w.en.toLowerCase()==en.toLowerCase())){$('a-msg').textContent='Такое слово уже есть в словаре';return}
 S.words['u'+now()]={t:now(),en,ru,ex:$('a-ex').value.trim(),pos:$('a-pos').value};['a-en','a-ru','a-ex'].forEach(i=>$(i).value='');save();own();$('a-msg').textContent='Добавлено: '+en;topics('w-topic',F.topic);list()};
// ---- тесты и статистика
const GRP=[['Мои слова','#ffd23f',['own','doc','state']],['Предлоги','#ff8a4c',['ptime','pverb','padj','pplace']],['Люди и отношения','#ff7d92',['char','family','love','people','feel','body','health','clothes']],['Жизнь и быт','#0a9d6a',['food','house','shop','money','things','basic']],['Учёба и работа','#2447e0',['edu','work','jobs','eng','gram']],['Мир вокруг','#17a2c9',['trans','phone','device','sport','cinema','music','nature','society','crime']],['Слова по типам','#7a4be0',[]]];
const fresh=()=>[...W.values()].filter(w=>!P(w.id).n&&w.t!='basic'),old=()=>[...W.values()].filter(w=>P(w.id).n&&!P(w.id).e&&now()-P(w.id).t>2*864e5);
function tests(){const my=Object.entries(S.tests).filter(([,t])=>!t.d).sort((a,b)=>b[1].t-a[1].t),e=errs().length,o=old().length,qk=(at,ic,bg,fg,n,s,off)=>`<button class="qk" ${at} ${off?'disabled':''}><i style="background:${bg};color:${fg}">${ic}</i><span><b>${n}</b><small>${s}</small></span></button>`;
 $('t-top').innerHTML=qk('data-err','×','#ffe3e7','#a3122a','Мои ошибки',e?words(e)+'. Нужно два верных ответа подряд':'Пока пусто',!e)+qk('data-q="new"','+','#dff5ea','#0a6b45','Новые слова',words(fresh().length)+' ещё не встречались')+qk('data-q="old"','↻','#ffd23f','#1d1214','Повторение',o?words(o)+' пора освежить':'Слова появятся здесь через два дня после теста',!o)+qk('data-q="ant"','±','#e6ebff','#1d3cc4','Антонимы','Подберите противоположное слово')+qk('data-q="prep"','at','#ffe0cc','#8f2f06','Предлоги','Какой предлог пропущен')+qk('data-q="any"','?','#ece4ff','#4f2bc4','Сюрприз','10 случайных слов со всего словаря');
 const used=new Set(GRP.flatMap(g=>g[2])),tile=k=>{const l=pool('',k),d=l.filter(w=>learned(w.id)).length;return l.length?`<button class="tile" data-tp="${k}">${ring(d/l.length*100,Math.round(d/l.length*100))}<span>${esc(T.get(k))}<small>Выучено ${d} из ${l.length}</small></span></button>`:''};
 $('t-body').innerHTML=`<h2>Созданные мной</h2><div class="pan">${my.length?my.map(([i,t])=>`<div class="t"><div class="row"><div><b>${esc(t.name)}</b><p class="mut">${words(t.ids.filter(x=>W.has(x)).length)}</p></div><div class="row"><button data-dt="${esc(i)}">Удалить</button><button class="pri" data-my="${esc(i)}">Начать</button></div></div></div>`).join(''):'<p style="margin:0">Своих тестов пока нет. Отметьте слова в словаре и дайте набору название.</p><a class="lnk" style="padding:0" href="#words">Выбрать слова</a>'}</div>`+GRP.map(([n,c,l])=>`<h2 class="gh"><i style="background:${c}"></i>${n}</h2><div class="tiles" style="--red:${c}">${(l.length?l:[...T.keys()].filter(k=>!used.has(k))).filter(k=>T.has(k)).map(tile).join('')}</div>`).join('')}
$('t-top').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('err'in b.dataset)return goErr();const q=b.dataset.q,n=cfg.n||20,d=cfg.dir=='ant'?'mix':cfg.dir;
 if(q=='new')start(pick(fresh(),n),'Новые слова',d);else if(q=='old')start(old().sort((a,b)=>P(a.id).t-P(b.id).t).slice(0,n).map(w=>w.id),'Повторение',d);else if(q=='ant')start(pick(pool('a','').filter(w=>w.ant),n),'Антонимы','ant');else if(q=='prep')start(pick(pool('p',''),n),'Предлоги','mix');else if(q=='any')start(shuf([...W.keys()]).slice(0,10),'Сюрприз','mix')};
$('t-body').onclick=e=>{const b=e.target.closest('button'),d=b?.dataset;if(!d)return;if(d.my)start(shuf(S.tests[d.my].ids),S.tests[d.my].name);else if(d.tp)start(pick(pool('',d.tp),cfg.n),T.get(d.tp),cfg.dir=='ant'?'mix':cfg.dir);else if(d.dt){const o=S.tests[d.dt];S.tests[d.dt]={...o,d:1,t:now()};save();tests();toast('Тест удалён',()=>{S.tests[d.dt]={...o,t:now()};save();tests()})}};
function stats(){const ps=[...W.keys()].map(i=>[W.get(i),P(i)]).filter(x=>x[1].n),n=ps.reduce((a,x)=>a+x[1].n,0),ok=ps.reduce((a,x)=>a+x[1].ok,0);
 $('share').hidden=!n;if(!n){$('st-n').innerHTML='';$('st').innerHTML='<p>Здесь появятся точность, ошибки и график по дням. Пройдите первый тест, хватит и десяти слов.</p><p><a href="#train" style="color:var(--link);font-weight:600">К тренировке</a></p>';return}
 const dk=t=>new Date(t).toLocaleDateString('ru',{day:'numeric',month:'numeric'}),D=[...Array(14)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-13+i);return[dk(d),0]});
 const lg=Object.values(S.log).sort((a,b)=>b.t-a.t);for(const l of lg)if(now()-l.t<14*864e5){const x=D.find(y=>y[0]==dk(l.t));if(x)x[1]+=l.n}const mx=Math.max(1,...D.map(x=>x[1]));
 const tp=[...T].map(([k,name])=>{const l=ps.filter(x=>x[0].t==k),a=l.reduce((s,x)=>s+x[1].n,0);return[name,a?Math.round(l.reduce((s,x)=>s+x[1].ok,0)/a*100):null,a]}).filter(x=>x[2]).sort((a,b)=>a[1]-b[1]);
 const bad=ps.filter(x=>x[1].w).sort((a,b)=>b[1].e-a[1].e||b[1].w-a[1].w).slice(0,40);
 $('st-n').innerHTML=`<div class="nums"><div><b>${Math.round(ok/n*100)}%</b>верных ответов</div><div><b>${n}</b>ответов всего</div><div><b>${ps.filter(x=>x[1].s>=3).length}</b>выучено из ${W.size}</div><div><b>${errs().length}</b>в ошибках</div></div>`;
 $('st').innerHTML=`<div class="pan"><h3>Ответы за 14 дней</h3><div class="days">${D.map(([d,v])=>`<div>${v||''}<i style="height:${v/mx*115}px"></i><span>${d}</span></div>`).join('')}</div></div>
 <div class="cols eq" style="margin-top:28px"><div class="pan"><h2 style="margin-top:0">Ошибки</h2>${bad.length?`<p><button class="pri" id="st-e" ${errs().length?'':'disabled'}>Тест из ошибок</button></p>`+bad.map(([w,p])=>`<div class="t"><b>${esc(w.en)}</b> — ${esc(w.ru)}<p class="mut">${plural(p.w,'ошибка','ошибки','ошибок')}, верно ${p.ok} из ${p.n}${p.e?'':'. Исправлено'}</p></div>`).join(''):'<p>Ошибок ещё не было.</p>'}</div><div class="pan">
 <h2 style="margin-top:0">Точность по темам</h2><div class="acc tests">${tp.map(([a,b])=>`<div class="t"><div class="row"><b>${esc(a)}</b><span>${b}%</span></div><div class="bar"><i style="width:${b}%"></i></div></div>`).join('')}</div>
 <h2>Последние тесты</h2>${lg.slice(0,10).map(l=>`<div class="t"><div class="row"><span>${esc(l.name||'Общий тест')}, ${new Date(l.t).toLocaleString('ru',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}</span><b>${l.ok} из ${l.n}</b></div></div>`).join('')}</div></div>`;
 if($('st-e'))$('st-e').onclick=goErr}
// отчёт для репетитора: данные целиком лежат в ссылке после #r=
const dayKey=t=>new Date(t).toLocaleDateString('ru',{day:'numeric',month:'numeric'}),days14=t=>[...Array(14)].map((_,i)=>{const d=new Date(t);d.setDate(d.getDate()-13+i);return dayKey(d)});
function collect(){const ps=[...W.values()].map(w=>[w,P(w.id)]).filter(x=>x[1].n),sum=(l,k)=>l.reduce((s,x)=>s+x[1][k],0),D=days14(now()),d=D.map(()=>0);
 for(const l of Object.values(S.log))if(now()-l.t<14*864e5){const i=D.indexOf(dayKey(l.t));if(i>=0)d[i]+=l.n}
 const w=ps.filter(x=>x[1].w).sort((a,b)=>b[1].e-a[1].e||b[1].w-a[1].w).slice(0,20).map(([w,p])=>[w.en,w.own||w.gd?w.ru.slice(0,80):0,p.w,p.ok,p.n,p.e?1:0]);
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
function report(){if(!R){$('rp').innerHTML='<div class="hero" data-a="%" data-b="1"><div class="w"><h1>Отчёт не открылся</h1></div></div><div class="w pad"><p>Ссылка неполная. Попросите прислать её ещё раз.</p><p><a href="#train" style="color:var(--link);font-weight:600">Открыть словарик</a></p></div>';return}
 const D=days14(R.t),mx=Math.max(1,...R.d),known=R.w.map(w=>w[0]).filter(i=>W.has(i));
 $('rp').innerHTML=`<div class="hero" data-a="%" data-b="1"><div class="w"><h1>${R.who?'Статистика: '+esc(R.who):'Статистика ученика'}</h1><p>Отчёт на ${dateOf(R.t)}</p><div class="nums"><div><b>${Math.round(R.ok/R.n*100)}%</b>верных ответов</div><div><b>${R.n}</b>ответов всего</div><div><b>${R.l}</b>слов выучено</div><div><b>${R.e}</b>сейчас в ошибках</div></div></div></div><div class="w pad"><div class="pan">
 <h2 style="margin-top:0">Трудные слова</h2>${R.w.length?R.w.map(w=>`<div class="t"><div class="row"><span><b>${esc(w[0])}</b> — ${esc(ruOf(w))}</span><span>${w[2]} из ${w[4]}</span></div><div class="bar"><i style="width:${Math.min(100,w[2]/Math.max(1,w[4])*100)}%"></i></div></div>`).join('')+'<p class="mut">Число справа: сколько раз ошибка из всех ответов на это слово.</p>':'<p>Ошибок пока нет.</p>'}${known.length?'<p><button class="pri" id="rp-go">Пройти тест по этим словам</button></p>':''}
 <h2>Точность по темам</h2><div class="acc tests">${R.tp.map(t=>`<div class="t"><div class="row"><b>${esc(T.get(t[0])||'Другое')}</b><span>${t[1]}%</span></div><div class="bar"><i style="width:${t[1]}%"></i></div></div>`).join('')}</div>
 <h2>Ответы за 14 дней</h2><div class="days">${R.d.map((v,i)=>`<div>${v||''}<i style="height:${v/mx*115}px"></i><span>${D[i]}</span></div>`).join('')}</div></div></div>`;
 if(known.length)$('rp-go').onclick=()=>start(known,'Трудные слова','mix')}
$('x-c').onclick=async()=>{const t=$('x-t');t.value=JSON.stringify(S);t.select();try{await navigator.clipboard.writeText(t.value);$('x-m').textContent='Код скопирован'}catch{$('x-m').textContent='Код выделен, скопируйте его вручную'}};
$('x-l').onclick=()=>{let o;try{o=JSON.parse($('x-t').value)}catch{}const good=o&&typeof o=='object'&&PARTS.every(k=>(k=='ach'&&!o[k]||o[k]&&typeof o[k]=='object')&&Object.values(o[k]||{}).every(r=>r&&typeof r.t=='number'))&&Object.values(o.tests).every(t=>Array.isArray(t.ids))&&Object.values(o.words).every(w=>w.en&&w.ru&&POS[w.pos]);
 if(!good){$('x-m').textContent='Код не подошёл. Скопируйте его целиком и вставьте ещё раз';return}merge(o);save();own();render();$('x-t').value='';$('x-m').textContent='Прогресс загружен'};
// ---- разделы
const V=['train','words','tests','stats','medals','report'];let view='train';
function show(v){view=v;document.body.dataset.v=v;if(Q&&!Q.cur&&!Q.queue.length)close();V.forEach(x=>$('v-'+x).hidden=x!=v);document.querySelectorAll('#nav a').forEach(a=>a.hash=='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));render()}
function render(){if(view=='train'){if(!Q)setup()}else if(view=='words'){topics('w-topic',F.topic);MIXN();gshow();list()}else if(view=='tests')tests();else if(view=='medals')medals();else if(view=='report')report();else stats();dock()}
const openReport=()=>{if(!location.hash.startsWith('#r='))return false;R=dec(location.hash.slice(3));show('report');scrollTo(0,0);return true};
addEventListener('hashchange',()=>{if(openReport()||gopen())return;const v=location.hash.slice(1);if(V.includes(v)&&v!='report'&&v!=view){show(v);scrollTo(0,0)}});
const IN=['a-en','a-ru','a-ex','a-pos','d-name'],hot=window.claude?.hot;
hot?.snapshot?.(()=>({Q,F,sel:[...sel],f:IN.map(i=>$(i).value),add:$('addbox').open}));
const gopen=()=>{const m=location.hash.match(/^#doc=(.+)/);if(!m)return false;const x=gref(m[1]);history.replaceState(null,'','#words');show('words');if(x&&HOSTED){$('docbox').open=true;gsync(x,true)}return true};
const boot=d=>{own();award();tame();if(d?.F){Object.assign(F,d.F);$('w-q').value=F.q;posSeg();d.sel?.forEach(i=>sel.add(i));d.f?.forEach((x,k)=>$(IN[k]).value=x);$('addbox').open=d.add}
 const h=location.hash.slice(1);if(!openReport()&&!gopen()){show(V.includes(h)&&h!='report'?h:'train');if(G&&HOSTED&&(G.tab||now()-G.t>216e5))gsync({id:G.id,tab:G.tab})}if(d?.Q?.cur&&W.has(d.Q.cur.i)){Q=d.Q;draw()}connect()};
hot?.ready?hot.ready(boot):boot(hot?.data);
}
