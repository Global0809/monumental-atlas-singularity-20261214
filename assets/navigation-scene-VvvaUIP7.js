import{BufferAttribute as e,BufferGeometry as t,Color as n,Group as r,LineSegments as i,PerspectiveCamera as a,Points as o,Scene as s,ShaderMaterial as c,Vector2 as l,Vector3 as u,WebGLRenderer as d}from"./three.module-CeVBJVoU.js";import{t as f}from"./liquid-pass-C-9UGrdm.js";import{createBody as p}from"./bodies-CJwqkMZ3.js";import{i as m}from"./earth-B5E4yVB2.js";import{d as h}from"./water-BmjAg0YQ.js";function g(n,r,a){let s=h(818),l=a?47:91,u=new Float32Array(l*360*6),d=new Float32Array((a?9900:26e3)*3),f=0;for(let e=0;e<l;e++){let t=s();for(let n=0;n<360;n++)for(let r=0;r<2;r++)u[f++]=(n+r)/360,u[f++]=e/l,u[f++]=t}for(let e=0;e<d.length;e++)d[e]=s();let p=[];for(let a of[!0,!1]){let s=new t,l=a?d:u;s.setAttribute(`position`,new e(l,3));let f=new c({defines:a?{SPECK:1}:{},uniforms:r,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
 uniform float time,reach,beat,gap,accent,hand,ratio;
 uniform vec3 hue;
 varying vec3 tone;varying float fade;
 void main(){
   float j=position.y,h=position.z;
   float x=position.x;
   #ifdef SPECK
     x=fract(x+time*(.004+.009*h));
   #endif
   float t=time*.16;
   float a=(x-.5)*5.78+.07*sin(t+2.*j);
   float r=1.53+.83*pow(j,2.)+.085*sin(4.*a+t+j*2.);
   float ripple=sin(3.*a+8.*j+t*1.81);
   float d=j-.5;
   float curl=cos(1.6*a+6.*j+t);
   float edge=.6+.4*sin(a*3.+t-j*1.7);
   float pulse=exp(-abs(gap-j)*29.)*.91+beat*.81;
   float rise=(.29+reach*.17)*ripple+.08*curl+pulse*.062;
   vec3 p=vec3(r*cos(a),rise+d*.39,r*sin(a));
   p.xz*=1.+.16*cos(1.72*a+j*.4+t);
   p.y+=.17*cos(a*1.1-j*3.-t)+.094*hand;
   float v=fract(sin(h*247.61)*3981.);
   #ifdef SPECK
     float fly=pow(v,2.);
     p+=vec3(sin(h*64.),sin(h*89.+a+.23*t),cos(h*175.))*fly*(.226+.81*reach);
     p.xz*=1.+fly*.19;
   #endif
   vec4 eye=modelViewMatrix*vec4(p,1.);
   float sparkle=pow(max(0.,cos(a*3.-j*7.+t*.53+h*.21)),15.);
   float trace=smoothstep(.0,.09,x)*(1.-smoothstep(.80,1.,x));
   float visibility=(.24+.73*edge+.3*pulse)*trace*(.9+.74*reach);
   tone=mix(vec3(.30,.78,.82),hue,.18+.76*smoothstep(.18,.86,j));
   tone=mix(tone,vec3(1.,.95,.77),sparkle*.83);
   #ifdef SPECK
   float rare=pow(h,23.);
   gl_PointSize=clamp((1.22+rare*3.1+sparkle*.67)*ratio*6./max(-eye.z,1.),1.,11.);
   fade=visibility*(.16+rare*.5+sparkle*.66)*(.48+.46*v);
   #else
   fade=visibility*(.021+pow(h,6.)*.16+.11*sparkle)*(.42+.65*accent);
   #endif
   gl_Position=projectionMatrix*eye;
 }`,fragmentShader:`varying vec3 tone;varying float fade;
       void main(){
         float light=fade;
         #ifdef SPECK
         vec2 d=gl_PointCoord-.5;light*=exp(-16.*dot(d,d));
         #endif
         gl_FragColor=vec4(tone,light);
       }`}),m=a?new o(s,f):new i(s,f);m.frustumCulled=!1,n.add(m),p.push(s,f)}return()=>p.forEach(e=>e.dispose())}function _(e,t,i){let o=t.reduced,c=t.quality===`performance`||t.fx===`low`,h=document.createElement(`canvas`),_=h.getContext(`webgl2`,{alpha:!0,antialias:!c,powerPreference:`high-performance`});if(!_)throw Error(`Directory uses its illustrated fallback.`);let v=new d({canvas:h,context:_,alpha:!0,antialias:!c,powerPreference:`high-performance`});h.setAttribute(`aria-hidden`,`true`),e.append(h);let y=f(v),b=new s,x=new a(32,1,.01,40),S=new r,C=new r;b.add(S,C);let w=e=>({value:e}),T={time:w(0),ratio:w(1),reach:w(0),beat:w(0),gap:w(.5),accent:w(1),hand:w(0),hue:w(new n(.89,.73,.44))},E=g(C,T,c);C.visible=t.fx!==`off`;let D=new u(-.86,.37,.24),O=new l,k=new l,A=new n,j=!0,M=0,N=0,P=0,F=0,I=null,L=null,R=0,z=0,B=0,V=0,H=1;function U(){j&&!M&&!document.hidden&&(M=requestAnimationFrame(X))}function W(){if(z=e.clientWidth,B=e.clientHeight,!z||!B)return;let t=Math.min(c?1.13:1.65,Math.max(1,devicePixelRatio),Math.sqrt(2e6/(z*B)));v.setPixelRatio(t),v.setSize(z,B,!1),T.ratio.value=t,x.aspect=z/B,x.updateProjectionMatrix(),U()}let G=new ResizeObserver(W);G.observe(e),W();let K=e=>{o||e.pointerType===`touch`||(k.set(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5),U())};function q(){N=0,U()}let J=e=>{e.preventDefault(),i()};window.addEventListener(`pointermove`,K,{passive:!0}),document.addEventListener(`visibilitychange`,q),h.addEventListener(`webglcontextlost`,J);async function Y(e,t=`#ffdfaa`){if(!j)return;if(A.set(t).convertLinearToSRGB(),I===e){F=.55,U();return}let n=++R;I=e;let r=()=>{j&&n===R&&U()},i;if(e===`earth`){let e=await m();i={group:e.earth,update(t,n,r){e.earth.rotation.set(.18,-1.43+t*.062,.17),e.uniforms.sun.value.copy(r).applyQuaternion(e.earth.quaternion.clone().invert()),e.uniforms.drift.value=t*41e-5},dispose(){e.dispose(),e.earth.material.dispose(),e.earth.geometry.dispose()}}}else i=p(e,{quality:c?`performance`:`high`,reduced:o,onAsset:r});!j||n!==R?i.dispose():(L?.dispose(),S.clear(),L=i,S.add(i.group),H=e===`saturn`?.692:e===`uranus`?.83:e===`sun`?.82:.967,V=+!!o,F=+!o,U())}function X(t){if(M=0,!j||!z||!B||document.hidden)return;let n=o?0:Math.min(.071,N?(t-N)*.001:.016);N=t,P+=n,O.lerp(k,1-Math.exp(-n*4.3)),V=Math.min(1,V+n*1.88),F*=Math.exp(-n*4.8),T.hue.value.lerp(A,o?1:1-Math.exp(-n*5.5)),T.time.value=P,T.hand.value=O.y,T.reach.value=F,T.beat.value*=Math.exp(-n*6.8);let r=1-(1-V)**3,i=(e.classList.contains(`composer-orbit`)?6.2:6.72)*Math.max(1,1.05/x.aspect);x.position.set(.36*O.x,.39+.28*O.y+.074*Math.sin(P*.24),i),x.lookAt(0,0,0),C.rotation.set(.18+.097*Math.sin(P*.19)+.17*O.y,.33+.1*Math.cos(P*.18),.35+.095*Math.cos(P*.23)-.09*O.x+.08*F,`ZXY`),C.scale.setScalar(1+T.beat.value*.043),L&&(S.rotation.set(.11-.18*O.y,.17*O.x-.23*(1-r),.04*Math.cos(.32*P)+.35*(1-r)),S.scale.setScalar(H*(.81+.19*r+.008*T.beat.value)),D.set(-.83+.12*O.x,.47+.28*O.y,.29+.09*Math.sin(.29*P)).normalize(),L.update(P,n,D,1)),v.render(b,x),y.draw(),L&&e.classList.add(`orb-ready`),o||U()}return U(),{show:Y,beat(e,t){o||(T.gap.value=(e+.5)/8,T.beat.value=t,U())},dispose(){j&&(j=!1,R++,cancelAnimationFrame(M),G.disconnect(),window.removeEventListener(`pointermove`,K),document.removeEventListener(`visibilitychange`,q),h.removeEventListener(`webglcontextlost`,J),L?.dispose(),E(),y.dispose(),v.dispose(),v.forceContextLoss(),h.remove(),e.classList.remove(`orb-ready`))}}}export{_ as mountNavigator};