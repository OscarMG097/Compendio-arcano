const S={Ab:"Abjuración",Ad:"Adivinación",Co:"Conjuración",En:"Encantamiento",Ev:"Evocación",Il:"Ilusión",Ni:"Nigromancia",Tr:"Transmutación",Un:"Universalista"};
const V={Fort:"Fortaleza",Ref:"Reflejos",Vol:"Voluntad"};
const AB=[["fue","Fue"],["des","Des"],["con","Con"],["int","Int"],["sab","Sab"],["car","Car"]];
const CA={mago:"int",hechicero:"car",bardo:"car",clérigo:"sab",clerigo:"sab",druida:"sab",paladín:"car",paladin:"car",explorador:"sab",inquisidor:"sab",oráculo:"car",oraculo:"car",bruja:"int",alquimista:"int",magus:"int",convocador:"car",chamán:"sab",chaman:"sab",rabioso:"car"};
const D=`0|Ad||Detectar magia|Detecta conjuros y objetos mágicos a 60 pies
0|Ad||Leer magia|Lees pergaminos y libros de conjuros
0|Ab|Vol|Resistencia|+1 a las salvaciones del sujeto
0|Co||Salpicadura de ácido|Orbe que inflige 1d3 de daño por ácido
0|En|Vol|Atontar|Humanoide de 4 DG o menos pierde su siguiente acción
0|Ev|Fort|Llamarada|Deslumbra a una criatura
0|Ev||Luz|Un objeto brilla como una antorcha
0|Ev||Rayo de escarcha|Rayo que inflige 1d3 de daño por frío
0|Il|Vol|Sonido fantasma|Sonidos ficticios
0|Ni||Perturbar muertos vivientes|1d6 de daño a un muerto viviente
0|Ni|Fort|Toque de fatiga|Ataque de toque que fatiga
0|Tr||Mano del mago|Telekinesis hasta 5 libras
0|Un||Prestidigitación|Trucos menores
1|Ab||Escudo|+4 a la CA, bloquea proyectil mágico
1|Ab|Vol|Protección contra el Bien/Caos/Ley/Mal|+2 a CA y salvaciones contra el alineamiento
1|Ad||Impacto verdadero|+20 en tu siguiente ataque
1|Co||Armadura de mago|Bonificador de armadura +4
1|Co||Convocar monstruo I|Convoca una criatura extraplanar
1|Co|Ref|Grasa|Crea una zona o un objeto resbaladizo
1|En|Vol|Dormir|Duerme a 4 DG de criaturas
1|En|Vol|Hechizar persona|Convierte una persona en tu amiga
1|En|Vol|Hipnotismo|Fascina 2d4 DG de criaturas
1|Ev||Contacto electrizante|Toque: 1d6/nivel de daño eléctrico (máx 5d6)
1|Ev|Ref|Manos ardientes|1d4/nivel de daño de fuego (máx 5d4)
1|Ev||Proyectil mágico|1d4+1 de daño; más proyectiles con el nivel
1|Il|Vol|Disfrazarse|Cambia tu apariencia
1|Il|Vol|Imagen silenciosa|Ilusión menor de tu diseño
1|Il|Vol|Rociada de color|Deja inconscientes, ciegos o aturdidos a criaturas débiles
1|Ni|Vol|Causar miedo|Criatura de 5 DG o menos huye
1|Ni|Fort|Rayo de debilitamiento|Penalizador a Fue
1|Ni|Fort|Toque gélido|1d6 de daño y posible daño a Fue
1|Tr|Fort|Agrandar persona|El humanoide dobla su tamaño
1|Tr|Fort|Reducir persona|El humanoide reduce su tamaño a la mitad
2|Ab||Resistir energía|Ignora los primeros 10 puntos de daño por energía
2|Ad|Vol|Detectar pensamientos|Escuchas pensamientos superficiales
2|Ad||Ver lo invisible|Revela criaturas y objetos invisibles
2|Co||Flecha ácida|Toque a distancia: 2d4 de daño ácido durante varios asaltos
2|Co|Ref|Telaraña|Tela de araña pegajosa en 20 pies de radio
2|Co|Vol|Partículas rutilantes|Ciega criaturas y perfila invisibles
2|En|Vol|Terribles carcajadas|El objetivo pierde acciones 1 asalto/nivel
2|Ev|Ref|Esfera flamígera|Bola rodante de fuego, 3d6
2|Ev|Vol|Estallar|Daño sónico a objetos cristalinos
2|Ev||Rayo abrasador|Toque a distancia: 4d6 de fuego
2|Il||Imagen múltiple|Duplicados señuelo de ti mismo
2|Il|Vol|Invisibilidad|Invisible 1 min./nivel o hasta atacar
2|Il|Vol|Pauta hipnótica|Fascina (2d4+nivel) DG de criaturas
2|Ni|Fort|Ceguera/Sordera|Deja ciego o sordo al objetivo
2|Ni|Vol|Espantar|Criaturas de menos de 6 DG entran en pánico
2|Ni|Fort|Toque de gul|Paraliza al objetivo
2|Tr|Vol|Astucia de zorro|+4 a Int
2|Tr|Vol|Fuerza de toro|+4 a Fue
2|Tr|Vol|Gracia felina|+4 a Des
3|Ab||Disipar magia|Cancela un conjuro o efecto mágico
3|Ab||Círculo mágico contra el Caos/Mal/Bien/Ley|Protección en 10 pies de radio
3|Ad||Clarividencia|Escuchas o ves a distancia
3|Ad||Don de lenguas|Hablas y comprendes cualquier idioma
3|Co|Fort|Nube apestosa|Vapores nauseabundos
3|En|Vol|Inmovilizar persona|Paraliza un humanoide
3|En|Vol|Sugestión|Obliga al sujeto a seguir un curso de acción
3|En|Vol|Sueño profundo|Duerme a 10 DG de criaturas
3|Ev|Ref|Bola de fuego|1d6/nivel de daño, 20 pies de radio
3|Ev|Ref|Rayo relampagueante|1d6/nivel de daño eléctrico
3|Il|Vol|Desplazamiento|Los ataques fallan el 50%
3|Il|Vol|Imagen mayor|Ilusión con sonido, olor y efectos térmicos
3|Ni||Toque vampírico|Toque que daña y da PG temporales
3|Tr|Fort|Acelerar|Una criatura/nivel se mueve más rápido
3|Tr|Fort|Ralentizar|Una acción por asalto, -1 a CA y ataques
3|Tr|Vol|Volar|Vuelo a 60 pies
4|Ab||Piel pétrea|RD 10/adamantina
4|Ad|Vol|Escudriñamiento|Espía a un objetivo a distancia
4|Co||Puerta dimensional|Teletransporte a corta distancia
4|Co||Tentáculos negros|Tentáculos que apresan criaturas
4|En|Vol|Confusión|Los objetivos se comportan de forma extraña
4|En|Vol|Hechizar monstruo|Los monstruos te consideran su aliado
4|Ev|Fort|Alarido|5d6 de daño sónico en cono y ensordece
4|Ev|Ref|Muro de fuego|Daño de fuego en un muro
4|Il|Vol|Asesino fantasmal|Ilusión que mata o inflige 3d6
4|Ni|Fort|Contagio|Infecta con la enfermedad elegida
4|Ni|Vol|Lanzar maldición|Maldición sobre una puntuación o acciones
4|Ni|Vol|Miedo|Los objetivos del cono huyen
4|Tr|Fort|Agrandar persona en grupo|Como agrandar persona, 1 criatura/nivel
5|Ab||Romper encantamiento|Libera de encantamientos y maldiciones
5|Co|Fort|Nube aniquiladora|Mata o daña según DG
5|En|Vol|Debilidad mental|Int y Car del objetivo bajan a 1
5|En|Vol|Dominar persona|Control telepático de humanoides
5|En|Vol|Inmovilizar monstruo|Paraliza a cualquier criatura
5|Ev|Ref|Cono de frío|1d6/nivel de daño por frío
5|Ev||Muro de fuerza|Muro inmune al daño
5|Il|Vol|Pesadilla|Visión que causa daño y fatiga
5|Ni|Vol|Transmigración|Posesión de otra criatura
5|Tr|Fort|Polimorfar funesto|Convierte al objetivo en un animal inofensivo
5|Tr|Vol|Telecinesis|Mueve objetos o criaturas
6|Ab||Campo antimagia|Niega la magia en 10 pies
6|Ab||Disipar magia mayor|Disipa varios objetivos
6|Ad||Visión verdadera|Ves las cosas como son
6|Co||Bruma ácida|Bruma que inflige daño ácido
6|En|Vol|Geas / Sugestión en masa|Ordenes a varios objetivos
6|Ev|Ref|Cadena de relámpagos|Rayo que salta entre objetivos
6|Ni|Fort|Círculo de muerte|Mata criaturas de pocos DG
6|Tr|Fort|Desintegrar|Rayo que destruye al objetivo`.split("\n").map(r=>{const[l,s,v,n,d]=r.split("|");return{l:+l,s,v,n,d,c:"MH"}});
const CLS=[["MH","Hechicero/Mago"],["Al","Alquimista"],["Ba","Bardo"],["Br","Bruja"],["Ch","Chamán"],["Cl","Clérigo/Oráculo"],["Cv","Convocador"],["Dr","Druida"],["Ex","Explorador"],["In","Inquisidor"],["Mg","Magus"],["Pa","Paladín"],["Ra","Rabioso de sangre"]];
const X=[],ld=(c,t)=>t.split("\n").forEach(r=>{const[l,s,v,n,d]=r.split("|");if(c=="MH"&&D.some(e=>e.n==n&&e.l==+l))return;X.push({c,l:+l,s,v,n,d:d||""})});const all=()=>D.concat(X,db.lib||[]);let OP={};
const FL={t:"Tiempo de lanzamiento",c:"Componentes",a:"Alcance",o:"Objetivo/Área/Efecto",d:"Duración",s:"Tirada de salvación",r:"Resistencia a conjuros"};
function ds(t){const m={};t.split("\n").forEach(r=>{const[n,d]=r.split("|");m[n]=d});const src={};D.concat(X).forEach(d=>{if(d.d)src[d.n]=d.d});D.concat(X).forEach(d=>{if(!d.d)d.d=m[d.n]||src[d.n]||""})}
function sh(i){const d=all()[i];if(i<0||!d)return;const x=d.x||{};db.det=db.det||{};const cl=(CLS.find(k=>k[0]==d.c)||[0,""])[1];
$("mb").innerHTML=`<h2>${esc(d.n)}</h2><p class="mu">${S[d.s]||"—"} · ${esc(cl)} nivel ${d.l}${d.v?" · TS "+V[d.v]:""}</p><p>${esc(d.d)||'<span class="mu">Sin descripción.</span>'}</p>`+Object.keys(FL).filter(k=>x[k]).map(k=>`<p><b>${FL[k]}:</b> ${esc(x[k])}</p>`).join("")+`<p><b>Ficha completa (notas)</b><br><span class="mu">Pega aquí tiempo de lanzamiento, componentes, alcance, etc. Se guarda en tu navegador.</span></p><textarea rows="6" style="width:100%" onchange="nt(${i},this.value)">${esc(db.det[d.n]||"")}</textarea><p><a href="https://www.google.com/search?q=${encodeURIComponent("site:rolroyce.com "+d.n+" pathfinder conjuro")}" target="_blank" rel="noopener">Buscar la ficha completa en rolroyce.com</a> <button class="g" onclick="closeM()">Cerrar</button></p>`;$("md").classList.add("on")}
const closeM=()=>$("md").classList.remove("on");
function nt(i,v){const d=all()[i];db.det[d.n]=v;save()}
