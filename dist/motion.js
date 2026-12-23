(()=>{
const box=$('#photo'),canvas=$('canvas'),img=$('#still'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
let x=0,y=0,hx=0,hy=0,gx=0,gy=0,last=0,raf=0,timer
let render=()=>{}
let vx=0,vy=0
function pose(t){
 const dt=Math.min(.045,(t-last)/1000);last=t
 const g=1-Math.exp(-dt*25)
 gx+=(x-gx)*g;gy+=(y-gy)*g
 // Critically damped head follows gaze. Exact integration at variable frame rates.
 const w=11,k=Math.exp(-w*dt)
 const ax=vx+w*(hx-gx),ay=vy+w*(hy-gy)
 hx=gx+(hx-gx+ax*dt)*k;hy=gy+(hy-gy+ay*dt)*k
 vx=(vx-w*ax*dt)*k;vy=(vy-w*ay*dt)*k
 render()
 raf=Math.abs(x-hx)+Math.abs(y-hy)+Math.abs(x-gx)+Math.abs(y-gy)>.0005?requestAnimationFrame(pose):0
}
function aim(a,b){x=a;y=b;if(!raf)raf=requestAnimationFrame(pose)}
addEventListener('pointermove',e=>{if(reduced.matches||$('dialog[open]'))return;const r=box.getBoundingClientRect();if(r.bottom<0)return;const dx=(e.clientX-r.left)/r.width-.58,dy=(e.clientY-r.top)/r.height-.20,d=Math.hypot(dx,dy,.48);aim(dx/d,dy/d)})
document.documentElement.onpointerleave=()=>aim(0,0)
box.onclick=()=>{if(reduced.matches)return;aim(0,.75);clearTimeout(timer);timer=setTimeout(()=>aim(0,0),290)}
addEventListener('blur',()=>aim(0,0))
addEventListener('pointerup',e=>{if(e.pointerType==='touch')aim(0,0)})
reduced.onchange=()=>{x=y=hx=hy=vx=vy=gx=gy=0;render()}
async function start(){
 await img.decode()
 const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false})
 if(!gl)return
 const p=gl.createProgram()
 function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(p,s)}
 shader(gl.VERTEX_SHADER,'attribute vec2 point;void main(){gl_Position=vec4(point,0.,1.);}')
 shader(gl.FRAGMENT_SHADER,`precision highp float;
 uniform sampler2D photo;uniform vec2 head,gaze;
 float fall(vec2 pt, vec2 center,vec2 size){return 1.-smoothstep(.18,1.,length((pt-center)/size));}
 void main(){
 vec2 q=vec2(gl_FragCoord.x+290.,1080.-gl_FragCoord.y);
 // Rotate around the neck, keeping hair edges continuous and shoulders fixed.
 float m=1.-smoothstep(390.,548.,q.y);
 vec2 d=q-vec2(758.,464.);
 float angle=.028*head.x*m;
 q=vec2(758.,464.)+mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*d;
 q-=m*head*vec2(4.,5.);
 vec2 f=(q-vec2(769.,298.))/vec2(139.,166.);
 float depth=pow(max(0.,1.-dot(f,f)),1.6);
 q-=depth*head*vec2(6.,3.);
 // Iris movement fades before the lashes and corners.
 vec2 u=q-vec2(725.,283.),v=q-vec2(807.,273.);
 u.y+=.10*u.x;v.y+=.12*v.x;
 float eye=fall(u,vec2(0.),vec2(22.,8.))+fall(v,vec2(0.),vec2(19.,7.));
 q-=eye*vec2(3.1*gaze.x,1.1*gaze.y-.35*gaze.x);
 gl_FragColor=texture2D(photo,q/vec2(1512.,1549.));}`)
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return
 gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const a=gl.getAttribLocation(p,'point');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
 const h=gl.getUniformLocation(p,'head'),g=gl.getUniformLocation(p,'gaze')
 render=()=>{gl.uniform2f(h,hx,hy);gl.uniform2f(g,gx,gy);gl.drawArrays(gl.TRIANGLES,0,3)}
 render();if(gl.getError()===0)img.style.opacity=0
 canvas.onwebglcontextlost=()=>{img.style.opacity=1;canvas.hidden=true}
}
start()
})()
