let db={chars:[],cur:null};
try{db=JSON.parse(localStorage.getItem("pf1c"))||db}catch(e){}
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const save=()=>{try{localStorage.setItem("pf1c",JSON.stringify(db))}catch(e){}};
const cur=()=>db.chars.find(c=>c.id==db.cur);
const mod=v=>Math.floor((v-10)/2);
const sg=n=>(n>=0?"+":"")+n;
function newC(){return{id:Date.now()+"",name:"Nuevo personaje",cls:"Mago",lvl:1,ab:{fue:10,des:10,con:10,int:16,sab:10,car:10},auto:"auto",sf:[],gsf:[],misc:0,sp:[],slots:{}}}
function addC(){const c=newC();db.chars.push(c);db.cur=c.id;save();draw()}
function delC(){const c=cur();if(!c)return;$("mb").innerHTML=`<p>¿Eliminar a <b>${esc(c.name)}</b>? Esta acción no se puede deshacer.</p><button onclick="doDel()">Eliminar</button> <button class="g" onclick="closeM()">Cancelar</button>`;$("md").classList.add("on")}
function doDel(){const c=cur();db.chars=db.chars.filter(x=>x!==c);db.cur=db.chars[0]?.id||null;save();closeM();draw()}
window.alert=t=>{$("mb").innerHTML=`<p>${esc(t)}</p><button onclick="closeM()">Aceptar</button>`;$("md").classList.add("on")};
function exp(){const a=document.createElement("a");a.href="data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(db));a.download="pathfinder-conjuros.json";a.click()}
function imp(el){const f=el.files[0];if(!f)return;f.text().then(t=>{try{const d=JSON.parse(t);if(!Array.isArray(d.chars))throw 0;db=d;save();draw()}catch(e){alert("Archivo no válido")}})}
function stat(c){if(c.auto!="auto")return c.auto;const k=c.cls.toLowerCase();for(const x in CA)if(k.includes(x))return CA[x];return"int"}
function dc(c,l,s){const m=mod(c.ab[stat(c)]);return 10+l+m+(c.sf.includes(s)?1:0)+(c.gsf.includes(s)?1:0)+(+c.misc||0)}
function set(f,v,n){const c=cur();if(n)v=+v;if(f.startsWith("ab."))c.ab[f.slice(3)]=v;else c[f]=v;save();draw()}
function tog(f,s,on){const c=cur();c[f]=c[f].filter(x=>x!=s);if(on)c[f].push(s);save();draw()}
function slot(l,k,v){const c=cur();c.slots[l]=c.slots[l]||{max:0,used:0};c.slots[l][k]=Math.max(0,+v);save();draw()}
function rest(){const c=cur();for(const l in c.slots)c.slots[l].used=0;save();draw()}
let popI=null;function cast(i){const c=cur(),s=c.sp[i],l=s.e??s.l;if(l>0){c.slots[l]=c.slots[l]||{max:0,used:0};c.slots[l].used++}save();popI=i;draw();popI=null}
function eff(i,v){const c=cur();c.sp[i].e=+v;save();draw()}
function rm(i){cur().sp.splice(i,1);save();draw()}
function add(i){const c=cur();if(!c)return alert("Crea primero un personaje");const d=all()[i];c.sp.push({n:d.n,l:d.l,s:d.s,v:d.v});save();draw()}
function addCustom(){const n=$("cn").value.trim();if(!n)return;db.lib=db.lib||[];db.lib.push({c:$("cc").value,l:+$("cnl").value,s:$("cs").value,v:$("cv").value,n,d:"Conjuro propio"});$("cn").value="";save();draw()}
function impLib(){const k=$("cc").value;let n=0;db.lib=db.lib||[];for(const r of $("ib").value.split("\n")){const[l,s,v,nm,d]=r.split("|");if(nm&&S[s]&&!isNaN(l)){db.lib.push({c:k,l:+l,s,v:(v||"").trim(),n:nm.trim(),d:(d||"").trim()});n++}}$("ib").value="";save();draw();alert(n+" conjuros importados")}
function draw(){
 $("sel").innerHTML=db.chars.map(c=>`<option value="${c.id}" ${c.id==db.cur?"selected":""}>${esc(c.name)} (${esc(c.cls)} ${c.lvl})</option>`).join("");
 const c=cur();if(!c){$("app").innerHTML='<div class="c">Crea un personaje con «+ Nuevo» para empezar.</div>';drawComp();return}
 const st=stat(c),m=mod(c.ab[st]),mx=cm(c)[1],LV=[1,2,3,4,5,6,7,8,9].filter(x=>x<=mx);
 let h=`<div class="c"><h2>Ficha</h2><div class="r">
 <label>Nombre<input value="${esc(c.name)}" onchange="set('name',this.value)"></label>
 <label>Clase<select onchange="set('cls',this.value)">${[...new Set([...Object.keys(CM),c.cls])].map(k=>`<option ${k==c.cls?"selected":""}>${k}</option>`).join("")}</select></label>
 <label>Nivel<input type="number" min="1" max="20" value="${c.lvl}" onchange="set('lvl',this.value,1)"></label></div>
 <datalist id="cl">${["Mago","Hechicero","Bardo","Clérigo","Druida","Paladín","Explorador","Inquisidor","Oráculo","Bruja","Alquimista","Magus","Convocador","Chamán","Rabioso de sangre"].map(x=>`<option>${x}</option>`).join("")}</datalist>
 <div class="r" style="margin-top:8px">${AB.map(([k,t])=>`<label>${t} (${sg(mod(c.ab[k]))})<input type="number" value="${c.ab[k]}" onchange="set('ab.${k}',this.value,1)"></label>`).join("")}</div>
 <div class="r" style="margin-top:8px"><label>Característica de lanzamiento<select onchange="set('auto',this.value)">
 <option value="auto" ${c.auto=="auto"?"selected":""}>Automática (${st.toUpperCase()})</option>${AB.map(([k,t])=>`<option value="${k}" ${c.auto==k?"selected":""}>${t}</option>`).join("")}</select></label>
 <label>Otros bonos a la CD<input type="number" value="${c.misc}" onchange="set('misc',this.value,1)"></label></div></div>
 <div class="c"><h2>Dotes que modifican la CD</h2>
 <p class="mu">Foco de conjuro: +1 a la CD de la escuela. Foco de conjuro mayor: otro +1 (exige el anterior). Elevar conjuro se aplica por conjuro, en la lista inferior.</p>
 <b>Foco de conjuro</b><div class="ck">${Object.entries(S).filter(x=>x[0]!="Un").map(([k,t])=>`<label><input type="checkbox" ${c.sf.includes(k)?"checked":""} onchange="tog('sf','${k}',this.checked)">${t}</label>`).join("")}</div>
 <b>Foco de conjuro mayor</b><div class="ck">${Object.entries(S).filter(x=>x[0]!="Un").map(([k,t])=>`<label><input type="checkbox" ${c.gsf.includes(k)?"checked":""} onchange="tog('gsf','${k}',this.checked)">${t}</label>`).join("")}</div></div>
 <div class="c"><h2>CD de salvación (10 + nivel + mod. ${st.toUpperCase()} ${sg(m)})</h2><div class="ov"><table><tr><th class="l">Nivel</th>${Object.entries(S).map(([k,t])=>`<th>${t.slice(0,5)}.</th>`).join("")}</tr>
 ${[0,1,2,3,4,5,6,7,8,9].filter(x=>x<=mx).map(l=>`<tr><td class="l">${l}</td>${Object.keys(S).map(k=>`<td>${dc(c,l,k)}</td>`).join("")}</tr>`).join("")}</table></div></div>
 <div class="c"><h2>Espacios de conjuro</h2><p class="mu">Los trucos (nivel 0) se lanzan a voluntad. El máximo se calcula solo según clase, nivel y modificador de la característica de lanzamiento (incluye los espacios extra por característica alta), y puedes corregirlo a mano. En «Usados» escribe cuántos has gastado.</p><div class="ov"><table><tr><th class="l">Nivel</th>${LV.map(l=>`<th>${l}</th>`).join("")}</tr>
 <tr><td class="l">Máx.</td>${LV.map(l=>`<td><input style="width:46px" type="number" min="0" value="${smax(c,l)}" title="Automático según clase, nivel y característica; puedes cambiarlo" onchange="slot(${l},'mo',this.value)"></td>`).join("")}</tr>
 <tr><td class="l">Usados</td>${LV.map(l=>{const s=c.slots[l]||{max:0,used:0};return`<td class="${s.used>smax(c,l)?"bad":""}"><input style="width:46px" type="number" min="0" value="${s.used}" onchange="slot(${l},'used',this.value)"><br><span class="mu">quedan ${smax(c,l)-s.used}</span></td>`}).join("")}</tr></table></div>
 <button style="margin-top:8px" onclick="rest()">Descanso: recuperar espacios</button> <button class="g" style="margin-top:8px" onclick="resetMax()">Máximos automáticos</button></div>
 <div class="c"><h2>Conjuros de ${esc(c.name)}</h2>${c.sp.length?"":'<p class="mu">Añade conjuros desde el compendio.</p>'}`;
 const ord=c.sp.map((s,i)=>[s,i]).sort((a,b)=>(a[0].e??a[0].l)-(b[0].e??b[0].l)||a[0].n.localeCompare(b[0].n));
 for(const[s,i]of ord){const l=s.e??s.l;h+=`<div class="sp"><div class="t"><b class="nm" onclick="sh(${all().findIndex(d=>d.n==s.n&&d.l==s.l)})">${esc(s.n)}</b> <span class="mu">${S[s.s]||"—"} · nivel ${s.l}${s.v?" · TS "+V[s.v]:""}</span>
 <br><span class="mu">Nivel efectivo (Elevar conjuro): <select onchange="eff(${i},this.value)">${[0,1,2,3,4,5,6,7,8,9].filter(x=>x>=s.l).map(x=>`<option ${x==l?"selected":""}>${x}</option>`).join("")}</select></span></div>
 ${s.v||s.l>0?`<span class="cd">CD ${dc(c,l,s.s)}</span>`:""}<button class="s ${popI===i?"pop":""}" onclick="cast(${i})">Lanzar</button><button class="s g" onclick="rm(${i})">✕</button></div>`}
 $("app").innerHTML=h+"</div>"+picker(c);drawComp()}
function drawComp(){
 const q=($("q").value||"").toLowerCase(),fs=$("fs").value,fc=$("fc").value,c=cur(),by={};
 all().forEach((d,i)=>{if((!fc||d.c==fc)&&(!q||(d.n+d.d).toLowerCase().includes(q))&&(!fs||d.s==fs))(by[d.l]=by[d.l]||[]).push([d,i])});
 const ls=Object.keys(by).sort((a,b)=>a-b);
 $("comp").innerHTML=ls.map(l=>`<details ${OP[l]||q?"open":""} ontoggle="tg(${l},this.open)"><summary><b>Nivel ${l}</b> <span class="mu">(${by[l].length})</span></summary>`+by[l].sort((a,b)=>a[0].n.localeCompare(b[0].n)).map(([d,i])=>`<div class="sp"><div class="t"><b class="nm" onclick="sh(${i})">${esc(d.n)}</b> <span class="mu">${S[d.s]}${d.v?" · TS "+V[d.v]:""}</span><br><span class="mu">${esc(d.d)}</span></div>${c&&(d.v||d.l>0)?`<span class="cd">CD ${dc(c,d.l,d.s)}</span>`:""}<button class="s" onclick="add(${i})">Añadir</button></div>`).join("")+"</details>").join("")||'<p class="mu">Sin conjuros cargados para esta selección. Usa «Importar lista» para añadirlos.</p>'}
function drawCompOld(){
 const q=($("q").value||"").toLowerCase(),fs=$("fs").value,fl=$("fl").value,c=cur();
 $("comp").innerHTML=D.map((d,i)=>({d,i})).filter(({d})=>(!q||(d.n+d.d).toLowerCase().includes(q))&&(!fs||d.s==fs)&&(fl===""||d.l==fl)).map(({d,i})=>`<div class="sp"><div class="t"><b>${d.n}</b> <span class="mu">${S[d.s]} · nivel ${d.l}${d.v?" · TS "+V[d.v]:""}</span><br><span class="mu">${d.d}</span></div>${c&&(d.v||d.l>0)?`<span class="cd">CD ${dc(c,d.l,d.s)}</span>`:""}<button class="s" onclick="add(${i})">Añadir</button></div>`).join("")||'<p class="mu">Sin resultados.</p>'}
$("fs").innerHTML='<option value="">Todas</option>'+Object.entries(S).map(([k,t])=>`<option value="${k}">${t}</option>`).join("");
$("cs").innerHTML=Object.entries(S).map(([k,t])=>`<option value="${k}">${t}</option>`).join("");
$("fc").innerHTML='<option value="">Todas</option>'+CLS.map(([k,t])=>`<option value="${k}">${t}</option>`).join("");$("fc").value="MH";
$("cc").innerHTML=CLS.map(([k,t])=>`<option value="${k}">${t}</option>`).join("");
if(!db.cur&&db.chars[0])db.cur=db.chars[0].id;
draw();