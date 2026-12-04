ld("Pa",`1|Tr||Arma mágica
1|En||Bendecir
1|Tr||Bendecir agua
1|Tr||Bendecir arma
1|Co||Crear agua
1|Co||Curar heridas leves
1|Ad||Detectar muertos vivientes
1|Ad||Detectar veneno
1|Tr||Disparo largo
1|Ni||Endecha azote de fantasmas
1|Ev||Favor divino
1|Tr||Gracilidad
1|Ad||Leer magia
1|En||Lengua melosa
1|En||Letanía de pereza
1|Ab||Protección contra el Caos/Mal
1|Co||Punto de reunión
1|Ab||Resistencia
1|Co||Restablecimiento menor
1|Ab||Soportar los elementos
1|Ab||Velo de energía positiva
1|Tr||Virtud
1|En|Vol|Desafiar al mal
1|En||Llamada del caballero
1|Ni||Oposición del héroe
1|Ad||Perspicacia táctica
2|Ab||Alineamiento indetectable
2|Tr||Arma amedrentadora
2|Co||Armadura instantánea
2|En||Bendición de coraje y vida
2|En||Conferir competencia con un arma
2|En||Conferir gracia
2|Ab||Escudar a otro
2|Tr||Esplendor de águila
2|Ad||Fortuna heroica
2|Tr||Fuerza de toro
2|Co||Lentificar veneno
2|Co||Quitar parálisis
2|Ab||Resistencia a la corrupción
2|Ab||Resistir energía
2|Tr||Sabiduría de búho
2|Ev||Vínculo sagrado
2|En|Vol|Zona de verdad
2|En||Aura de valor mayor
2|Ev||Fuego del enmarañado
2|Ev||Lanza de luz
2|Ni||Sacrificio del paladín
2|En||Vigor justiciero
2|Tr||Oleada montada
2|Ev||Estela luminosa
2|Tr||Flecha divina
2|Ab||Soportar los elementos comunitario
2|En||Letanía de defensa
2|En||Letanía de elocuencia
3|Tr||Arma mágica mayor
3|Ab||Círculo mágico contra el Caos/Mal
3|Co||Curar heridas moderadas
3|Ad||Discernir mentiras
3|Ab||Disipar magia
3|Ni||Endecha azote de fantasmas en grupo
3|Tr||Juggernaut mortal
3|Ev||Luz del día
3|En||Manto iracundo
3|En||Plegaria
3|Co||Quitar ceguera/sordera
3|Co||Quitar maldición
3|Co||Sanar a una montura
3|Ab||Santificar armadura
3|Ni||Transferencia divina
3|Ev||Fuego del juicio
3|En||Susurro sagrado
3|En|Vol|Marcas de interdicción
3|Co||Lentificar veneno comunitario
4|Co||Curar heridas graves
4|Ni||Custodia contra la muerte
4|Ev||Destello de gloria
4|Ab||Disipar el Caos
4|Ab||Disipar el mal
4|Tr||Espada sagrada
4|Ev||Golpe resonante
4|Ni||Marca de la justicia
4|Co||Neutralizar veneno
4|Co||Restablecimiento
4|Co||Revivir compañero animal
4|Ab||Romper encantamiento
4|Ev||Fuego de la venganza
4|En||Arrepentimiento forzoso
4|Co||Castillo del rey
4|En||Juramento de paz
4|Ni||Juramento de sacrificio
4|En||Frenar la mano`);
ds(`Bendecir arma|El arma asesta golpes terribles a enemigos malignos
Punto de reunión|Una casilla da bonificadores a criaturas buenas
Velo de energía positiva|+2 a la CA y +2 a salvaciones contra muertos vivientes
Desafiar al mal|Deja indispuesta a una criatura si rechaza luchar contigo
Llamada del caballero|Obliga al objetivo a moverse hacia ti y luchar contigo
Oposición del héroe|Permite usar imposición de manos al caer inconsciente
Conferir gracia|El objetivo recibe a sus salvaciones un bonificador igual a tu modificador de Car
Aura de valor mayor|Aumenta la fuerza del aura de valor de un paladín
Fuego del enmarañado|Tu capacidad de castigar el mal también enmaraña al enemigo
Lanza de luz|Crea un intenso chorro de luz
Sacrificio del paladín|Recibes daño y efectos de otra criatura
Vigor justiciero|Potencia el bonificador de ataque con cada impacto
Oleada montada|Daño adicional por moverte sobre una montura
Estela luminosa|Un rastro mágico ayuda a criaturas buenas y estorba a las malvadas
Sanar a una montura|Como sanar, para un caballo u otra montura especial
Transferencia divina|Transfiere puntos de golpe y da RD/mal al objetivo
Fuego del juicio|La criatura castigada recibe daño cuando ataca
Susurro sagrado|Deja indispuestas a criaturas malvadas y bonifica a las buenas
Marcas de interdicción|Dos criaturas deben superar salvaciones de Voluntad para atacarse entre sí
Destello de gloria|Un último esfuerzo cura a criaturas buenas y daña a las malvadas
Disipar el Caos|Bonificador +4 contra ataques de criaturas caóticas
Disipar el mal|Bonificador +4 contra ataques de criaturas malvadas
Espada sagrada|El arma se vuelve +5 e inflige +2d6 de daño contra el mal
Fuego de la venganza|La criatura castigada recibe 3d8 de daño
Arrepentimiento forzoso|El objetivo cae al suelo y confiesa sus pecados
Castillo del rey|Intercambia tu lugar con un aliado al instante
Juramento de paz|+5 a la CA y RD 10/mal, pero no puedes atacar
Juramento de sacrificio|Recibes el daño de un aliado durante varios asaltos
Frenar la mano|El objetivo no puede atacar con armas cuerpo a cuerpo`);const tg=(l,o)=>{OP[l]=o};
const CM={"Alquimista":["Al",6],"Bardo":["Ba",6],"Bruja":["Br",9],"Chamán":["Ch",9],"Clérigo":["Cl",9],"Convocador":["Cv",6],"Druida":["Dr",9],"Explorador":["Ex",4],"Hechicero":["MH",9],"Inquisidor":["In",6],"Magus":["Mg",6],"Mago":["MH",9],"Oráculo":["Cl",9],"Paladín":["Pa",4],"Rabioso de sangre":["Ra",4]};
const cm=c=>CM[c.cls]||CM[Object.keys(CM).find(k=>c.cls.toLowerCase().includes(k.toLowerCase()))]||["MH",9];
const has=(c,d)=>c.sp.some(s=>s.n==d.n&&s.l==d.l);
const TBL={W:"1;2;2,1;3,2;4,2,1;4,3,2;4,3,2,1;4,4,3,2;5,4,3,2,1;5,4,4,3,2;5,5,4,3,2,1;5,5,4,4,3,2;5,5,5,4,3,2,1;5,5,5,4,4,3,2;5,5,5,5,4,3,2,1;5,5,5,5,4,4,3,2;5,5,5,5,5,4,3,2,1;5,5,5,5,5,4,4,3,2;5,5,5,5,5,5,4,3,3;5,5,5,5,5,5,4,4,4",S:"3;4;5;6,3;6,4;6,5,3;6,6,4;6,6,5,3;6,6,6,4;6,6,6,5,3;6,6,6,6,4;6,6,6,6,5,3;6,6,6,6,6,4;6,6,6,6,6,5,3;6,6,6,6,6,6,4;6,6,6,6,6,6,5,3;6,6,6,6,6,6,6,4;6,6,6,6,6,6,6,5,3;6,6,6,6,6,6,6,6,4;6,6,6,6,6,6,6,6,6",X:"1;2;3;3,1;4,2;4,3;4,3,1;4,4,2;5,4,3;5,4,3,1;5,4,4,2;5,5,4,3;5,5,4,3,1;5,5,4,4,2;5,5,5,4,3;5,5,5,4,3,1;5,5,5,4,4,2;5,5,5,5,4,3;5,5,5,5,5,4;5,5,5,5,5,5",H:"-;-;-;0;1;1;1,0;1,1;2,1;2,1,0;2,1,1;2,2,1;3,2,1;3,2,1,0;3,2,1,1;3,3,2,1;3,3,2,1;3,3,3,2;3,3,3,2;3,3,3,3"};
for(const k in TBL)TBL[k]=TBL[k].split(";");
const TB={"Mago":"W","Clérigo":"W","Druida":"W","Bruja":"W","Chamán":"W","Hechicero":"S","Oráculo":"S","Bardo":"X","Convocador":"X","Inquisidor":"X","Magus":"X","Alquimista":"X","Paladín":"H","Explorador":"H","Rabioso de sangre":"H"};
function smax(c,l){const o=c.slots[l]&&c.slots[l].mo;if(o!=null)return o;const t=TB[c.cls]||TB[Object.keys(TB).find(k=>c.cls.toLowerCase().includes(k.toLowerCase()))]||"W",r=TBL[t][Math.min(20,Math.max(1,+c.lvl||1))-1];if(!r||r=="-")return 0;const b=r.split(",")[l-1];if(b==null)return 0;const sc=c.ab[stat(c)];if(sc<10+l)return 0;const m=mod(sc);return +b+(m>=l?1+Math.floor((m-l)/4):0)}
function resetMax(){const c=cur();for(const l in c.slots)delete c.slots[l].mo;save();draw()}
function pk(i,on){const c=cur(),d=all()[i];c.sp=c.sp.filter(s=>!(s.n==d.n&&s.l==d.l));if(on)c.sp.push({n:d.n,l:d.l,s:d.s,v:d.v});save();draw()}
function picker(c){const[k,mx]=cm(c),A=all(),mn=["Al","Ex","Pa","Ra"].includes(k)?1:0;let h=`<div class="c"><h2>Elegir conjuros de ${esc(c.cls)} (niveles ${mn}–${mx})</h2>`;
for(let l=mn;l<=mx;l++){const L=A.map((d,i)=>[d,i]).filter(([d])=>d.c==k&&d.l==l);h+=`<details ${OP["p"+l]?"open":""} ontoggle="tg('p${l}',this.open)"><summary><b>Nivel ${l}</b> <span class="mu">(${L.filter(([d])=>has(c,d)).length}/${L.length})</span></summary>`+(L.length?L.map(([d,i])=>`<label style="display:flex;gap:6px;padding:3px 0;align-items:flex-start"><input type="checkbox" ${has(c,d)?"checked":""} onchange="pk(${i},this.checked)"><span><b class="nm" onclick="event.preventDefault();sh(${i})">${esc(d.n)}</b> <span class="mu">${S[d.s]}${d.v?" · TS "+V[d.v]:""}</span></span></label>`).join(""):'<p class="mu">Sin conjuros cargados para este nivel.</p>')+"</details>"}return h+"</div>"}
