import * as THREE from 'three';
const $=s=>document.getElementById(s), V3=THREE.Vector3;
const PH=['I love you Alena','Te quiero Alena','Je t\u2019aime Alena','Ich liebe dich Alena','Ti amo Alena','Eu te amo Alena','Я тебя люблю Alena','我爱你 Alena','愛してる Alena','사랑해 Alena','أحبك Alena','मैं तुमसे प्यार करता हूँ Alena','Σ\u2019 αγαπώ Alena','Seni seviyorum Alena','Kocham cię Alena','Jag älskar dig Alena','Ik hou van je Alena','Я тебе кохаю Alena','Miluji tě Alena','Te iubesc Alena','אני אוהב אותך Alena','ฉันรักเธอ Alena','Aloha au iā ʻoe Alena','Mahal kita Alena','Szeretlek Alena','Rakastan sinua Alena','Jeg elsker deg Alena','Mi amas vin Alena','Seni sevaman Alena','Ya tebya lyublyu Alena','Ég elska þig Alena','Te amo Alena'];
const mob=Math.min(innerWidth,innerHeight)<700||matchMedia('(pointer:coarse)').matches;
const BUDGET=mob?11000:26000;
let seed=7;const R=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mix=(a,b,t)=>a+(b-a)*t, cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lerp3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];

// ---- glyph atlas: 32 phrases, 4x8 cells of 512x64
const cv=document.createElement('canvas');cv.width=2048;cv.height=512;
{const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';
 const fam='"Cormorant Garamond",Georgia,"Noto Serif","Noto Sans","Segoe UI",sans-serif';
 PH.forEach((s,i)=>{g.font=`italic 600 50px ${fam}`;const w=g.measureText(s).width;g.font=`italic 600 ${Math.min(50,50*480/w)}px ${fam}`;g.fillText(s,(i%4)*512+256,(i>>2)*64+34)})}
const tex=new THREE.CanvasTexture(cv);tex.anisotropy=8;tex.generateMipmaps=true;tex.minFilter=THREE.LinearMipmapLinearFilter;

// ---- procedural rose, every surface point becomes one text fragment
const LH=.0125,WS=.1;let S=1,D;
function add(p,n,t,c,dl,sc=1,amb=0){D.push([p,n,t,c,dl,sc,amb])}
function surf(P,wd,L,cf,dl,sc=1){
 const rows=Math.max(2,Math.round(L/(LH*S)));
 for(let j=0;j<rows;j++){const u0=(j+.5)/rows,n=Math.max(1,Math.round(wd(u0)/(WS*S)));
  for(let i=0;i<n;i++){const v=cl((i+.5)/n*2-1+(R()-.5)*1.2/n,-1,1),u=cl(u0+(R()-.5)*.6/rows,.004,.996),e=.012;
   const a=P(u,cl(v+e,-1,1)).sub(P(u,cl(v-e,-1,1))).normalize(),b=P(Math.min(1,u+e),v).sub(P(Math.max(0,u-e),v));
   add(P(u,v),new V3().crossVectors(a,b).normalize(),a,cf(u,v),dl(u,v),sc)}}}
const PET=[],NP=34,AX=new V3(0,.4,0);
function petal(k){const t=k/(NP-1),th=k*2.39996,a0=.12+.8*t**1.3,b=-.6+1.25*t+.001,L=.7+.5*t,r0=.04+.32*t,y0=.08*(1-t),HW=.36+.3*t;
 const hw=u=>HW*Math.pow(Math.sin(Math.PI*Math.pow(u,.7)),.5);
 const P=(u,v)=>{const al=a0+b*u,r=r0+L*(Math.cos(a0)-Math.cos(al))/b+.04,l=v*hw(u),ph=th+l/(r+.1),rr=r+.06*t*v*v*u;
  const y=y0+L*(Math.sin(al)-Math.sin(a0))/b-.12*t*v*v*u*u+.03*t*Math.sin(v*4+k)*u*u;return new V3(rr*Math.cos(ph),y,rr*Math.sin(ph))};
 PET[k]=P;
 const cf=(u)=>{const m=lerp3(u<.5?[.55,.05,.27]:[1,.3,.6],u<.5?[1,.3,.6]:[1,.78,.9],u<.5?u*2:(u-.5)*2),f=(.7+.3*t)*(.88+.24*R());return m.map(x=>x*f)};
 surf(P,u=>2*hw(u),L,cf,u=>2.5+t*9+u*1.6+R()*.8)}
const stemC=s=>new V3(.18*Math.sin(s*2.2)*s,-.02-3.3*s,.08*Math.sin(s*3)*s);
function stem(){const P=(u,v)=>{const s=(v+1)/2,a=u*6.2832,r=.05*(1-.25*s);return stemC(s).add(new V3(Math.cos(a)*r,0,Math.sin(a)*r))};
 surf(P,()=>3.3,.31,()=>lerp3([.1,.6,.3],[.4,1,.6],R()).map(x=>x*(.7+.3*R())),(u,v)=>6+(1-v)*1.6+R()*.6)}
function leaf(base,psi,a0,b,L,W,dl,fold){const d=new V3(Math.cos(psi),0,Math.sin(psi)),s=new V3(-Math.sin(psi),0,Math.cos(psi));
 const hw=u=>W*Math.pow(Math.sin(Math.PI*Math.pow(u,.8)),.9);
 const P=(u,v)=>{const al=a0+b*u,r=L*(Math.cos(a0)-Math.cos(al))/b,l=v*hw(u);return base.clone().addScaledVector(d,r).addScaledVector(s,l).add(new V3(0,L*(Math.sin(al)-Math.sin(a0))/b-fold*Math.abs(l),0))};
 surf(P,u=>2*hw(u),L,u=>lerp3([.05,.5,.2],[.35,1,.55],u*(.7+.6*R())),()=>dl+R()*1.2)}
function build(){D=[];for(let k=0;k<NP;k++)petal(k);stem();
 leaf(stemC(.38),.6,1.1,1.5,.95,.19,10,.5);leaf(stemC(.6),3.9,1.0,1.7,.85,.17,11,.5);
 for(let i=0;i<5;i++)leaf(new V3(0,-.03,0),i*1.2566+.3,2.0,.9,.45,.08,7.5,.2);
 for(let i=0;i<(mob?1400:2600);i++){const a=R()*6.283,y=(R()-.5)*2,rd=2.5+R()*6.5,q=Math.sqrt(1-y*y),p=new V3(Math.cos(a)*q*rd,y*rd*.7-.3,Math.sin(a)*q*rd),
  n=new V3(R()-.5,R()-.5,R()-.5).normalize(),t=new V3().crossVectors(n,new V3(0,1,0)).normalize(),g=R()<.4;
  add(p,n,t,(g?[.1,.55,.3]:[.7,.15,.4]).map(x=>x*(.25+.4*R())),-1,1.1,1)}
 return D}
build();S=Math.sqrt(D.length/(BUDGET-(mob?1400:2600)));build();

// ---- instanced geometry
const N=D.length,A={aT:3,aS:3,aTan:3,aNrm:3,aCol:3,aM:4},B={};for(const k in A)B[k]=new Float32Array(N*A[k]);
D.forEach(([p,n,t,c,dl,sc,amb],i)=>{p.toArray(B.aT,i*3);n.toArray(B.aNrm,i*3);t.toArray(B.aTan,i*3);B.aCol.set(c,i*3);
 const u=R()*2-1,a=R()*6.283,rr=1.5+R()*4,q=Math.sqrt(1-u*u);
 (amb?p:new V3(Math.cos(a)*q*rr,u*rr*.6-.8,Math.sin(a)*q*rr)).toArray(B.aS,i*3);
 const r=R(),idx=r<.3?0:1+Math.floor(R()*(PH.length-1));B.aM.set([idx,dl,sc,R()],i*4)});
const geo=new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1,1));geo.instanceCount=N;
for(const k in A)geo.setAttribute(k,new THREE.InstancedBufferAttribute(B[k],A[k]));
const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
 uniforms:{uT:{value:0},uTime:{value:0},uTex:{value:tex},uSz:{value:new THREE.Vector2(WS*S*1.05,LH*S*1.15)},uGain:{value:mob?1.0:.8}},
 vertexShader:`attribute vec3 aT,aS,aTan,aNrm,aCol;attribute vec4 aM;uniform float uT,uTime,uGain;uniform vec2 uSz;
 varying vec2 vQ;varying vec3 vC;varying float vI,vF;
 void main(){float amb=step(aM.y,-.5);float p=amb>.5?1.:clamp((uT-aM.y)/3.4,0.,1.);float e=1.-pow(1.-p,3.);
  float app=smoothstep(0.,1.,clamp((uT-aM.w*3.)/3.,0.,1.));
  vec3 d=aT-aS;vec3 sw=normalize(cross(d,vec3(0.,1.,.3))+1e-4)*sin(3.14159*e)*(aM.w-.5)*1.6;
  vec3 dr=vec3(sin(uTime*.35+aM.w*40.),cos(uTime*.3+aM.w*70.),sin(uTime*.4+aM.w*55.))*(.12*(1.-e)+amb*.25);
  vec3 pos=mix(aS,aT,e)+sw+dr+aNrm*sin(uTime*1.3+aM.w*90.)*.004*e;
  float sa=(1.-e)*(1.-e)*(2.5+aM.w*2.5)*(1.-amb);float cs=cos(sa),sn=sin(sa);pos.xz=mat2(cs,-sn,sn,cs)*pos.xz;
  if(amb>.5){pos.y=mod(aT.y+4.5-uTime*(.1+.22*aM.w),9.)-4.5;pos.x+=sin(uTime*.5+aM.w*40.)*.35;}
  float lv=smoothstep(12.,16.,uT);float bt=pow(max(0.,sin(uTime*2.2)),10.)*.6+pow(max(0.,sin(uTime*2.2-.8)),10.)*.4;
  vec3 ax=vec3(0.,.4,0.);pos=ax+(pos-ax)*(1.+.02*bt*lv*smoothstep(-.4,.3,aT.y)*(1.-amb)*e);
  float ang=(1.-e)*(aM.w-.5)*9.+amb*uTime*(aM.w-.5)*2.;vec3 up=cross(aNrm,aTan);vec3 tx=aTan*cos(ang)+up*sin(ang);vec3 uy=cross(aNrm,tx);
  float sc=aM.z*(1.+(1.-e)*.8);
  vec3 w=pos+tx*position.x*uSz.x*sc+uy*position.y*uSz.y*sc;
  vec3 V=normalize(cameraPosition-pos);float nd=dot(aNrm,V);vec3 L=normalize(vec3(-.4,.8,.5));
  float df=.5+.5*abs(dot(aNrm,L)),rim=pow(1.-abs(nd),2.5),sp=pow(abs(dot(aNrm,normalize(L+V))),24.);
  vec3 c=aCol*df+vec3(1.,.5,.75)*rim*.3*step(.5,aCol.r+.2)+vec3(1.,.85,.92)*sp*.22;
  float sh=pow(.5+.5*sin(pos.y*2.6-uTime*1.1+aM.w*1.5),14.)*(1.-amb),tw=pow(.5+.5*sin(uTime*(1.5+aM.w*2.)+aM.w*90.),30.);
  c+=vec3(1.,.75,.88)*(sh*.45+tw*.55)*smoothstep(14.,20.,uT);
  float fog=amb>.5?clamp(1.-length(cameraPosition-pos)/14.,.15,1.)*.55*smoothstep(0.,1.2,4.5-abs(pos.y)):1.;
  vC=c*app*(.3+.7*e)*fog*uGain;vQ=position.xy+.5;vF=nd<0.?1.:0.;vI=aM.x;
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
 fragmentShader:`uniform sampler2D uTex;varying vec2 vQ;varying vec3 vC;varying float vI,vF;
 void main(){vec2 q=vQ;if(vF>.5)q.x=1.-q.x;
  vec2 uv=vec2((mod(vI,4.)+q.x)/4.,1.-(floor(vI/4.)+1.-q.y)/8.);float a=texture2D(uTex,uv).a;
  if(a<.02)discard;gl_FragColor=vec4(vC,min(1.,a*1.3));}`});
const mesh=new THREE.Mesh(geo,mat);mesh.frustumCulled=false;

// ---- scene, camera script
let ren;try{ren=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'})}catch(e){$('err').hidden=false;throw e}
let pr=Math.min(devicePixelRatio,mob?1.5:2);ren.setClearColor(0,1);
const scene=new THREE.Scene();scene.add(mesh);const cam=new THREE.PerspectiveCamera(45,1,.01,60);
const sph=(tg,pos)=>{const o=pos.clone().sub(tg),d=o.length();return{tg:tg.toArray(),az:Math.atan2(o.x,o.z),el:Math.asin(o.y/d),d,m:1}};
function macro(k,u,v,dist){const P=PET[k],p=P(u,v),a=P(u,cl(v+.02,-1,1)).sub(P(u,cl(v-.02,-1,1))),b=P(u+.02,v).sub(P(u-.02,v));
 const n=new V3().crossVectors(a,b).normalize();if(n.dot(p.clone().sub(AX))<0)n.negate();return sph(p,p.clone().addScaledVector(n,dist))}
const kf=(t,x,y,z,az,el,d)=>({t,tg:[x,y,z],az,el,d});
const KEYS=[kf(0,0,-.6,0,.2,.1,8),kf(7,0,-.5,0,1.1,.15,6.5),kf(14,0,.2,0,2.4,.35,4),{t:18.5,...macro(NP-5,.55,0,.4)},{t:23,...macro(NP-14,.7,.2,.33)},
 {t:27,...sph(stemC(.1),stemC(.1).add(new V3(.1,.05,.45)))},kf(31,0,-.15,0,5.4,.3,5.2),kf(36,0,-.25,0,6.6,.35,5.6)];
for(let i=1;i<KEYS.length;i++)while(KEYS[i].az-KEYS[i-1].az>Math.PI)KEYS[i].az-=6.2832;
const TEND=36,TMSG=30,sm=x=>x*x*x*(x*(x*6-15)+10);
let fit=1;const ctl={az:0,el:.2,d:7,tg:new V3(0,-.45,0)},goal={...ctl,tg:ctl.tg.clone()};
function script(t){const x=t;t=Math.min(t,TEND);let i=0;while(i<KEYS.length-2&&t>KEYS[i+1].t)i++;const a=KEYS[i],b=KEYS[i+1],e=sm(cl((t-a.t)/(b.t-a.t))),f=k=>mix(a[k],b[k],e);
 const ex=Math.max(0,x-TEND),ee=sm(cl(ex/4)),orb=.05*(ex<4?ex*ex/8:ex-2);
 return{az:f('az')+orb,el:f('el')+.05*Math.sin(ex*.3)*ee,d:f('d')*(f('d')>2?fit*(1+.02*Math.sin(ex*.4)*ee):1),tg:new V3(...lerp3(a.tg,b.tg,e))}}
function place(s){const c=Math.cos(s.el);cam.position.set(s.tg.x+s.d*c*Math.sin(s.az),s.tg.y+s.d*Math.sin(s.el),s.tg.z+s.d*c*Math.cos(s.az));cam.lookAt(s.tg)}
function resize(){const w=innerWidth,h=innerHeight;ren.setPixelRatio(pr);ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?52:45;cam.updateProjectionMatrix();fit=w<h?cl(Math.pow(h/w,.7),1,2.2):1}
addEventListener('resize',resize);resize();

// ---- interaction
let free=false,idle=0,ptr=new Map(),pd=0;
const stop=()=>{if(!free){free=true;const s=script(T);Object.assign(goal,{az:s.az,el:s.el,d:s.d,tg:s.tg.clone()});Object.assign(ctl,{az:s.az,el:s.el,d:s.d,tg:s.tg.clone()})}idle=0};
const cvEl=$('c');
cvEl.addEventListener('pointerdown',e=>{stop();cvEl.setPointerCapture(e.pointerId);ptr.set(e.pointerId,e);pd=0});
cvEl.addEventListener('pointermove',e=>{const o=ptr.get(e.pointerId);if(!o)return;
 if(ptr.size===2){const [a,b]=[...ptr.values()],d0=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);ptr.set(e.pointerId,e);const [c,d]=[...ptr.values()],d1=Math.hypot(c.clientX-d.clientX,c.clientY-d.clientY);goal.d=cl(goal.d*d0/Math.max(1,d1),.3,12)}
 else{goal.az-=(e.clientX-o.clientX)*.006;goal.el=cl(goal.el+(e.clientY-o.clientY)*.006,-1.3,1.3);ptr.set(e.pointerId,e)}idle=0});
const up=e=>ptr.delete(e.pointerId);cvEl.addEventListener('pointerup',up);cvEl.addEventListener('pointercancel',up);
cvEl.addEventListener('wheel',e=>{e.preventDefault();stop();goal.d=cl(goal.d*Math.exp(e.deltaY*.001),.3,12)},{passive:false});

// ---- sound: soft generated piano waltz (3/4, 63 bpm, matches the heartbeat), on by default
// Crackle fixes: 'playback' latency hint (bigger buffers), headroom + limiter, fewer/shorter voices, smooth reverb IR.
let ac,mg,wet,tm,on=true,nextT=0,bar=0;const BEAT=60/63,MASTER=.55,mf=m=>440*Math.pow(2,(m-69)/12);
const CH=[[48,55,59,64],[45,52,55,60],[41,48,52,57],[43,50,55,59],[40,47,52,55],[45,52,55,60],[38,45,50,53],[43,50,53,59]];
const ML=[[[0,76,2],[2,74,1]],[[0,72,1.5],[1.5,69,.5],[2,72,1]],[[0,69,2],[2,72,1]],[[0,71,2],[2,74,1]],[[0,76,1.5],[1.5,74,.5],[2,71,1]],[[0,72,2],[2,69,1]],[[0,74,1],[1,72,1],[2,69,1]],[[0,71,3]]];
function note(m,t,d,v,wetAmt=.5){const f=mf(m),g=ac.createGain(),lp=ac.createBiquadFilter(),end=t+d*1.8;lp.type='lowpass';lp.Q.value=.5;lp.frequency.setValueAtTime(Math.min(6000,f*7),t);lp.frequency.exponentialRampToValueAtTime(Math.max(500,f*1.6),t+d*1.5);
 [[1,'triangle',1],[2,'sine',.28],[3,'sine',.1]].forEach(([k,ty,a])=>{const o=ac.createOscillator(),og=ac.createGain();o.type=ty;o.frequency.value=f*k*(1+(Math.random()-.5)*.0008);og.gain.value=a;o.connect(og);og.connect(lp);o.start(t);o.stop(end+.08)});
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(v*.3,t+.35);g.gain.exponentialRampToValueAtTime(.0001,end);g.gain.linearRampToValueAtTime(0,end+.05);
 lp.connect(g);g.connect(mg);const s=ac.createGain();s.gain.value=wetAmt;g.connect(s);s.connect(wet)}
function pad(ms,t,d){ms.forEach(m=>[-3,3].forEach(c=>{const o=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;o.type='sawtooth';o.frequency.value=mf(m+12);o.detune.value=c;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.012,t+d*.45);g.gain.linearRampToValueAtTime(0,t+d*1.15);o.connect(lp);lp.connect(g);g.connect(mg);g.connect(wet);o.start(t);o.stop(t+d*1.2)}))}
function playBar(t,b){const c=CH[b%8],bl=BEAT;
 note(c[0]-12,t,3*bl,.2,.35);pad(c.slice(1),t,3*bl);
 [0,1,2,3,2,1].forEach((k,i)=>note(c[k]+12,t+i*bl/2,bl*1.6,i?.07:.1,.55));
 ML[b%8].forEach(([o,m,d],i)=>note(m,t+o*bl+(Math.random()-.5)*.012,d*bl,.17,.6))}
function tick(){while(nextT<ac.currentTime+1.2){playBar(nextT,bar++);nextT+=3*BEAT}}
function start(){ac=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'playback'});mg=ac.createGain();mg.gain.value=0;
 const comp=ac.createDynamicsCompressor();comp.threshold.value=-20;comp.knee.value=24;comp.ratio.value=4;comp.attack.value=.008;comp.release.value=.35;mg.connect(comp);
 const cv=ac.createConvolver(),sr=ac.sampleRate,L=Math.floor(sr*2.6),ib=ac.createBuffer(2,L,sr);
 for(let c=0;c<2;c++){const d=ib.getChannelData(c);let y=0;for(let i=0;i<L;i++){const t=i/L;y+=((Math.random()*2-1)-y)*(.6-.5*t);d[i]=y*Math.pow(1-t,3)*Math.min(1,i/(sr*.025))}}
 cv.buffer=ib;wet=ac.createGain();wet.gain.value=.5;wet.connect(cv);cv.connect(comp);comp.connect(ac.destination)}
$('snd').onclick=()=>{if(on&&!tm){unlockDefaultSound();return}on=!on;
 if(on){if(!ac)start();ac.resume().then(()=>{if(!tm){nextT=ac.currentTime+.15;bar=0;tick();tm=setInterval(tick,250)}}).catch(()=>{});
  if(mg)mg.gain.setTargetAtTime(MASTER,ac.currentTime,.4)}
 else{if(tm){clearInterval(tm);tm=null}if(mg)mg.gain.setTargetAtTime(0,ac.currentTime,.5)}
 $('snd').textContent=on?'♪ Sound on':'♪ Sound off';$('snd').setAttribute('aria-pressed',on)};

// Create and resume audio only from a user gesture, as browsers commonly block autoplay.
function unlockDefaultSound(){if(!on)return;if(!ac)start();ac.resume().then(()=>{if(!on)return;mg.gain.setTargetAtTime(MASTER,ac.currentTime,.4);if(!tm){nextT=ac.currentTime+.15;bar=0;tick();tm=setInterval(tick,250)}}).catch(()=>{})}
$('snd').textContent='♪ Sound on';$('snd').setAttribute('aria-pressed','true');
const unlockOutsideSoundButton=e=>{if(!e.target.closest?.('#snd'))unlockDefaultSound()};
addEventListener('pointerdown',unlockOutsideSoundButton);addEventListener('keydown',unlockOutsideSoundButton);

// ---- main loop
let started=false;
const begin=()=>{if(started)return;started=true;$('intro').classList.add('gone');unlockDefaultSound()};
$('intro').addEventListener('click',begin);
$('intro').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();begin()}});
let T=+new URLSearchParams(location.search).get('t')||0,last=performance.now(),fr=0,ft=0,tuned=false;
$('replay').onclick=()=>{T=0;free=false;idle=0;$('msg').classList.remove('on')};
ren.setAnimationLoop(now=>{if(!started)return;const dt=Math.min(.05,(now-last)/1e3);last=now;T+=dt;mat.uniforms.uT.value=T;mat.uniforms.uTime.value=now/1e3;
 if(!free){place(script(T))}
 else{idle+=dt;if(idle>3&&!ptr.size)goal.az+=dt*.08;for(const k of['az','el','d'])ctl[k]+=(goal[k]-ctl[k])*Math.min(1,dt*6);place(ctl)}
 if(T>TMSG)$('msg').classList.add('on');
 if(!tuned){fr++;ft+=dt;if(ft>4&&T>3){tuned=true;if(fr/ft<32&&pr>1){pr=1;resize()}}}
 ren.render(scene,cam)});
