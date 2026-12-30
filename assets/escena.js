/* Portada inmersiva de TecnoMaster. 2,000 piezas con la forma de la hoja del logo que se rearman
   en cada sección: logo → sistema → celular → embudo → mundo → chat. Si no hay WebGL, la página se lee igual. */
(()=>{
const T=window.THREE,cv=document.querySelector('#esc'),raiz=document.documentElement,fondo=document.querySelector('#fon');
const E=[...document.querySelectorAll('[data-e]')];if(!E.length)return;
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=x=>(x=cl(x),x*x*(3-2*x));
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){raiz.classList.add('sin3d');return}
R.outputEncoding=T.sRGBEncoding;
const S=new T.Scene(),C=new T.PerspectiveCamera(35,1,.1,80),G=new T.Group(),N=2000,O=new T.Object3D();S.add(G);C.position.z=12;
S.add(new T.HemisphereLight(0xffffff,0x3b4fd0,.5));const L1=new T.DirectionalLight(0xffffff,.72);L1.position.set(-6,8,6);S.add(L1);
const L2=new T.PointLight(0x39d5ff,.9,30);L2.position.set(6,-3,5);S.add(L2);const L3=new T.PointLight(0xff5fa8,.7,30);L3.position.set(-7,-4,3);S.add(L3);
/* la pieza: cuadrado con una esquina en curva, como la hoja del logo */
const f=new T.Shape(),h=.44,r=.5,q=.09;f.moveTo(-h+q,-h);f.lineTo(h-q,-h);f.quadraticCurveTo(h,-h,h,-h+q);f.lineTo(h,h-r);f.quadraticCurveTo(h,h,h-r,h);f.lineTo(-h+q,h);f.quadraticCurveTo(-h,h,-h,h-q);f.lineTo(-h,-h+q);f.quadraticCurveTo(-h,-h,-h+q,-h);
const geo=new T.ExtrudeGeometry(f,{depth:.6,bevelEnabled:true,bevelThickness:.09,bevelSize:.05,bevelSegments:2,curveSegments:5});geo.translate(0,0,-.3);
const M=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.34,metalness:.12}),N);M.frustumCulled=false;G.add(M);
const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(77);
/* dibujo plano → piezas: cada pixel es una pieza de ese color */
const lienzo=(w,hh,d)=>{const c=document.createElement('canvas');c.width=w;c.height=hh;const g=c.getContext('2d',{willReadFrequently:true});d(g);const p=g.getImageData(0,0,w,hh).data;return(x,y)=>{const i=(y*w+x)*4;return p[i+3]>120?[p[i],p[i+1],p[i+2]]:null}};
const planas=(w,hh,s,d,z=()=>0,capas=1)=>{const px=lienzo(w,hh,d),o=[];for(let k=0;k<capas;k++)for(let y=0;y<hh;y++)for(let x=0;x<w;x++){const c=px(x,y);if(c)o.push({x:(x-w/2+.5)*s,y:(hh/2-y-.5)*s,z:z(x,y,c)-k*s*1.02,s,c})}return o};
const bl=(g,c,...a)=>{g.fillStyle=c;for(let i=0;i<a.length;i+=4)g.fillRect(a[i],a[i+1],a[i+2],a[i+3])};
const logo=()=>planas(35,33,.142,g=>{g.fillStyle='#fff';let p=new Path2D('M0 0H11Q22 0 22 11H0Z');g.fill(p);p=new Path2D('M21.500 11.500V33H10.500V22.500Q10.500 11.500 21.500 11.500Z');g.fill(p);g.fillStyle='#1f6bff';p=new Path2D('M23.500 11V0H35Q35 11 23.500 11Z');g.fill(p)},()=>.28,3);
const sistema=()=>planas(46,31,.148,g=>{bl(g,'#ffffff',0,0,46,31);bl(g,'#0b1c3f',0,0,46,4,0,4,9,27);bl(g,'#ff5a4e',1,1,2,2);bl(g,'#ffc53d',4,1,2,2);bl(g,'#3ddc84',7,1,2,2);bl(g,'#5fd0ff',2,7,5,2);bl(g,'#5d78b8',2,11,5,1,2,14,5,1,2,17,5,1,2,20,5,1);bl(g,'#ff5fa8',11,6,10,5);bl(g,'#7b4dff',23,6,10,5);bl(g,'#ffb02e',35,6,9,5);[[12,5,'#19b9ff'],[16,8,'#19b9ff'],[20,6,'#19b9ff'],[24,11,'#19b9ff'],[28,9,'#19b9ff'],[32,14,'#00c98d']].forEach(([x,a,c])=>bl(g,c,x,29-a,3,a));bl(g,'#c9d6f0',37,15,7,1,37,18,7,1,37,21,5,1,37,24,7,1,37,27,4,1)},(x,y,c)=>c[0]>250&&c[2]>250?0:c[2]>180&&c[0]>190&&c[1]>200?.05:c[0]<20&&c[1]<40?.05:.2);
const celular=()=>{const fr=planas(23,42,.142,g=>{g.fillStyle='#0a1028';g.beginPath();const w=23,k=42,a=4;g.moveTo(a,0);g.arcTo(w,0,w,k,a);g.arcTo(w,k,0,k,a);g.arcTo(0,k,0,0,a);g.arcTo(0,0,w,0,a);g.fill();bl(g,'#ffffff',2,3,19,36);bl(g,'#0a1028',9,3,5,1);bl(g,'#7b4dff',3,6,17,10);bl(g,'#ffd23f',14,8,4,4);bl(g,'#ffffff',5,8,7,1,5,11,5,1);bl(g,'#19b9ff',3,18,8,7);bl(g,'#ff5fa8',12,18,8,7);bl(g,'#00c98d',3,27,8,7);bl(g,'#ffb02e',12,27,8,7);bl(g,'#c9d6f0',3,36,3,2,8,36,3,2,17,36,3,2);bl(g,'#ff5a4e',12,36,3,2)},(x,y,c)=>c[0]>250&&c[2]>250?0:c[0]<20?.03:.22);
 return fr.concat(fr.map(p=>({...p,z:-.17,c:[10,16,40]})).slice(0,N-fr.length))};
const embudo=()=>{const o=[],K=['#ffffff','#5fd0ff','#ffd23f','#ff5fa8','#7b4dff'];for(let a=0;a<5;a++){const R0=2.75-a*.5,n=Math.round(R0*42);for(let k=0;k<3;k++)for(let i=0;i<n;i++){const t=i/n*6.2832;o.push({x:Math.cos(t)*R0,y:2.2-a*1.02-k*.15,z:Math.sin(t)*R0,s:.17,c:rgb(K[a]),ry:-t+1.5708,g:1})}}
 for(let i=0;i<150;i++){const u=rnd(),t=rnd()*6.28,R0=(1-u)*2+.12;o.push({x:Math.cos(t)*R0*rnd(),y:3.1-u*5.6,z:Math.sin(t)*R0*rnd(),s:.13,c:rgb(K[1+i%4]),cae:1})}return o};
const mundo=()=>{const o=[],r=2.35,K=['#ffffff','#ffd23f','#ffffff','#8fe3ff'];for(let m=0;m<12;m++)for(let i=1;i<40;i++){const la=(i/40-.5)*3.1416,lo=m/12*6.2832;o.push({x:Math.cos(la)*Math.cos(lo)*r,y:Math.sin(la)*r,z:Math.cos(la)*Math.sin(lo)*r,s:.125,c:rgb(K[m%4]),g:1})}
 for(const la of[-1,-.55,0,.55,1]){const n=Math.round(Math.cos(la)*92);for(let i=0;i<n;i++){const lo=i/n*6.2832;o.push({x:Math.cos(la)*Math.cos(lo)*r,y:Math.sin(la)*r,z:Math.cos(la)*Math.sin(lo)*r,s:.125,c:rgb('#19b9ff'),g:1})}}
 return o.concat(planas(17,24,.135,g=>{g.fillStyle='#0b1c3f';g.fill(new Path2D('M0 0 17 15H10L14 23 9.500 24 6 17 0 21Z'));g.fillStyle='#fff';g.fill(new Path2D('M2 4 13 13.500H7.500L11 21.500 10 22 6 13.800 2 17Z'))},(x,y,c)=>c[0]>200?.16:0,2).map(p=>({...p,x:p.x+1.05,y:p.y-1.25,z:p.z+2.5})))};
const cielo=()=>[...Array(N)].map((_,i)=>{const a=rnd()*6.283,d=3.6+rnd()*7;return{x:Math.cos(a)*d*1.35,y:Math.sin(a)*d,z:-10+rnd()*13,s:.05+rnd()*.13,c:rgb(['#1f8fff','#19b9ff','#7b4dff','#e04a93','#1f6bff'][i%5]),v:1}});
const chat=()=>planas(36,31,.145,g=>{g.fillStyle='#fff';g.beginPath();const w=36,k=24,a=7;g.moveTo(a,0);g.arcTo(w,0,w,k,a);g.arcTo(w,k,0,k,a);g.lineTo(15,k);g.lineTo(6,31);g.lineTo(7,k);g.arcTo(0,k,0,0,a);g.arcTo(0,0,w,0,a);g.fill();[['#1f6bff',7],['#ff5fa8',15.500],['#ffb02e',24]].forEach(([c,x])=>{g.fillStyle=c;g.beginPath();g.arc(x+2.500,12,3.100,0,7);g.fill()})},(x,y,c)=>c[0]>250&&c[1]>250?0:.3,2);
const F={logo,sistema,celular,embudo,mundo,cielo,chat},memo={};
/* cada forma se completa hasta N con polvo suelto alrededor y se baraja para que el cambio se vea orgánico */
const forma=n=>memo[n]||(memo[n]=(()=>{let o=F[n]().slice(0,N);while(o.length<N){const a=rnd()*6.283,d=4+rnd()*6;o.push({x:Math.cos(a)*d*1.3,y:Math.sin(a)*d*.8,z:-6+rnd()*7,s:rnd()<.05?.05+rnd()*.07:0,c:[255,255,255],v:1})}
 const e=o.map(p=>[p.x*.6+p.y+rnd()*2.4,p]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);e.forEach(p=>{const c=new T.Color(p.c[0]/255,p.c[1]/255,p.c[2]/255).convertSRGBToLinear();p.k=[c.r,c.g,c.b]});return e})());
const D=[...Array(N)].map(()=>({a:rnd()*6.283,d:.7+rnd()*2.7,z:rnd()*5-1.4,r:rnd(),g:(rnd()-.5)*9}));
/* medida de cada forma, para que siempre quepa junto al texto */
const TAM={logo:[5,4.7],sistema:[6.9,4.7],celular:[3.5,6.1],embudo:[5.6,6],mundo:[5.4,5.6],cielo:[1,1],chat:[5.3,4.6]};
const W=E.map(e=>({n:e.dataset.e,c:rgb(e.dataset.c),l:+(e.dataset.l||0),e}));W.forEach(w=>forma(w.n));
let w,hh,mov,cen=[],pos=0,visto=true;
const mide=()=>{w=innerWidth;const H=cv.clientHeight||innerHeight;hh=innerHeight;mov=w<820;R.setPixelRatio(Math.min(devicePixelRatio||1,mov?1.6:1.75));R.setSize(w,H,false);C.aspect=w/H;C.updateProjectionMatrix();cen=E.map(e=>{const b=e.getBoundingClientRect();return[b.top+scrollY,b.bottom+scrollY]})};
/* posición en el recorrido: quieto mientras la sección llena la pantalla, cambia en el paso de una a otra */
const meta=()=>{const y=scrollY+hh*.5;for(let i=cen.length-1;i>0;i--){const a=cen[i-1][1],b=cen[i][0],m=(a+b)/2,k=Math.max(hh*.42,(b-a)/2);if(y>m-k)return i-1+cl((y-m+k)/(2*k))}return 0};
let mx=0,my=0,tx=0,ty=0,px=99,py=99,fu=0;addEventListener('pointermove',e=>{tx=e.clientX/w*2-1;ty=1-e.clientY/hh*2;fu=1},{passive:true});document.addEventListener('pointerleave',()=>fu=0);addEventListener('pointerup',e=>{if(e.pointerType!='mouse')fu=0});addEventListener('pointercancel',()=>fu=0);
const v3=new T.Vector3(),inv=new T.Matrix4(),col=M.instanceColor=new T.InstancedBufferAttribute(new Float32Array(N*3),3);let fz=0,ini=null,ant=-1,tp=0;
const caja=q=>{const n=q.n,[a,b]=TAM[n],V=7.567,vw=V*C.aspect;if(n=='cielo')return[0,0,1];if(n=='chat'){const y=Math.max(0,scrollY-(q.e.getBoundingClientRect().top+scrollY))/hh*V;return mov?[0,1.55+y,Math.min(vw*.8/a,2.5/b)]:[-vw*.24,1.3+y,Math.min(vw*.36/a,2.9/b)]}return mov?n=='logo'?[0,1.82,Math.min(vw*.8/a,2.3/b)]:[0,1.98,Math.min(vw*.9/a,2.6/b)]:[q.l*vw*.245,-.1,Math.min(1.08,vw*.43/a,6.1/b)]};
function cuadro(t){requestAnimationFrame(cuadro);if(!visto||document.hidden)return;t/=1000;ini??=t;const dt=Math.min(.1,t-tp);tp=t;const o=meta();pos=quieto?Math.round(o):pos+(o-pos)*(1-Math.exp(-dt*7));if(Math.abs(o-pos)<.0004)pos=o;
 const i=Math.min(W.length-1,Math.floor(pos)),j=Math.min(W.length-1,i+1),u=pos-i,A=forma(W[i].n),B=forma(W[j].n),m=ss(u);
 const c=W[i].c.map((x,k)=>Math.round(x+(W[j].c[k]-x)*m));fondo.style.backgroundColor=`rgb(${c})`;
 const naz=quieto?1:cl((t-ini)/1.9);mx+=(tx-mx)*.06;my+=(ty-my)*.06;fz+=((fu&&!mov||fu&&mov?1:0)-fz)*.08;
 const qa=caja(W[i]),qb=caja(W[j]),[lado,al,es]=qa.map((x,k)=>x+(qb[k]-x)*m);
 G.position.set(lado,al+(quieto?0:Math.sin(t*.7)*.06),0);G.scale.setScalar(es);G.rotation.set(-my*.16+.05-(mov?al*.03:0),mx*.34-lado*.07+(quieto?0:Math.sin(t*.4)*.09),0);G.updateMatrixWorld();
 v3.set(mx,my,.5).unproject(C).sub(C.position).normalize();const k0=-C.position.z/v3.z;v3.multiplyScalar(k0).add(C.position);inv.copy(G.matrixWorld).invert();v3.applyMatrix4(inv);px=v3.x;py=v3.y;
 const gira=quieto?.5:t*.32;
 for(let n=0;n<N;n++){const a=A[n],b=B[n],d=D[n],k=ss(u*1.55-d.r*.55),e=Math.sin(k*Math.PI);
  let ax=a.x,ay=a.y,az=a.z,bx=b.x,by=b.y,bz=b.z,ry=0;
  if(a.g){const s=Math.sin(gira),q=Math.cos(gira);ax=a.x*q+a.z*s;az=a.z*q-a.x*s;ry=((a.ry||0)+gira)*(1-k)}if(b.g){const s=Math.sin(gira),q=Math.cos(gira);bx=b.x*q+b.z*s;bz=b.z*q-b.x*s;ry+=((b.ry||0)+gira)*k}
  if(!quieto){if(a.cae)ay=3.1-((3.1-a.y+t*.9)%5.6);if(b.cae)by=3.1-((3.1-b.y+t*.9)%5.6);if(a.v)ay+=Math.sin(t*.5+d.a)*.18;if(b.v)by+=Math.sin(t*.5+d.a)*.18}
  let x=ax+(bx-ax)*k+Math.cos(d.a+e)*d.d*e,y=ay+(by-ay)*k+Math.sin(d.a+e)*d.d*e,z=az+(bz-az)*k+d.z*e,s=a.s+(b.s-a.s)*k,g=d.g*e;
  if(naz<1){const z0=1-ss(naz*1.6-d.r*.6);x+=Math.cos(d.a)*d.d*3.4*z0;y+=Math.sin(d.a)*d.d*3*z0;z+=(d.z+3)*2*z0;g+=d.g*z0}
  if(fz>.01){const dx=x-px,dy=y-py,q=dx*dx+dy*dy;if(q<1.5){const p=(1-q/1.5)*fz,l=Math.sqrt(q)+.05;x+=dx/l*p*.42;y+=dy/l*p*.42;z+=p*1.05;g+=p*1.3}}
  O.position.set(x,y,z);O.rotation.set(g*.7,ry+g,g*.5);O.scale.setScalar(s||1e-5);O.updateMatrix();M.setMatrixAt(n,O.matrix);
  if(pos!==ant)for(let q=0;q<3;q++)col.array[n*3+q]=a.k[q]+(b.k[q]-a.k[q])*k}
 if(pos!==ant){col.needsUpdate=true;ant=pos}M.instanceMatrix.needsUpdate=true;R.render(S,C)}
mide();pos=meta();addEventListener('resize',()=>{if(innerWidth!==w||Math.abs(innerHeight-hh)>140)mide();else{const y=hh;hh=y}});addEventListener('load',mide);if(window.ResizeObserver)new ResizeObserver(()=>{cen=E.map(e=>{const b=e.getBoundingClientRect();return[b.top+scrollY,b.bottom+scrollY]})}).observe(document.body);
/* mientras la galería tapa toda la pantalla no se dibuja, para cuidar la batería */
const gal=document.querySelector('#productos');addEventListener('scroll',()=>{const b=gal.getBoundingClientRect();visto=!(b.top<=0&&b.bottom>=innerHeight)},{passive:true});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();raiz.classList.add('sin3d')});
raiz.classList.add('con3d');requestAnimationFrame(cuadro)})();
