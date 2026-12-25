/* ================= the sky, and the two glass vessels ================= */
const VS=`attribute vec2 a;varying vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;
const SKY=`precision highp float;varying vec2 u;uniform vec2 R;uniform float T,N;uniform vec3 A,B,C,L,D,SC;uniform vec2 SP;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float cl(vec2 q){vec2 w=vec2(fb(q*.7+T*.6),fb(q*.7+9.+T*.4));return fb(q+w*.85+vec2(T,0.));}
void main(){float as=R.x/R.y,y=u.y;vec2 p=vec2(u.x*as,y);
 vec3 c=mix(C,B,smoothstep(.0,.52,y));c=mix(c,A,smoothstep(.38,1.,y));
 vec2 s=vec2(SP.x*as,SP.y);float d=length(p-s);
 float st=0.;if(N>.02){vec2 g=u*R/5.;vec2 id=floor(g);float r=h(id);vec2 o=vec2(h(id+7.),h(id+13.))*.6+.2;st=step(.982,r)*smoothstep(.34,.0,length(fract(g)-o))*(.35+.65*h(id+3.))*smoothstep(.25,.7,y);}
 c+=st*N*.9;
 float gl=(exp(-d*d*30.)*.34+exp(-d*4.)*.22)*(1.-N*.5);c=1.-(1.-c)*(1.-SC*clamp(gl*1.5,0.,.92));
 float disc=smoothstep(.056,.049,d);
 vec3 moon=vec3(.98,.96,1.)*(.84+.16*smoothstep(.35,.65,fb((p-s)*26.)));
  vec2 q=vec2(p.x*2.1,y*4.4)+vec2(0.,1.7);
 float f=cl(q);vec2 l=normalize(s-p+1e-4)*vec2(2.1,4.4)*.045;float f2=cl(q+l);
 float band=mix(.50,.36,smoothstep(.95,.35,y));
 float k=smoothstep(band,band+.27,f)*mix(.55,.94,smoothstep(1.,.45,y));
 float lit=clamp((f-f2)*5.5+.52,0.,1.);
 vec3 cc=mix(D,L,smoothstep(.0,.82,lit));cc=1.-(1.-cc)*(1.-SC*exp(-d*4.4)*.55*(1.-N*.6));
 c=mix(c,cc,k*(1.-.75*exp(-d*d*60.)));
 c=mix(c,mix(vec3(1.,.995,.965),moon,step(.5,N)),disc);
 c+=(h(u*R+.5)-.5)/170.;
 gl_FragColor=vec4(c,1.);}`;
const VES=`precision highp float;varying vec2 u;uniform sampler2D S;uniform vec4 V;uniform vec2 Z;uniform float SH,LV,TL,AM,PH,FR,N,GL,PX;uniform float ET,BU,LS[5];uniform vec2 CZ;uniform mat3 M;uniform vec3 C1,C2,LD,EA,EB,EC,SC;
const float RR=.19,H=.075;
float dot2(vec2 v){return dot(v,v);}
float star(vec2 p,float r,float rf){const vec2 k1=vec2(.809016994,-.587785252),k2=vec2(-.809016994,-.587785252);p.x=abs(p.x);p-=2.*max(dot(k1,p),0.)*k1;p-=2.*max(dot(k2,p),0.)*k2;p.x=abs(p.x);p.y-=r;vec2 ba=rf*vec2(.587785252,.809016994)-vec2(0.,1.);float h=clamp(dot(p,ba)/dot(ba,ba),0.,r);return length(p-ba*h)*sign(p.y*ba.x-p.x*ba.y);}
float heart(vec2 p){p.x=abs(p.x);if(p.y+p.x>1.)return sqrt(dot2(p-vec2(.25,.75)))-.35355339;return sqrt(min(dot2(p-vec2(0.,1.)),dot2(p-.5*max(p.x+p.y,0.))))*sign(p.x-p.y);}
float shp(vec2 p){return SH<.5?star(p,.80,.50)-.10:heart(p/1.34+vec2(0.,.575))*1.34-.07;}
float map(vec3 p){vec3 q=M*p;vec2 w=vec2(shp(q.xy)+RR,abs(q.z)-H);return min(max(w.x,w.y),0.)+length(max(w,0.))-RR;}
vec3 nrm(vec3 p,float e){vec2 k=vec2(1.,-1.);return normalize(k.xyy*map(p+k.xyy*e)+k.yyx*map(p+k.yyx*e)+k.yxy*map(p+k.yxy*e)+k.xxx*map(p+k.xxx*e));}
float surf(vec3 p){return p.y-(LV+TL*p.x+AM*sin(p.x*6.5+PH)*.5+AM*sin(p.x*3.1-PH*.7+p.z*5.)*.5);}
vec3 env(vec3 r){float y=r.y*.5+.5;vec3 c=mix(EC,EB,smoothstep(.1,.5,y));c=mix(c,EA,smoothstep(.5,1.,y));
 vec2 w=r.xy/max(abs(r.z),.18)-vec2(-.95,1.15);float b=smoothstep(.62,.5,abs(w.x))*smoothstep(.82,.7,abs(w.y))*step(0.,r.z);b*=1.-.55*(smoothstep(.05,.02,abs(w.x))+smoothstep(.05,.02,abs(w.y)));
 c=mix(c,vec3(1.),b*mix(.92,.5,N));c+=SC*pow(max(dot(r,LD),0.),60.)*1.5;return c;}
void main(){float as=Z.x/Z.y;vec2 q=vec2((u.x*2.-1.)*as,u.y*2.-1.);
 if(dot(q,q)>1.12){gl_FragColor=vec4(0.);return;}
 vec3 ro=vec3(0.,.62,4.6),f=normalize(-ro),r=normalize(cross(f,vec3(0.,1.,0.))),up=cross(r,f);
 vec3 rd=normalize(q.x*r+q.y*up+4.35*f);
 float t=3.3,md=9.,tm=t;for(int i=0;i<64;i++){float d=map(ro+rd*t);if(d<md){md=d;tm=t;}if(d<.0009||t>6.)break;t+=d*.86;}
 float cov=1.-smoothstep(PX*.2,PX*1.5,md);if(cov<=0.){gl_FragColor=vec4(0.);return;}
 vec3 p=ro+rd*tm,n=nrm(p,.016);float nv=max(dot(n,-rd),0.);
 vec3 rr=refract(rd,n,1./1.34),a=p-n*.01;float s=.02;
 for(int i=0;i<40;i++){float d=-map(a+rr*s);if(d<.0012)break;s+=max(d*.9,.005);if(s>2.4)break;}
 vec3 b=a+rr*s,nb=nrm(b,.016),ex=refract(rr,-nb,1.34);float tir=0.;if(dot(ex,ex)<.01){ex=reflect(rr,-nb);tir=1.;}
 vec2 sp=V.xy+vec2(u.x,1.-u.y)*Z,o=(ex.xy-rd.xy)*vec2(1.,-1.)*Z.y*.30,g=(sp+o)/V.zw;g=1.-abs(1.-abs(g));
 vec3 bg=texture2D(S,vec2(g.x,1.-g.y)).rgb;
 bg=mix(bg,env(ex),tir*.55);
 bg=bg*mix(1.0,1.12,N)+mix(.03,.035,N);
 float edge=smoothstep(.04,.42,s);bg*=mix(.72,1.,edge);bg=mix(bg,EA*1.05,.16*(1.-nv)+.05);
 float fa=surf(a),fb=surf(b),fr=(fa<0.&&fb<0.)?1.:fa<0.?fa/(fa-fb):fb<0.?fb/(fb-fa):0.;
 float ll=max(s*fr-.125,0.)*FR,k=1.-exp(-ll*mix(6.6,3.9,SH));
 vec3 m=mix(a,b,.5);float hy=clamp((m.y-(-.95))/(LV+.95+1e-3),0.,1.);
 vec3 lq=mix(C2,C1,smoothstep(-.1,1.05,hy*.75+.32*max(dot(n,LD),0.)));
 lq*=.80+.24*max(dot(n,LD),0.);
 lq+=C1*vec3(.34,.26,.12)*pow(max(dot(nb,-LD),0.),2.5);
 lq=mix(lq,lq*(.55+.6*bg),.35);
 vec3 c=mix(bg,lq,k*.965);
 if(fa*fb<0.){vec3 x=mix(a,b,fa/(fa-fb));float iw=smoothstep(.055,.095,-map(x))*FR;
  vec3 tp=mix(C1*1.12+.06,env(reflect(rr,vec3(0.,1.,0.))),.34);c=mix(c,tp,iw*(fa>0.?.86:.42));}
 float iw0=smoothstep(.5,.2,abs(fa)/.05)*FR*step(.12,s);c+=C1*iw0*.22;
 if(ET>.5){vec3 q3=M*p;float ox=CZ.x*q3.x-CZ.y*q3.y,e=0.;for(int i=0;i<5;i++){float wd=(i==2||SH>.5)?.13:.075;e=max(e,(1.-smoothstep(.004,.0105,abs(p.y-LS[i])))*smoothstep(wd+.012,wd,abs(ox)));}e*=step(0.,q3.z);c=mix(c,mix(vec3(1.),vec3(.48,.27,.02),k*.8*(1.-SH)),e*mix(.85,.62,k));}
 if(BU>.01){for(int i=0;i<7;i++){float s1=float(i),bx=fract(sin(s1*12.9+1.7)*437.5)*.62-.31,f1=fract(PH*(.035+.012*fract(s1*.37))+s1*.31),by=mix(-.72,LV-.03,f1),br=.018+.020*fract(s1*.61);vec2 bd=p.xy-vec2(bx+sin(PH*.22+s1)*.02,by);float bl=length(bd);float rg=smoothstep(br,br*.82,bl);c+=BU*k*(rg*(.10+.55*smoothstep(br*.55,br,bl))+smoothstep(br*.42,br*.1,length(bd-vec2(-br*.35,br*.35)))*.6)*step(.4,k);}}
 vec3 rf=reflect(rd,n);float F=.045+.88*pow(1.-nv,3.6);c=mix(c,env(rf),clamp(F,0.,1.));
 vec2 w=rf.xy/max(rf.z,.18)-vec2(-.95,1.15);float wn=smoothstep(.62,.5,abs(w.x))*smoothstep(.82,.7,abs(w.y))*step(0.,rf.z);wn*=1.-.6*(smoothstep(.06,.02,abs(w.x))+smoothstep(.06,.02,abs(w.y)));
 c+=wn*mix(.50,.26,N);
 c+=SC*pow(max(dot(rf,LD),0.),140.)*1.8;
 c=mix(c,1.-(1.-c)*(1.-C1*.75),clamp(GL*.8,0.,1.));
 gl_FragColor=vec4(min(c,1.),1.)*cov;}`;

function program(gl,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
  gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);gl.useProgram(p);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const u={};return(k)=>u[k]??=gl.getUniformLocation(p,k)}

/* hour, top, middle, horizon, lit cloud, shaded cloud, sun */
const HOURS=[
 [0,  '#0d1034','#1f2256','#43366e','#5a5590','#1b1c48','#b9b4ff'],
 [4.4,'#171b48','#3b3772','#8a5a86','#7d6a9c','#2b2a60','#d8b0d0'],
 [5.3,'#7f9ad6','#d9a5bf','#ffc7a0','#ffe3d2','#b48bb4','#ffb27a'],
 [6.6,'#7db0ec','#c6cdec','#ffd9bd','#fff3e8','#cdb3cf','#ffcf96'],
 [9,  '#5fa6f0','#a5cff7','#e9eef6','#ffffff','#a9c3e6','#fff0cc'],
 [13, '#4f9cee','#94c6f7','#d8ebfb','#ffffff','#9fc0e8','#fff6dd'],
 [16.5,'#67a5e8','#b6cdec','#ffe3c0','#fff6e4','#bcb8d6','#ffe0a0'],
 [18.3,'#86a4de','#eab59f','#ffc182','#ffe4c2','#c78fa2','#ffbf70'],
 [19.1,'#45458f','#b0547d','#e27a5e','#f2a08a','#74427a','#ff8a5c'],
 [20.1,'#25265f','#6f4583','#d86b7c','#b0708f','#37306c','#e58aa0'],
 [21.6,'#10133c','#282760','#55407a','#62599a','#1f2050','#bdb6ff'],
 [24, '#0d1034','#1f2256','#43366e','#5a5590','#1b1c48','#b9b4ff']];
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
const PAL=HOURS.map(r=>[r[0],...r.slice(1).map(rgb)]);
function light(t){let i=0;while(i<PAL.length-2&&t>=PAL[i+1][0])i++;const a=PAL[i],b=PAL[i+1],k=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0]))),m=j=>a[j].map((v,n)=>v+(b[j][n]-v)*k);
  const day=t>=5&&t<19.35,f=day?(t-5)/14.35:((t<5?t+24:t)-19.35)/9.65;
  return{ink:t<5.15||t>=18.75?1:0,A:m(1),B:m(2),C:m(3),L:m(4),D:m(5),SC:m(6),N:day?0:1,sun:day?[.1+.8*f,.52+.30*Math.sin(Math.PI*f)]:[.645+.12*f,.950+.012*Math.sin(Math.PI*f)],day}}

const Sky={cv:null,gl:null,ver:0,init(){const cv=this.cv=document.getElementById('sky');this.boot();
  /* a phone can take the graphics away at any moment. A plain sky stands in until it gives them back */
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.gl=null;this.last=-1;paint()});cv.addEventListener('webglcontextrestored',()=>{this.boot();this.last=-1;if(this.gl){cv.style.visibility='';this.flat&&this.flat.remove()}paint()});this.size()},
  boot(){try{const gl=this.gl=this.cv.getContext('webgl',{preserveDrawingBuffer:true,alpha:false,antialias:false});this.u=program(gl,SKY)}catch(e){this.gl=null}},
  size(){const w=innerWidth,h=Math.max(innerHeight,this.cv.clientHeight),k=Math.min(.8,560/w);this.w=w;this.h=h;this.cv.width=Math.round(w*k);this.cv.height=Math.round(h*k);this.last=-1},
  draw(t){const p=this.p=light(t);if(Math.abs(this.last-t)<.004)return;this.last=t;this.ver++;
    if(!this.gl){/* a dead canvas can turn white, so it is hidden, and the glass looks through this one instead */const c=a=>`rgb(${a.map(v=>Math.round(v*255))})`;if(!this.flat){this.flat=document.createElement('canvas');this.flat.className='sky2';this.flat.width=16;this.flat.height=256;this.flat.setAttribute('aria-hidden','true')}if(!this.flat.isConnected)this.cv.before(this.flat);this.cv.style.visibility='hidden';const x=this.flat.getContext('2d'),g=x.createLinearGradient(0,0,0,256);[p.A,p.B,p.C].forEach((a,i)=>g.addColorStop([0,.48,1][i],c(a)));x.fillStyle=g;x.fillRect(0,0,16,256);return}
    const gl=this.gl,u=this.u;gl.viewport(0,0,this.cv.width,this.cv.height);gl.uniform2f(u('R'),this.cv.width,this.cv.height);gl.uniform1f(u('T'),t*.16);gl.uniform1f(u('N'),p.N);for(const k of['A','B','C','L','D','SC'])gl.uniform3fv(u(k),p[k]);gl.uniform2f(u('SP'),p.sun[0],p.sun[1]);gl.drawArrays(gl.TRIANGLES,0,3)}};

/* the same outlines in plain maths, so "a third full" is a third of the glass */
const outline={star(x,y){const r=.8,rf=.5,a=.809016994,b=.587785252;x=Math.abs(x);let k=2*Math.max(a*x-b*y,0);x-=k*a;y+=k*b;k=2*Math.max(-a*x-b*y,0);x+=k*a;y+=k*b;x=Math.abs(x);y-=r;const ax=rf*b,ay=rf*a-1,h=Math.min(r,Math.max(0,(x*ax+y*ay)/(ax*ax+ay*ay)));return Math.hypot(x-ax*h,y-ay*h)*Math.sign(y*ax-x*ay)-.1},
  heart(x,y){x=Math.abs(x)/1.34;y=y/1.34+.575;let d;if(x+y>1)d=Math.hypot(x-.25,y-.75)-.35355339;else{const m=.5*Math.max(x+y,0);d=Math.sqrt(Math.min(x*x+(y-1)**2,(x-m)**2+(y-m)**2))*Math.sign(x-y)}return d*1.34-.07}};
function fillTable(kind,rz){const c=Math.cos(rz),s=Math.sin(rz),rows=[];let sum=0;for(let y=-1.1;y<=1.1;y+=.02){let n=0;for(let x=-1.1;x<=1.1;x+=.02)if(outline[kind](c*x+s*y,-s*x+c*y)<-.075)n++;sum+=n;rows.push([y,sum])}return f=>{if(f>=.999)return 1.3;const t=f*sum;for(const r of rows)if(r[1]>=t)return r[0];return 1.3}}

class Vessel{
  constructor(cv,kind,rz){this.cv=cv;this.kind=kind;this.rz=rz;this.level=fillTable(kind,rz);this.lv=new Spring(-1.1,46,8.5);this.fr=0;this.tl=new Spring(0,46,2.7);this.am=new Spring(0,20,3.2);this.ph=0;this.ry=new Spring(-.34,52,7);this.rx=new Spring(0,80,12);this.glow=new Spring(0,30,9);this.c1=rgb('#ffcb5c');this.c2=rgb('#d17a0c');this.t1=[...this.c1];this.t2=[...this.c2];this.boot();
    if(!this.gl&&!cv.getContext('2d'))this.standIn();
    cv.addEventListener('webglcontextlost',e=>{if(this.dead)return;e.preventDefault();this.gl=null;this.standIn();this.draw()});
    cv.addEventListener('webglcontextrestored',()=>{if(this.dead)return;this.boot();if(!this.gl)return;if(this.low){this.low.remove();this.low=null}cv.style.opacity='';this.draw()});this.size()}
  boot(){this.sv=-1;try{const gl=this.gl=this.cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true});this.u=program(gl,VES);this.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.tex);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)}catch(e){this.gl=null}}
  /* graphics gone: a flat drawing shows underneath, while the real one stays on top, unseen, to be dragged and to come back */
  standIn(){if(this.low)return;const n=this.low=document.createElement('canvas');n.setAttribute('aria-hidden','true');n.style.pointerEvents='none';n.width=this.cv.width;n.height=this.cv.height;this.cv.before(n);this.cv.style.opacity=0}
  /* done with: hand the graphics back, as there are only a few to go round */
  free(){this.dead=true;this.draw=()=>{};if(this.low)this.low.remove();const x=this.gl&&this.gl.getExtension('WEBGL_lose_context');this.gl=null;try{x&&x.loseContext()}catch(e){}}
  size(){const r=this.cv.getBoundingClientRect(),o=this.big?1.12*this.cv.offsetWidth/(r.width||1):1;if(!r.width)return;this.w=r.width*o;this.h=r.height*o;const d=Math.max(.8,Math.min(2,devicePixelRatio||1)*Q)*(window.LOWRES||1);for(const c of[this.cv,this.low])if(c){c.width=Math.round(this.w*d);c.height=Math.round(this.h*d)}this.px=2/this.cv.height*1.06}
  fill(f,snap){this.f=f;this.lv.to=f<=0?-1.15:this.level(f);if(snap)this.lv.x=this.lv.to}
  slosh(v){this.tl.v+=v;this.am.v+=Math.min(.9,Math.abs(v)*.22);wake(this.key)}
  moving(){return this.lv.busy()||this.tl.busy(.0015)||this.am.busy(.0015)||this.ry.busy(.002)||this.rx.busy(.002)||this.glow.busy(.004)||this.tint}
  step(dt){const l=this.lv.x;this.lv.step(dt);this.tl.step(dt);this.am.step(dt);this.ry.step(dt);this.rx.step(dt);this.glow.step(dt);this.ph+=dt*9;let far=0;for(const[a,b]of[[this.c1,this.t1],[this.c2,this.t2]])for(let i=0;i<3;i++){const d=b[i]-a[i];a[i]+=d*Math.min(1,dt*6);far=Math.max(far,Math.abs(d))}this.tint=far>.004}
  draw(){if(!this.w)this.size();if(!this.w)return;const box=this.cv.getBoundingClientRect();if(box.bottom<-20||box.top>innerHeight+20)return;if(!this.gl)return this.flat();
    const gl=this.gl,u=this.u,p=Sky.p||light(12);gl.viewport(0,0,this.cv.width,this.cv.height);
    const sky=Sky.gl?Sky.cv:Sky.flat;if(this.sv!==Sky.ver&&sky){gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,sky);this.sv=Sky.ver}
    const cz=Math.cos(this.rz),sz=Math.sin(this.rz),cy=Math.cos(this.ry.x),sy=Math.sin(this.ry.x),cx=Math.cos(this.rx.x),sx=Math.sin(this.rx.x);
    /* object to world: tip, then turn, then the lean of the star itself */
    const m=(a,b)=>a.map((r,i)=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0))),W=m(m([[1,0,0],[0,cx,-sx],[0,sx,cx]],[[cy,0,sy],[0,1,0],[-sy,0,cy]]),[[cz,-sz,0],[sz,cz,0],[0,0,1]]);
    gl.uniformMatrix3fv(u('M'),false,[W[0][0],W[0][1],W[0][2],W[1][0],W[1][1],W[1][2],W[2][0],W[2][1],W[2][2]]);
    const L=[(p.sun[0]-.5)*1.5,p.day?.72:.8,.62],ln=Math.hypot(...L);
    gl.uniform4f(u('V'),box.left,box.top,Sky.w,Sky.h);gl.uniform2f(u('Z'),box.width,box.height);gl.uniform1f(u('SH'),this.kind==='star'?0:1);gl.uniform1f(u('LV'),this.lv.x);gl.uniform1f(u('TL'),Math.max(-.7,Math.min(.7,this.tl.x)));gl.uniform1f(u('AM'),Math.max(-.09,Math.min(.09,this.am.x)));gl.uniform1f(u('PH'),this.ph);gl.uniform1f(u('FR'),this.lv.x>-1.02?1:0);gl.uniform1f(u('N'),p.N);gl.uniform1f(u('GL'),Math.max(0,this.glow.x));gl.uniform1f(u('PX'),this.px);
    gl.uniform1f(u('ET'),1);gl.uniform1f(u('BU'),clamp(Math.abs(this.am.x)*16+Math.abs(this.tl.x)*2.2-.03,0,1));this.marks??=(this.kind==='star'?[1,2,3,4,5].map(i=>this.level(i/6)):[.16,.36,.56,.78,.9].map(f=>this.level(f)));gl.uniform1fv(u('LS[0]'),this.marks);gl.uniform2f(u('CZ'),Math.cos(this.rz),Math.sin(this.rz));gl.uniform3fv(u('C1'),this.c1);gl.uniform3fv(u('C2'),this.c2);gl.uniform3f(u('LD'),L[0]/ln,L[1]/ln,L[2]/ln);gl.uniform3fv(u('EA'),p.A);gl.uniform3fv(u('EB'),p.B.map((v,i)=>v*.5+p.L[i]*.5));gl.uniform3fv(u('EC'),p.C.map(v=>v*.86));gl.uniform3fv(u('SC'),p.SC);
    gl.drawArrays(gl.TRIANGLES,0,3)}
  /* no graphics chip: the same vessel drawn flat */
  flat(){const c=(this.low||this.cv).getContext('2d');if(!c)return;const W=this.cv.width,H=this.cv.height,s=H/2/1.06;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.translate(W/2,H/2);c.scale(s,-s);c.rotate(this.rz);const P=new Path2D(this.kind==='star'?STARP:HEARTP);c.fillStyle='rgba(255,255,255,.4)';c.fill(P);c.save();c.clip(P);c.rotate(-this.rz);const g=c.createLinearGradient(0,-1,0,1);const q=a=>`rgb(${a.map(v=>Math.round(v*255))})`;g.addColorStop(0,q(this.c2));g.addColorStop(1,q(this.c1));c.fillStyle=g;c.rotate(Math.atan(this.tl.x));c.fillRect(-2,-2,4,2+this.lv.x);c.restore();c.lineWidth=.03;c.strokeStyle='rgba(255,255,255,.95)';c.stroke(P)}
}
/* outline as a path, traced from the same maths */
function trace(kind){let d='';for(let i=0;i<=140;i++){const a=i/140*2*Math.PI,cx=Math.sin(a),cy=Math.cos(a);let lo=0,hi=1.4;for(let k=0;k<18;k++){const m=(lo+hi)/2;outline[kind](cx*m,cy*m)<0?lo=m:hi=m}d+=(i?'L':'M')+(cx*lo).toFixed(3)+' '+(cy*lo).toFixed(3)}return d+'Z'}
const STARP=trace('star'),HEARTP=trace('heart'),starLevel=fillTable('star',0);
let miniId=0;
function miniStar(f,cls=''){const id='ms'+(++miniId),y=f<=0?-1.2:starLevel(f);return`<svg class="${cls}" viewBox="-1 -1 2 2" aria-hidden="true"><defs><clipPath id="${id}"><path d="${STARP}"/></clipPath></defs><g transform="scale(1,-1)"><path d="${STARP}" fill="var(--g2)"/><g clip-path="url(#${id})"><rect class="lv" x="-1.2" width="2.4" y="-1.2" height="${(y+1.2).toFixed(3)}" fill="#efae35"/><rect x="-1.2" width="2.4" y="${(y-.1).toFixed(3)}" height=".1" fill="#ffe49a" opacity="${f>0&&f<1?1:0}"/><path d="M-.62 .62C-.3 .5-.12 .5 .02 .74" fill="none" stroke="#fff" stroke-width=".13" stroke-linecap="round" opacity=".55"/></g><path d="${STARP}" fill="none" stroke="${f>=1?'#c9820f':'var(--ink2)'}" stroke-width=".055" stroke-linejoin="round" opacity="${f>=1?.9:.75}"/></g></svg>`}
