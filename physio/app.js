/* פיזיולוגיה: מוצג ב-shadow root, כך שהעיצוב והמזהים נפרדים מדף האנטומיה */
{
const CSS=`
:host{display:block;--bg:light-dark(#f8f5fb,#1c1826);--card:light-dark(#fff,#272134);--side:light-dark(#e6dcf3,#241d33);--ink:light-dark(#2f2740,#ece7f4);--mute:light-dark(#655a78,#b5aac8);--soft:light-dark(#f3edfa,#322a43);--main:light-dark(#5b3f8c,#cdb8f0);--on:light-dark(#fff,#241d33);--line:light-dark(#e4dbef,#40364f);--ok:light-dark(#dcf1e4,#23483a);--no:light-dark(#fde3dc,#5a3129);--l1:light-dark(#fbd9c8,#6b4030);--l2:light-dark(#dccbf3,#4c3a70);--l3:light-dark(#c9e4ee,#27505f);background:var(--bg);color:var(--ink);font:17px/1.7 Rubik,Assistant,Arial,sans-serif}
*{box-sizing:border-box;min-width:0}
h1{font-size:clamp(32px,5vw,46px);line-height:1.15;font-weight:600;margin:0}h2{font-size:clamp(26px,3.6vw,34px);line-height:1.2;font-weight:600;margin:0 0 8px}h3{font-weight:600;font-size:21px;line-height:1.3;margin:0}h4{font-size:17px;font-weight:500;margin:0 0 10px}p{margin:0 0 10px;max-width:68ch}
a{color:var(--main)}button{font:inherit;color:inherit;cursor:pointer}
:focus-visible{outline:3px solid var(--main);outline-offset:2px}.hide{display:none!important}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}


.app{display:grid;grid-template-columns:230px minmax(0,1fr);min-height:calc(100vh - 57px)}
nav{background:var(--side);padding:22px 14px}
.stick{position:sticky;top:78px;max-height:calc(100vh - 100px);overflow-y:auto}
nav strong{display:block;font-weight:600;font-size:20px;padding:0 10px 14px}
.tab{display:block;width:100%;text-align:start;border:0;background:none;border-radius:14px;padding:12px 16px;line-height:1.45;font-size:15px;margin-bottom:8px}
.tab b{display:block;font-weight:500;font-size:16px}.tab:hover{background:var(--soft)}.tab[aria-current]{background:var(--card)}
main{padding:clamp(22px,3.5vw,48px) clamp(16px,4vw,56px) 60px;max-width:1040px}
@media(max-width:760px){.app{display:block}nav{display:none}}
#ld{position:fixed;inset:0 0 0 auto;margin:0;width:min(310px,84vw);height:100%;max-height:none;max-width:none;padding:18px 14px;background:var(--side);color:var(--ink);overflow-y:auto}#ld[open]{animation:sl .2s ease-out}@keyframes sl{from{transform:translateX(100%)}}
.lh{display:flex;align-items:center;justify-content:space-between;padding:0 8px 14px}.lh strong{font-size:20px;font-weight:600}.lh button{min-height:44px;border:0;border-radius:99px;padding:6px 18px;background:var(--card)}


.vid{display:inline-flex;align-items:center;gap:12px;background:var(--main);color:var(--on);text-decoration:none;font-weight:500;border-radius:99px;padding:11px 24px;margin:16px 0 34px}
.vid i{border:9px solid transparent;border-right-color:currentColor;border-left:0;transform:scaleX(-1.4)}
.lanes{background:var(--card);border-radius:18px;padding:16px;margin:16px 0;display:grid;gap:8px}
.lane{display:grid;grid-template-columns:repeat(6,1fr);}
.lane div{border-radius:12px;padding:9px 16px;line-height:1.4;font-size:16px}.lane b{display:block;font-weight:600}.lane:nth-child(1) div{background:var(--l1)}.lane:nth-child(2) div{background:var(--l2)}.lane:nth-child(3) div{background:var(--l3)}
.lane:nth-child(1) div{grid-column:1/4}.lane:nth-child(2) div{grid-column:2/6}.lane:nth-child(3) div{grid-column:3/7}
.brief{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px;margin:16px 0}.brief section{border-radius:18px;padding:16px 18px;background:var(--l1);font-size:16px;line-height:1.5}.brief section:nth-child(2){background:var(--l2)}.brief section:nth-child(3){background:var(--l3)}.brief p{margin:4px 0 10px}.brief dl{margin:0}.brief dl div{padding:4px 0}.brief dt,.brief dd{display:inline;margin:0}.brief dt{font-weight:600}
summary{cursor:pointer;min-height:44px;padding:9px 0;font-weight:500}
table{width:100%;border-collapse:collapse;font-size:16px}th,td{text-align:start;padding:9px 10px;border-bottom:1px solid var(--line);vertical-align:top}thead th{background:var(--soft)}tbody th{color:var(--main);font-weight:500}
@media(max-width:600px){table,tbody{display:block}thead{display:none}tr{display:block;padding:10px 0;border-bottom:1px solid var(--line)}tbody th,td{display:block;border:0;padding:2px 0}tbody th{font-weight:700}td::before{content:attr(data-l) ": ";font-weight:500}}
main>details{background:var(--card);border-radius:18px;padding:12px clamp(16px,3vw,28px) 22px;margin-top:18px}main>details:not([open]){padding-bottom:12px}.topic>summary h3{display:inline;font-size:23px}summary::marker{color:var(--main)}.topic>summary small,.grp small{font-size:15px;font-weight:400}
.topic ul{margin:12px 0 0;padding-inline-start:22px;max-width:74ch}.topic li{margin-bottom:9px}li::marker{color:var(--main)}
.topic a,.e a{white-space:nowrap}
.ex{border-inline-start:4px solid var(--main);background:var(--soft);border-radius:0 14px 14px 0;padding:14px 18px 8px;margin-top:18px}.ex h4{font-weight:600;margin:0;color:var(--main)}.ex ul{margin-top:8px}
[dir=rtl] .ex,.ex:dir(rtl){border-radius:14px 0 0 14px}
.pics{display:grid;gap:12px;margin-top:14px}.pics figure{margin:0;position:relative}figcaption{font-size:14px;color:var(--mute);padding-top:4px}.pics img{display:block;background:var(--soft);width:100%;height:auto;border:1px solid var(--line);border-radius:12px;cursor:zoom-in}
.miss span{padding:6px 0}.miss{color:var(--mute);border:1.5px dashed var(--line);border-radius:12px;padding:4px 16px;margin-top:14px;font-size:15px;display:flex;flex-wrap:wrap;gap:4px 16px;align-items:center}
dialog{border:0;padding:0;background:none;max-width:96vw;max-height:96vh}dialog::backdrop{background:#000c}dialog img{display:block;max-width:96vw;max-height:94vh;cursor:zoom-out}
.bar{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;background:var(--card);border-radius:18px;padding:14px 18px;margin:14px 0}
.bar{gap:8px}.bar>span:first-child{margin-inline-end:auto}.bar b{font-size:19px;font-weight:600}.bar button{min-height:44px;padding:6px 16px;border:0;border-radius:99px;background:var(--soft);color:var(--main);font-size:15px}.bar button[aria-pressed=true]{background:var(--main);color:var(--on)}
.grp{margin-top:20px;background:var(--soft);border-radius:14px;padding:6px clamp(12px,2vw,20px)}.grp>summary{font-size:18px;color:var(--main)}
.q{padding:14px 0 18px}.q+.q{border-top:1px solid var(--line)}.o{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:8px}
.o button{min-height:48px;text-align:start;padding:10px 16px;border:1.5px solid transparent;border-radius:12px;background:var(--card);transition:border-color .15s}.o button:hover:enabled{border-color:var(--main)}
.o button:disabled{cursor:default;color:var(--ink)}.o .ok{background:var(--ok);font-weight:500}.o .no{background:var(--no)}.e{margin-top:10px}
`;
const HTML=`<div class="app"><nav aria-label="שיעורים"><div class="stick"><strong>שיעורים</strong><div id="tabs"></div></div></nav><main id="m"></main></div><dialog id="ld" aria-label="שיעורים"><div class="lh"><strong>שיעורים</strong><button id="ldx">סגירה</button></div><div id="tabs2"></div></dialog><dialog id="big" aria-label="שקופית מוגדלת"><img alt="שקופית מוגדלת"></dialog>`;
const root=document.getElementById('physio').attachShadow({mode:'open'});
root.innerHTML=`<style>${CSS}</style>${HTML}`;
const $=i=>root.getElementById(i),LS=(window.LESSONS||[]).sort((a,b)=>a.id.localeCompare(b.id));
const p2=n=>String(n).padStart(2,'0'),tm=s=>s<3600?Math.floor(s/60)+':'+p2(s%60):Math.floor(s/3600)+':'+p2(Math.floor(s%3600/60))+':'+p2(s%60);
const mix=(n,seed)=>[...Array(n).keys()].map(i=>[Math.sin((seed+1)*97.3+i*41.7)*1e4%1,i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
let L,A={},only=false,ref=null,busy=false,dirty=false;
/* תשובות: נשמרות בדפדפן, וגם בחשבון (מסמך נפרד מההתקדמות באנטומיה). לכל שיעור: a=תשובות, at=זמן שינוי */
const KEY='physio-answers-v1';let D={};try{D=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
async function push(){if(!ref||busy||!dirty)return;busy=true;dirty=false;try{await ref.set(JSON.parse(JSON.stringify({lessons:D})))}catch(e){if(e?.code==='unavailable'){dirty=true;setTimeout(push,2500)}}busy=false;if(dirty&&ref)setTimeout(push,300)}
const at=(s,w)=>`<a href="https://www.youtube.com/watch?v=${L.video}&t=${s}s" target="_blank" rel="noopener">${w} ${tm(s)}</a>`;
function open(id){
 L=LS.find(l=>'lesson-'+l.id===id)||LS[0];only=false;A={...(D[L.id]?.a||{})};
 $('tabs').innerHTML=$('tabs2').innerHTML=LS.map(l=>`<button class="tab" data-l="lesson-${l.id}" ${l===L?'aria-current="page"':''}><b>${l.kind}: ${l.name}</b>${l.date}</button>`).join('');
 let n=0;
 $('m').innerHTML=`<h1>${L.name}</h1><p>${L.kind}, ${L.date}</p>
 <a class="vid" href="https://www.youtube.com/watch?v=${L.video}" target="_blank" rel="noopener"><i></i>לצפייה בשיעור ביוטיוב (${L.length})</a>
 <h2>מעבר מהיר על השיעור</h2>
 ${L.lanes?`<div class="lanes">${L.lanes.map(x=>`<div class="lane"><div><b>${x[0]}</b>${x[1]}</div></div>`).join('')}</div>`:''}
 ${L.brief?`<div class="brief">${L.brief.map(b=>`<section><h3>${b[0]}</h3><p>${b[1]}</p><dl>${b[2].map(r=>`<div><dt>${r[0]}:</dt> <dd>${r[1]}</dd></div>`).join('')}</dl></section>`).join('')}</div>`:''}
 <div class="bar"><span>ענית נכון על <b id="sc"></b></span><button id="openAll">לפתוח הכול</button><button id="closeAll">לסגור הכול</button><button id="wrong">רק שאלות שטעיתי בהן</button><button id="reset">לאפס תשובות</button><span id="msg" role="status"></span></div>
 ${L.table?`<details><summary>טבלת השוואה בין המסלולים</summary><table><thead><tr>${L.table.head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${L.table.rows.map(r=>'<tr>'+r.map((c,i)=>i?`<td data-l="${L.table.head[i]}">${c}</td>`:`<th scope="row">${c}</th>`).join('')+'</tr>').join('')}</tbody></table></details>`:''}
 ${L.topics.map((t,i)=>`<details class="topic" data-t="${i}"><summary><h3>${t.t}</h3></summary><div class="pics"></div><div class="miss"></div><ul>${t.b.map(b=>`<li>${b[0]}${b[1]?' '+at(b[1],'להסבר בדקה'):''}</li>`).join('')}</ul>${t.x?.length?`<div class="ex"><h4>דוגמאות מהשיעור</h4><ul>${t.x.map(x=>`<li>${x[0]} ${at(x[1],'בדקה')}</li>`).join('')}</ul></div>`:''}
 <details class="grp" open><summary>שאלות הבנה <small></small></summary>${t.q.map(q=>`<div class="q" data-k="${q[0]}"><h4>${q[1]}</h4><div class="o">${mix(q[2].length,n++).map(j=>`<button data-i="${j}">${q[2][j]}</button>`).join('')}</div><p class="e" role="status"></p></div>`).join('')}</details></details>`).join('')}
 ${L.notes?`<details><summary>הערות שלא נאמרו בשיעור</summary><ul>${L.notes.map(x=>`<li>${x}</li>`).join('')}</ul></details>`:''}`;
 paint();show();
}
function paint(){
 let ok=0,bad=0,all=0;
 root.querySelectorAll('.grp').forEach((g,i)=>{let d=0;
  L.topics[i].q.forEach((q,j)=>{const el=g.querySelectorAll('.q')[j],a=A[q[0]],has=a!==undefined;all++;if(has){d++;a===0?ok++:bad++}
   el.querySelectorAll('button').forEach(b=>{const k=+b.dataset.i;b.disabled=has;b.className=has?(k===0?'ok':k===a?'no':''):''});
   el.querySelector('.e').innerHTML=has?`<b>${a===0?'נכון.':'לא מדויק. התשובה: '+q[2][0]+'.'}</b> ${q[3]} ${at(q[4],'להסבר בדקה')}`:'';
   el.classList.toggle('hide',only&&!(has&&a!==0))});
  g.querySelector('small').textContent=`(נענו ${d} מתוך ${L.topics[i].q.length})`;
  const v=!!g.querySelector('.q:not(.hide)');const T=g.closest('.topic');T.classList.toggle('hide',!v);if(only&&v)g.open=T.open=true});
 $('sc').textContent=ok+' מתוך '+all;$('wrong').setAttribute('aria-pressed',only);
 $('msg').textContent=only&&!bad?'אין כרגע שאלות שטעית בהן.':ok+bad===all?'סיימת את כל השאלות.':'';
}
const save=()=>{D[L.id]={a:{...A},at:Date.now()};local();dirty=true;push()};
/* שקופיות של שיעור: קובץ אחד עם כל התמונות (בגלל מגבלת 512 קבצים), נטען אחרי שהטקסט כבר מוצג */
const packs={};
/* slides: קובץ אחד או רשימת קבצים, כדי ששיעור חזרה ישתמש בשקופיות שכבר קיימות */
const one=f=>packs[f]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=f;s.onload=ok;s.onerror=()=>{delete packs[f];no()};document.body.appendChild(s)});
const pack=l=>Promise.all([].concat(l.slides).map(f=>one(f).then(fill)));
function fill(){root.querySelectorAll('.pics img[data-n]').forEach(i=>{const u=window.PHYSIO_SLIDES?.[i.dataset.n];if(u)i.src=u})}
function show(){if(L.slides)pack(L).then(fill,()=>{});root.querySelectorAll('.topic').forEach((s,i)=>{const own=L.topics[i].img||[];
 s.querySelector('.pics').innerHTML=own.map(x=>`<figure><img data-n="${x.n}" width="1467" height="825" alt="שקופית ${x.n} במצגת: ${L.topics[i].t}"><figcaption>שקופית ${x.n} במצגת</figcaption></figure>`).join('');
 s.querySelector('.miss').innerHTML=own.length?'':`<span>אין שקופית לנושא הזה. ${at(L.topics[i].s,'הנושא מתחיל בדקה')}</span>`;s.querySelector('.miss').classList.toggle('hide',!!own.length)})}
$('m').addEventListener('click',async e=>{const b=e.target.closest('button'),im=e.target.closest('.pics img');
 if(im){$('big').firstChild.src=im.src;$('big').showModal();return}
 if(!b)return;
 if(b.dataset.i){A[b.closest('.q').dataset.k]=+b.dataset.i;save();paint()}
 else if(b.id==='openAll'||b.id==='closeAll')root.querySelectorAll('main>details').forEach(d=>d.open=b.id==='openAll')
 else if(b.id==='wrong'){only=!only;paint()}
 else if(b.id==='reset'){A={};only=false;save();paint()}});
$('big').onclick=()=>$('big').close();
$('tabs').onclick=$('tabs2').onclick=e=>{const b=e.target.closest('.tab');if(b){$('ld').close();open(b.dataset.l);scrollTo(0,0)}};
root.host.addEventListener('lessons',()=>$('ld').showModal());
$('ldx').onclick=()=>$('ld').close();
$('ld').onclick=e=>{if(e.target===$('ld')&&e.clientX<$('ld').getBoundingClientRect().left)$('ld').close()};
open();
(async()=>{try{if(!window.claude?.use)return;const [d,u]=await Promise.all([claude.use('db'),claude.use('user')]);if(!d||!u)return;const id=await u.id();if(!id)return;
 const x=d.doc('data/users/'+id+'/physio'),s=await x.get(),R=s.exists?s.data().lessons||{}:{};
 for(const k in R)if(!D[k]||R[k].at>D[k].at)D[k]=JSON.parse(JSON.stringify(R[k]));
 local();ref=x;A={...(D[L.id]?.a||{})};paint();
 if(Object.keys(D).some(k=>!R[k]||D[k].at>R[k].at)){dirty=true;push()}}catch(e){}})();
}
