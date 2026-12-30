{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],usd=n=>'$'+n.toLocaleString('en-US');
/* tablero */
const K=$('#kb');if(K){const C=$$('section',K),ini=C.map(c=>$$('button',c)),A=$('#kva'),G=$('#kvg'),T=$('#kvt'),val=b=>+b.dataset.v,D=['','NexoCRM le pone un seguimiento a tu vendedor para mañana.','Sale la cotización y queda anotada en su historial.','Te avisa si pasan los días y no contesta.','Venta ganada. Le das las gracias y le pides una reseña.'];
const suma=()=>{let a=0,g=0;C.forEach((c,i)=>{const s=$$('button',c).reduce((x,b)=>x+val(b),0);$('.to',c).textContent=usd(s);i<4?a+=s:g+=s});A.textContent=usd(a);G.textContent=usd(g)};
const mover=(b,i)=>{const de=C.indexOf(b.closest('section'));if(i===de||i>4||de===4)return;C[i].append(b);suma();T.textContent=`${b.dataset.n}: ${D[i]||'vuelve al comienzo.'}`;b.setAttribute('aria-label',`${b.dataset.n}, ${usd(val(b))}. ${i<4?'Pasar a '+$('h3',C[i+1]).textContent:'Venta ganada'}`)};
let ar=null;K.addEventListener('click',e=>{const b=e.target.closest('button');if(b){mover(b,C.indexOf(b.closest('section'))+1);b.focus({preventScroll:true})}});
$$('button',K).forEach(b=>{b.draggable=true;b.addEventListener('dragstart',e=>{if(b.closest('.ga'))return e.preventDefault();ar=b;e.dataTransfer.setData('text','x')})});
C.forEach((c,i)=>{c.addEventListener('dragover',e=>{e.preventDefault();c.classList.add('so')});c.addEventListener('dragleave',()=>c.classList.remove('so'));c.addEventListener('drop',e=>{e.preventDefault();c.classList.remove('so');if(ar)mover(ar,i);ar=null})});
$('#kvr').onclick=()=>{ini.forEach((l,i)=>C[i].append(...l));suma();T.textContent='Toca un cliente para pasarlo a la siguiente etapa, o arrástralo.'};suma()}
/* negocios */
$$('.ng').forEach(n=>{const t=$$('[role=tab]',n),p=$$('[role=tabpanel]',n),ve=i=>{t.forEach((x,j)=>{x.setAttribute('aria-selected',i===j);x.tabIndex=i===j?0:-1;p[j].hidden=i!==j})};t.forEach((x,i)=>{x.onclick=()=>ve(i);x.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const j=(i+d+t.length)%t.length;ve(j);t[j].focus()}}});ve(0)});
/* calculadora */
const Q=$('#cal');if(Q){const f=()=>{const u=Math.min(200,Math.max(1,+$('#cu').value||1)),p=+$('#cp').value;$('#co').textContent=usd(u*p*6);$('#cd').textContent=`${u} ${u===1?'usuario':'usuarios'} × $${p} × 6 meses. Son ${usd(u*p)} cada mes.`;const N=u<2?['Solo',15]:u<4?['Básico',35]:u<11?['Pro',89]:['Pro IA',149];$('#cn').textContent=usd(N[1]);$('#ce').textContent=`Plan ${N[0]}, por un mes.`};Q.addEventListener('input',f);f()}}
