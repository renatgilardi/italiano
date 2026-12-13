const app=document.getElementById('app'),voz=window.speechSynthesis;
let turno=0;
function parar(){turno++;if(voz)voz.cancel()}
function decir(lista){
  parar();
  if(!voz){alert('Este navegador no puede leer en voz alta.');return}
  const t=turno,v=voz.getVoices().find(x=>x.lang.toLowerCase().startsWith('it'));
  let i=0;
  (function sig(){
    if(t!==turno||i>=lista.length)return;
    const u=new SpeechSynthesisUtterance(lista[i++]);
    u.lang='it-IT';if(v)u.voice=v;u.rate=.85;u.onend=sig;voz.speak(u);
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
function inicio(){ir(()=>{
  puerta('Situaciones','Diálogos y frases de la vida real',situaciones);
  puerta('Lectura','Textos cortos con vocabulario',lectura);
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
if(voz)voz.getVoices();
inicio();
