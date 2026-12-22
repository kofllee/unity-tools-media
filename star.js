function buildStar(canvas){const {sin,cos,abs,PI,sqrt,pow,exp,max,min}=Math
const norm=a=>{let d=Math.hypot(...a)||1;return a.map(x=>x/d)}
const sub=(a,b)=>a.map((v,i)=>v-b[i])
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a]
function surface(u,v,type){
let c=cos(u),s=sin(u)
let k=sqrt(c*c+.002)+sqrt(s*s+.002)
let r=(k-sqrt(k*k-1.062))*1.13
let x=r*c*cos(v),y=r*s*cos(v),z=sin(v)*(.225+.095*cos(v)**2*cos(4*u))
if(type===2){x=(.61+.24*cos(v*2))*c;y=(.61+.24*cos(v*2))*s;z=.24*sin(v*2)+.18*sin(u*3)}
if(type===3){r=.69+.12*cos(10*u+2*v);x=r*c*cos(v);y=r*s*cos(v);z=.65*sin(v)}
if(type===4){x=.72*c*cos(v);y=.72*s*cos(v);z=.72*sin(v)}
let a=type===2?.68:-.34,b=type===1?-.55:.38,d=type===1?.47:.28
;[x,z]=[x*cos(b)-z*sin(b),z*cos(b)+x*sin(b)]
;[y,z]=[y*cos(a)-z*sin(a),z*cos(a)+y*sin(a)]
return [x*cos(d)-y*sin(d),x*sin(d)+y*cos(d),z]
}

const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
if(!gl)return null
const program=gl.createProgram()
function shader(type,src){
const s=gl.createShader(type)
gl.shaderSource(s,src)
gl.compileShader(s)
if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
gl.attachShader(program,s)
}
shader(gl.VERTEX_SHADER,`#version 300 es
in vec3 p,n;
in vec2 grid;
out vec3 N;
out vec2 uv;
uniform vec2 tilt;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 turn(vec3 v){
 v.xy=rot(.18+tilt.x*.13)*v.xy;
 v.xz=rot(-tilt.x*.46)*v.xz;
 v.yz=rot(-tilt.y*.42)*v.yz;
 return v;
}
void main(){
 N=turn(n);uv=grid;
 vec3 pos=turn(p); gl_Position=vec4(pos*vec3(.92,-.92,-.6),1.-.18*pos.z);
}`)
shader(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;
in vec3 N;
in vec2 uv;
uniform float wire;
out vec4 color;
const vec3 palette[10]=vec3[10](vec3(246,253,255),vec3(149,176,250),vec3(73,93,177),vec3(24,30,68),vec3(175,211,253),vec3(248,245,255),vec3(193,193,255),vec3(118,151,236),vec3(43,52,119),vec3(242,251,255));
void main(){
 vec3 v=normalize(N),r=reflect(vec3(0,0,-1),v);
 float a=r.x,b=r.y,c=r.z;
 float t=b+.23*a+.17*sin(4.*a+c*2.)+.11*c;
 float m=clamp(9.*(t+1.18)/2.4,0.,8.999);
 int i=int(m);
 vec3 silver=mix(palette[i],palette[i+1],fract(m));
 silver+=mix(vec3(-15,23,12),vec3(33,-9,5),.5+.5*sin(a*4.+c*5.+b*3.));
 silver=mix(silver,vec3(255,99,22),smoothstep(.0,.13,.28-abs(a+.72+c*.23))*smoothstep(-.15,.35,-b+.2));
 float s=abs(a-.44*b+.18*c);
 silver+=165.*(1.-smoothstep(.07,.09,abs(t+.43)))+120.*(1.-smoothstep(.04,.065,abs(s-.74)))+85.*exp(-38.*(t-.45)*(t-.45))-35.*pow(1.-abs(v.z),2.);
 float l=dot(silver,vec3(.3,.55,.15));silver=mix(vec3(157,21,1),vec3(255,88,3),smoothstep(5.,144.,l))+vec3(25,110,65)*smoothstep(145.,270.,l)+vec3(0,65,185)*smoothstep(244.,360.,l);vec2 d=abs(fract(uv-.5)-.5)/max(fwidth(uv),vec2(.001));
 float line=1.-smoothstep(.28,1.12,min(d.x,d.y));
 vec3 mesh=mix(vec3(.91,.93,1.),vec3(.20,.24,.56),line*.84);
 color=vec4(mix(clamp(silver/255.,0.,1.),mesh,wire),1.);
}`)
gl.linkProgram(program)
if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
gl.useProgram(program)
const data=[],indices=[]
for(let j=0;j<=96;j++)for(let i=0;i<=240;i++){
const u=i*PI/120,v=(j/96-.5)*PI,p=surface(u,v,0)
const normal=norm(cross(sub(surface(u+.0001,v,0),p),sub(surface(u,v+.0001,0),p)))
data.push(...p,...normal,i/6,j/6)
let k=j*241+i
if(i&&j)indices.push(k-242,k-241,k,k-242,k,k-1)
}
for(const [target,arr] of [[gl.ARRAY_BUFFER,new Float32Array(data)],[gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices)]]){
gl.bindBuffer(target,gl.createBuffer())
gl.bufferData(target,arr,gl.STATIC_DRAW)
}
for(const [name,size,offset] of [['p',3,0],['n',3,12],['grid',2,24]]){
let loc=gl.getAttribLocation(program,name)
gl.enableVertexAttribArray(loc)
gl.vertexAttribPointer(loc,size,gl.FLOAT,false,32,offset)
}
gl.enable(gl.DEPTH_TEST)
let tilt=gl.getUniformLocation(program,'tilt'),wire=gl.getUniformLocation(program,'wire')
return (x,y,w)=>{
let size=Math.min(1200,Math.round(canvas.clientWidth*devicePixelRatio*1.4))
if(canvas.width!==size){canvas.width=canvas.height=size;gl.viewport(0,0,size,size)}
gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
gl.uniform2f(tilt,x,y)
gl.uniform1f(wire,w)
gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0)
}
}

function animateStar(host){
 const canvas=host.querySelector('canvas'),region=host.closest('.feature')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let draw,x=0,y=0,tx=0,ty=0,frame=0,last=0
 function init(){
   try{draw=buildStar(canvas)}catch{draw=null}
   host.classList.toggle('ready',!!draw)
   schedule()
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 function update(now){
   frame=0
   if(!host.isConnected)return
   const k=motion.matches?1:1-Math.exp(-Math.min(40,last?now-last:16)/100)
   last=now
   x+=(tx-x)*k;y+=(ty-y)*k
   const moving=Math.abs(tx-x)+Math.abs(ty-y)>.001
   if(!moving){x=tx;y=ty;last=0}
   const pose='translate3d('+x*16+'px,'+y*13+'px,0)'
   host.style.setProperty('--pose',draw?pose:pose+' rotateY('+x*24+'deg) rotateX('+(-y*22)+'deg) rotate('+x*6+'deg)')
   if(draw)draw(x,y,0)
   if(moving)schedule()
 }
 function reset(){tx=ty=0;schedule()}
 function move(e){
   if(motion.matches||e.pointerType==='touch')return
   const r=host.getBoundingClientRect(),clamp=v=>Math.max(-1,Math.min(1,v))
   tx=clamp((e.clientX-r.left-r.width/2)/(r.height*.62))
   ty=clamp(2*(e.clientY-r.top)/r.height-1)
   schedule()
 }
 region.addEventListener('pointermove',move)
 region.addEventListener('pointerleave',reset)
 window.addEventListener('blur',reset)
 motion.addEventListener('change',reset)
 const observer=new ResizeObserver(schedule)
 observer.observe(host)
 canvas.onwebglcontextlost=e=>{e.preventDefault();draw=null;host.classList.remove('ready');schedule()}
 canvas.onwebglcontextrestored=init
 init()
 return ()=>{
   region.removeEventListener('pointermove',move)
   region.removeEventListener('pointerleave',reset)
   window.removeEventListener('blur',reset)
   motion.removeEventListener('change',reset)
   observer.disconnect();cancelAnimationFrame(frame)
   canvas.onwebglcontextlost=canvas.onwebglcontextrestored=null
   if(draw)canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext()
 }
}
