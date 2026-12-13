(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app'),T=TOPICS,F=FACTS,R=ROWS;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let S={};try{S=JSON.parse(localStorage.getItem('bio1'))||{}}catch(e){}
['m','q','c','l'].forEach(k=>S[k]=S[k]||{});S.x=S.x||[];S.j=S.j||0;
const save=()=>{try{localStorage.setItem('bio1',JSON.stringify(S))}catch(e){}};
let tm=0;

/* ---- bancă de întrebări (generată din data.js) ---- */
const Q=[],QM={},MQ=[],FQ=[];
const add=q=>{Q.push(q);QM[q.id]=q};
F.forEach((f,i)=>{if(f[1][0]!=='#')add({id:'f'+i,t:f[0],q:f[2],o:[f[3],f[4],f[5]],e:f[1]})});
R.forEach((r,i)=>{
 const e=`<b>${r[0]}</b><br>Simpatic: ${r[1]}<br>Parasimpatic: ${r[2]||'—'}`;
 add({id:'r'+i+'s',t:4,q:`Ce efect are stimularea <b>simpaticului</b> asupra: ${r[0]}?`,o:[r[1],...[r[2],r[3],r[4]].filter(Boolean).slice(0,2)],e});
 if(r[2])add({id:'r'+i+'p',t:4,q:`Ce efect are stimularea <b>parasimpaticului</b> asupra: ${r[0]}?`,o:[r[2],r[1],r[3]],e});
});

MQS.forEach((m,i)=>{const q={id:'m'+i,t:m[0],k:'m',q:m[1],o:m[2],c:m[3],e:m[4]};MQ.push(q);QM[q.id]=q});
const strip=s=>s.replace(/<[^>]+>/g,'');
const mkF=(id,t,q,a,e)=>{const x={id,t,k:'f',q,o:[a],e};QM[id]=x;FQ.push(x)};
F.forEach((f,i)=>{if(f[1][0]==='#')return;const m=[...f[1].matchAll(/<b>(.*?)<\/b>/g)].filter(x=>{const t=strip(x[1]);return t.length<=34&&!/[→:]/.test(t)}).pop();
 if(m)mkF('c'+i,f[0],'Completează: '+f[1].replace(m[0],'<span class="bl">_____</span>'),strip(m[1]),f[1])});
R.forEach((r,i)=>{const e=`<b>${r[0]}</b><br>Simpatic: ${r[1]}<br>Parasimpatic: ${r[2]||'—'}`;
 mkF('cr'+i+'s',4,`Simpatic – ${r[0]}: <span class="bl">_____</span>`,r[1],e);if(r[2])mkF('cr'+i+'p',4,`Parasimpatic – ${r[0]}: <span class="bl">_____</span>`,r[2],e)});
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9% ]/g,' ').replace(/\s+/g,' ').trim();
const lev=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]};
const fillOk=(q,v)=>{const b=norm(v);if(!b)return false;return[q.o[0],...q.o[0].split(/[()]/)].map(norm).filter(Boolean).some(a=>a===b||(a.length>=6&&lev(a,b)<=1))};
const ans=q=>q.k==='m'?q.c.map(i=>q.o[i]).join(' · '):q.o[0];
const hall=q=>{const s=shuf(q.k==='m'?q.o.map((t,k)=>({t,ok:q.c.includes(k)})):q.o.map((t,k)=>({t,ok:!k})));return{...q,k:'m',o:s.map(p=>p.t),c:s.flatMap((p,k)=>p.ok?[k]:[])}};

/* ---- ajutoare ---- */
const IC={h:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',l:'<path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3zM4 17a3 3 0 0 1 3-3h12"/>',p:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',m:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',s:'<path d="M5 20v-7M12 20V4M19 20v-10"/>',c:'<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h13a1 1 0 0 1 1 1v13"/>',e:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',j:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16M15 4v16"/>',q:'<path d="M9 9a3 3 0 1 1 4 2.8c-.7.4-1 .9-1 1.7M12 17.5v.01"/><circle cx="12" cy="12" r="9"/>'};
const ic=k=>`<svg viewBox="0 0 24 24">${IC[k]}</svg>`;
const row=(href,k,col,t,s)=>`<a class="row" href="${href}"><span class="ib" style="background:${col}">${ic(k)}</span><span class="tx">${t}${s?`<small>${s}</small>`:''}</span><span class="chev">›</span></a>`;
const fmt=s=>{s=Math.max(0,s);return(s/60|0)+':'+String(s%60).padStart(2,'0')};
const day=864e5;
const due=t=>Q.filter(q=>(t==null||q.t===t)&&(!S.c[q.id]||S.c[q.id].d<=Date.now()));
function rec(q,ok,rev){
 const s=S.q[q.id]=S.q[q.id]||[0,0];s[ok?0:1]++;
 if(!ok){const m=S.m[q.id]||{c:0,n:0};m.c=0;m.n++;S.m[q.id]=m}
 else if(rev&&S.m[q.id]&&++S.m[q.id].c>=2)delete S.m[q.id];
 save();nav();
}
const pick=(arr,n)=>{const w=a=>(S.m[a.id]?-2:S.q[a.id]?0:-1)+Math.random();return[...arr].sort((a,b)=>w(a)-w(b)).slice(0,n)};

/* ---- navigație ---- */
function nav(){
 const k=(location.hash.slice(2).split('/')[0]||'h'),g={l:'l',hall:'p',fill:'p',quiz:'p',exam:'p',jeo:'p',cards:'p',p:'p',m:'m',s:'s'}[k]||'h',mc=Object.keys(S.m).length;
 $('#nav').innerHTML=[['h','Acasă','#/'],['l','Lecții','#/l'],['p','Exersează','#/p'],['m','Greșeli','#/m'],['s','Progres','#/s']].map(([i,t,h])=>`<a href="${h}" class="${g===i?'on':''}">${ic(i)}<span>${t}</span>${i==='m'&&mc?`<i class="bd">${mc}</i>`:''}</a>`).join('');
}

/* ---- ACASĂ ---- */
function home(){
 let ok=0,n=0;Object.values(S.q).forEach(v=>{ok+=v[0];n+=v[0]+v[1]});
 const mc=Object.keys(S.m).length,dc=due().length,nx=T.findIndex((_,i)=>!S.l[i]),rd=Object.keys(S.l).length;
 app.innerHTML=`<p class="cap">2.1 · Funcțiile de relație</p><h1>Sistemul nervos</h1>
 <div class="stats"><div class="st"><b class="m">${rd}/${T.length}</b><span>capitole</span></div><div class="st"><b class="m">${n?Math.round(ok/n*100)+'%':'—'}</b><span>corecte</span></div><div class="st"><b class="m" style="color:${mc?'var(--r)':'var(--g)'}">${mc}</b><span>greșeli</span></div></div>
 <h3>Pasul următor</h3><div class="list">
 ${nx>=0?row('#/l/'+nx,'l','var(--b)',nx?'Continuă lecțiile':'Începe lecțiile',T[nx][0]):row('#/exam','e','var(--o)','Examen','Toate capitolele sunt parcurse')}
 ${row('#/cards/all','c','var(--p)','Carduri de azi',dc+' de repetat')}
 ${mc?row('#/m','m','var(--r)','Revino la greșeli',mc+' întrebări salvate'):''}
 </div><h3>Fluxul recomandat</h3><div class="card" style="font-size:14px;color:#d1d1d6">1. Citește lecția · 2. Carduri · 3. Quiz pe capitol · 4. Greșeli până dispar · 5. Examen și Jeopardy.</div>`;
}

/* ---- LECȚII ---- */
function lessons(a){
 if(a==null){
  app.innerHTML=`<h1>Lecții</h1><p class="cap" style="margin:-10px 0 16px">Prof. Popa Bota Violeta</p><div class="list">${T.map((t,i)=>row('#/l/'+i,'l',S.l[i]?'var(--g)':'var(--c2)',`<span class="m" style="color:var(--t2);font-size:13px">0${i+1}</span> ${t[0]}`,Q.filter(q=>q.t===i).length+' întrebări'+(S.l[i]?' · învățat':''))).join('')}</div>`;return}
 const t=+a;if(!T[t])return home();
 let h=`<a class="cap" href="#/l">‹ Lecții</a><h1 style="margin-top:12px">${T[t][0]}</h1>`;
 F.filter(f=>f[0]===t).forEach(f=>{h+=f[1][0]==='#'?`<h3>${f[1].slice(1)}</h3>`:`<div class="ln">${f[1]}</div>`});
 if(t===4){h+='<h3>Efectele stimulării simpaticului și parasimpaticului</h3>'+R.map(r=>`<div class="card"><div class="org">${r[0][0].toUpperCase()+r[0].slice(1)}</div><div class="sy">${r[1]}</div><div class="pa">${r[2]||'—'}</div></div>`).join('')}
 h+=`<button class="btn ${S.l[t]?'s':'g'}" id="lr">${S.l[t]?'✓ Marcat ca învățat':'Marchează ca învățat'}</button><div class="btns"><a class="btn s" href="#/cards/${t}">Carduri</a><a class="btn" href="#/quiz/${t}">Quiz capitol</a></div>
 <div class="btns">${t>0?`<a class="btn s" href="#/l/${t-1}">‹ Anterior</a>`:'<span></span>'}${t<T.length-1?`<a class="btn s" href="#/l/${t+1}">Următor ›</a>`:''}</div>`;
 app.innerHTML=h;
 $('#lr').onclick=()=>{S.l[t]?delete S.l[t]:S.l[t]=1;save();lessons(a)};
}

/* ---- EXERSEAZĂ ---- */
function practice(){
 const ch=(p,k,col,sub)=>T.map((t,i)=>row('#/'+p+'/'+i,k,col,t[0],sub)).join('');
 app.innerHTML=`<h1>Exersează</h1>
 <h3>Sală · variante A/B/C (1–3 corecte)</h3><div class="list">${row('#/hall','e','var(--o)','Sală mixtă','20 de întrebări · feedback imediat')}${ch('hall','e','var(--o)','întrebări ca la sală')}</div>
 <h3>De completat</h3><div class="list">${row('#/fill','q','var(--p)','Completare mixtă','scrii răspunsul, fără variante')}${ch('fill','q','var(--p)','completează spațiile')}</div>
 <h3>Quiz pe capitole</h3><div class="list">${T.map((t,i)=>row('#/quiz/'+i,'q','var(--g)',t[0],'15 întrebări · prioritate pe cele nevăzute și greșite')).join('')}</div>
 <h3>Moduri</h3><div class="list">${row('#/quiz/all','q','var(--b)','Quiz mixt','20 de întrebări din toată materia')}${row('#/exam','e','var(--o)','Examen','26 întrebări · 30 min · maxim 4 greșeli')}${row('#/jeo','j','#c7a500','Jeopardy','5 categorii × 5 niveluri')}${row('#/cards/all','c','var(--p)','Carduri',due().length+' de repetat azi')}</div>`;
}

/* ---- MOTOR QUIZ / SALĂ / COMPLETARE / EXAMEN ---- */
function quiz(list,o){
 const n=list.length;if(!n){app.innerHTML=`<div class="empty">Nu există întrebări aici încă.<br><a href="${o.back}">Înapoi</a></div>`;return}
 const it=list.map(q=>({q,o:q.k==='f'?[]:q.k==='m'?q.o.map((t,k)=>({t,ok:q.c.includes(k)})):shuf(q.o.map((t,k)=>({t,ok:!k})))}));
 let i=0,done=false,left=o.time||0,sel=new Set(),val='';const res=[];
 const fin=()=>{clearInterval(tm);result(it,res,o)};
 if(o.time)tm=setInterval(()=>{left--;const e=$('#tm');if(e)e.textContent=fmt(left);if(left<=0)fin()},1000);
 const commit=ok=>{res.push(ok);rec(it[i].q,ok,o.rev)};
 const go=()=>{i++;i>=n?fin():draw()};
 const grade=()=>it[i].o.every((p,k)=>p.ok===sel.has(k));
 const ac=h=>{let e=$('#ac');if(!e){$('#fb').insertAdjacentHTML('afterend','<div class="fix" id="ac"></div>');e=$('#ac')}e.innerHTML=h};
 function draw(){
  const x=it[i],q=x.q,f=q.k==='f',mu=q.k==='m';sel=new Set();val='';done=false;
  app.innerHTML=`<div class="qh"><a class="lk" href="${o.back}" id="qx">✕</a><div class="pb"><i style="width:${i/n*100}%"></i></div><span class="m">${i+1}/${n}</span>${o.time?`<span class="m" id="tm" style="color:var(--o)">${fmt(left)}</span>`:''}</div>
  <p class="cap">${o.title}${mu?' · 1–3 răspunsuri corecte':f?' · completează':''}</p><h2 class="qq">${q.q}</h2>${f?'<input class="in" id="fi" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Scrie răspunsul…">':`<div class="opts">${x.o.map((p,k)=>`<button class="opt" data-k="${k}"><span class="ch">${'ABC'[k]}</span><span>${p.t}</span></button>`).join('')}</div>`}<div id="fb"></div>`;
  $('#qx').onclick=()=>clearInterval(tm);
  if(f){const fi=$('#fi');fi.focus();ac('<div class="btns"><button class="btn s" id="dk">Nu știu</button><button class="btn" id="vf">Verifică</button></div>');
   $('#dk').onclick=()=>reveal(false);$('#vf').onclick=()=>{val=fi.value;reveal(fillOk(q,val))};fi.onkeydown=e=>{if(e.key==='Enter')$('#vf').click()};return}
  $$('.opt').forEach(b=>b.onclick=()=>choose(+b.dataset.k));
 }
 function choose(k){
  if(done)return;const mu=it[i].q.k==='m';
  if(!mu&&o.m!=='e'){sel=new Set([k]);return reveal(grade())}
  if(mu){sel.has(k)?sel.delete(k):sel.add(k)}else sel=new Set([k]);
  $$('.opt').forEach((b,j)=>b.classList.toggle('sel',sel.has(j)));
  if(!sel.size)return ac('');
  ac(`<button class="btn" id="nx">${o.m==='e'?(i===n-1?'Vezi rezultatul':'Continuă'):'Verifică'}</button>`);
  $('#nx').onclick=()=>{if(o.m==='e'){commit(grade());go()}else reveal(grade())};
 }
 function reveal(ok){
  done=true;const x=it[i],q=x.q,f=q.k==='f',last=i===n-1,wf=f&&!ok&&val.trim();
  if(f)$('#fi').disabled=true;else $$('.opt').forEach((b,j)=>{b.classList.remove('sel');if(x.o[j].ok)b.classList.add('ok');else if(sel.has(j))b.classList.add('bad')});
  $('#fb').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><p class="cap">${ok?'Corect':'Greșit'}</p>${f?`<div style="margin-bottom:8px">Răspuns: <b>${q.o[0]}</b></div>`:''}${q.e}</div>`;
  const nx=`<button class="btn" id="nx">${last?'Vezi rezultatul':'Continuă'}</button>`;
  if(wf){ac(`<div class="btns"><button class="btn s" id="ok2">Eram corect</button>${nx}</div>`);$('#ok2').onclick=()=>{commit(true);go()};$('#nx').onclick=()=>{commit(false);go()}}
  else{commit(ok);ac(nx);$('#nx').onclick=go}
  $('#nx').scrollIntoView?.({block:'nearest',behavior:'smooth'});
 }
 draw();
}
function result(it,res,o){
 const n=it.length,ok=res.filter(Boolean).length,bad=n-ok;let pass=null;
 if(o.m==='e'){pass=bad<=4;S.x.push({d:Date.now(),s:ok,n,p:pass});S.x=S.x.slice(-10);save()}
 const wr=it.filter((_,k)=>res[k]!==true);
 app.innerHTML=`<p class="cap">${o.title}</p><div class="big m" style="color:${pass===false||ok/n<.5?'var(--r)':'var(--g)'}">${ok}/${n}</div>
 ${pass===null?`<span class="pill" style="color:var(--t2)">${Math.round(ok/n*100)}%</span>`:`<span class="pill" style="color:${pass?'var(--g)':'var(--r)'}">${pass?'ADMIS':'RESPINS'} · ${bad} greșeli (maxim 4)</span>`}
 ${wr.length?`<h3>De revăzut (salvate în Greșeli)</h3>`+wr.map(x=>`<div class="card"><div class="org">${x.q.q}</div><div style="color:var(--g);font-size:14px;margin-bottom:6px">✓ ${ans(x.q)}</div><div style="font-size:14px;color:#d1d1d6">${x.q.e}</div></div>`).join(''):'<div class="card" style="text-align:center">Perfect. Nicio greșeală.</div>'}
 <div class="btns"><a class="btn s" href="${o.back}">Înapoi</a><button class="btn" id="re">Din nou</button></div>`;
 $('#re').onclick=o.again;
}
function startHall(a){
 const all=a==='all',t=+a,f=q=>all||q.t===t;
 quiz(shuf([...pick(MQ.filter(f),all?8:6),...pick(Q.filter(f),all?12:9)]).map(hall),{m:'p',title:'Sală · '+(all?'mixt':T[t][1]),back:'#/p',again:()=>startHall(a)});
}
function startFill(a){
 const all=a==='all',t=+a;
 quiz(pick(FQ.filter(q=>all||q.t===t),15),{m:'p',title:'Completare · '+(all?'mixt':T[t][1]),back:'#/p',again:()=>startFill(a)});
}
function startQuiz(a){
 const all=a==='all',t=+a,list=pick(all?Q:Q.filter(q=>q.t===t),all?20:15);
 const o={m:'p',title:all?'Quiz mixt':T[t][1],back:'#/p',again:()=>startQuiz(a)};quiz(list,o);
}
function startExam(){quiz(shuf([...Q,...MQ]).slice(0,26).map(hall),{m:'e',title:'Examen',time:1800,back:'#/p',again:startExam})}

/* ---- GREȘELI ---- */
function mist(a){
 const ids=Object.keys(S.m).filter(id=>QM[id]);
 if(a==='go'&&ids.length)return quiz(shuf(ids.map(i=>QM[i])),{m:'p',rev:true,title:'Greșelile mele',back:'#/m',again:()=>mist('go')});
 app.innerHTML=`<h1>Greșeli</h1>`+(ids.length?`<button class="btn" id="go">Reia toate greșelile (${ids.length})</button><p class="cap" style="margin:4px 0 0">O întrebare dispare după 2 răspunsuri corecte la rând aici.</p>
 <h3>Salvate</h3>`+ids.sort((a,b)=>S.m[b].n-S.m[a].n).map(id=>{const q=QM[id],m=S.m[id];return`<div class="card"><div style="display:flex;gap:8px;align-items:flex-start"><div class="org" style="flex:1;margin:0">${q.q}</div><button class="x" data-id="${id}" aria-label="Șterge">×</button></div><div style="color:var(--g);font-size:14px;margin:6px 0">✓ ${ans(q)}</div><span class="chip">greșită ×${m.n}</span> <span class="dots">${[0,1].map(k=>`<span class="${k<m.c?'f':''}"></span>`).join('')}</span></div>`}).join(''):`<div class="empty">Nicio greșeală salvată.<br>Întrebările greșite apar aici automat.</div>`);
 const g=$('#go');if(g)g.onclick=()=>location.hash='#/m/go';
 $$('.x').forEach(b=>b.onclick=()=>{delete S.m[b.dataset.id];save();nav();mist()});
}

/* ---- CARDURI (Leitner) ---- */
function cards(a){
 const t=a==='all'?null:+a,ls=shuf(due(t)).slice(0,20);let i=0,flipped=false;
 const ttl=t==null?'Toate capitolele':T[t][1];
 function draw(){
  if(i>=ls.length){app.innerHTML=`<div class="empty"><h2>${ls.length?'Sesiune terminată':'Nimic de repetat'}</h2>${ls.length?`Ai parcurs ${ls.length} carduri.`:'Revino mai târziu sau fă un quiz.'}<br><br><a href="#/p">Înapoi la Exersează</a></div>`;return}
  const q=ls[i];flipped=false;
  app.innerHTML=`<div class="qh"><a class="lk" href="#/p">✕</a><div class="pb"><i style="width:${i/ls.length*100}%"></i></div><span class="m">${i+1}/${ls.length}</span></div><p class="cap">${ttl}</p>
  <div class="flip" id="fl"><div class="face">${q.q}<p class="cap" style="margin-top:20px">Atinge pentru răspuns</p></div></div><div id="ac"></div>`;
  $('#fl').onclick=()=>{if(flipped)return;flipped=true;$('#fl').innerHTML=`<div class="face"><div class="a">${q.o[0]}</div><div class="e">${q.e}</div></div>`;
   $('#ac').innerHTML=`<div class="btns"><button class="btn r" id="no">Nu știu</button><button class="btn g" id="ys">Știu</button></div>`;
   const go=ok=>{const c=S.c[q.id]||{b:0};c.b=ok?Math.min(c.b+1,5):1;c.d=Date.now()+(ok?[0,1,2,4,8,16][c.b]*day:0);if(!ok)c.d=Date.now()+6e4;S.c[q.id]=c;save();i++;draw()};
   $('#no').onclick=()=>go(0);$('#ys').onclick=()=>go(1)};
 }
 draw();
}

/* ---- JEOPARDY ---- */
function jeo(){
 const cats=T.map((_,t)=>shuf(Q.filter(q=>q.t===t)).slice(0,5));let sc=0,used=0;const U=new Set();
 const draw=()=>{app.innerHTML=`<div class="sc"><h1 style="margin:0">Jeopardy</h1><b class="m" style="color:${sc<0?'var(--r)':'var(--y)'}">${sc}</b></div><p class="cap" style="margin-bottom:10px">Corect = +puncte · greșit = −puncte · record: ${S.j}</p>
 <div class="board">${T.map(t=>`<div class="hd">${t[1]}</div>`).join('')}${[0,1,2,3,4].map(r=>cats.map((c,ci)=>`<button class="cell" data-c="${ci}" data-r="${r}" ${U.has(ci+'-'+r)?'disabled':''}>${(r+1)*100}</button>`).join('')).join('')}</div>
 <a class="btn s" href="#/p">Ieși</a>`;
  $$('.cell').forEach(b=>b.onclick=()=>open(+b.dataset.c,+b.dataset.r))};
 function open(c,r){
  const q=cats[c][r],v=(r+1)*100,o=shuf(q.o.map((t,k)=>({t,ok:!k})));U.add(c+'-'+r);used++;
  const ov=document.createElement('div');ov.className='ov';
  ov.innerHTML=`<div class="sheet"><p class="cap">${T[c][1]} · <span style="color:var(--y)">${v}</span></p><h2 class="qq">${q.q}</h2>${o.map((p,k)=>`<button class="opt" data-k="${k}"><span class="ch">${'ABC'[k]}</span><span>${p.t}</span></button>`).join('')}<div id="jf"></div></div>`;
  document.body.appendChild(ov);let d=0;
  $$('.opt',ov).forEach(b=>b.onclick=()=>{if(d)return;d=1;const k=+b.dataset.k,ok=o[k].ok;sc+=ok?v:-v;rec(q,ok,false);
   $$('.opt',ov).forEach((x,j)=>{if(o[j].ok)x.classList.add('ok');else if(j===k)x.classList.add('bad')});
   $('#jf',ov).innerHTML=`<div class="fb ${ok?'ok':'bad'}"><p class="cap">${ok?'Corect +'+v:'Greșit −'+v}</p>${q.e}</div><button class="btn" id="jc">${used===25?'Vezi scorul final':'Continuă'}</button>`;
   $('#jc',ov).onclick=()=>{ov.remove();if(used===25){if(sc>S.j){S.j=sc;save()}end()}else draw()}});
 }
 const end=()=>{app.innerHTML=`<p class="cap">Jeopardy · final</p><div class="big m" style="color:${sc<0?'var(--r)':'var(--y)'}">${sc}</div><span class="pill" style="color:var(--t2)">record: ${S.j}</span><div class="btns"><a class="btn s" href="#/p">Înapoi</a><button class="btn" id="re">Din nou</button></div>`;$('#re').onclick=jeo};
 draw();
}

/* ---- PROGRES ---- */
function stats(){
 const tp=T.map((t,i)=>{let ok=0,n=0;Q.filter(q=>q.t===i).forEach(q=>{const s=S.q[q.id];if(s){ok+=s[0];n+=s[0]+s[1]}});return[t[0],ok,n]});
 const seen=Q.filter(q=>S.q[q.id]).length;
 app.innerHTML=`<h1>Progres</h1><div class="stats"><div class="st"><b class="m">${seen}/${Q.length}</b><span>întrebări văzute</span></div><div class="st"><b class="m">${Object.keys(S.c).length}/${Q.length}</b><span>carduri începute</span></div><div class="st"><b class="m">${S.j}</b><span>record Jeopardy</span></div></div>
 <h3>Acuratețe pe capitole</h3>${tp.map(([t,ok,n])=>`<div class="card"><div style="display:flex;justify-content:space-between;gap:10px"><span>${t}</span><span class="m" style="color:var(--t2)">${n?Math.round(ok/n*100)+'%':'—'}</span></div><div class="bar"><i style="width:${n?ok/n*100:0}%"></i></div></div>`).join('')}
 <h3>Ultimele examene</h3>${S.x.length?S.x.slice().reverse().slice(0,6).map(x=>`<div class="card" style="display:flex;justify-content:space-between"><span class="m">${new Date(x.d).toLocaleDateString('ro-RO')}</span><span class="m">${x.s}/${x.n} <b style="color:${x.p?'var(--g)':'var(--r)'}">${x.p?'ADMIS':'RESPINS'}</b></span></div>`).join(''):'<div class="card" style="color:var(--t2)">Niciun examen încă.</div>'}
 <h3>Date</h3><p class="cap" style="text-transform:none;margin:0 4px 8px">Totul se salvează local, în browserul acestui dispozitiv.</p><button class="btn r" id="rs">Șterge tot progresul</button>`;
 $('#rs').onclick=()=>{if(confirm('Sigur ștergi tot progresul (lecții, carduri, greșeli, scoruri)?')){S={m:{},q:{},c:{},l:{},x:[],j:0};save();nav();stats()}};
}

/* ---- ruter ---- */
function route(){
 clearInterval(tm);$$('.ov').forEach(e=>e.remove());nav();
 const [p,a]=location.hash.slice(2).split('/');
 ({'':home,l:()=>lessons(a),p:practice,quiz:()=>startQuiz(a||'all'),exam:startExam,hall:()=>startHall(a||'all'),fill:()=>startFill(a||'all'),jeo,cards:()=>cards(a||'all'),m:()=>mist(a),s:stats}[p||''] || home)();
 window.scrollTo(0,0);
}
addEventListener('hashchange',route);route();
})();
