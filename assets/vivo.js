/* Capa viva común. Si algo no está disponible, la página se ve completa igual. */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const $=(s,r=document)=>[...r.querySelectorAll(s)],secs=$('main>section,main>article'),hero=secs[0];if(!hero)return;
const suave='cubic-bezier(.16,1,.3,1)',fino=matchMedia('(hover:hover) and (pointer:fine)').matches;
/* 1. aparición: una sola vez, animada por el compositor, en cascada */
if('IntersectionObserver'in window&&Element.prototype.animate){const L=new Set;secs.slice(1).forEach(s=>{$('h2',s).forEach(x=>L.add(x));$('ul,ol',s).forEach(u=>{const h=[...u.children];if(h.length<13&&h.some(x=>x.querySelector('h3,img')))h.forEach(x=>L.add(x))});$('.te,.lp,video,figure',s).forEach(x=>L.add(x))});
 const V=innerHeight,P=[...L].filter(x=>!x.closest('[data-u],.pr:not(section .pr,section.pr),#productos,[aria-hidden=true]')&&![...L].some(y=>y!==x&&y.contains(x))&&x.getBoundingClientRect().top>V*.96);
 P.forEach(x=>x.classList.add('vv-o'));let cola=0,ult=0;
 const io=new IntersectionObserver(l=>{const n=performance.now();if(n-ult>120)cola=0;ult=n;l.forEach(e=>{const x=e.target;if(!e.isIntersecting)return;io.unobserve(x);x.classList.remove('vv-o');const im=x.matches('.te,.lp,video,figure');x.animate([{opacity:0,translate:'0 38px',scale:im?'.955':'1'},{opacity:1,translate:'0 0',scale:'1'}],{duration:950,delay:Math.min(cola++,5)*75,easing:suave,fill:'backwards'})})},{rootMargin:'0px 0px -7% 0px'});P.forEach(x=>io.observe(x))}
/* 2. luz que sigue al ratón en los botones */
if(fino)addEventListener('pointermove',e=>{const b=e.target.closest&&e.target.closest('.bt');if(b){const r=b.getBoundingClientRect();b.style.setProperty('--vx',e.clientX-r.left+'px');b.style.setProperty('--vy',e.clientY-r.top+'px')}},{passive:true});
/* 3. piezas del logo flotando en la portada, con profundidad */
if(document.querySelector('#esc'))return;
const T={calizero:['#0a9be8','#5a35e6','#ff7fb8','#ffffff'],'my-gym-crush':['#ff4d38','#ffb02e','#2f6bff','#ffffff'],nexocrm:['#8e9bff','#3fb6ff','#ffb224','#ff7fb8'],crm:['#7fd0ff','#ffffff','#ffd23f','#9db9ff'],clonador:['#5fd0ff','#ffc53d','#ffffff','#7fa6ff'],'king-reset':['#ff5a5f','#ffb02e','#ffffff','#ff2d3c'],'presion-clara':['#9be8dc','#ffffff','#ffd23f','#5fd0c0'],multisocial:['#5fb0ff','#ff7fb8','#ffd23f','#3ddc84'],'renombrador-bpm':['#ffd23f','#ff7fb8','#5fd0ff','#ffffff']},
ruta=location.pathname.split('/').filter(Boolean),pag=ruta[0]=='en'?ruta[1]:ruta[0],K=T[pag]||(pag=='calistenia'||pag=='calisthenics'?T.calizero:T.crm);
const c=document.createElement('canvas');c.className='vv-c';c.setAttribute('aria-hidden','true');const g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});if(!g)return;
hero.classList.add('vv-h');const s0=hero.querySelector(':scope>svg');s0?s0.after(c):hero.prepend(c);
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x},p=g.createProgram();
g.attachShader(p,sh(g.VERTEX_SHADER,`attribute vec2 q;attribute vec4 a,b;attribute vec3 k;uniform float t;uniform vec2 r,m;uniform vec4 x;varying vec2 v;varying vec3 c;varying float f,o;
void main(){float z=a.z,h=r.y+240.,y=mod(a.y*h+t*(5.+z*17.),h)-120.,X=a.x*r.x+sin(t*.22+b.x)*26.*z;vec2 P=vec2(X,y)+m*z*z*34.;vec2 D=max(max(x.xy-P,P-x.zw),0.);float lejos=smoothstep(0.,110.,length(D)-(8.+z*z*40.));float s=10.+z*z*58.,A=b.x+t*b.y,B=b.z+t*b.w;
vec2 e=q*s;e=vec2(e.x*(.35+.65*abs(cos(B))),e.y);e=mat2(cos(A),sin(A),-sin(A),cos(A))*e;P+=e;gl_Position=vec4(P/r*2.-1.,0.,1.);v=q;c=k*(.86+.2*cos(B));f=mix(.05,.3,smoothstep(.72,1.,z));o=mix(.4,.3,z)*mix(.05,1.,lejos)*smoothstep(-120.,40.,y)*smoothstep(r.y+120.,r.y-60.,y);}`));
g.attachShader(p,sh(g.FRAGMENT_SHADER,`precision mediump float;varying vec2 v;varying vec3 c;varying float f,o;void main(){float R=v.x>0.&&v.y>0.?.62:.12;vec2 d=abs(v)-.7+R;float s=length(max(d,0.))+min(max(d.x,d.y),0.)-R,a=smoothstep(f,-f,s)*o;gl_FragColor=vec4(c*a,a);}`));
g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)){c.remove();return}g.useProgram(p);
const N=innerWidth<820?16:30,D=[];let se=11;const rn=()=>(se=se*16807%2147483647)/2147483647;for(let i=0;i<N;i++){const z=Math.pow((i+.5)/N,.8),x=rn(),d=[x,rn(),z,0,rn()*6.28,(rn()-.5)*.24,rn()*6.28,(rn()-.5)*.5,...[1,3,5].map(j=>parseInt(K[i%4].slice(j,j+2),16)/255)];for(const q of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])D.push(...q,...d)}
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(D),g.STATIC_DRAW);[['q',2,0],['a',4,2],['b',4,6],['k',3,10]].forEach(([n,l,o])=>{const i=g.getAttribLocation(p,n);g.enableVertexAttribArray(i);g.vertexAttribPointer(i,l,g.FLOAT,false,52,o*4)});
g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);const ut=g.getUniformLocation(p,'t'),ur=g.getUniformLocation(p,'r'),um=g.getUniformLocation(p,'m'),ux=g.getUniformLocation(p,'x');
/* zona de texto: ahí las piezas casi desaparecen para que se lea bien */
const texto=()=>{const b=hero.getBoundingClientRect();let a=[1e4,1e4,-1e4,-1e4];$('h1,p,.bs',hero).forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&!e.closest('[aria-hidden=true],.lp,.te,.ad'))a=[Math.min(a[0],q.left),Math.min(a[1],b.bottom-q.bottom),Math.max(a[2],q.right),Math.max(a[3],b.bottom-q.top)]});g.uniform4f(ux,...a)};
let w,h,ver=true,mx=0,my=0,tx=0,ty=0,pre=0,t=40,activo=false;const mide=()=>{const W=hero.clientWidth,H=hero.clientHeight;if(W==w&&Math.abs(H-h)<2)return;w=W;h=H;const d=Math.min(devicePixelRatio||1,1.5);c.width=w*d;c.height=h*d;g.viewport(0,0,c.width,c.height);g.uniform2f(ur,w,h);texto()};mide();document.fonts&&document.fonts.ready.then(texto);
if(window.ResizeObserver)new ResizeObserver(mide).observe(hero);else addEventListener('resize',mide);
if(fino)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=1-e.clientY/innerHeight*2},{passive:true});
const paso=n=>{if(!ver||document.hidden){activo=false;pre=0;return}requestAnimationFrame(paso);const d=pre?Math.min(.05,(n-pre)/1000):.016;pre=n;t+=d;const s=1-Math.exp(-d*2.6);mx+=(tx-mx)*s;my+=(ty-my)*s;mide();g.uniform1f(ut,t);g.uniform2f(um,mx,my);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,N*6)},va=()=>{if(!activo&&ver&&!document.hidden){activo=true;requestAnimationFrame(paso)}};
new IntersectionObserver(l=>{ver=l[0].isIntersecting;va()}).observe(hero);document.addEventListener('visibilitychange',va);va();requestAnimationFrame(()=>c.classList.add('on'))})();
