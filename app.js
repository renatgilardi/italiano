const app=document.getElementById('app'),voz=window.speechSynthesis;
let turno=0;
// Italian voices without Apple's robotic ones
const ROBOT=/eloquence|eddy|flo\b|grandma|grandpa|nonn|reed|rocko|sandy|shelley/i;
const voces=()=>voz?voz.getVoices().filter(v=>v.lang.toLowerCase().startsWith('it')&&!ROBOT.test(v.name+' '+v.voiceURI)):[];
function elegida(){
  let g;try{g=localStorage.getItem('voz')}catch(e){}
  const l=voces();return l.find(v=>v.voiceURI===g)||l.find(v=>/alice/i.test(v.name))||l[0];
}
function ajustesVoz(){ir(()=>{
  const l=voces(),actual=elegida();
  add('p',l.length?'Toca una voz para probarla y guardarla. Alice es de mujer y Luca de hombre.':'No aparece ninguna voz italiana. Cierra la app, vuelve a abrirla y entra aquí otra vez.','soft');
  l.forEach(v=>{const b=boton(v.name,()=>{try{localStorage.setItem('voz',v.voiceURI)}catch(e){}ajustesVoz();decir(['Ciao, come stai? Andiamo a prendere un caffè.'])},'puerta');b.setAttribute('aria-pressed',v===actual);app.append(b)});
},inicio,'Voz')}
function parar(){turno++;if(voz)voz.cancel()}
function decir(lista){
  parar();
  if(voz&&lista.length>1)marcar();
  if(!voz){alert('Este navegador no puede leer en voz alta.');return}
  const t=turno,v=elegida();
  let i=0;
  (function sig(){
    if(t!==turno||i>=lista.length)return;
    const u=new SpeechSynthesisUtterance(lista[i++]);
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
function marcar(){const l=dias(),h=dia(antes(0));if(!l.includes(h))try{localStorage.setItem('dias',JSON.stringify([...l,h]))}catch(e){}}
function racha(){
  const l=new Set(dias()),hoy=l.has(dia(antes(0)));
  let n=0;for(let i=hoy?0:1;l.has(dia(antes(i)));i++)n++;
  let record=0,seguidos=0;
  for(let i=730;i>=0;i--){seguidos=l.has(dia(antes(i)))?seguidos+1:0;record=Math.max(record,seguidos)}
  add('h2','🔥 Racha: '+n+(n===1?' día':' días'));
  add('p',[6,5,4,3,2,1,0].map(i=>l.has(dia(antes(i)))?'🟢':'⚪').join(' '));
  add('p',(hoy?'¡Hoy ya está hecho!':'Haz un test o escucha un diálogo o texto entero para sumar hoy.')+' Récord: '+record+'.','soft');
}
function inicio(){ir(()=>{
  racha();
  puerta('Lo básico','Pronombres, verbos, palabras y test',basico);
  puerta('Situaciones','Diálogos y frases de la vida real',situaciones);
  puerta('Lectura','Textos cortos con vocabulario',lectura);
  puerta('Voz','Elegir quién habla',ajustesVoz);
  add('p','Versión 3','soft');
},null,'Italiano')}
function situaciones(){ir(()=>S.forEach((s,i)=>puerta(s.n,'Estándar y de la calle',()=>escena(i,0))),inicio,'Situaciones')}
function escena(i,r){const s=S[i],x=s.v[r];ir(()=>{
  const f=add('div','','fila');
  ['Estándar','De la calle'].forEach((n,j)=>{const b=boton(n,()=>escena(i,j));b.setAttribute('aria-pressed',j===r);f.append(b)});
  add('h2','Diálogo');
  app.append(boton('▶ Escuchar todo',()=>decir(x.d.map(a=>a[0]))));
  x.d.forEach(a=>item(a[0],a[1],true));
  add('h2','Frases clave');x.f.forEach(a=>item(a[0],a[1],true));
  add('h2','Ojo, trampas');x.t.forEach(a=>item(a[0],a[1],true));
},situaciones,s.n)}
function lectura(){ir(()=>L.forEach(t=>puerta(t.n,t.it.split('.')[0]+'…',()=>texto(t))),inicio,'Lectura')}
function texto(t){ir(()=>{
  app.append(boton('▶ Escuchar',()=>decir(t.it.match(/[^.!?]+[.!?]*/g))));
  item(t.it,t.es,false);
  add('h2','Vocabulario clave');t.k.forEach(a=>item(a[0],a[1],true));
},lectura,t.n)}
function basico(){ir(()=>{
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
if(voz)voz.getVoices();
inicio();
