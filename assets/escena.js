/* Portada inmersiva de TecnoMaster. 2,000 piezas con la forma de la hoja del logo que se rearman
   en cada sección: logo → sistema → celular → embudo → mundo → chat. Si no hay WebGL, la página se lee igual. */
(()=>{
const T=window.THREE,cv=document.querySelector('#esc'),raiz=document.documentElement;
const E=[...document.querySelectorAll('[data-e]')];if(!E.length)return;
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=x=>(x=cl(x),x*x*(3-2*x));
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){raiz.classList.add('sin3d');return}
R.autoClear=false;
const S=new T.Scene(),C=new T.PerspectiveCamera(35,1,1,60),G=new T.Group(),N=2000;S.add(G);C.position.z=12;
/* fondo: color de la sección con dos luces suaves y grano fino para que el degradado no haga franjas */
const uf={c:{value:new T.Vector3()},a:{value:1}},F0=new T.Scene(),CF=new T.Camera();
F0.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:uf,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform vec3 c;uniform float a;void main(){float l=smoothstep(.85,0.,length((v-vec2(.76,.84))*vec2(1.,1./min(1.4,a+.4))));float d=smoothstep(.8,0.,length((v-vec2(.08,-.08))*vec2(1.1,1.)));vec3 k=mix(c,vec3(1.),l*.17);k*=1.-d*.34;k+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/160.;gl_FragColor=vec4(k,1.);}'})));
/* la pieza: cuadrado con una esquina en curva, como la hoja del logo */
const f=new T.Shape(),h=.45,r=.5,q=.08;f.moveTo(-h+q,-h);f.lineTo(h-q,-h);f.lineTo(h,-h+q);f.lineTo(h,h-r);f.quadraticCurveTo(h,h,h-r,h);f.lineTo(-h+q,h);f.lineTo(-h,h-q);f.lineTo(-h,-h+q);f.lineTo(-h+q,-h);
const g0=new T.ExtrudeGeometry(f,{depth:.6,bevelEnabled:true,bevelThickness:.08,bevelSize:.05,bevelSegments:1,curveSegments:4});g0.translate(0,0,-.3);
const geo=new T.InstancedBufferGeometry();geo.setAttribute('position',g0.attributes.position);geo.setAttribute('normal',g0.attributes.normal);geo.instanceCount=N;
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
const forma=n=>memo[n]||(memo[n]=(()=>{let o=F[n]().slice(0,N);while(o.length<N){const a=rnd()*6.283,d=4+rnd()*6;o.push({x:Math.cos(a)*d*1.3,y:Math.sin(a)*d*.8,z:-6+rnd()*7,s:0,c:[255,255,255],v:1})}
 const e=o.map(p=>[p.x*.6+p.y+rnd()*2.4,p]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);const a=new Float32Array(N*4),b=new Float32Array(N*4),c=new Float32Array(N*4),I=(x,n)=>new T.InstancedBufferAttribute(x,n);e.forEach((p,i)=>{a.set([p.x,p.y,p.z,p.s],i*4);b.set([...p.c.map(x=>Math.pow(x/255,2.2)),p.ry||0],i*4);c.set([p.g||0,p.v||0,p.cae||0,0],i*4)});return[I(a,4),I(b,4),I(c,4)]})());
/* medida de cada forma, para que siempre quepa junto al texto */
const TAM={logo:[5,4.7],sistema:[6.9,4.7],celular:[3.5,6.1],embudo:[5.6,6],mundo:[5.4,5.6],cielo:[1,1],chat:[5.3,4.6]};
/* todo el movimiento de las piezas ocurre en la tarjeta gráfica: el procesador solo manda unos pocos números */
{const a=new Float32Array(N*4),b=new Float32Array(N);for(let i=0;i<N;i++){a.set([rnd()*6.283,.7+rnd()*2.7,rnd()*5-1.4,rnd()],i*4);b[i]=(rnd()-.5)*9}geo.setAttribute('d',new T.InstancedBufferAttribute(a,4));geo.setAttribute('dg',new T.InstancedBufferAttribute(b,1))}
const U={u:{value:0},t:{value:0},naz:{value:0},fz:{value:0},pt:{value:new T.Vector2(99,99)},gi:{value:0},viv:{value:quieto?0:1}};
const M=new T.Mesh(geo,new T.ShaderMaterial({uniforms:U,vertexShader:`
attribute vec4 a0,a1,a2,b0,b1,b2,d;attribute float dg;uniform float u,t,naz,fz,gi,viv;uniform vec2 pt;varying vec3 n,k,w;
float ss(float x){x=clamp(x,0.,1.);return x*x*x*(x*(x*6.-15.)+10.);}
vec3 lugar(vec4 a,vec4 f){vec3 p=a.xyz;if(f.x>.5){float s=sin(gi),c=cos(gi);p.xz=vec2(a.x*c+a.z*s,a.z*c-a.x*s);}if(f.z>.5)p.y=3.1-mod(3.1-a.y+t*.9,5.6);if(f.y>.5)p.y+=sin(t*.5+d.x)*.18*viv;else p.z+=sin(a.x*.9+a.y*.6+t*1.1)*.045*viv;return p;}
void main(){float m=ss(u*1.5-d.w*.5),e=sin(m*3.14159);vec3 p=mix(lugar(a0,a2),lugar(b0,b2),m);
p+=vec3(cos(d.x+e)*d.y,sin(d.x+e)*d.y,d.z)*e;float g=dg*e,s=mix(a0.w,b0.w,m),ry=(a1.w+gi)*a2.x*(1.-m)+(b1.w+gi)*b2.x*m;
float z0=1.-ss(naz*1.5-d.w*.5);p+=vec3(cos(d.x)*d.y*3.4,sin(d.x)*d.y*3.,(d.z+3.)*2.)*z0;g+=dg*z0;
vec2 v=p.xy-pt;float q=dot(v,v),l=smoothstep(1.7,0.,q)*fz;p.xy+=v/(sqrt(q)+.12)*l*.4;p.z+=l*.95;g+=l*1.1;
float x=g*.7,y=ry+g,z=g*.5,cx=cos(x),sx=sin(x),cy=cos(y),sy=sin(y),cz=cos(z),sz=sin(z);
mat3 R=mat3(cz,sz,0.,-sz,cz,0.,0.,0.,1.);R=mat3(cy,0.,-sy,0.,1.,0.,sy,0.,cy)*R;R=mat3(1.,0.,0.,0.,cx,sx,0.,-sx,cx)*R;
vec4 o=modelViewMatrix*vec4(p+R*position*s,1.);n=mat3(modelMatrix)*(R*normal);k=mix(a1.rgb,b1.rgb,m);w=o.xyz;gl_Position=projectionMatrix*o;}`,
fragmentShader:`varying vec3 n,k,w;void main(){vec3 N=normalize(n),V=normalize(-w);float a=max(dot(N,normalize(vec3(-.5,.65,.75))),0.),b=max(dot(N,normalize(vec3(.9,-.35,.35))),0.),c=max(dot(N,normalize(vec3(-.9,-.5,.2))),0.);
vec3 o=k*(vec3(.23,.27,.42)+a*.82+b*vec3(.05,.3,.42)+c*vec3(.4,.12,.3));o+=pow(1.-max(dot(N,V),0.),3.)*.1;gl_FragColor=vec4(pow(min(o,1.),vec3(.4545)),1.);}`}));M.frustumCulled=false;G.add(M);
const W=E.map(e=>({n:e.dataset.e,c:rgb(e.dataset.c),l:+(e.dataset.l||0),e}));W.forEach(w=>forma(w.n));
let w,hh,mov,cen=[],pos=0,visto=true;
const mide=()=>{w=innerWidth;const H=cv.clientHeight||innerHeight;hh=innerHeight;mov=w<820;dpr=Math.min(devicePixelRatio||1,2);R.setPixelRatio(dpr);R.setSize(w,H,false);C.aspect=w/H;C.updateProjectionMatrix();cen=E.map(e=>{const b=e.getBoundingClientRect();return[b.top+scrollY,b.bottom+scrollY]})};
/* posición en el recorrido: quieto mientras la sección llena la pantalla, cambia en el paso de una a otra */
const meta=()=>{const y=scrollY+hh*.5;for(let i=cen.length-1;i>0;i--){const a=cen[i-1][1],b=cen[i][0],m=(a+b)/2,k=Math.max(hh*.42,(b-a)/2);if(y>m-k)return i-1+cl((y-m+k)/(2*k))}return 0};
let mx=0,my=0,tx=0,ty=0,fu=0;addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;tx=e.clientX/w*2-1;ty=1-e.clientY/hh*2;fu=1},{passive:true});document.addEventListener('pointerleave',()=>fu=0);/* en el teléfono, un toque empuja las piezas; deslizar no las mueve */
addEventListener('click',e=>{if(!mov)return;mx=tx=0;v3.set(e.clientX/w*2-1,1-e.clientY/hh*2,.5);toca=v3.clone();fz=1});let toca=null;
const v3=new T.Vector3(),inv=new T.Matrix4();const fon=document.querySelector('#fon');let fc='',lista=0,fz=0,ini=null,tp=0,yc=0,par=[-1,-1],dpr=1,sum=0,cu=0;
const caja=q=>{const n=q.n,[a,b]=TAM[n],V=7.567,vw=V*C.aspect;if(n=='cielo')return[0,0,1];if(n=='chat'){const y=1-ss(yc/.34);return mov?[0,1.55,Math.min(vw*.8/a,2.5/b)*y]:[-vw*.24,1.3,Math.min(vw*.36/a,2.9/b)*y]}return mov?n=='logo'?[0,1.82,Math.min(vw*.8/a,2.3/b)]:[0,1.98,Math.min(vw*.9/a,2.6/b)]:[q.l*vw*.245,-.1,Math.min(1.08,vw*.43/a,6.1/b)]};
function cuadro(t){requestAnimationFrame(cuadro);if(!visto||document.hidden){tp=0;return}t/=1000;ini??=t;const real=tp?t-tp:.016,dt=Math.min(.05,real);tp=t;const sv=x=>1-Math.exp(-dt*x);
 /* si el equipo no llega a fluido, baja un poco la resolución en vez de trabarse */
 if(t-ini>2.5&&real<.2){sum+=real;if(++cu==45){if(sum/45>.0215&&dpr>1){dpr=Math.max(1,dpr*.78);R.setPixelRatio(dpr)}sum=cu=0}}
 const o=meta();pos=quieto?Math.round(o):pos+(o-pos)*sv(6.5);if(Math.abs(o-pos)<.0003)pos=o;const u=W[W.length-1].e.getBoundingClientRect().top;yc+=(Math.max(0,-u/hh)-yc)*sv(12);
 const i=Math.min(W.length-1,Math.floor(pos)),j=Math.min(W.length-1,i+1),p=pos-i,m=ss(p);
 if(par[0]!=i||par[1]!=j){forma(W[i].n).forEach((x,k)=>geo.setAttribute('a'+k,x));forma(W[j].n).forEach((x,k)=>geo.setAttribute('b'+k,x));par=[i,j]}
 const c=W[i].c.map((x,k)=>(x+(W[j].c[k]-x)*m)/255);uf.c.value.set(...c);const cs=`rgb(${c.map(x=>Math.round(x*255))})`;if(cs!=fc)fon.style.backgroundColor=fc=cs;uf.a.value=C.aspect;
 mx+=(tx-mx)*sv(3.2);my+=(ty-my)*sv(3.2);fz+=((fu&&!mov?1:0)-fz)*sv(mov?2.2:5);
 const qa=caja(W[i]),qb=caja(W[j]),[lado,al,es]=qa.map((x,k)=>x+(qb[k]-x)*m);
 G.position.set(lado,al+(quieto?0:Math.sin(t*.6)*.05),0);G.scale.setScalar(Math.max(es,1e-4));G.rotation.set(-my*.15+.05-(mov?al*.03:0),mx*.32-lado*.07+(quieto?0:Math.sin(t*.35)*.1),0);G.updateMatrixWorld();
 if(toca)v3.copy(toca);else v3.set(mx,my,.5);v3.unproject(C).sub(C.position).normalize();v3.multiplyScalar(-C.position.z/v3.z).add(C.position);inv.copy(G.matrixWorld).invert();v3.applyMatrix4(inv);U.pt.value.set(v3.x,v3.y);
 U.u.value=p;U.t.value=quieto?0:t-ini;U.gi.value=quieto?.5:(t-ini)*.3;U.fz.value=fz;U.naz.value=quieto?1:Math.min(1,(t-ini)/2.1);
 R.clear();R.render(F0,CF);R.render(S,C);if(!lista){lista=1;cv.style.opacity=1}}
mide();pos=meta();addEventListener('resize',()=>{if(innerWidth!==w||Math.abs(innerHeight-hh)>140)mide();else{const y=hh;hh=y}});addEventListener('load',mide);if(window.ResizeObserver)new ResizeObserver(()=>{cen=E.map(e=>{const b=e.getBoundingClientRect();return[b.top+scrollY,b.bottom+scrollY]})}).observe(document.body);
/* mientras la galería tapa toda la pantalla no se dibuja, para cuidar la batería */
const gal=document.querySelector('#productos');addEventListener('scroll',()=>{const b=gal.getBoundingClientRect();visto=!(b.top<=0&&b.bottom>=innerHeight)},{passive:true});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();raiz.classList.add('sin3d')});
raiz.classList.add('con3d');requestAnimationFrame(cuadro)})();
