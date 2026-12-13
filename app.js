const app=document.getElementById('app'),voz=window.speechSynthesis;
let turno=0;
// Italian voices without Apple's robotic ones
const ROBOT=/eloquence|eddy|flo\b|grandma|grandpa|nonn|reed|rocko|sandy|shelley/i;
const voces=()=>voz?voz.getVoices().filter(v=>v.lang.toLowerCase().startsWith('it')&&!ROBOT.test(v.name+' '+v.voiceURI)):[];
function elegida(){
  let g;try{g=localStorage.getItem('voz')}catch(e){}
  const l=voces();return l.find(v=>v.voiceURI===g)||l.find(v=>/alice/i.test(v.name))||l[0];
}
const genero=()=>{try{return localStorage.getItem('genero')||'mujer'}catch(e){return 'mujer'}};
const player=new Audio();
function ajustesVoz(){ir(()=>{
  add('p','Toca una voz para probarla y guardarla.','soft');
  [['mujer','Voz de mujer'],['hombre','Voz de hombre']].forEach(([g,n])=>{const b=boton(n,()=>{try{localStorage.setItem('genero',g)}catch(e){}ajustesVoz();decir(['Ciao, come stai? Andiamo a prendere un caffè.'])},'puerta');b.setAttribute('aria-pressed',g===genero());app.append(b)});
},inicio,'Voz')}
function parar(){turno++;player.pause();if(voz)voz.cancel()}
// Recorded audio first; the phone's voice only for texts without a recording
function decir(lista){
  parar();
  const t=turno,a=(window.AUDIO||{})[genero()]||{};
  let i=0;
  (function sig(){
    if(t!==turno)return;
    if(i>=lista.length){if(lista.length>1)marcar();return}
    const x=lista[i++];
    if(a[x]){player.onended=sig;player.src='data:audio/mpeg;base64,'+a[x];player.play().catch(()=>{});return}
    if(!voz){alert('Este texto todavía no tiene audio.');return}
    const u=new SpeechSynthesisUtterance(x),v=elegida();
    u.lang='it-IT';if(v)u.voice=v;u.rate=.95;u.onend=sig;voz.speak(u);
  })();
}
function el(tag,texto,cls){const e=document.createElement(tag);if(texto)e.textContent=texto;if(cls)e.className=cls;return e}
function add(tag,texto,cls){const e=el(tag,texto,cls);app.append(e);return e}
function boton(texto,fn,cls){const b=el('button',texto,cls);b.onclick=fn;return b}
function puerta(titulo,sub,fn){const b=boton('',fn,'puerta');b.append(el('b',titulo),el('span',sub,'soft'));app.append(b)}
function item(it,es,oir){
  const c=add('div','','item'),d=el('div'),p=el('p',it);p.lang='it';
  d.append(p,el('p',es,'soft'));c.append(d);
  if(oir){const b=boton('▶',()=>decir([it]));b.setAttribute('aria-label','Escuchar');c.append(b)}
}
function ir(fn,volver,titulo){
  parar();app.replaceChildren();
  if(volver)app.append(boton('‹ Volver',volver));
  add('h1',titulo);fn();scrollTo(0,0);
}
// Racha: days with a finished test or a whole dialogue/text listened to (saved on this phone)
const dia=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const antes=(n)=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-n);return d};
function dias(){try{return JSON.parse(localStorage.getItem('dias'))||[]}catch(e){return []}}
function marcar(){const l=dias(),h=dia(antes(0));if(l.includes(h))return;try{localStorage.setItem('dias',JSON.stringify([...l,h]))}catch(e){return}celebrar()}
function celebrar(){
  let n=0;const l=new Set(dias());while(l.has(dia(antes(n))))n++;
  const c=boton('',()=>c.remove(),'fiesta'),img=el('img');img.src='mascota.svg';img.alt='';
  c.append(img,el('b','🔥 ¡Racha de '+n+(n===1?' día!':' días!')),el('span','Bravissimo! Toca para seguir.'));document.body.append(c);
}
function racha(){
  const l=new Set(dias()),hoy=l.has(dia(antes(0)));
  let n=0;for(let i=hoy?0:1;l.has(dia(antes(i)));i++)n++;
  let record=0,seguidos=0;
  for(let i=730;i>=0;i--){seguidos=l.has(dia(antes(i)))?seguidos+1:0;record=Math.max(record,seguidos)}
  add('h2','🔥 Racha: '+n+(n===1?' día':' días'));
  add('p',[6,5,4,3,2,1,0].map(i=>l.has(dia(antes(i)))?'🟢':'⚪').join(' '));
  add('p',(hoy?'¡Hoy ya está hecho!':'Haz un test o escucha un diálogo o texto entero para sumar hoy.')+' Récord: '+record+'.','soft');
}
function inicio(){tab('Inicio');ir(()=>{
  const m=add('img','','mascota');m.src='mascota.svg';m.alt='Mascota de la app';
  racha();
  puerta('Curso de italiano','Nivel A1. 30 unidades',curso);
  puerta('Lo básico','Pronombres, verbos, palabras y test',basico);
  puerta('Situaciones','Diálogos y frases de la vida real',situaciones);
  puerta('Lectura','Textos cortos con vocabulario',lectura);
  puerta('Voz','Elegir quién habla',ajustesVoz);
  add('p','Versión 6','soft');
},null,'Italiano')}
function situaciones(){tab('Conversazione');ir(()=>S.forEach((s,i)=>puerta(s.n,'Estándar y de la calle',()=>escena(i,0))),inicio,'Situaciones')}
function escena(i,r){const s=S[i],x=s.v[r];ir(()=>{
  const f=add('div','','fila');
  ['Estándar','De la calle'].forEach((n,j)=>{const b=boton(n,()=>escena(i,j));b.setAttribute('aria-pressed',j===r);f.append(b)});
  add('h2','Diálogo');
  app.append(boton('▶ Escuchar todo',()=>decir(x.d.map(a=>a[0]))));
  x.d.forEach(a=>item(a[0],a[1],true));
  add('h2','Frases clave');x.f.forEach(a=>item(a[0],a[1],true));
  add('h2','Ojo, trampas');x.t.forEach(a=>item(a[0],a[1],true));
},situaciones,s.n)}
function lectura(){tab('Letture');ir(()=>L.forEach(t=>puerta(t.n,t.it.split('.')[0]+'…',()=>texto(t))),inicio,'Lectura')}
function texto(t){ir(()=>{
  app.append(boton('▶ Escuchar',()=>decir(t.it.match(/[^.!?]+[.!?]*/g))));
  item(t.it,t.es,false);
  add('h2','Vocabulario clave');t.k.forEach(a=>item(a[0],a[1],true));
},lectura,t.n)}
function basico(){tab('Grammatica');ir(()=>{
  B.forEach(l=>puerta(l.n,l.f.slice(0,3).map(a=>a[0]).join(', ')+'…',()=>leccion(l)));
  puerta('Test final','10 preguntas de todo',()=>test('Test final',mezclar(B.flatMap(l=>l.q)).slice(0,10),basico));
},inicio,'Lo básico')}
function leccion(l){ir(()=>{
  add('p',l.nota,'soft');
  app.append(boton('Hacer el test',()=>test(l.n,mezclar(l.q),()=>leccion(l))));
  add('h2','Aprende');l.f.forEach(a=>item(a[0],a[1],true));
},basico,l.n)}
function mezclar(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function test(titulo,preguntas,volver,i=0,aciertos=0){ir(()=>{
  if(i===preguntas.length){
    marcar();
    if(titulo.startsWith('Unidad ')){const n=parseInt(titulo.slice(7)),l=leer('unidades');if(!l.includes(n))guardar('unidades',[...l,n])}
    add('h2','Has acertado '+aciertos+' de '+i);
    app.append(boton('Repetir',()=>test(titulo,mezclar(preguntas),volver)));return;
  }
  const [pregunta,buena,...malas]=preguntas[i];
  add('p',(i+1)+' de '+preguntas.length,'soft');add('h2',pregunta);
  let ok=null;
  const botones=mezclar([buena,...malas]).map(o=>{
    const b=boton(o,()=>{
      if(ok!==null)return;
      ok=o===buena;
      botones.forEach(x=>{if(x.textContent===buena)x.textContent='✓ '+buena});
      if(!ok)b.textContent='✗ '+o;
      add('p',ok?'¡Muy bien!':'La respuesta es: '+buena);
      app.append(boton('Siguiente',()=>test(titulo,preguntas,volver,i+1,aciertos+(ok?1:0))));
    },'puerta');
    app.append(b);return b;
  });
},volver,titulo)}
// Course units
function leer(k){try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return []}}
function guardar(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function palabra(a){
  item(a[0],a[1]+'. '+a[2],false);const c=app.lastChild;
  c.append(boton('▶',()=>decir([a[0],a[2]])));
  const hay=()=>leer('palabras').some(x=>x[0]===a[0]);
  const s=boton(hay()?'★':'☆',()=>{const l=leer('palabras');guardar('palabras',hay()?l.filter(x=>x[0]!==a[0]):[...l,a]);s.textContent=hay()?'★':'☆'});
  s.setAttribute('aria-label','Guardar');c.append(s);
}
function repaso(){tab('Ripasso');ir(()=>{
  puerta('Test final','Lo básico',basico);add('h2','Palabras guardadas');
  const l=leer('palabras');if(!l.length)add('p','Toca ☆ en el vocabulario de una unidad para guardarla aquí.','soft');l.forEach(palabra);
},inicio,'Ripasso')}
function unidad(u){const c=C[u.n],volver=()=>unidad(u);ir(()=>{
  puerta('1. Vocabulario',c.v.length+' palabras',()=>ir(()=>c.v.forEach(palabra),volver,'Vocabulario'));
  puerta('2. Gramática','Explicación y ejemplos',()=>ir(()=>{add('p',c.gn);c.ge.forEach(a=>item(a[0],a[1],true))},volver,'Gramática'));
  puerta('3. Lectura',c.t,()=>lecturaU(c,volver));
  puerta('4. Comprensión','Preguntas y vero o falso',()=>test('Comprensión',[...c.q,...c.vf],volver));
  puerta('5. Práctica','Termínala para completar la unidad',()=>test('Unidad '+u.n,mezclar(c.e),volver));
  puerta('6. Escribe','3–5 frases',()=>escribir(u,c,volver));
},curso,u.titulo)}
function lecturaU(c,volver){ir(()=>{
  app.append(boton('▶ Escuchar',()=>decir(c.it.match(/[^.!?]+[.!?]*/g))));
  add('p','Toca una palabra para ver su traducción.','soft');
  const p=add('p'),info=el('p','','soft');p.lang='it';info.setAttribute('role','status');
  c.it.split(' ').forEach(w=>{const k=w.toLowerCase().replace(/[.,!?]/g,''),s=el('span',w);s.onclick=()=>info.textContent=k+': '+(G[k]||'sin traducción');p.append(s,' ')});
  app.append(info);
  const es=el('p',c.es);es.hidden=true;app.append(boton('Ver traducción',()=>es.hidden=!es.hidden),es);
  add('h2','Gramática del texto');add('p',c.gn);
},volver,c.t)}
function escribir(u,c,volver){ir(()=>{
  add('p',c.w);
  const t=el('textarea'),k='texto'+u.n,aviso=el('p','','soft');t.rows=7;t.lang='it';
  try{t.value=localStorage.getItem(k)||''}catch(e){}
  t.oninput=()=>{try{localStorage.setItem(k,t.value)}catch(e){}};
  app.append(t,boton('Copiar para Claude',()=>{
    const m='Soy hispanohablante y estudio italiano nivel A1. Corrige mi texto: señala los errores importantes, explícalos en español y propón una versión más natural.\nTarea: '+c.w+'\nMi texto: '+t.value;
    navigator.clipboard.writeText(m).then(()=>aviso.textContent='Copiado. Pégalo en la app de Claude.',()=>aviso.textContent='No se pudo copiar. Selecciona el texto y cópialo.');
  }),aviso);
},volver,'Escribe')}

// Bottom navigation
function curso(){ir(()=>{
  ['A1','A2'].forEach(nv=>{
    add('h2',nv==='A1'?'A1: Fondamenti':'A2: Comunicazione');
    U.filter(u=>u.nivel===nv).forEach(u=>puerta(u.n+'. '+u.titulo,C[u.n]?(leer('unidades').includes(u.n)?'✓ Completada':'Disponible'):'En preparación',()=>C[u.n]?unidad(u):ir(()=>add('p','Esta unidad todavía no tiene contenido.'),curso,u.titulo)));
  });
},inicio,'Curso')}
function pronto(nombre,texto,enlace,fn){tab(nombre);ir(()=>{add('p',texto);if(enlace)puerta(enlace,'Ya disponible',fn)},inicio,nombre)}
const TABS=[
['Inicio','🏠',inicio],
['Vocabolario','🗂️',()=>pronto('Vocabolario','Las categorías de vocabulario están en preparación.','Palabras más comunes',()=>leccion(B[4]))],
['Grammatica','📘',basico],
['Letture','📖',lectura],
['Conversazione','💬',situaciones],
['Ascolto','🎧',()=>pronto('Ascolto','Los ejercicios de escucha están en preparación. Mientras, puedes escuchar los diálogos.','Diálogos',situaciones)],
['Scrittura','✍️',()=>pronto('Scrittura','Aquí escribirás y podrás copiar tu texto para que Claude lo corrija. Llega en la fase 5.')],
['Ripasso','🔁',repaso],
['Progressi','📊',()=>{tab('Progressi');ir(()=>{racha();add('p','Nivel actual: A1');add('p','Unidades completadas: '+leer('unidades').length+' de '+U.length);add('p','Palabras guardadas: '+leer('palabras').length)},inicio,'Progressi')}]];
const nav=el('nav');
TABS.forEach(([n,icono,fn])=>{const b=boton('',fn);b.dataset.t=n;b.append(el('span',icono),el('small',n));nav.append(b)});
document.body.append(nav);
function tab(n){for(const b of nav.children){const si=b.dataset.t===n;b.setAttribute('aria-current',si);if(si)b.scrollIntoView({inline:'nearest',block:'nearest'})}}
if(voz)voz.getVoices();
inicio();
