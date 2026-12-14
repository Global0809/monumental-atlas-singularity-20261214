const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./london-district-o_BVgbks.js","./three.module-CeVBJVoU.js","./liquid-pass-C-9UGrdm.js","./water-BmjAg0YQ.js","./rolldown-runtime-DK3Fl9T5.js","./index-CPQtOs5s.js","./index-DyPReGgp.css","./terrestrial-reflection-CcsL5jZQ.js","./bodies-CJwqkMZ3.js"])))=>i.map(i=>d[i]);
import{AmbientLight as e,BufferAttribute as t,BufferGeometry as n,Camera as r,CanvasTexture as i,CircleGeometry as a,Color as o,CylinderGeometry as s,DataTexture as c,DirectionalLight as l,DynamicDrawUsage as u,Float32BufferAttribute as d,Group as f,HalfFloatType as p,IcosahedronGeometry as m,InstancedBufferAttribute as h,InstancedBufferGeometry as g,InstancedMesh as _,LineBasicMaterial as v,LineLoop as y,LineSegments as b,LinearFilter as x,LinearMipmapLinearFilter as S,MathUtils as C,Matrix4 as w,Mesh as T,MeshBasicMaterial as E,MeshPhongMaterial as D,MeshStandardMaterial as O,Object3D as k,OrthographicCamera as A,PerspectiveCamera as j,Plane as M,PlaneGeometry as N,Points as P,Quaternion as F,RGBAFormat as I,Ray as L,Raycaster as ee,RedFormat as R,RepeatWrapping as z,RingGeometry as B,Scene as te,ShaderMaterial as V,Sphere as ne,SphereGeometry as re,TextureLoader as ie,TorusGeometry as ae,UnsignedByteType as oe,Vector2 as H,Vector3 as U,Vector4 as W,WebGLRenderTarget as se,WebGLRenderer as G}from"./three.module-CeVBJVoU.js";import{a as ce,c as K,d as le,i as ue,l as de,n as fe,o as pe,r as q,s as me,u as he}from"./index-CPQtOs5s.js";import{a as ge,c as _e,d as J,i as ve,l as Y,m as X,n as ye,o as be,p as Z,t as xe,u as Se}from"./water-BmjAg0YQ.js";import{n as Ce,t as we}from"./field-C4LboxjO.js";import{i as Te}from"./earth-B5E4yVB2.js";import{t as Ee}from"./forest-figure-DMCqRHNh.js";function De(e){let t=e?576:320,n=e?56:32,r=new N(1,1,t,n),i=r.attributes.position,a=r.attributes.uv,o=e=>new U(1.426*Math.cos(e),1.356*Math.sin(e),.195*Math.sin(2*e+.52)+.06*Math.sin(3*e-.1)),s=new U(0,0,1),c=new U,l=new U;for(let e=0;e<=t;e++){let r=Math.PI*2*e/t,u=o(r),d=o(r+25e-5).sub(o(r-25e-5)).normalize();c.crossVectors(d,s).normalize().applyAxisAngle(d,1.03*Math.sin(r*2-.23)+.63*Math.cos(r+.68)),l.crossVectors(c,d).normalize();let f=.123+.062*Math.sin(2*r+.6)+.021*Math.cos(r-.48),p=e=>Math.sign(e)*Math.abs(e)**.72;for(let r=0;r<=n;r++){let o=r*Math.PI*2/n,s=u.clone().addScaledVector(c,f*p(Math.cos(o))).addScaledVector(l,.072*p(Math.sin(o))),d=r*(t+1)+e;i.setXYZ(d,s.x,s.y,s.z),a.setXY(d,e/t,r/n)}}r.computeVertexNormals();let u=r.attributes.normal;function d(e,t){let n=new U().fromBufferAttribute(u,e).add(new U().fromBufferAttribute(u,t)).normalize();u.setXYZ(e,n.x,n.y,n.z),u.setXYZ(t,n.x,n.y,n.z)}for(let e=0;e<=n;e++)d(e*(t+1),e*(t+1)+t);for(let e=0;e<=t;e++)d(e,n*(t+1)+e);return r.computeBoundingSphere(),r}var Oe=`
 varying vec3 N,V,L;
 varying vec2 st;
 void main(){
   vec4 v=modelViewMatrix*vec4(position,1.);
   V=-v.xyz;N=normalMatrix*normal;st=uv;L=position;
   gl_Position=projectionMatrix*v;
 }
`,ke=`
 uniform float time,umbra,spread,drive,hasPlate;
 uniform vec3 key;
 uniform sampler2D plate;
 uniform vec2 size;
 uniform sampler2D inlays;
 varying vec3 N,V,L;varying vec2 st;
 float strip(float d,float s){return exp(-d*d/(s*s));}
 float fine(float x,float w){
   return 1.-smoothstep(w*.35,w+fwidth(x),abs(x));
 }
 vec3 boxlight(vec3 r){
    float u=r.x+.42*r.z+.16*sin(time*.34);
    float v=r.y+.31*r.x+.14*cos(time*.17);
    float hl=strip(u+.6,.14)*.33+strip(u+.63,.026)*.96+strip(u+.575,.012)*.76;
    float soft=strip(v-.62,.26)*.19+strip(v-.52,.07)*.74+strip(v-.46,.021)*.63;
    float blue=strip(u-.62,.17)+strip(v+.45,.046)*.5;
    float amber=strip(v+.88,.23)+strip(u-.18,.086)*.61;
    return vec3(.74,1.,.97)*(hl+soft)+vec3(.19,.52,.95)*blue*.89+
       vec3(.99,.76,.49)*amber*.79+vec3(.77,.94,1.25)*pow(max(0.,dot(r,normalize(vec3(-.38,.72,.55)))),96.)*.87;
 }
 void main(){
   vec3 view=normalize(V),n=normalize(N);
   if(dot(n,view)<0.)n=-n;
   vec3 ref=reflect(-view,n);
   float incidence=max(0.,dot(view,n));
   float rim=pow(1.-incidence,2.4);
   float phase=st.x*6.2831853;
   float cut=st.y;
   float shine=.5+.5*sin(phase*2.-time*.31+1.14);
   float warmth=pow(.5+.5*cos(phase*2.+1.8-time*.18),2.);
   float facing=clamp(.5+.5*dot(normalize(L.xy),normalize(key.xy)),0.,1.);
   vec3 cold=vec3(.28,.78,.91),warm=vec3(1.,.65,.35);
   vec3 metal=mix(mix(cold,vec3(.7,.69,.99),shine),warm,.75*warmth+.2*umbra);
   vec3 prismatic=.6+.4*cos(6.283185*(vec3(.03,.31,.6)+
       1.02*incidence+.36*sin(phase*3.-.24*time)+.035*ref.y));
   vec3 box=boxlight(ref);
   vec3 rev=boxlight(reflect(-view,normalize(n+vec3(.09,-.035,.027))));
   vec2 screen=gl_FragCoord.xy/max(size,vec2(1.));
   vec3 ray=refract(-view,n,.667);
   vec2 bend=(ray.xy+view.xy)*.147*vec2(size.y/max(size.x,1.),1.);
   vec3 transmit=vec3(.0);
   if(hasPlate>.5){
     transmit=vec3(texture2D(plate,screen+bend*1.063).r,texture2D(plate,screen+bend).g,texture2D(plate,screen+bend*.935).b);
     transmit+=texture2D(plate,screen-bend*.7).rgb*.18;
   }
   vec3 glass=vec3(.018,.029,.036)+metal*(.012+.043*shine);
   glass+=transmit*vec3(.81,.93,.95)*(.66-.46*rim);
   float bevel=pow(abs(cos(cut*6.2831853)),6.);
   float light=(.42+.58*facing)*(.62+.38*shine);
   glass+=box*(.095+.59*rim+.47*bevel)*light;
   glass+=rev*metal*.13*light;
   glass+=prismatic*(.097+.64*rim)*(.45+box)*light;
   glass+=pow(rim,1.5)*vec3(.57,.79,.92)*(.11+.57*shine)*light;
   float inner=strip(cut-.29,.053)+strip(cut-.82,.044);
   float rails=fine(cut-.177,.0032)+fine(cut-.195,.0019)+fine(cut-.405,.0023)+fine(cut-.912,.0041);
   glass+=metal*(.105*inner+.49*rails)*(.19+.77*shine)*(.49+box);
   // Thirteen engraved marks occupy a single run on the front facet.
   float meter=st.x*${K.length}.,sector=floor(meter);
   float state=texture2D(inlays,vec2((min(sector,${K.length-1}.)+.5)/${K.length}.,.5)).r*255.;
   vec2 marks=vec2((fract(meter)-.5)*5.1,(cut-.28)*4.2);
   float slot=length(vec2(marks.x,max(abs(marks.y)-.051,0.)));
   float pin=fine(slot,.037);
   float lip=fine(slot-.051,.011);
   vec3 diode=mix(vec3(.84,.93,.99),vec3(.34,.9,1.),step(.5,state));
   diode=mix(diode,vec3(.72,1.,.60),step(1.5,state));
   float energy=step(.5,state)*.97+drive*.22+umbra*.2;
   glass=mix(glass,diode*(.038+energy),pin);
   glass+=diode*(lip*.32+exp(-slot*13.)*energy*.45);
   float tick=abs(fract(st.x*312.)-.5);
   glass+=vec3(.43,.59,.65)*fine(tick,.086)*fine(cut-.385,.019)*(.12+.4*shine);
   float shaft=pow(max(0.,cos(phase-2.15+.36*sin(time*.33)+umbra*1.8)),13.);
   float thread=sin(phase*4.+time*.6+cut*5.);
   float lime=strip(ref.y+.24+.07*thread,.093)*(.34+.66*warmth);
   glass+=vec3(.61,.84,.31)*lime*(.05+.73*bevel+.26*rim);
   glass+=mix(vec3(.66,.9,1.),vec3(1.,.81,.57),umbra)*shaft*(.21+.36*bevel+.68*rim)*(.44+.58*box);
   gl_FragColor=vec4(glass*(1.-.74*spread),1.);
 }`;function Ae(e,t,n){let r=n.quality!==`performance`,i=new f;e.add(i);let a=new Uint8Array(K.length),o=Y(),s=Y(new c(a,K.length,1,R));s.value.needsUpdate=!0;let l={plate:Y(null),size:Y(new H(1,1)),hasPlate:Y()},u=new V({uniforms:{...t,...l,inlays:s,drive:o},vertexShader:Oe,fragmentShader:ke,side:1}),d=_e(i,De(r),u),p=null;function m(e,t,r,c,u,f,m,h){let g=window.atlasPaths;if(g!==p){p=g;for(let[e,t]of K.entries())a[e]=g?.done?.includes(t.id)?2:+!!g?.saved?.includes(t.id);s.value.needsUpdate=!0}o.value=m,d.visible=n.fx!==`off`,d.layers.set(n.quality===`performance`?0:6),n.quality===`performance`&&(l.hasPlate.value=0,l.plate.value=null),i.rotation.set(.28-.21*u+.075*Math.sin(e*.22)-.46*h,-.41+.33*c+.115*Math.cos(e*.17)-.28*Math.sin(r*.62)+.82*h,.37+.057*Math.sin(e*.26)+t*.39+.19*h,`YXZ`),d.rotation.z=e*.064+r*.18+.35*(1-f)+t*.58,i.scale.setScalar(1+t*.82+m*.006)}return m.dispose=()=>s.value.dispose(),m.optical=l,m}function je(e,t,n={}){let r=new f,i=new f;r.add(i);let a=Y(),o=Y(X(-.8,.48,-1.31).normalize()),s=[],c={time:e,key:o,spread:a,umbra:Y(0)},l=Ae(r,c,n),u=new ie,d=!1;for(let[e,n]of[[`city`,`earth_night.jpg`],[`cloud`,`earth_clouds.png`],[`terrain`,`earth-elevation.jpg`]]){let r=u.load(`./earth/`+n,()=>{d||t()});r.wrapS=z,r.anisotropy=4,c[e]=Y(r),s.push(r)}_e(i,new re(1,168,100),new V({uniforms:c,vertexShader:`varying vec3 v,n;varying vec2 q;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;q=uv;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 v,n; varying vec2 q;uniform sampler2D city,cloud,terrain;uniform vec3 key;uniform float time,spread,umbra;
 void main(){
   vec3 N=normalize(n),V=normalize(v);
   float eye=clamp(dot(N,V),0.,1.),l=dot(N,key);
   float rim=1.-eye;
   vec2 st=q+vec2(.0004*time,0.);
   vec3 cityTex=texture2D(city,q).rgb;
   float land=texture2D(terrain,q).r;
   float cirrus=texture2D(cloud,st).r;
   float slope=texture2D(terrain,q+vec2(.001,-.001)).r-land;
   float cut=clamp(l+slope*.32,0.,1.);
   float penumbra=smoothstep(-.31,.16,l);
   float shadow=texture2D(cloud,st+vec2(.002,.001)).r;
   float cityLights=clamp((cityTex.r-.42*cityTex.b-.009)*2.75,0.,1.);
   float spreadCity=texture2D(city,q,2.6).r;
   cityLights=mix(cityLights,clamp(3.6*(cityTex.r-spreadCity)+.27*cityLights,0.,1.),.61);
   vec3 midnight=vec3(.014,.027,.046)+vec3(.068,.143,.185)*max(0.,land-.32);
   vec3 day=mix(vec3(.035,.135,.2),vec3(.26,.37,.37),smoothstep(.48,.84,land));
   vec3 earth=mix(midnight,day*min(1.,.17+cut*2.7),penumbra)*(1.-shadow*.5);
   float sea=1.-smoothstep(.41,.54,land);
   earth+=vec3(.95,.83,.62)*sea*pow(max(0.,dot(reflect(-V,N),key)),28.)*.81;
   vec3 silver=vec3(.75,.88,.95)*(.11+max(0.,l+.12)*1.51);
   earth=mix(earth,silver,cirrus*cirrus*(.35+.5*penumbra));
   earth+=vec3(1.,.79,.50)*pow(cityLights,.93)*(1.-smoothstep(-.46,.04,l))*(1.-cirrus*.55)*1.4;
   float side=smoothstep(-.72,.53,l);
   vec3 daylight=mix(vec3(.07,.26,.48),vec3(.34,.63,.71),side);
   daylight=mix(daylight,vec3(.82,.37,.095),umbra);
   earth+=daylight*pow(max(0.,rim),2.75)*(.148+.60*side)+vec3(.77,.91,1.)*pow(rim,12.)*side;
   earth+=vec3(.18,.33,.41)*pow(rim,.74)*penumbra;
   float towards=pow(max(0.,dot(normalize(N.xy),normalize(key.xy))),36.);
   earth+=vec3(1.2,.82,.54)*towards*pow(rim,3.);
   float edge=smoothstep(.10,.21,fract(q.y*112.+q.x*36.));
   float dissolve=smoothstep(.14,.72,spread)*(1.-smoothstep(.46,.89,land+.24*cirrus+.12*edge));
   gl_FragColor=vec4(earth*(1.-dissolve)+vec3(.14,.55,.78)*dissolve*cityLights,1.);
 }`}));let p=_e(r,new re(1.33,120,72),new V({side:1,transparent:!0,depthWrite:!1,blending:2,uniforms:c,vertexShader:`varying vec3 p,c;void main(){vec4 v=modelViewMatrix*vec4(position,1.);p=v.xyz;c=modelViewMatrix[3].xyz;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform vec3 key;uniform float umbra;varying vec3 p,c;void main(){
     vec3 ray=normalize(p),d=ray*dot(ray,c)-c;
     float h=max(0.,length(d)-1.);vec3 n=normalize(d);
     float k=dot(n,key);float side=.031+.97*smoothstep(-.44,.49,k);
     float hot=pow(max(0.,dot(normalize(n.xy),normalize(key.xy))),44.);
     vec3 color=vec3(.07,.23,.31)*exp(-h*18.)+.47*vec3(.68,.93,1.)*exp(-h*115.);
     color=mix(color,color.bgr*vec3(1.24,.82,.46),umbra);
     color+=hot*vec3(.8,.39,.14)*exp(-h*10.);
     gl_FragColor=vec4(color*side*(1.-smoothstep(.17,.32,h)),1.);
   }`}));p.renderOrder=1;let m=new f;r.add(m);let h=be(`#ffe3be`,1.01,.93,1.45),g=be(`#d4eaef`,3.2,.044,1.05),_=be(`#ffdda7`,.12,.14,2);return m.add(h,g,_),{root:r,optical:l.optical,dispose(){d=!0,l.dispose(),s.forEach(e=>e.dispose())},update(e,t,n,r,s,u,d,f){c.umbra.value=f,a.value=t,l(e,t,n,r,s,u,d,f);let p=2.36+.19*Math.sin(e*.155)+.15*r-.47*(1-u)-2.03*f,_=Math.cos(p),v=Math.sin(p);o.value.set(_,v,-1.44+.32*Math.sin(e*.26)+1.18*f).normalize(),i.rotation.set(.35+.13*s+.1*Math.sin(.25*e),-1.84+.036*e+n-.61*f,-.18+r*.074);let y=1/Math.max(1.02,u*5.1+2.22-2.73*f),b=Math.sqrt(1-y*y);m.position.set(_*b*1.016,v*b*1.016,y+.03),h.material.opacity=(.64+.17*Math.sin(.6*e)+d*.88)*(1-t),g.material.opacity=(1-t)*(.33+.13*Math.sin(e*.81))}}}var Me=[26,18,14,11],Ne=[.39,.29,.21,.14];function Pe(e){let t=0,n=0,r=1/0,i=0;function a(){r=1/0,i=0;for(let t of e)t.set(0,0,0)}function o(a,o){if(Number.isFinite(a+o)){if(r>1.45&&i<.003)for(let t of e)t.set(a,o,0);t=a,n=o,r=0}}function s(o,s){if(!Number.isFinite(r))return;let c=Math.min(.05,Math.max(0,o));r+=c;let l=Math.hypot((t-e[0].x)*s,n-e[0].y),u=r<.075?Math.min(1,.1+l*5.6):0;i+=(u-i)*-Math.expm1(-c*(u>i?12:4.2));let d=Math.max(1,Math.ceil(c*120)),f=c/d;for(let r=0;r<d;r++){let r=t,a=n;for(let t=0;t<4;t++){let n=e[t],o=-Math.expm1(-Me[t]*f),c=(r-n.x)*s,l=a-n.y,u=Math.min(1,5.6*f/(Math.hypot(c,l)*o+1e-9));n.x+=c*o*u/s,n.y+=l*o*u,n.z=i*Ne[t],r=n.x,a=n.y}}r>1.75&&a()}return a(),{target:o,advance:s,reset:a}}var Fe=`
 uniform float time,swirl,umbra,open,pulse,fade;
 vec3 stem(float s,float side){
   float twist=s*2.33+swirl*.24+umbra*.96+.14*sin(time*.33+s*1.7);
   float r=1.33-.29*s+.088*sin(s*3.+time*.16);
   return vec3(side*r*cos(twist)+s*.17,s*-3.85-.23,
           side*r*sin(twist)*.73-.57+.13*sin(time*.33));
 }
`;function Ie(e,r){let i=new f,a=r?14500:32e3,o=J(17426),s=new Float32Array(a*3),c=new Float32Array(a*4),l=()=>o()+o()+o()+o()-2;for(let e=0;e<a;e++)s.set([l(),l(),l()],e*3),c.set([o(),o(),o(),o()],e*4);let u=new n;u.setAttribute(`position`,new t(s,3)),u.setAttribute(`seed`,new t(c,4));let p={depthWrite:!1,transparent:!0,blending:2,uniforms:e},m=new P(u,new V({...p,vertexShader:Fe+`
 attribute vec4 seed;
 varying vec3 hue;
 varying float coc,opacity;
 uniform vec3 strike,trail[4];
 uniform float pixels,aspect;
 void main(){
    float side=seed.w<.5?-1.:1.;
    float v=fract(seed.x-time*(.016+.028*seed.y));
    float y=v*1.28;
    float conch=seed.z*31.4159+4.7*y+time*.29;
    vec3 pt=stem(y,side);
    float glow=.5+.5*sin(y*7.2-time*.71+seed.z);
    float width=.275+.415*glow+.68*pow(seed.y,6.)+.05*sin(conch);
    vec3 off=vec3(position.x+cos(conch)*.34,position.y*.54,position.z*1.13+.29*sin(conch));
    pt+=off*width;
    float farDust=pow(fract(2.*seed.w),13.);
    pt+=vec3(position.x*2.,abs(position.y)*3.,2.65)*farDust;
    pt.z+=seed.x*open*3.4;
    vec4 eye=modelViewMatrix*vec4(pt,1.);
    vec2 screen=projectionMatrix[1][1]*eye.xy/max(.16,-eye.z);
    screen.x/=aspect;
    float pressure=0.;
    for(int i=0;i<4;i++){
       vec2 delta=(screen-trail[i].xy)*vec2(aspect,1.);
       float push=exp(-18.*dot(delta,delta))*trail[i].z;
       pressure+=push;
       eye.xy+=push*(delta*.73+vec2(-delta.y,delta.x)*.58);
    }
    vec2 radius=(screen-strike.xy)*vec2(aspect,1.);
    float dt=max(time-strike.z,0.);
    float wave=exp(-17.*abs(length(radius)-.95*(1.-exp(-3.3*dt)))-2.8*dt)*smoothstep(0.,.065,dt);
    eye.xy+=radius*wave*1.06;
    eye.z+=pressure*.092+wave*.49;
    float z=-eye.z;
    coc=smoothstep(1.36,4.3,abs(z-(7.58-2.62*umbra)));
    float grain=pow(seed.z,18.);
    float gold=smoothstep(.5,.73,.22*seed.y+.68*seed.z+.13*glow);
    hue=mix(vec3(.33,.78,.74),vec3(.9,.96,.46),gold);
    hue=mix(hue,vec3(.8,1.,.92),.31*glow+min(.31,pressure));
    float pulseLight=.38+.62*glow;
    float focus=exp(-dot(off,off)*.72);
    float beam=pow(abs(sin(5.15*y-time*.55+side*.79)),9.);
    float light=(.08+.52*focus+.21*grain)*(.24+.41*pulseLight+.43*beam);
    opacity=1.67*light*fade*smoothstep(.0,.26,v)*(1.-smoothstep(.81,1.,v));
    opacity*=smoothstep(.51,1.86,z)*(1.-.68*coc)*(.81+.19*sin(time*.81+position.y*47.));
    float pocket=1.-smoothstep(.63,1.11,aspect);
    opacity*=1.-pocket*(.23+.67*(1.-smoothstep(-.72,-.35,screen.y)));
    opacity*=(1.+pressure*.6+pulse+wave*1.37)*(1.-.86*open);
    gl_PointSize=clamp((1.27+seed.z*.91+grain*2.85+7.*coc*coc)*pixels*clamp(7.64/max(z,.2),.63,2.75),1.,23.);
    gl_Position=projectionMatrix*eye;
 }`,fragmentShader:`
 varying vec3 hue;varying float coc,opacity;
 void main(){
   vec2 d=gl_PointCoord*2.-1.;float r=length(d);
   float spot=exp(-12.*dot(d+.16,d+.16));
   float body=.38*exp(-3.6*r*r)+.39*exp(-7.*abs(r-.47))+.7*spot;
   float bokeh=(.21+.49*smoothstep(.41,.85,r))*(1.-smoothstep(.76,1.,r));
   gl_FragColor=vec4(hue+vec3(.34*spot),opacity*mix(body,bokeh,coc));
 }`}));m.frustumCulled=!1,m.renderOrder=4,i.add(m);let h=[];for(let e=0;e<2;e++)for(let t=0;t<3;t++)for(let n=0;n<210;n++)for(let r=0;r<2;r++)h.push((n+r)/210,e*2-1,t);let g=new n;g.setAttribute(`position`,new d(h,3));let _=new b(g,new V({...p,vertexShader:Fe+`
   varying vec3 c;
   void main(){
      float y=position.x,side=position.y,fiber=position.z;
      vec3 pt=stem(y,side);
      pt+=fiber*vec3(.037*cos(12.*y+time*.2),-.021,.09*sin(y*9.+time*.24));
      float l=pow(abs(cos(y*6.-time*.32+side)),14.);
      float outer=smoothstep(.0,.21,y)*(1.-smoothstep(.74,1.,y));
      c=mix(vec3(.56,.93,1.),vec3(1.,.81,.49),y)*fade*(.11+.48*l)*(1.-.37*fiber)*outer*(1.-open);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
   }`,fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}`}));return _.frustumCulled=!1,_.renderOrder=3,i.add(_),{root:i,density(e){u.setDrawRange(0,Math.min(a,Math.floor(a*e)))}}}var Le=`
 uniform float umbra,time,open,fade,pulse,pixels,swirl,aspect;
 uniform vec3 trail[4];
 varying vec3 col;
 varying float strength,focus;
 vec4 current(vec4 a,float motes){
   float t=time*.19+swirl*.11+umbra*1.65,u=a.x,s=a.y,family=floor(a.w),seed=fract(a.w);
   float d=u*2.0-1.;
   float x=d*6.4;
   float valley=exp(-.33*x*x);
   float b=s-.5,parity=family<1.?1.:-1.;
   float z=family<1.?1.22:-1.5;
   x+=.52*b*cos(.6*x-.8*t);
   float w=.97*x+.6*sin(2.2*x+.64*t)+1.2*b-t*.77;
   float gate=sin(.71*x-.31*t+family*2.7+1.1*b);
   float ripple=sin(.48*x+.32*t+b*.8+family*.42);
   z+=1.76*ripple-.47*gate-.9*valley+1.12*b*cos(w);
   float curl=cos(2.4*ripple+.81*b+1.38*sin(.6*x-t*.4));
   float y=-.96-.52*valley+gate*.46+.22*cos(1.48*x+t*.45+b*2.)+.19*curl+.39*b;
   if(family>0.)y+=.95*ripple+.37;
   float stream=sin(b*74.+1.9*sin(x*.56+t)+ripple*2.);
   float heat=.5+.5*cos(x*1.3-1.24*t+s*2.13+family);
   float crest=pow(1.-abs(2.*b),9.)+.35*pow(.5+.5*stream,5.);
   float spread=(a.z-.5)*(.034+.91*pow(seed,4.)+.17*abs(b));
   vec3 p=vec3(x,y+.049*sin(w*3.4)+spread,z+spread);
   p.xy+=umbra*vec2(.16*b,.29*sin(2.6*a.x+seed*.17));
   p.y+=sin(w*1.3+t+seed)*spread*.47;
   p.z+=pow(seed,10.)*.69+.53*open;
   p.x*=mix(.55,1.,smoothstep(.53,1.45,aspect));
   vec4 cam=modelViewMatrix*vec4(p,1.);
   vec4 clip=projectionMatrix*cam;
   vec2 flow=vec2(0.);float lift=0.;
   for(int j=0;j<4;j++){
     vec2 q=clip.xy/max(.1,clip.w)-trail[j].xy;q.x*=aspect;
     float force=trail[j].z*exp(-dot(q,q)*11.);
     flow+=vec2(.35*q.x+.64*q.y,q.y-.5*q.x)*force;
     lift+=force;
   }
   cam.xy+=flow*(.86+.42*a.z);
   cam.z+=lift*(.074+seed*.15);
   cam.y+=open*open*seed*.34;
   float nearLens=1.-smoothstep(1.64,4.1,-cam.z);
   focus=nearLens;
   gl_PointSize=clamp(pixels*(1.21+seed*1.46+pow(seed,10.)*2.8)*(1.+nearLens*3.2+lift*.21),.85,19.);
   vec3 marine=mix(vec3(.04,.44,.61),vec3(.41,.9,.98),heat);
   vec3 flame=mix(vec3(.48,.27,.34),vec3(1.,.71,.38),heat);
   vec3 tone=mix(marine,flame,smoothstep(-.5,.72,sin(.75*x+1.01*t+b*2.5+family*1.2)));
   tone=mix(tone,vec3(1.,.52,.31),umbra*(.43+.42*seed));
   col=mix(tone,vec3(.81,.95,1.),.3*heat+.33*pow(seed,4.));
   float intensity=.23+.73*heat+.31*crest;
   strength=fade*(.16+open*.77+lift*.245)*(1.-smoothstep(.7,.99,abs(d)))*smoothstep(.41,1.94,-cam.z)*(.38+.61*intensity);
   strength*=mix(.45,1.,smoothstep(-.5,1.45,y+1.73));
   strength*=motes>.5?(.15+.78*pow(seed,2.)+.65*crest)*(.25+.77*a.z)*(.27+.73*pow(1.-nearLens,2.))*(.68+.31*sin(seed*9.+t*2.+x)+.19*lift):(.24+.49*crest);
   strength*=1.+pulse*.55;
   return projectionMatrix*cam;
 }
`;function Re(e,r){let i=new f,a=J(4242),o=r?63e3:144e3,s=[],c=[],l=[];for(let e=0;e<o;e++){let e=a(),t=a();s.push(a(),t<.29?.5+(a()-.5)*.039:e,a(),+(a()>.55)+a())}let u=r?55:110;for(let e=0;e<u;e++){let t=a(),n=e%2+a()*.54;for(let r=0;r<=180;r++){l.push(r/180,t,.5,n);let i=e*181+r;r>0&&c.push(i-1,i)}}function p(r,a){let o=new n;o.setAttribute(`seed`,new d(r,4)),o.setAttribute(`position`,new t(new Float32Array(3*r.length/4),3)),a&&o.setIndex(c);let s=new V({transparent:!0,depthWrite:!1,blending:2,uniforms:e,vertexShader:Le+`attribute vec4 seed;void main(){gl_Position=current(seed,`+(a?`0.`:`1.`)+`);}`,fragmentShader:`varying vec3 col;varying float strength,focus;
    void main(){`+(a?`gl_FragColor=vec4(col,.23*strength);`:`float r=2.*length(gl_PointCoord-.5);float light=mix(exp(-4.5*r*r),(.44+.56*smoothstep(.61,.87,r))*(1.-smoothstep(.8,.99,r)),focus);gl_FragColor=vec4(col,light*strength);`)+`}`}),l=a?new b(o,s):new P(o,s);return i.add(l),l.frustumCulled=!1,l.renderOrder=a?2:3,o}let m=p(s,!1);return p(l,!0),{root:i,density(e){m.setDrawRange(0,Math.floor(o*e))}}}function ze(e,r){let i=J(70451),a=r?102400:244e3,o=()=>i()+i()+i()-1.5,s=new Float32Array(a*4),c=new Float32Array(a*3);for(let e=0;e<a;e++){let t=i(),n=i()*Z,r=i(),a=i();if(t<.37){let t=1.25+r*r*2.98+.013*o(),l=.36+.64*Math.cos(t*38)**2;c.set([t,n,o()*(.012+.025*r+.032*i()**6)],e*3),s.set([0,a,l*(.18+.82*i()),i()],e*4)}else t<.986?(c.set([(i()-.5)*15,o()*.075,(i()-.58)*9.4],e*3),s.set([1,a,i(),i()],e*4)):(c.set([(i()-.5)*12,(i()-.5)*7.4,i()*7.3-2.5],e*3),s.set([2,a,i(),i()],e*4))}let l=new n;l.setAttribute(`position`,new t(c,3)),l.setAttribute(`seed`,new t(s,4));let u=Array.from({length:4},()=>new U(10,10,0)),d=Y(new U(0,0,-80)),p={time:e,strike:d,umbra:Y(0),trail:Y(u),pixels:Y(1),open:Y(0),fade:Y(1),pulse:Y(0),slant:Y(-.29),bend:Y(.24),aspect:Y(1),swirl:Y(0)},m=new V({transparent:!0,blending:2,depthWrite:!1,uniforms:p,vertexShader:`attribute vec4 seed;uniform vec3 trail[4];uniform vec3 strike;
  uniform float umbra,time,open,pixels,pulse,fade,aspect,slant,bend,swirl;
  varying vec3 tint;varying float opacity,blur;
  mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main(){
    float t=time*.206;vec3 p=position;float k=seed.x,heat=seed.z;
    float light=.35,size=1.1;
    float rare=pow(seed.y,12.);
    float cold=seed.w;
    if(k<.5){
      float radius=p.x,phase=p.y+t*.66/pow(radius,1.5)+swirl*.4;
      radius+=.034*sin(phase*2.+radius*4.+t*.16);
      p=vec3(radius*cos(phase),p.z+.023*sin(phase*3.+radius*2.+t*.2),radius*sin(phase));
      p.yz=rotate(bend)*p.yz;
      p.xy=rotate(slant)*p.xy;
      size=1.+1.8*rare+.34*seed.w;
      light=(.097+.56*rare)*(.18+heat)*(.83+.26*sin(phase*4.+radius*14.))*(1.12-smoothstep(1.66,4.56,radius)*.93);
      cold=clamp(.47+.22*sin(phase*2.+t*.18)+.47*seed.w,0.,1.);
    }else if(k<1.5){
      float a=.73*p.x+.65*p.z;
      float b=-.57*p.x+.83*p.z;
      float z0=p.z;
      float wave=.43*sin(a*1.36+.63*sin(b*1.51+t)+t)+.17*cos(a*2.18+b*1.24-t*.68)+.15*sin(b*2.65+.86*cos(a+t));
      float eddy=sin(.95*a+wave*2.9+t*1.1);
      p.x+=.19*eddy;
      p.y+=wave+.18*eddy+.04*cos(b*7.+sin(a*3.)*3.+t*2.)-.015*p.z*p.z;
      p.y+=.49*sin(p.x*.58-.9)+.34*cos(.31*p.z+.48)-1.54;
      float crest=pow(max(0.,.52+.47*cos(5.4*wave+a*1.67+t*.44)),5.);
      p.y+=rare*seed.w*.58;
      size=.85+1.3*rare+.71*heat;
      float bright=.51+.47*sin(a*.83-b*.53+t*.42);
      light=(.088+.5*crest+.64*rare)*(.17+heat*heat)*(.14+bright)*(.97-.54*smoothstep(.5,3.,z0));
      cold=clamp(.43+.36*cos(a*1.43+t*.16)+.44*seed.w,0.,1.);
    }else{
      p.xy+=.13*vec2(sin(p.x+t*1.28),cos(p.y+t*.95+seed.y*6.28));
      size=1.+rare*3.6; light=.12+.53*heat*heat;
    }
    vec4 eye=modelViewMatrix*vec4(p,1.);
    vec4 clip=projectionMatrix*eye;
    vec2 response=vec2(0.);
    float pressure=0.;
    for(int j=0;j<4;j++){
     vec2 dv=clip.xy/max(.1,clip.w)-trail[j].xy;dv.x*=aspect;
     float h=trail[j].z*exp(-dot(dv,dv)*15.);
     response+=h*vec2(dv.x-.33*dv.y,dv.y+.33*dv.x);
     pressure+=h;
    }
    // The pressure wave and the optical displacement share screen coordinates.
    float age=max(0.,time-strike.z);
    if(age<1.6){
      vec2 v=(clip.xy/max(clip.w,.1)-strike.xy)*vec2(aspect,1.);
      float d=length(v),r=(1.-exp(-age*3.4))*.87;
      float impulse=exp(-abs(d-r)*16.)*smoothstep(0.,.045,age)*exp(-age*2.9);
      float draw=exp(-d*d*8.)*sin(age*11.)*exp(-age*4.);
      response+=((v+.3*vec2(-v.y,v.x))/(d+.035))*(.44*impulse-.051*draw);
      pressure+=1.33*impulse;
    }
    eye.xy+=response*.91;
    eye.z+=pressure*(.058+heat*.12);
    // Tidal acceleration peels particles off the plane as the camera crosses it.
    float field=open*open;
    eye.xy=rotate(umbra*.13*heat)*eye.xy;
    eye.xy=rotate(field*(heat-.28)*.82)*eye.xy;
    eye.z+=field*seed.w*1.41;
    float distanceToLens=-eye.z;
    float coc=abs(distanceToLens-5.15);
    blur=smoothstep(1.85,4.14,coc)*(.38+.62*seed.w);
    float twinkle=.77+.23*sin(t*4.+seed.y*62.);
    size*=pixels*clamp(5.51/max(.1,distanceToLens),.42,4.6);
    gl_PointSize=clamp(size*(1.+blur*1.45+pressure*.18),.82,19.);
    gl_Position=projectionMatrix*eye;
    tint=mix(vec3(.98,.59,.32),vec3(.31,.75,.91),smoothstep(.17,.7,cold));
    tint=mix(tint,vec3(.84,.92,1.),seed.y*.43);tint=mix(tint,vec3(.99,.61,.32),umbra*.7);
    if(k>1.5&&seed.z<.5)tint=vec3(.76,.74,.99);
    opacity=light*(.127+.73*open+min(.40,pressure*.39))*(k<.5?1.56:k>1.5?1.2:.79)*twinkle*(1.-.68*blur)*fade*(1.+pulse*.7+pressure*.48);
    opacity*=smoothstep(.46,1.84,distanceToLens)*(1.-smoothstep(8.,13.,distanceToLens));
  }`,fragmentShader:`varying vec3 tint;varying float opacity,blur;
 void main(){
   vec2 uv=(gl_PointCoord-.5)*2.;float d=length(uv);
   float c=1.26*exp(-4.5*d*d);
   float ring=(1.-smoothstep(.75,1.,d))*(.54+.33*smoothstep(.4,.84,d));
   gl_FragColor=vec4(tint,opacity*mix(c,ring,blur));
 }`}),h=new P(l,m);h.frustumCulled=!1,h.renderOrder=3;let g=new f,_=Re(p,r),v=Ie(p,r);g.add(h,_.root,v.root);let y=Pe(u);return{u:p,particles:g,strike(e,t,n){d.value.set(e,t,n)},wake:y.target,reset:y.reset,step(e){y.advance(e,p.aspect.value)},setDensity(e){l.setDrawRange(0,Math.floor(a*e)),_.density(e),v.density(e)}}}var Be=`
 varying vec3 ray;
 uniform sampler2D mist;
 uniform float clock,shadow,approach,inspection;
 void main(){
   vec3 sky=normalize(ray);
   vec2 p=vec2(sky.x+.31*sky.z,sky.y-.56*sky.z);
   vec3 a=texture2D(mist,p*.56+.3+clock*.00019).xyz-.5;
   vec3 b=texture2D(mist,mat2(.8,.6,-.6,.8)*p*1.18+.47*a.zy).xyz-.5;
   vec3 c=texture2D(mist,p*4.5+.15*b.xz+.2).xyz-.5;
   float layer=dot(sky,normalize(vec3(-.23,1.,-.45)))+.25*a.y+.13*b.z+.05*c.x;
   float horizon=exp(-9.*abs(layer));
   float cut=exp(-45.*abs(layer-.045+.25*b.x));
   float pearl=clamp(.31+.95*a.z+.74*b.x+1.3*c.r,0.,1.3);
   vec3 tint=mix(vec3(.16,.26,.38),vec3(.37,.29,.24),.5+.43*sin(6.*sky.y+1.3*a.x));
   vec3 fog=tint*(.069+.046*approach)*(.46+pearl)*(.38+.88*horizon);
   fog+=tint*horizon*pearl*(.058+.11*approach)*(1.-cut*.95);
   fog+=vec3(.012,.021,.038)*(.61+2.*a.x*a.x);
   gl_FragColor=vec4(fog*inspection*(1.+.23*shadow),1.);
 }
`,Ve={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function Q(){let e=J(14905),r=X(),i=X(),a=X(),o=27300,s=new Float32Array(o*3),c=new Float32Array(o*4),l=()=>e()+e()+e()-1.5,u=X(),d=new F;for(let t=0;t<28;t++){let n=-.57+.93*l(),o=t*2.399963,f=16+16*e();r.set(f*Math.cos(n)*Math.sin(o),f*Math.sin(n),-f*Math.cos(n)*Math.cos(o)),i.copy(r).normalize(),a.set(e()-.5,e()-.5,e()-.5).normalize(),d.setFromUnitVectors(X(0,1,0),i.applyAxisAngle(a,1.59*e()));let p=e()*Z,m=.87+1.58*e(),h=1.85+1.73*e(),g=e();for(let n=0;n<975;n++){let i=t+n*28,a=e()**1.33,o=p+h*Math.log(a+.09)+n%2*Math.PI+l()*(.32+.058/(a+.03));u.set(Math.cos(o)*a,l()*.043,Math.sin(o)*a).multiplyScalar(n?m:0).applyQuaternion(d).add(r),u.toArray(s,3*i),c.set([g,e(),a,+(n===0)],4*i)}}let f=new n;return f.setAttribute(`position`,new t(s,3)),f.setAttribute(`seed`,new t(c,4)),f}function He(){let e=J(9824),r=21500,i=new Float32Array(r*3),a=new Float32Array(r*3);for(let t=0;t<r;t++){let n=e()*Z,r=e()*2-1,o=Math.sqrt(1-r*r),s=3+67*e();i.set([o*Math.sin(n)*s,r*s,o*Math.cos(n)*s],t*3),a.set([e(),e(),e()],t*3)}let o=new n;return o.setAttribute(`position`,new t(i,3)),o.setAttribute(`spark`,new t(a,3)),o}function Ue(e,t){let n=new T(new re(97,40,20),new V({depthWrite:!1,depthTest:!1,side:1,uniforms:t,vertexShader:`varying vec3 ray;
     void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Be}));n.renderOrder=-9,e.add(n);let r=Q(),i=He(),a=new P(r,new V({...Ve,uniforms:t,vertexShader:`
      attribute vec4 seed;
      uniform float pixels,shadow,approach,fabric,inspection;
      varying vec3 shade;varying float glow;
      void main(){
         vec4 eye=modelViewMatrix*vec4(position,1.);
         float depth=-eye.z;
         float scale=clamp(24./max(.1,depth),.72,2.6);
         glow=seed.w;
         gl_Position=projectionMatrix*eye;
         vec2 screen=gl_Position.xy/max(.13,depth);
         float side=smoothstep(.27,.79,length(screen));
         float fade=smoothstep(2.,11.,depth)*(1.-smoothstep(32.,54.,depth));
         float edge=(1.-smoothstep(.53,.99,seed.z));
         shade=mix(vec3(.54,.75,1.),vec3(.95,.69,.39),seed.x);
         shade*=inspection*side*fade*(.84-.4*shadow)*(.214*seed.y*edge+glow*.81+.079*fabric*edge);
         gl_PointSize=clamp((1.7+seed.y+glow*35.)*scale*pixels,1.,68.);
      }
    `,fragmentShader:`
      varying vec3 shade;varying float glow;
      void main(){
         vec2 p=gl_PointCoord*2.-1.;
         float d=length(p);
         float light=mix(exp(-5.*d*d),exp(-18.*d)+.38*exp(-4.*d),glow);
         gl_FragColor=vec4(shade*light*(1.-smoothstep(.78,1.,d)),1.);
      }
    `})),o=new P(i,new V({...Ve,uniforms:t,vertexShader:`
      attribute vec3 spark;
      uniform float pixels,clock,shadow,approach,inspection;
      varying vec3 shade;varying float flare;
      void main(){
         vec4 eye=modelViewMatrix*vec4(position,1.);
         float z=-eye.z,d=smoothstep(.2,2.,z);
         float luminosity=pow(spark.x,8.);
         flare=pow(spark.x,119.);
         float light=(.11+.48*luminosity+.65*flare)*d*(.83+.17*sin(spark.z*71.+clock));
         shade=mix(vec3(.55,.75,1.),vec3(1.,.87,.73),spark.y)*light*inspection*(.79+.37*approach-.49*shadow);
         gl_PointSize=max(1.,(1.42+luminosity*1.3+19.*flare)*pixels);
         gl_Position=projectionMatrix*eye;
      }
    `,fragmentShader:`
      varying vec3 shade;varying float flare;
      void main(){
         vec2 q=2.*gl_PointCoord-1.;
         float d=length(q);
         float s=exp(-(4.+62.*flare)*d*d)+.2*flare*exp(-3.*d);
         s+=flare*exp(-96.*min(abs(q.x),abs(q.y))-d*3.)*.41;
         gl_FragColor=vec4(s*shade*(1.-smoothstep(.81,1.,d)),1.);
      }
    `}));return a.renderOrder=-8,o.renderOrder=-7,e.add(a,o),{update(e,s){n.visible=a.visible=o.visible=t.inspection.value>1e-5,n.position.copy(e.position),r.setDrawRange(0,s?11900:r.attributes.position.count),i.setDrawRange(0,s?10700:i.attributes.position.count)}}}var We={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function Ge(){let e=J(7237),r=[X(0,0,0)];for(let[t,n,i]of[[10,2.4,2.7],[30,5.3,4.8],[54,11,7.8],[56,20,12]]){let a=e()*Z;for(let o=0;o<t;o++){let s=a+o*2.39996+(e()-.5)*.42,c=2*(o+.5)/t-1,l=Math.sqrt(1-c*c),u=n+i*e();r.push(X(u*l*Math.cos(s),u*c*.79,u*l*Math.sin(s)))}}let i=[],a=new Set;function o(e,t){let n=Math.min(e,t)*r.length+Math.max(e,t);a.has(n)||(i.push([e,t]),a.add(n))}for(let t=1;t<r.length;t++){let n=r[t],i=n.lengthSq(),a=e()<.68?3:2,s=[-1,-1,-1],c=[1/0,1/0,1/0],l=0,u=1/0;for(let e=0;e<r.length;e++){if(t===e)continue;let o=n.distanceToSquared(r[e]);if(e<t&&o<u&&r[e].lengthSq()<i&&(l=e,u=o),o>=c[a-1])continue;let d=a-1;for(;d>0&&o<c[d-1];)c[d]=c[d-1],s[d]=s[d-1],d--;s[d]=e,c[d]=o}for(let e=0;e<a;e++)o(t,s[e]);o(t,t<=10?0:l)}let s=i.length*90+r.length*21,c=i.length*4*24*2,l=new Float32Array(3*s),u=new Float32Array(4*s),d=new Float32Array(3*c),f=new Float32Array(2*c),p=0,m=0,h=X(),g=X();for(let[t,n]of i){let i=r[t],a=r[n].clone().sub(i),o=a.length(),s=a.clone().normalize(),c=X(e()-.5,e()-.5,e()-.5).cross(s).normalize(),_=c.clone().cross(s),v=(e()-.5)*.51,y=(e()-.5)*.37,b=e()*Z,x=e(),S=.34+.66*e(),C=(e,t,n,r)=>{let s=Math.sin(Math.PI*e),l=s*s,u=5.4*e+b,d=(v+.047*Math.sin(u)+.039*t*Math.cos(u*2.4)+r)*o*l,f=(y+.042*Math.cos(u*1.7)+.072*t*Math.sin(u)+n)*o*s,p=i.x+e*a.x+d*c.x+f*_.x,m=i.y+e*a.y+d*c.y+f*_.y,g=i.z+e*a.z+d*c.z+f*_.z;return h.set(p,m,g)};for(let e=0;e<4;e++){let t=e===0?0:(e%2?.2:-.4)*e;for(let n=0;n<=24;n++){let r=C(n/24,t,0,0);if(n){g.toArray(d,3*m),r.toArray(d,3*m+3);let t=S*[.84,.41,.23,.14][e];f[2*m]=f[2*m+2]=t,f[2*m+1]=f[2*m+3]=x,m+=2}g.copy(r)}}for(let t=0;t<90;t++){let t=e(),n=.017+.045*e()**2;C(t,(e()-.5)*1.4,(e()+e()-1)*n,(e()+e()-1)*n).toArray(l,3*p),u[4*p]=S*(.21+e()),u[4*p+1]=x,u[4*p+2]=e(),p++}}for(let[t,n]of r.entries()){let t=.58+.41*e();for(let r=0;r<21;r++){let i=r===0?0:e()**2*(.26+.022*n.length());h.set(n.x+(e()-.5)*i,n.y+(e()-.5)*i,n.z+(e()-.5)*i).toArray(l,3*p),u[4*p]=t,u[4*p+1]=e(),u[4*p+2]=e(),u[4*p+3]=+(r===0),p++}}function _(e,r,i){let a=new n;return a.setAttribute(`position`,new t(e,3)),a.setAttribute(`ribbon`,new t(r,i)),a}return{lines:_(d,f,2),sparks:_(l,u,4)}}var Ke=`
 uniform float clock,shadow,approach,inspection,fabric,pixels;
 varying vec3 color;
 vec4 project(vec3 p,float strength,float seed,float node){
   float radius=length(p);
   vec3 q=p+vec3(.18,.32,.11)*sin(p.zxy*.53+clock*.21)*smoothstep(.0,3.,radius);
   vec4 view=modelViewMatrix*vec4(q,1.);
   float z=-view.z;
   float depth=smoothstep(.5,3.,z)*(1.-smoothstep(13.,47.,z));
   float phase=radius*.089-clock*.147;
   float front=cos(6.283185*phase);
   float pulse=pow(.5+.5*front,17.);
   float sub=.72+.28*cos(9.42*seed+clock*.61);
   vec3 ice=mix(vec3(.32,.63,.81),vec3(.79,.91,1.),seed);
   color=mix(ice,vec3(1.,.79,.52),pulse*.72);
   color*=strength*(.235+1.24*pulse+.16*sub)*depth;
   color*=mix(.035+.026*fabric,1.,shadow)*(1.-.79*approach);
   color+=node*vec3(.11,.14,.16)*depth*(.43+.83*shadow)*(1.-approach*.65);
   color*=inspection;
   return projectionMatrix*view;
 }
`;function qe(e,t){let{lines:n,sparks:r}=Ge(),i=new b(n,new V({...We,uniforms:t,vertexShader:Ke+`attribute vec2 ribbon;void main(){
     gl_Position=project(position,ribbon.x,ribbon.y,0.);
     color*=.55;
   }`,fragmentShader:`varying vec3 color;void main(){gl_FragColor=vec4(color,1.);}`})),a=new P(r,new V({...We,uniforms:t,vertexShader:Ke+`
   attribute vec4 ribbon;varying float core;
   void main(){
     core=ribbon.w;
     gl_Position=project(position,ribbon.x,ribbon.y,core);
     float near=clamp(12./max(gl_Position.w,.5),.72,2.);
     gl_PointSize=(1.17+2.21*ribbon.z+core*(29.+17.*shadow))*pixels*near;
     color*=.34+core*4.7;
   }`,fragmentShader:`
   varying vec3 color;varying float core;
   void main(){
     vec2 p=2.*gl_PointCoord-1.;
     float d=length(p);
     float beam=.78*exp(-46.*d)+.21*exp(-10.*d)+.047*exp(-3.*d);
     beam+=.065*exp(-98.*abs(p.y)-4.*abs(p.x));
     float light=mix(exp(-4.6*d*d),beam,core);
     gl_FragColor=vec4(color*light*(1.-smoothstep(.7,1.,d)),1.);
   }`}));return e.add(i,a),{update(e){let n=t.shadow.value>.003;i.visible=t.inspection.value>1e-5&&(n||!e&&t.approach.value<.98),a.visible=t.inspection.value>1e-5&&(n||!e),i.rotation.y=a.rotation.y=t.clock.value*.008}}}var Je={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function Ye(){let e=J(3381),t=document.createElement(`canvas`);t.width=1024,t.height=2048;let n=t.getContext(`2d`,{alpha:!1});n.fillStyle=`black`,n.fillRect(0,0,t.width,t.height),n.textAlign=`center`,n.textBaseline=`middle`,n.font=`500 25px Consolas, monospace`,n.fillStyle=`#fff`;for(let t=0;t<32;t++)for(let r=0;r<64;r++){let i=t*32+16,a=r*32+16;if(!(e()<.12)){if(e()<.13){let t=2+Math.floor(e()*4);for(let r=0;r<t;r++)n.fillRect(i-5+e()*3,a-7+r*4.1,3+e()*9,1.45)}else n.fillText(`0123456789010101980713+=<>:±÷×`[Math.floor(e()*30)],i,a)}}let r=new i(t);return r.wrapS=r.wrapT=z,r}function Xe(e,t){let n=Ye(),r=J(800),i=new Float32Array(1240),a=new Float32Array(930);for(let e=0;e<310;e++){let t=Z*r(),n=5.2+19*r(),o=n*Math.cos(t),s=n*Math.sin(t);a.set([o,(r()-.5)*21,s],e*3),i.set([r(),r(),r(),r()],e*4)}let o=new g,s=new N(1,1,1,16);o.index=s.index,o.attributes=s.attributes,o.setAttribute(`origin`,new h(a,3)),o.setAttribute(`seed`,new h(i,4));let c=new V({...Je,side:2,uniforms:{...t,types:Y(n)},vertexShader:`
      uniform float clock,fabric,shadow,approach,inspection;
      attribute vec3 origin;
      attribute vec4 seed;
      varying vec2 glyph;
      varying vec3 mask;
      void main(){
        vec3 p=origin;
        float t=clock*(.26+.74*seed.y);
        float stepSize=.145+.17*seed.z;
        float shift=position.y*24.*stepSize;
        p.y+=shift+.23*sin(.24*t+61.*seed.z);
        vec2 radial=normalize(p.xz);
        float fall=exp(-.13*abs(p.y));
        p.xz-=radial*fall*(1.2+1.7*seed.z);
        p.xz+=vec2(-radial.y,radial.x)*(.53*sin(p.y*.41+t*.13+seed.z)+.38*fall);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        vec2 right=normalize(vec2(viewMatrix[1].y,-viewMatrix[1].x));
        eye.xy+=right*position.x*stepSize;
        gl_Position=projectionMatrix*eye;
        float z=-eye.z;
        vec2 ndc=gl_Position.xy/max(.1,z);
        float peripheral=smoothstep(.18,.77,length(ndc));
        float vis=smoothstep(.86,4.2,z)*(1.-smoothstep(24.,46.,z));
        float lum=(.44+.56*pow(seed.w,3.))*(.079+.94*peripheral);
        float wave=.5+.5*cos(6.283185*(uv.y*.67+.26*t+seed.x));
        float pulse=exp(-wave*9.6)+.58*exp(-wave*54.);
        float edge=smoothstep(.0,.16,uv.y)*(1.-smoothstep(.76,1.,uv.y));
        float gain=1.49-.22*fabric-.79*shadow+.18*(1.-inspection);
        float near=1.-smoothstep(2.,6.8,z);
        mask=vec3(vis*lum*edge*max(.18,gain)*(1.-approach*.63),pulse,near);
        glyph=vec2((floor(seed.x*32.)+uv.x)/32.,uv.y*.375+seed.y+clock*(.023+.083*seed.w));
      }
    `,fragmentShader:`
      uniform sampler2D types;
      varying vec2 glyph;
      varying vec3 mask;
      void main(){
        float digit=texture2D(types,glyph,mask.z*1.5).r;
        float pulse=.29+.93*mask.y;
        vec3 tint=mix(vec3(.63,.76,.82),vec3(1.,.93,.78),.67*mask.y);
        gl_FragColor=vec4(tint*digit*mask.x*pulse,1.);
      }
    `});c.forceSinglePass=!0;let l=new T(o,c);return l.frustumCulled=!1,l.renderOrder=4,e.add(l),{update(e){o.instanceCount=e?185:310},dispose(){n.dispose()}}}function Ze(e,t){let n=new N(91,91,110,110),r=new V({...Je,uniforms:t,side:2,vertexShader:`
     uniform float clock,shadow;
     varying vec2 chart;varying vec3 world;
     void main(){
       chart=position.xy;
       float r=length(chart);
       float a=atan(chart.y,chart.x);
       float curve=sin(chart.x*.36+clock*.072)*cos(chart.y*.28-clock*.068);
       float dip=6.7/(.42+r*.44);
       float y=-.7-dip+curve*(.72+.44*shadow)+.38*sin(2.*a+.77*r-.21*clock);
       vec2 p=chart*mat2(cos(y*.052),sin(y*.052),-sin(y*.052),cos(y*.052));
       world=vec3(p.x,y,p.y);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
     }
   `,fragmentShader:`
     varying vec2 chart;varying vec3 world;
     uniform float clock,fabric,shadow,approach;
     float strands(vec2 st,float width){
        vec2 footprint=max(fwidth(st),vec2(.0001));
        vec2 d=abs(fract(st+.5)-.5)/footprint;
        vec2 h=(1.-smoothstep(vec2(.0),vec2(width),d))*(1.-smoothstep(vec2(.096),vec2(.88),footprint));
        return max(h.x,h.y);
     }
     void main(){
        float d=length(chart);
        float grid=strands(chart*2.,.89)*.32+strands(chart*.5,1.1)*.68;
        float turn=fract(.064*d-.056*clock+.5)-.5;
        float hot=exp(-59.*turn*turn)*.55+.58;
        float iso=exp(-1.18*abs(d-7.6));
        float val=hot*grid*(.139+.108*iso)*smoothstep(2.8,6.7,d)*(1.-smoothstep(15.,37.,d));
        val*=.92*(1.-.53*fabric)*(1.-.55*shadow)*(1.-.91*approach);
        gl_FragColor=vec4(vec3(.60,.77,.83)*val,1.);
     }
   `});r.forceSinglePass=!0;let i=new T(n,r);i.renderOrder=-5,e.add(i)}function Qe(e,t){let r=[],i=[];function a(e,t,n,a,o,s=0){i.push(e*Math.cos(t),s,e*Math.sin(t),a*Math.cos(n),s,a*Math.sin(n)),r.push(o,t,o,n)}for(let[e,t]of[[5.71,.59],[5.78,.27],[5.94,.31],[6.28,.43],[8.45,.095]])for(let n=0;n<750;n++){let r=Z*n/750,i=Z*(n+1)/750;e===5.94&&n%4>1||e===6.28&&Math.cos(r*5)<-.48||a(e,r,i,e,t)}for(let e=0;e<360;e++){let t=e/360*Z,n=e%30==0,r=e%5==0;a(5.81,t,t,5.81+(n?.34:r?.144:.047),n?.99:r?.82:.48),n&&(a(5.58,t,t,2.95,.074),a(6.23,t-.018,t+.018,6.23,.7),a(6.23,t-.018,t,6.35,.7),a(6.23,t+.018,t,6.35,.7))}let o=new n;o.setAttribute(`position`,new d(i,3)),o.setAttribute(`lumen`,new d(r,2));let s=new V({...Je,uniforms:t,vertexShader:`
      attribute vec2 lumen;
      uniform float clock,fabric,approach,shadow;
      varying vec3 light;
      void main(){
        float blaze=pow(max(0.,cos(lumen.y*3.+clock*.27)),8.);
        light=mix(vec3(.54,.69,.77),vec3(1.,.92,.68),blaze);
        light*=lumen.x*(.53+.74*blaze)*(1.-.53*fabric)*(1.-smoothstep(.0,.62,approach))*(1.-.92*shadow);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`varying vec3 light;void main(){gl_FragColor=vec4(light,1.);}`}),c=new b(o,s);return c.renderOrder=2,e.add(c),()=>{c.visible=t.approach.value<.63,c.rotation.y=-.034*t.clock.value}}function $e(e,t){let n=Xe(e,t);Ze(e,t);let r=Qe(e,t);return{update(e){n.update(e),r()},dispose:n.dispose}}var et=6.7,tt=e=>3.94*Math.log(.165+e)+.18*Math.sin(10*e+1)-.4,nt=`
 uniform sampler2D mist;
 uniform float approach,clock,shadow,inspection;
 varying vec2 p;
 void main(){
   float r=length(p);
   if(r>1.)discard;
   float theta=atan(p.y,p.x);
   float bend=theta-(3.94*log(.165+r)+.18*sin(10.*r+1.)-.4);
   vec3 a=texture2D(mist,p*.83+.57).rgb-.5;
   vec3 b=texture2D(mist,mat2(.76,.65,-.65,.76)*p*2.36+.32*a.yz+.32).rgb-.5;
   vec3 c=texture2D(mist,mat2(.44,.90,-.90,.44)*p*6.17+.21*b.xy+.007*sin(clock*.11)).rgb-.5;
   vec3 d=texture2D(mist,mat2(.89,.46,-.46,.89)*p*21.52+.29*c.yz).rgb-.5;
   float fine=texture2D(mist,mat2(.81,-.586,.586,.81)*p*65.+d.xy*.38).b-.5;
   
   float warp=bend+.69*b.x+.94*c.y+.4*d.x+.12*fine;
   float dust=clamp(.51+.74*a.z+1.42*b.z+.98*c.x+1.33*d.z+.78*fine,0.,1.28);
   float knots=clamp(.33+1.8*b.y+1.07*d.y+1.1*fine,0.,1.);
   float ridge=pow(.5+.5*cos(2.*warp),8.);
   float cloud=pow(.5+.5*cos(2.*bend-.24),4.);
   float wake=pow(.5+.5*cos(4.*warp+.11-1.07*a.z),7.);
   float lane=pow(.5+.5*cos(2.*warp+.46+c.z*1.7),42.);
   float gully=pow(.5+.5*cos(4.*warp-1.1+d.z*.75),65.);
   float veil=1.-.94*lane-.24*gully;
   float arms=(ridge*.56+cloud*.24+wake*.21+.16)*clamp(veil,.034,1.);
   float envelope=smoothstep(.019,.21,r)*(1.-smoothstep(.48,.95,r+.13*b.x+.11*d.x));
   vec3 tint=mix(vec3(.95,.8,.61),vec3(.59,.78,.94),smoothstep(.08,.64,r+a.r+b.b));
   tint+=vec3(.34,.075,.15)*knots*knots;
   vec3 light=tint*arms*envelope*(.21+1.55*dust*dust)*(.93+.54*d.y);
   vec3 pearl=vec3(1.,.89,.69);
   light+=pearl*(.42+.48*b.z)*exp(-5.3*r)*(1.-.57*lane);
   light+=mix(pearl,vec3(1.),.26)*(.79*exp(-18.*r)+1.3*exp(-47.*r));
   light*=1.-smoothstep(.84,.99,r);
   gl_FragColor=vec4(light*(1.-.81*shadow)*(.99-.19*approach)*inspection,1.);
 }
`;function rt(e){let r=J(15870),i=new Float32Array(e*3),a=new Float32Array(e*4),o=()=>r()+r()+r()-1.5,s=[];for(let e=0;e<171;e++){let t=.127+.64*r();s.push({r:t,off:e%2*Math.PI+o()*.38,color:r()})}for(let t=0;t<e;t++){let n=r(),c=r(),l,u,d,f=r();if(n<.114)l=.22*r()**.86,u=Z*r(),d=o()*(.104-l*.32),f=r()*.46;else if(n<.42)l=.032+.89*r()**.69,u=Z*r(),d=o()*(.023+.031*l);else if(n<.83)l=.037+.87*r()**.83,u=tt(l)+t%2*Math.PI+o()*(.22+.078/(l+.08))+.061,d=o()*(.013+.04*l),f=.42+.58*r();else{let e=s[t%s.length];l=e.r+o()*.043,u=tt(l)+e.off+.081*o(),d=o()*.022,f=e.color}let p=l*Math.cos(u),m=l*Math.sin(u);i[3*t]=et*p,i[3*t+1]=et*(d+.022*l*l*Math.sin(3*u)),i[3*t+2]=et*m,a[4*t]=c,a[4*t+1]=f,a[4*t+2]=r(),a[4*t+3]=t/e}let c=new n;return c.setAttribute(`position`,new t(i,3)),c.setAttribute(`seed`,new t(a,4)),c}var it={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function $(e,t){let n=new f;e.add(n);let r=new T(new N(et*2,et*2),new V({...it,uniforms:t,vertexShader:`
    varying vec2 p;
    void main(){p=vec2(uv.x,1.-uv.y)*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
   `,fragmentShader:nt}));r.rotation.x=-Math.PI/2,r.renderOrder=-3,n.add(r);let i=93500,a=new P(rt(i),new V({...it,uniforms:t,vertexShader:`
    attribute vec4 seed;
    uniform float pixels,approach,shadow,clock,inspection;
    varying vec3 chroma;
    varying float near,flare;
    void main(){
      vec4 view=modelViewMatrix*vec4(position,1.);
      float r=length(position.xz)/6.7;
      float z=-view.z;
      float rare=pow(seed.x,19.);
      float grand=pow(seed.x,195.);
      float visibility=(1.-smoothstep(.64,.96,r))*smoothstep(.014,.084,r)*smoothstep(.08,.73,z);
      float fades=1.-smoothstep(.49+.5*approach,.665+.45*approach,seed.w);
      vec3 c=mix(vec3(1.,.73,.52),vec3(.59,.83,1.),seed.y);
      c=mix(c,vec3(.86,.91,.98),.41-.21*approach);
      float shimmer=.89+.11*sin(43.3*seed.z+clock*(.8+seed.z));
      chroma=c*(.061+.27*seed.z*seed.z+.68*rare+.56*grand)*visibility*fades*shimmer*(1.-.74*shadow);
      chroma*=inspection*(.94-.51*smoothstep(.44,1.,seed.w));
      near=clamp(10./max(.3,z),.67,6.);
      flare=grand;
      gl_PointSize=max(1.,pixels*(1.26+.78*rare+6.1*grand)*sqrt(near));
      gl_Position=projectionMatrix*view;
    }
   `,fragmentShader:`
    varying vec3 chroma;varying float near,flare;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float d=dot(q,q),r=sqrt(d);
      float sun=exp(-d*(4.+flare*16.));
      float bloom=flare*(.45*exp(-2.9*r)+.22*exp(-22.*min(abs(q.x),abs(q.y))));
      gl_FragColor=vec4(chroma*(sun+bloom)*(1.-smoothstep(.82,1.,r)),1.);
    }
   `}));a.renderOrder=-2,n.add(a);let o=new T(new N(1,1),new V({...it,uniforms:t,vertexShader:`
   varying vec2 p;uniform float approach;
   void main(){
      vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);
      p=uv-.5;c.xy+=p*vec2(6.,3.)*(1.-.69*approach);
      gl_Position=projectionMatrix*c;
   }`,fragmentShader:`
   varying vec2 p;uniform float shadow,inspection;
   void main(){
      vec2 a=abs(p);float r=length(p*vec2(2.,1.));
      float light=.8*exp(-r*12.)+.36*exp(-a.y*541.-a.x*6.)+1.36*exp(-r*74.);
      gl_FragColor=vec4(mix(vec3(1.,.91,.74),vec3(.67,.85,1.),shadow)*light*inspection*(1.-smoothstep(.25,.49,r)),1.);
   }`}));return o.renderOrder=-1,n.add(o),{update(e){n.visible=t.inspection.value>1e-5,n.rotation.y=.14+t.clock.value*.011,a.geometry.setDrawRange(0,Math.min(i,Math.ceil(i*(e?.42:.681+t.approach.value*.34))))}}}function at(e={}){let t=new te,n=new j(49,1,.035,155);t.background=new o(0);let r={mist:Y(we()),pixels:Y(1),clock:Y(0),inspection:Y(0),fabric:Y(0),approach:Y(0),shadow:Y(0)},i=$(t,r),a=$e(t,r),s=qe(t,r),c=Ue(t,r),l=e=>C.clamp(e,0,1),u=!1;t.onBeforeRender=e=>{let t=e.getRenderTarget()?.height||e.domElement.height;r.pixels.value=C.clamp(t/820,.7,1.85)};function d({time:t=0,aspect:o=1,px:d=0,py:f=0,peel:p=0,depth:m=0,dark:h=0,travel:g=0,focus:_=0,low:v=!1}={}){if(u)return;let y=n.aspect=Math.max(.16,o),b=l(_),x=l(m),S=l(h),w=Z*(g-Math.floor(g)),T=e.reduced?0:t,E=v||e.quality===`performance`||e.fx===`low`;r.clock.value=T,r.approach.value=b,r.shadow.value=S,r.fabric.value=x,r.inspection.value=C.smoothstep(Math.max(p,S,x,b),0,.19);let D=w+.12*d+.052*Math.sin(T*.14)+.64*x+b*.69,O=.66-.12*x+.08*f+.18*Math.sin(w)+.021*Math.sin(T*.18),k=C.lerp(O,.135+.032*f+.047*Math.sin(w),b),A=Math.max(1,1.12/y**.86),j=C.lerp((13.7-2.1*x+1.05*S)*A,3.16,b),M=j*Math.cos(k);n.position.set(Math.sin(D)*M,Math.sin(k)*j,Math.cos(D)*M),n.up.set(0,1,0),n.lookAt(0,-.22*b,0),n.rotateZ(-.28+.13*S-.19*x+.17*b+.038*d),n.fov=49+b*20+S*4,n.updateProjectionMatrix(),n.updateMatrixWorld(),i.update(E),a.update(E),s.update(E),c.update(n,E)}return d(),{scene:t,camera:n,update:d,dispose(){u||(u=!0,t.onBeforeRender=()=>{},a.dispose(),r.mist.value.dispose(),ge(t),t.clear())}}}var ot=`
uniform sampler2D gas;
uniform float epoch,turns,latitude,spinAngle;
const float TAU_B=6.2831853;

vec2 advanceRay(vec2 ray,float angle){
  float dt=angle/12.;
  vec2 cs=vec2(cos(dt),sin(dt));
  for(int i=0;i<12;i++){
    ray.y+=.75*dt*ray.x*ray.x;
    ray=vec2(dot(cs,ray),ray.y*cs.x-ray.x*cs.y);
    ray.x=min(ray.x,2.);
    ray.y=min(3.,ray.y+.75*dt*ray.x*ray.x);
  }
  return ray;
}
float cloud(vec2 st){return texture2D(gas,st).r;}
float filamentMap(vec2 st){
  // The disk wraps at ±pi. Estimate gradients before sampling so that
  // the mip level remains continuous at the polar seam.
  vec2 dx=dFdx(st),dy=dFdy(st);
  dx.x-=round(dx.x);dy.x-=round(dy.x);
  return textureGrad(gas,st,dx,dy).r;
}
vec3 dustSky(vec2 p){
  vec2 drift=vec2(.03*turns,.0);
  p+=drift;
  vec2 n=texture2D(gas,p*.14+.13).gb-.5;
  vec2 st=p+vec2(.14,-.18)*n;
  float dust=cloud(.28*st+.07)*.51+cloud(st*.61)*.28+cloud(st*1.38)*.145+cloud(st*3.9)*.065;
  float band=exp(-abs(p.y-.12*p.x-.26*n.x+.21)*3.3);
  vec3 nebula=mix(vec3(.098,.157,.237),vec3(.47,.206,.122),smoothstep(.35,.95,dust));
  nebula*=max(0.,dust-.31)*(band*1.38+.29);
  float stars=0.;
  for(int i=0;i<3;i++){
    vec2 q=p*(73.+float(i)*87.)+27.15*float(i);
    vec2 h=fract(sin(mod(vec2(dot(floor(q),vec2(13.5,1.38)),dot(floor(q),vec2(9.43,44.7))),337.))*1837.392);
    vec2 d=fract(q)-.16-h*.68;
    float light=pow(max(.0,h.x),28.);
    stars+=light*(.27-.067*float(i))*exp(-dot(d,d)*134.);
  }
  return vec3(.009,.013,.019)+nebula+stars*vec3(.87,.94,1.);
}

vec4 radiance(float r,vec2 dir,float side,float level){
  float inner=smoothstep(2.58,3.38,r);
  float outer=1.-smoothstep(4.,20.,r);
  float radius=max(r,2.);
  vec2 uv=normalize(vec2(dir.x,dir.y/max(.044,latitude)))*side;
  float phi=atan(uv.y,uv.x)/TAU_B;
  float speed=turns*.093*pow(3./radius,1.44);
  // Crossing the angular seam is continuous because every texture has
  // repeating integer harmonics in its first coordinate.
  float a=phi-speed;
  float u=log(radius)*.57;
  vec2 st=vec2(a,u);
  float draft=filamentMap(st*vec2(1.,2.15))-.5;
  float v=u+.012*draft+.002*sin(18.85*a+2.*u);
  float gran=filamentMap(vec2(a,v*1.7));
  float filament=filamentMap(vec2(2.*a,v*5.3));
  float lace=filamentMap(vec2(5.*a,v*13.7));
  float density=.28+.49*gran+.34*filament+.25*lace;
  float threads=.64+.36*sin(v*561.+9.*gran+3.*lace)*(1.-smoothstep(.002,.006,fwidth(v)));
  float drift=.80+.37*threads+.24*filamentMap(vec2(a*3.,v*7.));
  float radial=inner*outer*pow(3.65/radius,1.62);
  float hotSide=clamp(.48-.51*dir.x,.0,1.);
  float doppler=.54+1.15*hotSide*hotSide;
  float intensity=radial*drift*density*density*doppler;
  float heat=clamp(pow(3.5/radius,.68)*(.76+.23*hotSide)+.24*(density-.9),0.,1.);
  vec3 rgb=mix(vec3(.69,.23,.104),vec3(1.,.59,.298),smoothstep(.11,.76,heat));
  rgb=mix(rgb,vec3(1.,.96,.835),smoothstep(.62,1.05,heat));
  vec3 light=rgb*intensity*level;
  return vec4(light,inner*outer*(.56+.35*heat));
}
vec3 hole(vec2 q,vec2 sourceUV,vec2 centre,float radius,vec2 axis,float distant){
  vec2 p=mat2(cos(spinAngle),-sin(spinAngle),sin(spinAngle),cos(spinAngle))*q;
  float rr=max(length(p),.0005);
  vec2 dir=p/rr;
  float b=rr*2.59808;
  float deflect=.78/max(.16,rr)-.8*log(max(.0002,1.-1./rr));
  vec2 st=vec2(sin(deflect),cos(deflect));
  vec2 source=q*radius*2.35+q/rr*(st.x*.368+.055*deflect);
  vec3 bg=dustSky(source+vec2(.022*turns,.035*latitude));
  if(distant>.0){
    vec2 bent=sourceUV+q/rr*radius*(.38*st.x+.1*deflect)/axis;
    bg=mix(bg,texture2D(starscape,clamp(bent,.001,.999)).rgb,distant);
  }
  float shadow=smoothstep(1.001,1.017,rr);
  vec3 light=bg*shadow;
  if(rr>.16){
    float theta=atan(latitude,-dir.y);
    vec2 first=advanceRay(vec2(0.,1./b),theta);
    if(first.x>.045&&first.x<.52){
      vec4 layer=radiance(1./first.x,dir,1.,1.64);
      light=light*(1.-layer.w)+layer.rgb;
    }
    if(rr>.97&&rr<2.26){
      vec2 second=advanceRay(first,3.141593);
      if(second.x>.045&&second.x<.49&&rr>1.){
         vec4 layer=radiance(1./second.x,dir,-1.,1.14);
         light+=layer.rgb*.86;
      }
    }
  }
  float rr1=abs(rr-1.015);
  float front=exp(-abs(p.y+.22)*2.3);
  float arc=pow(max(0.,1.-.5*(dir.x+1.)),1.65);
  float ring=(exp(-rr1*164.)*.83+exp(-rr1*27.)*.26+exp(-rr1*5.)*.080);
  light+=vec3(1.,.68,.408)*ring*(.41+arc+front*.27);
  float halo=exp(-abs(rr-1.24)*1.8)*(.079+.14*arc)*smoothstep(.84,1.38,rr);
  light+=vec3(1.,.5,.259)*halo;
  light+=vec3(.35,.144,.054)*exp(-abs(p.y+.35)*2.2-abs(p.x+.96)*.45)*smoothstep(.71,1.04,rr+front*.28);
  vec3 outputLight=1.-exp(-light*1.32);
  return outputLight;
}
`;function st(){let e=new Uint8Array(1048576),t=931742,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r=new Float32Array(262144),i=[.4,.25,.155,.104,.06,.031];for(let e=0;e<6;e++){let t=8<<e,a=t-1,o=Float32Array.from({length:t**2},n);for(let n=0;n<512;n++){let s=n*t/512,c=s|0,l=s-c,u=l*l*(3-2*l),d=c*t,f=(c+1&a)*t;for(let s=0;s<512;s++){let c=s*t/512,l=c|0,p=l+1&a,m=c-l,h=m*m*(3-2*m),g=o[d+l]*(1-h)+o[d+p]*h,_=o[f+l]*(1-h)+o[f+p]*h;r[s+n*512]+=i[e]*(g+(_-g)*u)}}}for(let t=0;t<262144;t++)e[4*t]=Math.max(0,Math.min(255,Math.round(127.5+(r[t]-.5)*367))),e[4*t+1]=255*r[(t+111333)%262144],e[4*t+2]=255*r[(t+82476)%262144],e[4*t+3]=255*n();return e}var ct=`
varying vec2 v;
uniform sampler2D starscape,structure;
uniform vec2 diskCentre,hand;
uniform float horizon,ratio,diskSize,portal,folding,exterior,peel,veilLevel,echo;
`+ye+ot+`
float scratch(vec2 p){
  vec2 k=floor(p);
  float d=1.,e=1.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    vec2 cell=k+vec2(i,j);
    vec2 jitter=texture2D(gas,(cell+.5)/512.).ga;
    vec2 rel=cell+.12+.78*jitter-p;
    float dist=dot(rel,rel);
    e=min(e,max(d,dist));d=min(d,dist);
  }
  return sqrt(e)-sqrt(d);
}
void main(){
  vec2 axis=vec2(ratio,1.);
  vec2 c=v-.5;
  vec2 warp=vec2(.0),split=vec2(0.);
  if(exterior>.001||portal>.001)waterBend(v,warp,split);
  vec2 uv=v+.5*warp;
  vec2 rel=(uv-diskCentre)*axis;
  float r=length(rel);
  float tunnel=folding;
  float sweep=portal;
  vec2 q=(uv-.5)*axis;
  float rho=max(.0005,length(q));
  float angle=atan(q.y,q.x);
  if(tunnel>.001){
    float theta=tunnel*(.46+.74*exp(-rho*3.));
    q=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*q;
  }
  vec2 inner=.5+q/axis*(1.-tunnel*(.31+.76*exp(-rho*2.2)));
  vec2 fieldUV=inner;
  float signalLight=0.;
  if(echo>0.&&echo<4.8){
    float s=echo/4.8;
    float wave=rho-1.18*(1.-exp(-2.35*s));
    float amp=(1.-s)*smoothstep(.0,.08,s);
    signalLight=amp*(exp(-31.*abs(wave))+.34*exp(-48.*abs(wave+.061)));
    fieldUV-=q*signalLight*.105;
    uv-=q*signalLight*.017;
  }
  vec2 cut=(v-hand)*axis;
  float cutRadius=length(cut);
  float mask=0.,filament=0.,fissure=0.,heat=0.;
  vec2 normal=vec2(0.);
  if(peel>.0005){
    vec2 ink=cut*mat2(.74,.25,-.51,1.21);
    float a=atan(ink.y,ink.x);
    float dist=length(ink);
    vec2 turbulence=texture2D(gas,ink*.51+.022*epoch).gb-.5;
    float grain=cloud(ink*.81+.12*turbulence-.015*epoch)-.5;
    float ray=cloud(vec2(a/TAU_B+epoch*.014,dist*.15))-.5;
    float size=peel*(.45+.13*min(2.,ratio));
    float wound=dist-size*(1.+.8*ray+.39*grain+.078*sin(a*5.+epoch*.62));
    float lip=exp(-abs(wound)*31.);
    float life=smoothstep(.0,.27,peel);
    mask=(1.-smoothstep(-.018,.017,wound))*life;
    normal=(cut/max(.02,cutRadius)+turbulence*.64)*life;
    float edge=1.-smoothstep(.0,.265,abs(wound));
    if(edge>.001){
      float shard=scratch(ink*7.5+turbulence*.22);
      float sharp=1.-smoothstep(.001,.019,shard);
      fissure=sharp*edge*life*(.4+.6*grain);
      mask=max(mask,fissure);
      uv+=normal*(.019*edge+lip*.051+.021*fissure);
      fieldUV-=normal*(.013+.029*edge);
    }
    heat=lip*life;
    filament=exp(-abs(wound+.009)*220.)*life;
  }
  vec3 outside=vec3(0.);
  if(portal<.999||peel>.001){
    if(exterior<.999)outside=texture2D(starscape,uv).rgb;
    if(diskSize>.0002){
      vec2 p=(uv-diskCentre)*axis/max(.0001,diskSize);
      float k=max(exterior,1.-smoothstep(3.38,5.45,length(p)));
      if(k>.001){
         vec3 bh=hole(p,uv,diskCentre,diskSize,axis,1.-exterior);
         outside=mix(outside,bh,k);
      }
    }
  }
  if(tunnel>.001){
    float spin=angle/TAU_B+.062*cos(5.*rho+epoch)+epoch*.026;
    float phase=log(rho+.035)*.335-epoch*1.12;
    float strand=cloud(vec2(spin*12.,phase*.22));
    float thread=texture2D(gas,vec2(spin,phase*.031)).a;
    float fleck=smoothstep(.54,.91,strand)*smoothstep(.43,.72,cloud(vec2(spin*8.,phase*2.)));
    float blaze=(.042+.30*fleck+.26*thread*thread*strand)*(1.-exp(-rho*11.));
    vec3 plasma=mix(vec3(1.,.54,.32),vec3(.65,.86,1.),sweep);
    outside+=plasma*tunnel*blaze;
    outside+=plasma*tunnel*.65*exp(-abs(rho-.29)*19.);
    outside+=vec3(.49,.61,.75)*tunnel*exp(-rho*6.);
  }
  vec3 grid=texture2D(structure,clamp(fieldUV,.001,.999)).rgb;
  if(peel>.005||tunnel>.01){
     vec2 shift=(.006*heat*normal+.01*q*tunnel)/axis;
     grid.r=texture2D(structure,fieldUV+shift).r;
     grid.b=texture2D(structure,fieldUV-shift).b;
  }
  // An optical fold at the antipode. Equal and opposite radial
  // projections return progressively smaller images of the same sky.
  if(horizon>.001){
    float scale=min(1.,ratio*1.14);
    vec2 n=q/scale;
    float d=max(.001,length(n));
    float rim=.317+.044*(1.-horizon);
    float distanceToRim=d-rim;
    float side=smoothstep(-.015,.051,distanceToRim);
    vec2 radial=n/d;
    float shadow=exp(-27.*abs(distanceToRim));
    vec2 inward=.5+n*(1.+.52*shadow)*scale/axis;
    float turn=log(1.+abs(distanceToRim)*7.)*.37;
    mat2 sw=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
    vec2 outward=.5-sw*radial*scale*rim*rim/(axis*d);
    vec3 mirrored=texture2D(structure,outward).rgb;
    float a=angle/TAU_B;
    vec2 arcAxis=vec2(fract(a+.5),log(1.+abs(distanceToRim)*81.));
    float strands=cloud(vec2(arcAxis.x*8.+.014*epoch,arcAxis.y*.23-.017*epoch));
    vec3 light=vec3(.83,.91,1.)*strands;
    vec3 folded=mix(texture2D(structure,inward).rgb,mirrored*.86,side);
    folded*=1.-.52*shadow;
    folded+=light*(.32*shadow+.5*exp(-420.*abs(distanceToRim))+.21*exp(-530.*abs(distanceToRim-.011)));
    grid=mix(grid,folded,horizon);
  }
  float edgeMask=smoothstep(.013,.283,dot(c,c));
  float hint=veilLevel*(.032+.32*edgeMask+.40*signalLight);
  if(diskSize>.001)hint*=smoothstep(.9,2.9,r/diskSize);
  outside+=grid*hint;
  float inside=smoothstep(-.23,.17,sweep*1.57-.204-rho*.85);
  inside=max(inside,smoothstep(.72,1.,sweep));
  vec3 composite=mix(outside,grid,inside);
  if(peel>.001){
     vec3 other=inside>.5?outside:grid;
     composite=mix(composite,other,mask);
     composite+=vec3(.36,.59,.75)*heat*.32+vec3(.89,.95,.99)*filament*.74;
     composite+=fissure*vec3(.85,.94,1.);
  }
  composite+=signalLight*(vec3(.04,.063,.081)+grid*.85);
  composite+=tunnel*(1.-inside*.71)*vec3(.18,.24,.28)*exp(-rho*6.);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  composite+=max(exterior,inside)*(.022*(grain-.5));
  gl_FragColor=vec4(max(vec3(0.),composite),1.);
}
`,lt=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),ut=e=>(e=lt(e),e*e*(3-2*e)),dt=e=>({value:e}),ft=e=>e===`singularity`||e===`matrix`,pt={fall:5.9,escape:3.8,return:3.1,approach:2.9};function mt(e,t,i){let a=e.domElement,o=xe(a),s=new c(st(),512,512,I);s.magFilter=x,s.minFilter=S,s.generateMipmaps=!0,s.wrapS=s.wrapT=z,s.needsUpdate=!0;let l=at(t),u=new n,f=new c(new Uint8Array([0,0,0,255]),1,1,I);f.needsUpdate=!0,u.setAttribute(`position`,new d([-1,-1,0,3,-1,0,-1,3,0],3));let p={...o.uniforms,gas:dt(s),starscape:dt(f),structure:dt(f),horizon:dt(0),echo:dt(-10),epoch:dt(0),turns:dt(0),latitude:dt(.16),spinAngle:dt(-.16),ratio:dt(1),diskCentre:dt(new H),diskSize:dt(.25),hand:dt(new H(.5,.5)),portal:dt(0),folding:dt(0),exterior:dt(1),peel:dt(0),veilLevel:dt(1)},m=new V({uniforms:p,vertexShader:`varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:ct,depthWrite:!1,depthTest:!1,blending:0}),h=new T(u,m),g=new r;h.frustumCulled=!1;let _,v,y=``,b=``,C=0,w=0,E=0,D=!1,O=``,k=0,A=!1,j=!1,M=0,N=0,P=0,F=0,L=0,ee=.5,R=.5,B=0,te=0,ne=0,re=0,ie=0,ae=0,oe=0,U=0,W=0,G=0,ce=0,K=!0,le=!1,ue=-1,de=0,fe=!1,pe=!1,q=-1,me=1,he=!1,ge=()=>t.reduced||t.fx===`off`,_e=()=>ge()||t.fast,J=-100,ve=()=>{A=!1,j=!1,M=0};function Y(e){let[t,n=``]=e.split(`/`),r=y;y=t,b=n,(r!==t||y===`singularity`)&&(B=te=ne=re=0,N=P=0),ve(),D=ge(),q=-1,he=ft(y),C=0,k=0,ue=-1,K=!D,le=!1,U=0,(b===`edge`||r!==`matrix`)&&(W=G=ce=0),b===`galaxy`&&(U=.89),O=_e()?``:r===`singularity`&&y===`matrix`?`fall`:r===`matrix`&&y===`singularity`?`return`:r===`singularity`&&y===`system`?`escape`:r===`system`&&y===`singularity`?`approach`:``,D&&(ae=+(b===`matter`),oe=U),O&&i.warp?.(pt[O],!1),i.liminal?.({mode:y,section:b,journey:O,progress:k,peel:0,travel:0,done:!1,running:K,focus:oe,signal:-1})}function X(){O&&(i.endWarp?.(),i.arrive?.()),O=``,k=1,C=Math.max(8,C)}function ye(e,t,n){e&&Number.isFinite(t)&&(ee=.5+.5*t,R=.5+.5*n,M<.015&&p.hand.value.set(ee,R)),A=e}function be(e,t){ie=Math.max(ie,Math.min(1,Math.hypot(e-N,t-P)*8)),N=e,P=t,A&&(ee=.5+.5*e,R=.5+.5*t)}function Z(e,t){A||(y===`singularity`&&(te+=e*.0046,B=lt(B-t*.0023,-.123,.43)),y===`matrix`&&(b===`edge`?(G=lt(G-e/Math.max(250,innerWidth*.7)),K=!1,le=!1):te-=e*46e-5,b===`galaxy`&&(U=lt(U-t*.002)),re=lt(re+t*.005,-1.2,1.2)))}function Se(e){b===`edge`?(G=lt(e),K=!1,le=!1):b===`galaxy`?U=lt(e):y===`singularity`&&(U=lt(e,-.35,.94))}function Ce(e){b===`edge`?Se(G+e*47e-5):y===`singularity`||b===`galaxy`?Se(U-e*75e-5):te+=e*67e-6}function we(e){e===`pin`&&(j=!j,ee=.5,R=.5,p.hand.value.set(.5,.5)),e===`play`&&(le||G>=.999?(G=W=0,le=!1,K=!0):K=!K,D&&K&&Se(1)),e===`leave`&&(j=!1,A=!1),e===`skip`&&X(),e===`ask`&&q>=0&&(J=w,i.transmission?.(q))}function Te(e,n,{target:r,hit:a,motion:o,scaled:s,background:c,special:l}){D=ge(),_e()&&O&&X();let u=Math.min(.063,e),d=(e,t,n)=>D?t:e+(t-e)*-Math.expm1(-n*u);C+=u,w+=u,O&&(k=lt(C/pt[O]),k>=1&&(O=``,C=Math.max(4.21,C),i.arrive?.(),i.endWarp?.()));let f=ut(k),m=O?Math.sin(k*Math.PI):0,h=+(y===`matrix`),g=+!!he,_=0;O===`fall`?(h=ut((k-.46)/.45),_=ut(k/.68)*4.1):O===`return`?(h=1-ut(k/.71),_=(1-ut((k-.13)/.87))*3.3):O===`approach`?g=f:O===`escape`&&(g=1-f);let v=(A||j)&&!O;M=d(M,+v,v?3.4:5.8),M<8e-4&&(M=0),p.hand.value.x=d(p.hand.value.x,ee,19),p.hand.value.y=d(p.hand.value.y,R,19),ie*=Math.exp(-u*6),F=d(F,N,4.4),L=d(L,P,4.4),ne=d(ne,te,5.3),ae=d(ae,+(b===`matter`),2.4);let x=O===`fall`?ut((k-.66)/.34):1;oe=d(oe,b===`galaxy`?U*x:0,1.65),b===`edge`?(K&&!D&&!O&&(G=Math.min(1,G+u/14),G>=1&&(K=!1)),W=d(W,G,6.2),G>=1&&W>.996&&(W=1,le=!0)):W=d(W,y===`matrix`?ne:0,3.7),ce=d(ce,y===`singularity`?U:0,4.1);let S=n<.82,T=lt(n,.32,1),I=S?.776:.747,z=S?.789:.783,V=y===`system`&&!l&&!c,re=Math.hypot((.5+N*.5-I)*n,.5+.5*P-z);de=d(de,V&&re<.13?1:0,5);let H=(S?.046:.056)*T*(1+.34*de),se=(.244+.02*ie*.055)*Math.min(1,n*1.16),ue=y===`singularity`&&!O&&!_e()?1-ut(C/4.2):0,ve=se*(1+_+.87*ue+ce*.66),Y=(S?.51:.567)+.019*F,ye=(S?.57:.543)+L*.018;p.diskCentre.value.set(I+(Y-I)*g,z+(ye-z)*g),p.diskSize.value=V||O||he?H+(ve-H)*g:0,p.exterior.value=ut(g),p.portal.value=h,p.peel.value=M,p.folding.value=O===`fall`||O===`return`?m*m:0,me=O===`fall`?1-1.87*ut(k/.62):1-.65*M,E+=u*me,p.horizon.value=y===`matrix`&&b===`edge`?Math.sin(Math.PI*W)**2:0,p.epoch.value=w,p.turns.value=E,p.ratio.value=n,p.spinAngle.value=-.123+.066*F+.037*Math.sin(w*.138)+.076*ue+ne*+(y===`singularity`)+m*m*.48,p.latitude.value=lt(.154+B+.074*L+.026*Math.sin(w*.19)+ue*.085,.047,.71),p.veilLevel.value=D||c?0:1,pe=s<.85||t.quality===`balanced`||t.quality===`performance`||t.fx===`low`||innerWidth<650,fe=he||!!O||M>.001||V||!D&&!c;let be=lt(g*(1-h)*(.62+.24*ce)+.06*de+m*.64),Z=O?-1:y===`singularity`?0:y===`matrix`?b===`edge`?2:1:M>.54?0:-1;return Z!==q&&(q=Z,q>=0&&(J=w,i.transmission?.(q))),p.echo.value=D?-10:w-J,i.spatial?.({world:r,hover:a,x:F,y:L,speed:Math.min(1,ie+o+m*.57),gravity:be,peel:M,depth:h,rate:lt(me),quiet:D}),i.liminal?.({mode:y,section:b,journey:O,progress:k,peel:M,pin:j,travel:W,done:le,running:K,focus:oe,signal:q}),he}function Ee(e,t,n,r){return e?((e.width!==t||e.height!==n)&&e.setSize(t,n),e):new se(t,n,{depthBuffer:r})}function De(){return fe?(_=Ee(_,a.width,a.height,!1),_):null}function Oe(){let t=a.width,n=a.height,r=y===`matrix`||M>.001||!!O;if(r||w-ue>.042||ue<0){let i=Math.min(1,Math.sqrt((r?pe?73e4:194e4:37e4)/(t*n)));v=Ee(v,Math.max(2,Math.round(t*i)),Math.max(2,Math.round(n*i)),!0),l.update({time:w,dt:Math.max(0,w-ue),aspect:p.ratio.value,px:F,py:L+re,peel:M,depth:p.portal.value,dark:ae,travel:W,focus:oe,low:pe||!r}),e.setRenderTarget(v),e.render(l.scene,l.camera),ue=w}o.update(),p.starscape.value=he&&O!==`approach`?f:_?.texture||f,p.structure.value=v.texture,e.setRenderTarget(null),e.render(h,g)}return{view:Y,update:Te,begin:De,draw:Oe,drag:Z,point:be,setPeel:ye,skip:X,act:we,wheel:Ce,seek:Se,get exclusive(){return he},get active(){return fe},get moving(){return!!O},get open(){return j||A},get pinned(){return j},reset:ve,dispose(){o.dispose(),v?.dispose(),_?.dispose(),l.dispose(),m.dispose(),u.dispose(),s.dispose(),f.dispose()}}}var ht=`
uniform vec4 bridge;
uniform vec3 fromTint,toTint;
uniform float foldSeed;
float hotLine(float x,float spread){return spread/(spread+x*x);}
vec3 foldLight(inout vec2 uv,inout vec2 fringe,vec2 aperture,vec2 scale,out float shadow){
   float t=bridge.y,m=bridge.x;
   vec2 ax=bridge.zw,up=vec2(-ax.y,ax.x);
   vec2 p=vec2(dot(aperture,ax),dot(aperture,up));
   p.y-=.037*sin(t*6.283185);
   float r=length(p),a=atan(p.y,p.x+.00001);
   float rad=(.068+.062*min(1.,scale.x))*(.24+.76*m);
   float s=r/rad;
   vec2 normal=p/max(r,.0001);
   float twist=m*.48*exp(-s*.92);
   float y=sin(twist),x=cos(twist);
   vec2 pulled=mat2(x,y,-y,x)*p-normal*m*rad*1.04/(.28+s);
   vec2 offset=pulled-p;
   uv+=(ax*offset.x+up*offset.y)/scale;
   float limb=abs(s-1.);
   float beam=hotLine(limb,.002);
   float flare=pow(max(0.,cos(a-.7+7.4*t)),8.)+.71*pow(max(0.,sin(a+5.5*t)),12.);
   fringe+=m*(ax*normal.x+up*normal.y)*(.0019*beam+.00038)/(scale*(.3+s));
   float l=abs(p.x);
   // Faint bridge across the pupil and split images of the disk above it.
   float phase=foldSeed-t*12.;
   float u=dot(p,p)+.0006;
   float caustic=p.y*(1.-rad*rad/u);
   float bend=.21*sin(t*6.283185)+.05;
   float bias=rad*bend*(1.+.28*sin(3.*a+phase));
   float q=abs(caustic-bias);
   float strands=sin(164.*q+phase+sin(8.*p.x+phase*.32)*1.32);
   float grain=.56+.22*strands+.14*sin(391.*q+phase*2.3)+.083*cos(q*1164.+phase*4.32);
   float veil=exp(-q*29.)*(.21+.79*grain)*smoothstep(.6,1.,s);
   float light=exp(-q*235.)*.65+hotLine(q,.000003)*.65+veil*.66;
   float plane=p.y-.013*sin(p.x*7.+t*4.3)*(.24+abs(p.x));
   float hairs=hotLine(plane,.0000012)+hotLine(plane+.006,.0000014)*.33;
   float streak=hairs+.17*exp(-70.*abs(plane))+.074*exp(-22.*abs(plane));
   float weight=exp(-l*(1.96+.66*(1.-m)));
   float hot=.36+.84*flare;
   float grid=sin(a*6.+phase*1.5+limb*32.);
   float sheet=beam*(.24+.73*hot)+exp(-limb*4.8)*(.092+.16*grain+.064*grid)*hot;
   vec3 front=mix(vec3(.78,.91,1.),fromTint,.61);
   vec3 tail=mix(vec3(.86,.95,.88),toTint,.73);
   vec3 glint=mix(front,tail,smoothstep(-.21,.21,p.x+.075*cos(a+phase)));
   vec3 c=glint*(sheet*.92+weight*light*.88*smoothstep(.55,.95,s));
   c+=mix(glint,vec3(1.,.974,.88),.4)*streak*weight*(.71+.19*grain);
   c+=vec3(.74,.93,1.)*(beam*flare*1.04+hotLine(limb-.094,.00024)*.22*hot);
   c+=vec3(.87,.56,.29)*hotLine(limb-.048,.00022)*hot*.33;
   shadow=m*(1.-smoothstep(.82,1.085,s));
   return c*m;
}
`;function gt(e,t,n){let r=xe(e.domElement),i=e.extensions.has(`EXT_color_buffer_float`),a=new te,s=new A(-1,1,1,-1,0,1),c=new T(new N(2,2));c.frustumCulled=!1,a.add(c);let l=(e,t)=>new V({vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;
`+e,uniforms:t,depthTest:!1,depthWrite:!1}),u=e=>({value:e}),d=u(new H),f=u(null),m=u(0),h=l(`
   uniform sampler2D image; uniform vec2 px;uniform float first;
   vec3 readLight(vec2 p){
     vec3 c=max(texture2D(image,p).rgb,0.);
     float y=max(c.r,max(c.g,c.b));
     return c*mix(1.,smoothstep(.23,.93,y),first);
   }
   void main(){
     vec2 d=px*.85; vec3 c=readLight(v)*.28;
     c+=.18*(readLight(v+d)+readLight(v-d)+readLight(v+vec2(-d.x,d.y))+readLight(v+vec2(d.x,-d.y)));
     gl_FragColor=vec4(min(c,vec3(5.)),1.);
   }`,{image:f,px:d,first:m}),g=u(null),_=u(1),v=u(1),y=u(new U(0,0,-99)),b=u(null),x=u(0),S=u(1),C=u(0),w=u(0),E=u(1080),D=u(new W(0,0,1,0)),O=u(new o),k=u(new o),j=u(0),M=Array.from({length:4},()=>u(null)),P=l(ye+ht+`
   uniform sampler2D frame,l0,l1,l2,l3,previous;
   uniform float reveal,aspect;uniform vec3 impact;
   uniform float age,amount,speed,opening,h;
   void main(){
     vec2 d=v-.5;
     float rr=dot(d,d);
     vec2 scale=vec2(aspect,1.);
     vec2 centre=d*scale;
     float dist=length(centre);
     float pull=speed*speed;
     float theta=.145*pull*exp(-dist*1.95);
     vec2 lensed=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*centre;
     lensed*=1.-.15*pull*dist/(.26+dist);
     vec2 offset=(lensed-centre)/scale;
     vec2 fringe=d*(rr*.0038+.0036*speed+.00034);
     vec2 q0=v+offset;
     vec2 struck=v-impact.xy;
     float len=length(struck*scale);
     float dt=age-impact.z;
     float front=.232*(1.-exp(-dt*4.8));
     float pulse=exp(-abs(len-front)*64.)*exp(-5.8*dt)*smoothstep(.0,.034,dt);
     vec2 impulse=struck/(len+.003)*pulse;
     q0+=impulse*.008;
     fringe+=impulse*.0014;
     fringe+=d*min(.007,.008*pull*dist);

     vec2 delta=vec2(0.);
     waterBend(v,delta,fringe);
     q0+=delta;
     float obscure=0.;vec3 refracted=vec3(0.);
     if(bridge.x>.0001)refracted=foldLight(q0,fringe,centre,scale,obscure);
     vec3 centreLight=texture2D(frame,q0).rgb;
     vec3 dispersed=vec3(texture2D(frame,q0+fringe).r,centreLight.g,texture2D(frame,q0-fringe).b);
     // Preserve a white core in fine glints. Very bright particles should
     // not break into independent red and green pixels during a gesture.
     vec3 c=mix(centreLight,dispersed,.55+.30*smoothstep(.17,.42,rr));
     c+=pulse*vec3(.018,.024,.026);
     if(speed>.065){
        vec2 travel=d*(.068*pull)*smoothstep(.0,.73,dist);
        vec3 smear=vec3(0.);
        for(int i=1;i<=5;i++)smear+=texture2D(frame,q0-travel*float(i)*.2).rgb*.2;
        c=mix(c,smear,min(.53,.58*pull));
     }
     vec3 a=texture2D(l0,q0).rgb*.16+texture2D(l1,q0).rgb*.28+texture2D(l2,q0).rgb*.45+texture2D(l3,q0).rgb*.78;
     vec3 streak=vec3(0.);
     for(int i=-1;i<=1;i++){
       float t=float(i);
       streak+=texture2D(l1,v+vec2(t*.024,0.)).rgb/(1.+abs(t));
     }
     c+=(a+streak*vec3(.026,.04,.055))*amount;
     if(bridge.x>.0001)c=c*(1.-.984*obscure)+refracted;
     // Keep black detail and let only the strongest highlights roll off.
     c=max(vec3(0.),c);
     vec3 toe=min(c,.68);
     c=toe+.32*(1.-exp(-max(c-.68,0.)*3.125));
     float y=dot(c,vec3(.23,.66,.11));
     c=mix(vec3(y),c,.855-.017*opening);
     c*=mix(vec3(.86,.99,1.08),vec3(1.03,1.,.98),smoothstep(.06,.6,y));
     c*=1.-(.44-.18*opening)*smoothstep(.10,.49,rr);
     float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
     c+=(grain-.5)*(.017+.004*opening)*min(1.,h/650.);
     if(reveal<1.){
       float s=reveal;
       float w=smoothstep(.02,.96,s);
       float ring=smoothstep(-.25,.32,w*1.83-.28-length(d)*1.23);
       // Pull the outgoing view into the tunnel before the new scene opens.
       ring=max(ring,smoothstep(.22,.5,s));
       vec2 q=.5+(q0-.5)*(1.-.69*smoothstep(.04,.53,s));
       vec3 old=texture2D(previous,q).rgb;
       c=mix(old,c,ring);
       c+=vec3(.025,.072,.091)*sin(3.14159*ring);
     }
     gl_FragColor=vec4(c,1.);
   }`,{...r.uniforms,bridge:D,fromTint:O,toTint:k,foldSeed:j,impact:y,aspect:v,previous:g,reveal:_,frame:b,l0:M[0],l1:M[1],l2:M[2],l3:M[3],age:x,amount:S,speed:C,opening:w,h:E}),F=null,I=null,L=[],ee=``;function R(){F&&(I||=new se(F.width,F.height,{depthBuffer:!1}),g.value=null,_.value=1,c.material=P,e.setRenderTarget(I),e.render(a,s),e.setRenderTarget(null),g.value=I.texture)}let z=new H;function B(){F?.dispose(),F=null,I?.dispose(),I=null,g.value=null,L.forEach(e=>e.dispose()),L=[],ee=``}function ne(){e.getDrawingBufferSize(z);let n=z.x,r=z.y,a=t.quality===`cinematic`||t.quality===`high`?2:0,o=[n,r,a].join(`/`);if(o===ee)return;B(),ee=o;let s=i?p:oe;F=new se(n,r,{depthBuffer:!0,type:s,samples:a}),E.value=r,L=[3,6,12,24].map((e,t)=>{let i=new se(Math.max(2,Math.ceil(n/e)),Math.max(2,Math.ceil(r/e)),{depthBuffer:!1,type:s});return M[t].value=i.texture,i}),b.value=F.texture}return{hold:R,strike(e,t,n){y.value.set(.5+e*.5,.5+t*.5,n)},draw(i,o,l,u,p,y,b,T,E){r.update(Math.max(p,E?.bend.value||0)),D.value.x=0,E&&(D.value.set(E.bend.value,E.epoch.value,E.foldAxis.value.x,E.foldAxis.value.y),O.value.copy(E.outgoing.value),k.value.copy(E.incoming.value),j.value=E.seedAngle.value);let A=n.begin();if(t.fx===`off`||t.quality===`performance`){F&&B(),e.setRenderTarget(A),b?b(o):e.render(i,o),A&&n.draw();return}ne(),e.setRenderTarget(F),b?b(o):e.render(i,o);let M=F;if(c.material=h,T){let t=L[0];d.value.set(1/F.width,1/F.height),f.value=F.texture,m.value=0,e.setRenderTarget(t),e.render(a,s),T.plate.value=t.texture,T.size.value.set(F.width,F.height),T.hasPlate.value=1;let n=o.layers.mask,r=e.autoClear;try{o.layers.set(6),e.autoClear=!1,e.setRenderTarget(F),e.render(i,o)}finally{o.layers.mask=n,e.autoClear=r,T.plate.value=null}}for(let t of L)d.value.set(1/M.width,1/M.height),f.value=M.texture,m.value=+(M===F),e.setRenderTarget(t),e.render(a,s),M=t;x.value=l,v.value=o.aspect,_.value=g.value?y:1,w.value=+!!u,C.value=p,S.value=(u?.535:.385)*(t.fx===`low`?.48:t.fx===`high`?1.24:1),c.material=P,e.setRenderTarget(A),e.render(a,s),A&&n.draw(),r.present(e)},dispose(){r.dispose(),B(),c.geometry.dispose(),h.dispose(),P.dispose()}}}var _t=`
 uniform vec3 pulseOrigin, pulseTint;
 uniform vec4 pulseState;
 float seamHash(vec3 p){
    p=fract(p*.1031);
    p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
 }
 vec4 openCrust(vec4 pigment,vec3 point){
   float energy=pulseState.x;
   if(energy<=.001)return pigment;
   float age=pulseState.y;
   float depth=pulseState.z;
   float span=pulseState.w;
   float r=length(point-pulseOrigin);
   if(r>1.65)return pigment;
   float aperture=.286*depth;
   float width=max(.0028,fwidth(r));
   float ridge=r-aperture;
   // The visible edge is a bed of mineral grains. Feather its subpixel
   // detail on the map, where the entire planet may be under 20 pixels.
   float grit=seamHash(floor(point*166.+.81*sin(point.yzx*221.)));
   float chip=(grit-.5)*.035*depth*(1.-smoothstep(.008,.045,width));
   chip+=.0045*sin(point.x*117.+point.z*58.)*cos(point.y*93.-point.x*22.)*depth;
   if(ridge+chip<-.003)discard;
   float radius=(1.-exp(-age*1.87))*1.59;
   float wav=abs(r-radius);
   float ripple=exp(-wav/(.024+width))*exp(-age*1.16);
   float echo=exp(-abs(r-radius*.68)/(.017+width))*exp(-age*1.42);
   float molten=exp(-max(.0,ridge+chip)/(.009+width))*depth;
   float penumbra=exp(-max(.0,ridge)*10.)*depth;
   float meshFade=1.-smoothstep(.02,.29,ridge);
   float fleck=grit*grit*meshFade;
   pigment.rgb*=1.-energy*(.52*penumbra+.23*fleck);
   pigment.rgb+=energy*pulseTint*(ripple*.43+echo*.16+molten*(.72+.48*grit)+fleck*.116*span);
   return pigment;
 }
`,vt=`
 uniform vec3 pulseOrigin;
 uniform vec4 pulseState;
 float surfaceWave(vec3 point){
    if(pulseState.x<=.001)return 0.;
    float distanceFromHand=length(point-pulseOrigin);
    float front=1.59*(1.-exp(-pulseState.y*1.87));
    float a=distanceFromHand-front;
    return pulseState.x*(.025*exp(-a*a*98.)*exp(-pulseState.y*1.5)
      +.011*exp(-abs(distanceFromHand-.286*pulseState.z)*14.)*pulseState.z);
 }
`;function yt(e,t){let n={pulseState:{value:new W},pulseOrigin:{value:new U(0,0,1)},pulseTint:{value:new U}};Object.assign(e.uniforms,n);let r=e.vertexShader;e.vertexShader=vt+(t?r.replace(`vec4(position,1.)`,`vec4(position*(1.+surfaceWave(normal)),1.)`):r.replace(`p.y*=flatten;`,`p*=1.+surfaceWave(normal); p.y*=flatten;`));let i=e.fragmentShader,a=i.lastIndexOf(`}`);return e.fragmentShader=_t+i.slice(0,a)+`
 gl_FragColor=openCrust(gl_FragColor,normalize(`+(t?`pos`:`surf`)+`));
}`,n}var bt=`
 varying vec3 point;
 void main(){
   point=position;
   vec4 p=modelViewMatrix*vec4(position*.954,1.);
   gl_Position=projectionMatrix*p;
 }
`,xt=`
 uniform vec3 centre,basisX,basisY,accent,metal;
 uniform float age,openDepth;
 varying vec3 point;
 float etched(float x,float px){return 1.-smoothstep(.0,px,abs(x));}
 void main(){
   vec3 sphere=normalize(point);
   vec2 p=vec2(dot(sphere,basisX),dot(sphere,basisY));
   float r=length(p);
   float u=r/(.286*max(.05,openDepth));
   float phi=atan(p.y,p.x);
   float w=max(fwidth(u),.005);
   // Curved leaves sweep across each other. The inner vanes turn
   // independently of the ceramic rim and its finely pitched grooves.
   float rotor=phi-age*.24+.88*u;
   float teeth=fract(rotor*2.22817);
   float vane=smoothstep(.09,.31,teeth)*(1.-smoothstep(.7,1.,teeth));
   float side=.5+.5*sin(phi*2.-age*.35);
   float detail=1.-smoothstep(.016,.078,w);
   float highlight=pow(.5+.5*cos(phi*3.+age*.53-u*1.45),5.);
   float glint=etched(teeth-.12,w*2.)*detail;
   float annulus=smoothstep(.36,.51,u)*(1.-smoothstep(.78,.98,u));
   float rings=etched(u-.78,w*1.15)+etched(u-.855,w*1.27)+.64*etched(u-.418,w*1.98);
   float rib=pow(max(.0,cos(phi*52.+age*.5-u*8.)),3.)*detail;
   float wire=pow(max(.0,cos(phi*6.-age*.42+8.*u)),12.);
   float circuitry=wire*annulus*(.21+.72*vane);
   float halo=exp(-16.*abs(u-.35));
   vec3 dark=vec3(.002,.007,.013);
   vec3 colour=dark+metal*(.034+.17*side+.21*highlight)*(.33+.94*vane)*annulus;
   colour+=metal*(.26*glint+rib*.082)*annulus;
   colour+=accent*(rings*(.20+.51*highlight)+circuitry*.34+halo*.14+.081*exp(-u*u*5.));
   float waveguide=(.22+.53*side)*etched(u-.91,w*1.8);
   float crown=.5+.5*cos(11.*phi+1.1*age);
   colour+=accent*(waveguide+pow(crown,6.)*etched(u-.89,.028)*.33);
   float edge=1.-smoothstep(.79,1.18,u);
   gl_FragColor=vec4(mix(dark,colour,edge),1.);
 }
`,St=`
 attribute vec4 seed;
 uniform sampler2D chart;
 uniform float amount,age,openDepth,speed,overview,ring,hasMap,detail,symbol,phase,style,zoom,chartLift;
 uniform vec3 centre,basisX,basisY,accent,metal;
 varying vec3 colour;
 varying vec2 axis;
 varying float brightness,stretch,facet;
 const float tau=6.28318530718;
 vec2 figure(float i,float t){
   float a=tau*t;
   if(symbol<.5){
     // Eight beat positions with one rest. The Sun rises melodically,
     // Jupiter forms counter-rotating phrases and Saturn keeps its gap.
     float col=floor(i*8.);
     if(style==5.&&col==4.)col=3.;
     float amp=style==11.?.19+.74*col/7.:.17+.56*pow(.5+.5*sin(col*2.167+phase),2.);
     if(style==4.)return vec2((i-.5)*1.55,.29*sin(i*tau*1.9+phase)*(t<.5?-1.:1.));
     return vec2((col-3.5)*.183,(t-.5)*amp*1.52);
   }else if(symbol<1.5){
     // A camera aperture with six interleaved blades.
     float k=floor(i*6.)*tau/6.;
     vec2 d=vec2(cos(k),sin(k));
     return (.55-.31*t)*d+(t-.25)*.68*vec2(-d.y,d.x);
   }else if(symbol<2.5){
     float off=floor(i*3.)*tau/3.+1.5708;
     return vec2(cos(a),sin(a))*.36+vec2(cos(off),sin(off))*.294;
   }else if(symbol<3.5){
     // An unbroken, doubled strand for a change of perspective.
     return vec2(.736*cos(a),.435*sin(2.*a));
   }
   float k=floor(i*4.)*tau*.25;
   vec2 v=vec2(cos(k),sin(k));
   float side=fract(4.*i)>.5?1.:-1.;
   return mix(v*.818,v*.182+vec2(-v.y,v.x)*.182*side,t);
 }
 void main(){
   float t=seed.x,spin=seed.y,heat=seed.z,depth=seed.w;
   float rare=pow(heat,9.);
   float k=position.z;
   float a=t*tau;
   float working=smoothstep(.08,.59,amount);
   float glyph=smoothstep(.84,1.,openDepth)*smoothstep(1.38,2.48,age);
   float reach=mix(.67,1.46,overview)*mix(1.,.74,ring);
   float iris=smoothstep(.02,.97,depth);
   float breath=.5+.5*sin(age*.97+spin*tau);
   float time=age*(.57+.26*speed);
   float drag=sin(a*3.+time*.31+depth*3.22);
   float radius=.072+(.178+.153*spin)*iris+.12*rare;
   float turn=a+.44*sin(a*3.+.84*depth+time*.72)+.15*drag;
   float shear=(.33+.56*spin)*age*.53;
   float scatter=.5+.5*cos(spin*12.+a*4.-time*1.76);
   float plume=working*(.24+.82*scatter)*(.14+.91*depth*depth)*(.48+breath*.55);
   plume+=.24*working*(.6+.4*drag)*exp(-pow(abs(age-.59)*1.48,2.));
   // A separate material flow for each world. Topology and seed identity
   // are constant through the opening and collapse of the aperture.
   float plumeAngle=turn+.91*plume+shear;
   float height=.03+plume*.48;
   float lateral=plume;
   if(style==11.){
     // Photospheric loops fall back onto the sphere in pairs.
     float loop=sin(depth*3.14159);
     plumeAngle=a*.08+floor(t*6.)*1.0472+.63*depth+.14*sin(time+spin*8.);
     lateral=(.24+.56*depth)*working;height=.68*loop*(.33+.67*spin)*working;
   }else if(style==3.){
     plumeAngle=turn-.42*depth+time*.37;
     height*=.54;lateral*=1.17;
   }else if(style==4.||style==7.){
     plumeAngle=turn+(style==4.?1.:-1.)*(shear+plume*2.05);
     height*=.45; lateral*=1.15;
   }else if(style==5.||style==9.||style==6.){
     plumeAngle=turn+.44*plume+.72*shear;
     height*=.75;
   }else if(style==8.){height*=1.45;lateral*=.58;}
   vec2 base=vec2(cos(turn),sin(turn))*radius;
   vec2 radial=vec2(cos(plumeAngle),sin(plumeAngle));
   vec2 uv=base+reach*lateral*radial;
   if(style==3.||style==10.)uv.x+=plume*.23;
   if(style==5.)uv.y*=mix(.99,.59,working);
   if(style==4.)uv.y*=.69;
   vec3 p;
   vec3 anchor=normalize(centre+basisX*base.x+basisY*base.y);
   if(ring>.5){
     p=centre+basisX*uv.x+basisY*uv.y;
     p.y+=(.12+.25*spin)*plume*(heat<.5?-1.:1.);
   }else{
     vec3 outward=normalize(centre+basisX*uv.x+basisY*uv.y);
     p=outward*(1.004+height*amount*(1.+.88*overview));
   }
   // A few grains condense into a mission-specific sign above the
   // physical inner iris. Keep drifting dust outside its silhouette.
   float bound=step(.78,k)*glyph;
   float sz=overview>.5?.83:.243;
   vec2 emblem=figure(t,depth)*sz+(position.xy-.5)*sz*.035;
   vec3 mark=centre*(1.009+.009*spin)+basisX*emblem.x+basisY*emblem.y;
   if(overview>.5){
     // At map scale, let the same material drift in the tangent plane.
     // Even the smallest moon can throw a few grains beyond its limb.
     float throwAngle=turn+plume*1.7+.68*shear;
     float arc=working*(.44+1.55*plume+.23*rare)*chartLift;
     p+=arc*(cos(throwAngle)*basisX+sin(throwAngle)*basisY);
   }
   p=mix(p,mark,bound*(1.-ring));
   vec2 tc=vec2(atan(-anchor.z,anchor.x)/tau+.5,asin(clamp(anchor.y,-1.,1.))/3.1415927+.5);
   vec3 pigment=texture2D(chart,tc).rgb;
   pigment=mix(metal,pigment,hasMap);
   vec3 dust=mix(mix(pigment,accent,.69),metal,heat*heat*.66);
   colour=mix(dust,mix(metal,accent,.26),bound);
   if(symbol==2.)colour=mix(colour,t<.333?vec3(.98,.68,.38):t<.667?vec3(.4,.9,.93):vec3(.7,.57,.93),.71*bound);
   float focus=.51+.49*cos(phase+spin+depth*3.+age*(.73+.17*t));
   float size=1.39+rare*1.85+.81*position.x;
   float energy=(.122+.54*rare+.185*depth)*(.49+.51*focus);
   facet=0.;
   if(style==5.||style==6.||style==9.||style==0.){
     facet=smoothstep(.76,1.,heat);
     size+=facet*(style==5.?2.45:1.8);
     energy*=.39+.19*breath+.33*facet*focus;
   }
   if(style==1.||style==10.){size+=1.51;energy*=.44;}
   if(style==11.||style==8.){size*=1.27;energy*=2.15;}
   float outline=1.-smoothstep(.25,.62,length(uv));
   energy*=1.-.71*glyph*outline;
   brightness=mix(energy,.171+heat*.262,bound*(1.-ring))*amount*detail;
   brightness*=mix(1.,.65,step(.1,facet)*bound);
   brightness*=mix(1.,.56,overview);
   if(overview>.5)size*=.91;
   if(overview>.5&&position.x>.37)brightness=0.;
   vec4 eye=modelViewMatrix*vec4(p,1.);
   vec4 projected=projectionMatrix*eye;
   gl_Position=projected;
   axis=vec2(cos(a+.67*time),sin(a+.67*time));
   stretch=1.+(style==11.?1.7:style==3.?.85:.45)*working*depth+.66*speed;
   gl_PointSize=clamp(size*zoom*stretch,1.,9.);
   if(brightness<.002)gl_Position.x=3.*projected.w;
 }
`,Ct=`
 varying vec3 colour;
 varying vec2 axis;
 varying float brightness,stretch,facet;
 void main(){
   vec2 p=(gl_PointCoord-.5)*2.;
   vec2 q=vec2(dot(p,axis),dot(p,vec2(axis.y,-axis.x))*stretch);
   float d=dot(q,q);
   float shape=exp(-d*5.3);
   float cut=abs(q.x)*.79+abs(q.y);
   shape=mix(shape,(1.-smoothstep(.44,.82,cut))*(q.x<0.?.46:1.),facet*.89);
   gl_FragColor=vec4(colour,brightness*shape);
 }
`,wt={mercury:[0,1,13941667,15853278],venus:[1,2,15438940,16769724],moon:[2,1,12833250,16051677],mars:[3,4,14904648,16762503],jupiter:[4,0,15505781,16245958],saturn:[5,0,10935279,16770750],uranus:[6,2,4503243,12841965],neptune:[7,4,4752101,10938367],io:[8,2,16743722,16372850],europa:[9,3,9749738,16772559],titan:[10,1,16689994,11852271],sun:[11,0,16745273,16768142],earth:[12,3,4375764,12709838]},Tt=C.clamp,Et=C.smoothstep,Dt=e=>({value:e}),Ot=(e,t)=>e.set((t>>16)/255,(t>>8&255)/255,(t&255)/255),kt=()=>new U,At=new ne(new U,1.001),jt=new M(new U(0,1,0),0);function Mt(e){let r=18300,i=J(581127),a=new Float32Array(3*r),o=new Float32Array(4*r);for(let e=0;e<r;e++)a[3*e]=i(),a[3*e+1]=i(),a[3*e+2]=i(),o[4*e]=i(),o[4*e+1]=i(),o[4*e+2]=i(),o[4*e+3]=i();let s=new n;s.setAttribute(`position`,new t(a,3)),s.setAttribute(`seed`,new t(o,4));let c=new P(s,new V({uniforms:e,vertexShader:St,fragmentShader:Ct,depthWrite:!1,transparent:!0,blending:2,toneMapped:!1}));c.name=`Mineral suspension`,c.renderOrder=5,c.frustumCulled=!1;let l=new T(new re(1,72,48),new V({uniforms:e,vertexShader:bt,fragmentShader:xt,toneMapped:!1}));return l.name=`Nested iris`,l.renderOrder=1,{cloud:c,iris:l,count:r}}function Nt(e,t,n){let r=new f;r.name=`Surface contact`,r.visible=!1,e.add(r);let i={age:Dt(0),phase:Dt(0),openDepth:Dt(0),amount:Dt(0),speed:Dt(0),overview:Dt(0),zoom:Dt(1),centre:Dt(kt()),basisX:Dt(kt()),basisY:Dt(kt()),metal:Dt(kt()),accent:Dt(kt()),style:Dt(0),symbol:Dt(0),detail:Dt(1),chartLift:Dt(1),ring:Dt(0),chart:Dt(null),hasMap:Dt(0)},a={id:``,strength:0,depth:0,motion:0},o=new ee,s=new H,c=new L,l=new F,u=new F,d=kt(),p=kt(),m=kt(),h=kt(),g=kt(),_=kt(),v=kt(),y=``,b=!1,x=``,S=!1,C=0,w=0,T=0,E;function D(e,n){let r=t[e];r.skin=n,r.pulse=yt(n.ball.material,e===`earth`)}function O(e,t,n,r=!1){!e&&C>0||(!e&&x?w||=.093:w=0,(e||!x)&&(x=e,S=Number.isFinite(t)&&Number.isFinite(n),S&&s.set(t,n),C=e&&r?2.87:0))}function k(){if(y){let e=t[y];e.pulse.pulseState.value.setScalar(0),e.skin.u.ringResponse?.value.setScalar(0)}i.chart.value=null,i.openDepth.value=i.age.value=i.amount.value=i.speed.value=0,r.visible=!1,y=a.id=``,T=a.motion=a.strength=a.depth=0}function A(e,t,n){let{flatten:r,spin:i,tilt:a}=e.skin;a?u.copy(a.quaternion).multiply(i.quaternion):u.copy(i.quaternion),l.copy(u).invert();let f=e.root.scale.x;if(c.origin.copy(t.position).sub(e.pos).applyQuaternion(l).multiplyScalar(1/f),c.origin.y/=r,!S)return d.copy(c.origin).normalize(),`surface`;if(o.setFromCamera(s,t),c.direction.copy(o.ray.direction).applyQuaternion(l),c.direction.y/=r,c.direction.normalize(),c.intersectSphere(At,p))return d.copy(p).normalize(),`surface`;let m=e.b.id;if((m===`saturn`||m===`uranus`)&&c.intersectPlane(jt,h)){let e=h.length();if(e>(m===`saturn`?1.12:1.4)&&e<(m===`saturn`?2.38:2.09))return d.copy(h),`belt`}return n?(d.copy(c.origin).normalize(),`surface`):``}function j(e,n){E||(E=Mt(i),r.add(E.iris,E.cloud)),y=e,b=n===`belt`,r.visible=!0;let[a,o,s,c]=wt[e]||wt.earth;i.style.value=a,i.symbol.value=o,i.phase.value=a*2.727,Ot(i.accent.value,s),Ot(i.metal.value,c),i.centre.value.copy(d),g.copy(d),i.ring.value=+!!b,t[e].pulse.pulseTint.value.copy(i.accent.value)}function M(e,o,s,c,u){if(n.fx===`off`||n.reduced||u||n.clean&&(s===`earth`||x===`earth`)){y&&k(),x=``,w=C=0;return}!c&&y&&y!==s&&k(),e=Tt(e,0,.06),C>0&&(C=Math.max(0,C-e),C||(x=``)),w>0&&(w=Math.max(0,w-e),w||(x=``));let f=t[x],p=f?.skin&&(c||x===s)&&f.root.visible?A(f,o,c):``;if(!p&&!y)return;let h=p&&y&&(y!==x||b!==(p===`belt`));h&&i.amount.value<.12&&k(),p&&!y&&j(x,p);let S=t[y];if(!S)return;let D=p&&x===y&&b===(p===`belt`),O=+!!D;if(i.amount.value+=(O-i.amount.value)*-Math.expm1(-e*(D?7.8:h?21:5.8)),!D&&i.amount.value<.008){k();return}let{spin:M,tilt:N,flatten:P,u:F}=S.skin;N?r.quaternion.copy(N.quaternion).multiply(M.quaternion):r.quaternion.copy(M.quaternion);let I=S.root.scale.x;if(r.scale.set(I,I*P,I),r.position.copy(S.pos),l.copy(r.quaternion).invert(),D){let t=g.distanceTo(d),n=Math.min(1,t/Math.max(1e-4,e)*.162);T+=(n-T)*-Math.expm1(-e*8.9),g.copy(d);let r=-Math.expm1(-e*15);i.centre.value.lerp(d,r),b||i.centre.value.normalize()}else T*=Math.exp(-7*e);i.speed.value=T,i.age.value+=e,i.overview.value=+!!c;let L=Et(i.age.value,.38,1.66)*Et(i.amount.value,.07,.96)*(1-.28*T);i.openDepth.value=L,m.copy(i.centre.value).normalize(),b?(i.basisX.value.set(m.z,0,-m.x),i.basisY.value.copy(m)):(_.set(1,0,0).applyQuaternion(o.quaternion).applyQuaternion(l),i.basisY.value.crossVectors(m,_),i.basisY.value.lengthSq()<.001&&i.basisY.value.set(0,1,0),i.basisY.value.normalize(),i.basisX.value.crossVectors(i.basisY.value,m).normalize());let ee=F.chart?.value||F.day?.value;i.chart.value=ee||null,i.hasMap.value=+!!ee;let R=n.quality===`performance`||n.fx===`low`,z=n.quality===`cinematic`||n.quality===`high`,B=R?.27:z?1:innerWidth<670?.48:.75,te=innerHeight*I*o.projectionMatrix.elements[5]/(2*Math.max(I,o.position.distanceTo(S.pos)));i.zoom.value=Tt(Math.sqrt(te/235),c?.84:.78,1.35)*(R?.86:1),i.chartLift.value=c?Tt(32/Math.max(1,te),.62,5.7):0,i.detail.value=(R?.95:n.fx===`high`?1.27:1.04)*Math.sqrt(.75/B),E.cloud.geometry.setDrawRange(0,Math.floor(E.count*B*(c?.43:1))),E.iris.visible=!b&&L>.006,b?(v.copy(i.centre.value).applyQuaternion(M.quaternion),F.ringResponse?.value.set(v.x,v.y,v.z,i.amount.value)):(S.pulse.pulseOrigin.value.copy(i.centre.value),S.pulse.pulseState.value.set(i.amount.value,i.age.value,L,.65+.35*T)),a.id=y,a.depth=L,a.motion=T,a.strength=i.amount.value}return{bind:D,hover:O,update:M,resonance:a,dispose(){if(k(),r.removeFromParent(),E)for(let e of[E.iris,E.cloud])e.geometry.dispose(),e.material.dispose()}}}var Pt={performance:3,balanced:4,auto:5,high:6,cinematic:7};function Ft(e){let t=new Map;function n(){let n=Pt[e.quality]||Pt.auto;for(;t.size>n;){let e=t.keys().next().value,n=t.get(e);t.delete(e),n()}}return{visit(e,r){t.delete(e),t.set(e,r),n()},trim:n,clear(){t.clear()},get size(){return t.size}}}var It=86,Lt=e=>3.49*Math.log(.068+e)+.27*Math.sin(8.2*e+.24)-.15;function Rt(){let e=J(57611),r=()=>e()+e()+e()-1.5,i=54500,a=new Float32Array(i*3),o=new Float32Array(i*3),s=new Float32Array(i*2),c=[1,.76,.48],l=[1,.91,.82],u=[.42,.71,1],d=[1,.32,.46],f=[];for(let t=0;t<134;t++){let n=.186+.63*e();f.push([n,Lt(n)+t%2*Math.PI+r()*.44,e()<.19?d:u])}for(let t=0;t<i;t++){let n=e(),i=t*3,d=e()**6,p,m,h,g,_,v;if(n<.165)p=.205*e()**1.08,m=Z*e(),h=r()*(.108-.33*p),g=e()<.68?c:l,_=d*.78,v=.44;else if(n<.51)p=.03+e()**.68*.93,m=Z*e(),h=r()*(.016+.056*(p-.52)**2),g=e()<.62?l:u,_=d*.52,v=.25;else if(n<.87)p=.08+e()**.81*.84,m=Lt(p)+t%2*Math.PI+r()*(.25+.12/(p+.06))+(e()<.22?1.26:0),h=r()*(.014+.03*p),g=e()<.58?u:e()<.79?l:c,_=d,v=.46;else{let e=f[t%f.length];p=e[0]+r()*.03,m=e[1]+(Lt(p)-Lt(e[0]))*.78+r()*.063,h=r()*.029,g=e[2],_=d,v=.55}let y=1-Math.max(0,p-.62)*2.44;a[i]=It*p*Math.cos(m),a[i+1]=It*(h+.024*p*p*Math.sin(2*m+.48)),a[i+2]=It*p*Math.sin(m)*(n<.165?.66:1);let b=(.38+d*1.41)*v*y;o[i]=b*g[0],o[i+1]=b*g[1],o[i+2]=b*g[2],s[2*t]=_,s[2*t+1]=p}let p=new n;return p.setAttribute(`position`,new t(a,3)),p.setAttribute(`color`,new t(o,3)),p.setAttribute(`seed`,new t(s,2)),p}var zt=`
 varying vec2 p;
 uniform sampler2D veil;
 uniform float weight;
 void main(){
    float r=length(p);
    float angle=atan(p.y,p.x);
    float arms=angle-(3.49*log(.068+r)+.27*sin(8.2*r+.24)-.15);
    vec3 current=texture2D(veil,p*1.24+.63).rgb-.5;
    vec3 fog=texture2D(veil,p*2.98+current.gr*.61).rgb-.5;
    vec3 grains=texture2D(veil,p*9.78+fog.br*.18).rgb-.5;
    vec3 dust=texture2D(veil,p*28.12+grains.gb*.33).rgb-.5;
    float gas=clamp(.55+current.b+fog.b*1.38+grains.r*1.31+dust.g*1.11,.01,1.3);
    float knotted=arms+.94*fog.r+.85*grains.b+.26*dust.r;
    float strand=pow(.5+.5*cos(knotted*2.),8.);
    float spine=pow(.5+.5*cos(knotted*2.+.34+grains.r*1.3),55.);
    float wisps=pow(.5+.5*cos(4.*knotted-.53),6.);
    float stream=pow(.5+.5*cos(2.*knotted-2.41+dust.r*2.6),11.);
    float spiral=pow(.5+.5*cos(arms*2.-.24),4.);
    float edge=1.-smoothstep(.53,.99,r+.37*current.g+.21*grains.r);
    float middle=smoothstep(.05,.29,r)*edge;
    float lane=clamp(1.-.87*spine*max(.3,.94-fog.r*2.5),.15,1.);
    vec3 gasTint=mix(vec3(.96,.71,.38),vec3(.33,.65,1.),smoothstep(.03,.56,r+current.r+grains.r));
    float ribbons=.44*strand+.19*wisps+.25*spiral+.265*stream;
    vec3 glow=gasTint*(ribbons*(.22+gas*gas*1.4)+.15*gas)*middle;
    float pink=smoothstep(.18,.42,current.r+grains.r+fog.g*1.7);
    glow+=vec3(1.,.20,.30)*pink*middle*ribbons*gas;
    vec3 warm=vec3(.97,.76,.55),core=vec3(1.22,1.1,.96);
    glow+=warm*(.23+gas*.32)*exp(-r*4.);
    glow+=mix(vec3(1.,.78,.56),vec3(.36,.67,1.),smoothstep(.16,.71,r))*.26*pow(.5+.5*cos(6.*arms+.18+.54*dust.r),7.)*middle*gas;
    glow*=mix(1.,lane,smoothstep(.033,.22,r));
    glow+=vec3(.74,.36,.11)*.48*exp(-length(p*vec2(1.,1.38))*10.);
    glow+=warm*.66*exp(-r*28.)+core*1.55*exp(-r*59.);
    float cover=1.-smoothstep(.45,1.,r);
    gl_FragColor=vec4(glow,weight*cover);
 }
`;function Bt(e,t){let n=we(),r=new P(Rt(),new V({vertexColors:!0,depthWrite:!1,blending:2,transparent:!0,uniforms:{density:{value:1},weight:{value:0}},vertexShader:`attribute vec2 seed; uniform float density,weight;varying vec3 hue;varying float size;
    void main(){
       float framing=clamp(1.48*projectionMatrix[1][1]/projectionMatrix[0][0],.54,1.);
       vec4 eye=modelViewMatrix*vec4(position*framing,1.);
       gl_Position=projectionMatrix*eye;
       float k=pow(seed.x,9.);
       size=density*(1.46+1.46*seed.x+5.*k)*clamp(158./max(1.,-eye.z),.93,2.);
       gl_PointSize=size;
       hue=color*weight*(.69+k*.55)*framing;
    }`,fragmentShader:`varying vec3 hue;varying float size;
    void main(){
      vec2 p=gl_PointCoord-.5;
      float r=dot(p,p);
      float flux=exp(-r*min(68.,size*5.+7.))+.19*exp(-r*17.);
      gl_FragColor=vec4(hue,flux);
    }`}));r.renderOrder=-6,r.onBeforeRender=e=>{let n=t.fx===`low`||t.quality===`performance`||t.fx===`off`,i=r.material.uniforms;r.geometry.setDrawRange(0,n?26500:54500),i.weight.value=r.material.opacity,i.density.value=C.clamp(e.domElement.height/960,.84,1.42)};let i=new V({side:2,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:{weight:{value:0},veil:{value:n}},vertexShader:`varying vec2 p;
    void main(){
      float framing=clamp(1.48*projectionMatrix[1][1]/projectionMatrix[0][0],.54,1.);
      p=(uv-.5)*vec2(2.,-2.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position*framing,1.);
    }`,fragmentShader:zt});i.addEventListener(`dispose`,()=>n.dispose());let a=new T(new N(172,172),i);return a.rotation.x=-Math.PI/2,a.renderOrder=-7,a.onBeforeRender=()=>{i.uniforms.weight.value=i.opacity},e.add(r,a),r}function Vt(e,r){let i=94e3,a=J(23342),o=new Float32Array(i*3),s=new Float32Array(i*2);for(let e=0;e<i;e++){let t=a(),n=t<.55?3.06+a()**1.45*19:t<.78?14.9+(a()+a()-1)*2.1:14+a()*28;o.set([n,a()*Z,(a()+a()+a()-1.5)*(.16+.054*n)],e*3),s.set([a(),a()],e*2)}let c=new n;c.setAttribute(`position`,new t(o,3)),c.setAttribute(`seed`,new t(s,2));let l=Y(1),u=Y(-4),d=Y(X(0,0,0)),f=Y(0),p=new P(c,new V({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:r,gain:l,radius:u,focusPoint:d,impulse:f},vertexShader:`
   attribute vec2 seed;uniform float time,gain,radius,impulse;uniform vec3 focusPoint;
   varying float intensity; varying vec3 col;
   void main(){
     float r=position.x,a=position.y+time*(.16/sqrt(r)+seed.y*.003);
     float settling=1.-smoothstep(9.,41.,r);
     float arc=.5+.5*cos(r*1.63-a*3.+.35*sin(a*4.+.84*r)+time*.077);
     float cold=smoothstep(3.,22.,r);
     float contour=exp(-abs(radius-r)*4.2);
     float h=position.z*(1.+.2*sin(6.*a-.13*time));
     vec3 pos=vec3(r*cos(a),h,r*sin(a));
     pos.y+=.5*cos(2.*a+r*.26)*cold;
     float pulse=exp(-abs(length(pos-focusPoint)-mod(time*5.,8.))*.71)*impulse;
     vec4 eye=modelViewMatrix*vec4(pos,1.);
     gl_Position=projectionMatrix*eye;
     float rare=seed.x*seed.x*seed.x*seed.x;
     gl_PointSize=clamp((.95+rare*1.91+contour*1.88)*62./max(1.,-eye.z),.84,8.);
     col=mix(vec3(1.,.62,.37),vec3(.37,.68,.96),cold);
     col=mix(col,vec3(.87,.96,1.),seed.y*.47);
     intensity=gain*settling*(.18+.8*rare)*(.092+.26*arc*arc+contour+pulse*.6);
     intensity*=.83+.17*sin(a*5.+seed.y*17.+time);
   }`,fragmentShader:`varying float intensity; varying vec3 col;
    void main(){vec2 s=gl_PointCoord-.5;gl_FragColor=vec4(col,intensity*exp(-dot(s,s)*13.));}`}));p.frustumCulled=!1,e.add(p);let m=be(`#ff9055`,44,19,.18),h=be(`#d2edf9`,60,.46,.36);e.add(m,h),m.position.set(0,0,-.21),h.position.set(0,.11,-.31);let g=be(`#90d6ff`,8,8,.34);return e.add(g),{update({overview:e,flight:t,settings:n,node:a,dt:o}){if(p.visible=m.visible=h.visible=(e||t)&&n.fx!==`off`,!p.visible){g.visible=!1;return}let s=a?.b.track||-1,c=o?1-Math.exp(-o*6):1;u.value=s,f.value+=(Number(!!a)-f.value)*c,a&&d.value.copy(a.pos),l.value=(e?.88:.24)*(n.fx===`low`?.61:1),p.geometry.setDrawRange(0,n.quality===`performance`?24e3:innerWidth<750?45e3:i),m.material.opacity=.25*l.value,h.material.opacity=l.value*(.39+.1*Math.cos(r.value*.74)),g.visible=!!a&&e,g.visible&&(g.position.copy(a.pos),g.scale.setScalar(a.b.r*9),g.material.opacity=f.value*.67)}}}var Ht=`
 uniform vec3 earth;
 uniform vec2 px;
 uniform float head;
 vec3 pointOnPath(vec3 start, float u) {
   vec3 chord=earth-start;
   float span=length(chord);
   if(span<.01){
     float a=u*6.2831853;
     return earth+vec3(2.16*cos(a),1.22*sin(a)+.43*cos(a),-1.72*sin(a));
   }
   vec3 rise=vec3(.08*chord.z, 2.18+.216*span, -.08*chord.x);
   return mix(start,earth,u)+4.*u*(1.-u)*rise;
 }`;function Ut(e,r,i){let a=new f;a.name=`Mission returns`,a.visible=!1,e.add(a);let o={earth:{value:r.earth.pos},origin:{value:new U},px:{value:new H},head:{value:.5},reveal:{value:1},density:{value:1}},s={uniforms:o,transparent:!0,depthTest:!0,depthWrite:!1,blending:2},c=new g().copy(new N(1,2,96)),l=new h(new Float32Array(4*Object.keys(r).length),4);l.setUsage(u),c.setAttribute(`originKind`,l),c.instanceCount=0;let d=new T(c,new V({...s,side:2,forceSinglePass:!0,vertexShader:Ht+`
     attribute vec4 originKind;
     varying vec3 coord;
     void main(){
       float u=position.x+.5;
       vec4 here=projectionMatrix*modelViewMatrix*vec4(pointOnPath(originKind.xyz,u),1.);
       vec4 nextP=projectionMatrix*modelViewMatrix*vec4(pointOnPath(originKind.xyz,u+.001),1.);
       vec2 chord=(nextP.xy*here.w-here.xy*nextP.w)/px;
       vec2 across=vec2(-chord.y,chord.x)/max(.00001,length(chord));
       float side=position.y*3.;
       here.xy+=across*side*px*here.w;
       coord=vec3(u,side,originKind.w);
       gl_Position=here;
     }`,fragmentShader:`
     varying vec3 coord;
     uniform float head,reveal;
     void main(){
       float d=abs(coord.y);
       float selected=step(1.5,coord.z);
       float finished=step(.5,coord.z)*(1.-selected);
       float wake=smoothstep(-.01,.02,head-coord.x)*(1.-smoothstep(.02,.24,head-coord.x));
       vec3 pearl=mix(vec3(1.,.63,.28),vec3(.86,.96,1.),smoothstep(.48,1.,coord.x));
       vec3 color=mix(mix(vec3(.45,.68,.86),vec3(.51,.93,.86),finished),pearl,selected);
       float stroke=exp(-d*d*2.21);
       float light=selected*(.45+.38*wake);
       float ink=stroke*(.16+.07*finished+light)+exp(-d*d*.46)*light*.15;
       float lift=mix(1.,1.-smoothstep(reveal-.08,reveal+.01,coord.x),selected);
       float dart=selected*exp(-abs(coord.x-reveal)*32.)*exp(-d*d*.41);
       gl_FragColor=vec4(color,ink*lift+dart*.39);
     }`}));d.frustumCulled=!1;let p=new W;d.onBeforeRender=e=>{e.getCurrentViewport(p);let t=o.density.value=e.getPixelRatio();o.px.value.set(2*t/p.z,2*t/p.w)};let m=J(708),_=new Float32Array(120);for(let e=1;e<40;++e)_[e*3]=.01+.19*m(),_[e*3+1]=m()+m()-1,_[e*3+2]=m()+m()-1;let v=new n;v.setAttribute(`position`,new t(_,3));let y=new P(v,new V({...s,vertexShader:Ht+`
     uniform vec3 origin;
     uniform float density;
     varying float beacon,signalStrength;
     void main(){
       float u=head-position.x;
       beacon=1.-step(.001,position.x);
       vec4 p=projectionMatrix*modelViewMatrix*vec4(pointOnPath(origin,max(0.,u)),1.);
       p.xy+=px*position.yz*(2.+38.*position.x)*p.w;
       gl_Position=p;
       gl_PointSize=density*mix(2.2,19.,beacon);
       signalStrength=smoothstep(.0,.12,u)*(1.-smoothstep(.87,1.,u))*(1.-smoothstep(.0,.21,position.x));
     }`,fragmentShader:`
     varying float beacon,signalStrength;
     void main(){
       vec2 pos=gl_PointCoord-.5;
       float r=dot(pos,pos);
       float glow=exp(-r*29.)*.32+exp(-r*380.)*1.39;
       float alpha=mix(.72*exp(-r*12.),glow,beacon)*signalStrength;
       gl_FragColor=vec4(mix(vec3(1.,.63,.29),vec3(1.,.986,.91),exp(-r*140.)),alpha);
     }`}));y.frustumCulled=!1,y.renderOrder=1,a.add(d,y);let b=[],x=null,S=.3,C=!0;function w(e){let t=new Set(Array.isArray(e?.saved)?e.saved:[]),n=new Set(Array.isArray(e?.done)?e.done:[]),i=Object.hasOwn(r,e?.active)?r[e.active]:null;i!==x&&(S=.06,o.reveal.value=0),x=i,b=[];for(let e of Object.values(r)){let r=e.b.id;(e===x||t.has(r)||n.has(r))&&b.push({node:e,kind:e===x?2:+!!n.has(r)})}c.instanceCount=b.length,y.visible=!!x,C=!0}let E=e=>w(e.detail);return w(window.atlasPaths),window.addEventListener(`atlas:paths`,E),{update(e,t,n){if(a.visible=!!(e&&b.length),!a.visible){C=!0;return}if(C||n){for(let e=0;e<b.length;e++){let{node:t,kind:n}=b[e],r=t.pos;l.setXYZW(e,r.x,r.y,r.z,n)}l.needsUpdate=!0,C=!1}if(!x)return;o.origin.value.copy(x.pos);let r=i.reduced||i.fx===`off`;r||(S=(S+t*.192)%1),o.reveal.value=r?1.12:Math.min(1.12,o.reveal.value+t*1.52),o.head.value=r?.56:S,v.setDrawRange(0,r?1:i.fx===`low`?15:40)},dispose(){window.removeEventListener(`atlas:paths`,E),ge(a)}}}function Wt(r,i,a){let s=new f;r.add(s);let c=Ft(a),d={},p=[],h=[],g=J(153),x=()=>g()+g()+g()-1.5,S=null,w=!1,A=!1,j=new f;s.add(j);let M=Vt(j,i),N=new T(new B(1.1,1.108,112),new E({color:12124159,transparent:!0,opacity:.64,side:2,depthWrite:!1}));s.add(N);for(let e of K){let t=new f;t.scale.setScalar(e.r),s.add(t);let r=e.angle*Math.PI/180,i=X(e.track*Math.cos(r),0,e.track*Math.sin(r));e.parent&&i.add(d[e.parent].root.position),t.position.copy(i);let a=_e(t,new re(1,36,20),new D({color:e.tint,emissive:e.tint,emissiveIntensity:e.id===`sun`?1:.08}));if(d[e.id]={root:t,bin:null,b:e,pos:t.position,phase:r,placeholder:a},e.track){let t=new y(new n().setFromPoints(Array.from({length:280},(t,n)=>X(e.track*Math.cos(n*Z/280),0,e.track*Math.sin(n*Z/280)))),new v({color:e.parent?10861243:10928072,opacity:e.parent?.21:.245,transparent:!0,depthWrite:!1}));e.parent&&t.position.copy(d[e.parent].root.position),s.add(t),p.push({line:t,b:e})}let o=new T(new re(1.03,14,10),ve(`#fff`));o.visible=!1,o.userData.id=e.id,t.add(o),h.push(o)}let P=Nt(s,d,a),I=Ut(s,d,a),L=new l(16773340,2);L.position.set(-6,6,9),s.add(L,new e(16777215,.12));let ee=new _(new m(1,0),new O({roughness:.96,flatShading:!0}),2e3),R=new k;for(let e=0;e<ee.count;e++){let t=Z*g(),n=15.55+x()*1.23,r=.012+g()**5*.089;R.position.set(n*Math.cos(t),x()*.73,n*Math.sin(t)),R.rotation.set(g()*6,g()*6,g()*6),R.scale.set(r,r*(.52+g()*.6),r*(.51+g()*.82)),R.updateMatrix(),ee.setMatrixAt(e,R.matrix),ee.setColorAt(e,new o().setHSL(.09+g()*.05,.22,.42+g()*.38))}j.add(ee);let z=new f;r.add(z);let te=Bt(z,a);z.visible=!1;let V=be(`#7cadff`,14,14,.32);d.earth.root.add(V);let ne=be(`#fdb570`,12,9,.64);d.sun.root.add(ne);function ie(e,t){if(w){t.dispose();return}let n=d[e];if(n.placeholder.visible=!1,n.bin=t,n.root.add(t.group),t.skin&&P.bind(e,t.skin),e===`saturn`||e===`uranus`){let r=e===`saturn`,i=new T(new B(r?1.12:1.4,r?2.38:2.09,84).rotateX(Math.PI*.5),new E({side:2}));i.quaternion.copy(t.skin.tilt.quaternion),i.visible=!1,i.userData.id=e,n.root.add(i),h.push(i)}}async function ae(e,t){if(A)return;A=!0,S=e.saturnPass;for(let n of K.filter(e=>e.id!==`earth`)){let r=e.createBody(n.id,{quality:a.quality,reduced:a.reduced,onAsset:t,onDetail:c.visit});ie(n.id,r)}let n=await Te();if(w){n.dispose(),n.earth.material.dispose(),n.earth.geometry.dispose();return}let r=n.earth;r.rotation.set(.35,-1.3,.12,`XYZ`);let i=n.uniforms.sun.value,o=new F;ie(`earth`,{group:r,skin:{ball:r,spin:r,flatten:1,u:n.uniforms},mode(){},illuminate(e){i.copy(e).applyQuaternion(o.copy(r.quaternion).invert()).normalize()},umbra(e){e?n.uniforms.umbra.value.copy(e).applyQuaternion(o):n.uniforms.umbra.value.setScalar(0)},update(e,t,a){r.rotation.set(.35,-1.3+e*.019,.12),n.uniforms.drift.value=e*21e-5,i.copy(a).applyQuaternion(o.copy(r.quaternion).invert()).normalize()},dispose(){n.dispose(),r.material.dispose(),r.geometry.dispose()}})}function oe(e,t=1){let n=d[e];return n.pos.clone().add(X(.05,.35,t).multiplyScalar(n.b.r))}let H=X(0,0,1),U=X(-.84,.5,-.09).normalize(),W=``,se=0,G=null,ce=!1,le=1,de=K.filter(e=>!e.parent&&e.period),fe=new Float32Array(de.length*64*6),pe=new Float32Array(fe.length),me=new o(.98,.87,.55),he=new o(.4,.8,1);for(let e=0;e<fe.length/3;e++){let t=1-Math.floor(e/2)%64/64;(Math.floor(e/128)===2?me:he).clone().multiplyScalar(.79*t**1.4).toArray(pe,3*e)}let ge=new n;ge.setAttribute(`position`,new t(fe,3).setUsage(u)),ge.setAttribute(`color`,new t(pe,3));let Y=new b(ge,new v({transparent:!0,blending:2,depthWrite:!1,vertexColors:!0}));Y.visible=!1,Y.frustumCulled=!1,s.add(Y);function ye(e){if(e===G&&ce&&e!==null)return;if(e==null){G=null,Y.visible=!1;return}G!==null&&e!==G&&(le=Math.sign(e-G)),G=e,ce=!0,se=0;for(let e of Object.values(d)){let t=e.b;if(!t.period)continue;let n=ue(t,G);e.phase=n,e.pos.set(t.track*Math.cos(n),0,t.track*Math.sin(n)),t.parent&&e.pos.add(d[t.parent].pos)}if(a.fx===`off`)return;let t=0;for(let e of de){let n=Math.min(1.98,Z*92/q(e)),r=d[e.id].phase;for(let i=0;i<64;i++)for(let a=0;a<2;a++){let o=r+le*n*(i+a)/64;fe[t++]=e.track*Math.cos(o),fe[t++]=0,fe[t++]=e.track*Math.sin(o)}}ge.attributes.position.needsUpdate=!0,Y.visible=!0}function xe(e,t,n,r,{overview:i=!1,flight:o=!1,peer:s=``,transfer:l=null,eclipse:u=!1,context:f=``,showRing:m=!0,galactic:h=0,spin:g=0,science:_=!1}={}){c.trim();let v=d[n],y=i?1:o?.24:0,b=a.reduced?0:e;g&&(se+=t*g*.42);for(let e of Object.values(d)){let r=e.b,c=v===e||s===e.b.id;if(r.track&&g){let t=e.phase+se*(r.parent?.48:1/Math.sqrt(r.track));e.pos.set(r.track*Math.cos(t),0,r.track*Math.sin(t)),r.parent&&e.pos.add(d[r.parent].pos)}let p=c||!i&&v?.b.parent===r.id;if(!e.restore){let o=i||c||f===`scale`?1:r.parent===n?.62:v?.b.parent===r.id?.55:.027,s=a.reduced||!t||!e.lens||f?1:1-Math.exp(-6*t);e.lens=(e.lens??1)+(o-(e.lens??1))*s,e.root.scale.setScalar(e.lens*r.r)}if(e.root.visible=!h||h<.6,f===`earthrise`&&![`moon`,`earth`].includes(r.id)&&(e.root.visible=!1),u&&(e.root.visible=!1),e.bin&&e.root.visible){if(H.copy(e.pos).negate().normalize(),!_){if(p?(H.copy(U),H.z+=r.id===`saturn`?.105:r.id===`earth`?.04:.295,(f===`surface`||f===`storm`||f===`site`)&&(H.z+=.26)):H.y+=.245,l&&(c||s===r.id)){let{direction:e,k:t,q:n}=l,i=r.id===s?e:-e,a=l.light.set(i,.19*i+.09,-.14).applyQuaternion(n);H.lerp(a,t*.86)}H.normalize()}e.lastLight||=H.clone(),o&&t&&!f&&!_&&!ce&&!a.reduced&&H.lerp(e.lastLight,Math.exp(-6.4*t)).normalize(),e.lastLight.copy(H),e.bin.update(b,t,H,+!!p)}}I.update(i&&!o&&!u&&!f&&!h,t,g||ce),ce=!1,Y.visible=G!==null&&i&&!o&&a.fx!==`off`,j.visible=!s&&!u&&!f&&(!v||i||o),M.update({overview:i,flight:o,settings:a,node:d[W],dt:t}),ee.rotation.y=b*.009;for(let{line:e,b:n}of p){n.parent&&e.position.copy(d[n.parent].pos),e.visible=!s&&m&&y>0&&!u;let r=(W===n.id?.84:n.parent?.11:W?.1:.25)*y;e.material.opacity=t?C.damp(e.material.opacity,r,7,t):r}if(P.update(t,r,n,i,!!(o||f||h||u)),N.visible=!!W&&i&&(a.reduced||a.fx===`off`),N.visible){let e=d[W];N.position.copy(e.pos),N.quaternion.copy(r.quaternion),N.scale.setScalar(e.b.r*1.14)}z.visible=h>0,te.material.opacity=.61*h,z.rotation.y=e*.006,V.visible=i,ne.visible=i}return{group:s,nodes:d,objects:h,setDay:ye,setup:ae,update:xe,galaxy:z,place:oe,resonance:P.resonance,hover(e,t,n,r){W=e,P.hover(e,t,n,r)},pass(e){return S?.(e)},mode(e,t){d[e]?.bin?.mode(t)},dispose(){w=!0,P.dispose(),c.clear(),I.dispose();for(let e of Object.values(d))e.bin?.dispose()}}}var{smoothstep:Gt,lerp:Kt}=C,qt=Math.PI*2,Jt=(e,t,n)=>Gt(e,t,n),Yt=e=>[`saturn`,`uranus`].includes(e.id);function Xt(e,t,n){if(!e||!t||e.id===t.id)return null;let r=(t.index-e.index+n)%n,i=r===n/2?Math.sign(t.index-e.index):r>n/2?-1:1,a=e=>new o(e.tint).convertLinearToSRGB(),s=Math.min(r,n-r)/Math.max(1,n/2);return{a:e,b:t,direction:i,light:new U,source:a(e),target:a(t),duration:2.38+.39*s,tilt:.248+.128*Math.sin((t.index+e.index)*.87),phase:qt*(.11*e.index+.137*t.index)}}function Zt(e,t,n,r){let{direction:i,tilt:a}=e.fold,o=a+.24*(.5-n)+Jt(1/r,1.02,1.5)*1.02,s=Math.sin(Math.PI*n),c=new w,l=new F,u=new F;l.setFromRotationMatrix(c.lookAt(e.from,e.look,e.up)),u.setFromRotationMatrix(c.lookAt(t.eye,t.center,t.up));let d=l.clone().slerp(u,Jt(n,.12,.88));d.multiply(new F().setFromAxisAngle(new U(0,0,1),i*s*s*-.31));let f=e.from.clone().lerp(t.eye,Jt(n,0,1));return{eye:f,center:new U(0,0,-1).applyQuaternion(d).add(f),up:new U(0,1,0).applyQuaternion(d),fov:Kt(e.fov,t.fov,Jt(n,0,1))+s*s*12,a:l,b:u,angle:o,orientation:d,dest:t}}function Qt(e,r){let i=new H,a=new U,s=a.clone(),c=new F,l=e=>({value:e}),u={bend:l(0),foldAxis:l(i),epoch:l(0),ratio:l(1),grain:l(1),outgoing:l(new o),incoming:l(new o),seedAngle:l(0)},d=J(321732),f=8192,p=new Float32Array(f*3);for(let e=0;e<p.length;e++)p[e]=d();let m=new n;m.setAttribute(`position`,new t(p,3));let h=new P(m,new V({uniforms:u,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:`
   uniform float bend,epoch,ratio,grain,seedAngle;
   uniform vec3 outgoing,incoming;
   uniform vec2 foldAxis;
   varying vec3 light;
   varying float fade;
   void main(){
     float f=position.x,seed=position.z;
     float orbit=position.y*6.283185+seedAngle;
     float age=epoch-.5;
     float radius=.11+.92*f*f;
     float winding=orbit+age*(.76+.91/(radius+.067));
     float angle=winding+.21*sin(orbit*4.+radius*3.);
     vec3 p=vec3(cos(angle)*radius,(seed-.5)*(.025+.23*radius),sin(angle)*radius);
     // Turn the disk through edge-on. An inclined family shears away from it.
     float k=.24*sin(epoch*6.283185)+.062;
     if(seed>.84){p.y=(seed-.92)*.31;k+=.07+1.13*pow(f,2.);}
     float z=p.z*cos(k)-p.y*sin(k);
     float y=p.y*cos(k)+p.z*sin(k);
     vec2 q=vec2(p.x,y);
     float lens=1./(1.21-.78*z);
     q*=lens;
     q.y+=.034*sin(q.x*5.+seedAngle+age*4.)*f;
     q*=.48+.67*bend;
     q=mat2(foldAxis.x,foldAxis.y,-foldAxis.y,foldAxis.x)*q;
     q+=vec2(-foldAxis.y,foldAxis.x)*.037*sin(epoch*6.283185);
     gl_Position=vec4(2.*q/vec2(ratio,1.),0.,1.);
     float rare=pow(fract(seed*38.),19.);
     float spot=pow(.5+.5*sin(winding*3.+seedAngle+4.*age),3.);
     gl_PointSize=clamp(grain*(1.2+rare*3.1)*lens,1.,10.);
     light=mix(outgoing,incoming,smoothstep(-.6,.6,p.x));
     light=mix(light,vec3(.74,.94,1.),.21+rare*.5);
     fade=bend*(.23+.66*spot)*(.18+.72*rare+.18*seed)*smoothstep(-.73,.11,z);
   }`,fragmentShader:`varying vec3 light;varying float fade;
   void main(){vec2 d=gl_PointCoord-.5;gl_FragColor=vec4(light,fade*exp(-16.*dot(d,d)));}`}));h.visible=!1,h.frustumCulled=!1,h.renderOrder=50,e.add(h);let g=[];function _(){for(let e of g)e.root.position.copy(e.pos),e.root.scale.copy(e.scale),e.root.visible=e.visible;g.length=0}function v(e,t,n,r,o,l){let u=t<0,d=u?o:1-o,f=u?n.from:r.dest.eye,p=u?a:s,m=e.b.r;p.subVectors(e.root.position,f).applyQuaternion(c.copy(u?r.a:r.b).invert());let h=Jt(d,0,.68),g=Jt(d,.45,.81),_=(.745-.176*Jt(1/l,1.1,1.64))*h+(.62+l*.66)*g,v=Math.min(1,l*1.44),y=(Yt(e.b)?.267:.384)*v,b=2*Math.tan(r.fov*Math.PI/360),x=m*Math.sqrt(1+1/(y*b)**2),S=t*_*x*b,C=.061*Math.sin(2*Math.PI*o)*x*b,w=Jt(d,.01,.49),T=Math.max(.01,-p.z),E=Kt(T,x,w);p.x=(p.x/T*(1-w)+(i.x*S-i.y*C)/x)*E,p.y=(p.y/T*(1-w)+(i.y*S+i.x*C)/x)*E,p.z=-E,e.root.position.copy(p.applyQuaternion(r.orientation)).add(r.eye),e.root.scale.setScalar(m),e.root.visible=d<.82}function y(e,t,n,a,o,s){let{fold:c}=e,l=Jt(a,.05,.48)*(1-Jt(a,.51,.94)),d=r.fx;i.set(Math.cos(t.angle),Math.sin(t.angle)).multiplyScalar(c.direction),u.bend.value=l*(d===`off`?0:d===`low`?.62:1),u.epoch.value=a,u.ratio.value=o,u.grain.value=C.clamp(s/680,.8,2.25),u.outgoing.value.copy(c.source),u.incoming.value.copy(c.target),u.seedAngle.value=c.phase,m.setDrawRange(0,d===`low`||r.quality===`performance`?2380:f),h.visible=u.bend.value>.001;let p=Jt(a,0,.17)*(1-Jt(a,.83,1));for(let r of Object.values(n)){let n=r.root,i=r.foldPose??={root:n,pos:new U,scale:new U};i.visible=n.visible,i.pos.copy(n.position),i.scale.copy(n.scale),g.push(i),r.b.id===c.a.id||r.b.id===c.b.id?v(r,r.b.id===c.a.id?-1:1,e,t,a,o):p>.998?n.visible=!1:n.scale.multiplyScalar(1-p)}return u}return{compose:y,restore:_,reset(){h.visible=!1,u.bend.value=0}}}var $t=`
 uniform float elapsed, power, progress, ratio, gate, roll, advance, tint;
 uniform vec2 bearing;
 const float PI=3.14159265;
 const float TAU=6.2831853;
 mat2 spin2(float a){float x=cos(a),y=sin(a);return mat2(x,y,-y,x);}
 vec2 dir(float a){return vec2(cos(a),sin(a));}
 vec2 drift(float z){
    float t=elapsed*.86;
    return (bearing+gate*vec2(.114*sin(t+z*.22),.13*cos(t*.82+.25*z)))*smoothstep(.1,7.,z);
 }
 vec4 project(vec3 p){
    return vec4((p.xy+drift(p.z)*p.z)/vec2(ratio,1.),.1,p.z);
 }
 float vein(float a,float z){
    return .53*sin(3.*a+.32*z+elapsed*.95)+.31*cos(5.*a-.71*z-elapsed*.37)+.16*cos(8.*a-.45*z+elapsed);
 }
 vec3 iridescence(float w){
    vec3 cool=mix(vec3(.15,.53,.96),vec3(.36,.23,.84),tint);
    return mix(mix(cool,vec3(.67,1.,.94),smoothstep(.1,.67,w)),vec3(1.,.59,.27),smoothstep(.79,1.,w));
 }
`,en=e=>({value:e}),tn=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function nn(e,t){let n=J(6502),r=new f;e.add(r);let i={elapsed:Y(),power:Y(),ratio:Y(1),gate:Y(),progress:Y(),roll:Y(),advance:Y(),tint:Y(),bearing:en(new H)};function a(e,t,n,a,o=2){let s=new V({uniforms:i,vertexShader:$t+t,fragmentShader:$t+n,transparent:!0,blending:o,depthTest:!1,depthWrite:!1,side:2,forceSinglePass:!0}),c=new T(e,s);return c.renderOrder=a,c.frustumCulled=!1,r.add(c),c}let o=a(new N(2,2),`
 varying vec2 point;
 void main(){
   point=position.xy*vec2(ratio,1.)-drift(17.);
   gl_Position=vec4(position.xy,0.,1.);
 }`,`
 varying vec2 point;
 void main(){
   vec2 p=point;
   float a=atan(p.y,p.x+.00001),d=length(p);
   float arrive=smoothstep(.48,.88,progress);
   float radius=.077+.043*(1.-gate)+arrive*arrive*.65;
   float x=a+roll-.5*advance;
   float warp=sin(3.*x+advance*.35)*.017+cos(2.*x-.1*advance)*.032;
   float edge=d-radius*(1.+warp);
   float streak=pow(.5+.5*sin(x+.45),3.);
   float heat=.22+.58*streak+.25*(.5+.5*cos(10.*x+72.*edge));
   float horizon=exp(-abs(edge)*175.)*.82+exp(-abs(edge)*37.)*.55;
   float core=exp(-length(vec2(p.x,p.y*3.8))*8.);
   float halo=exp(-abs(edge)*6.5);
   vec3 c=vec3(.002,.005,.016)+vec3(.046,.13,.22)*halo;
   c+=heat*horizon*mix(vec3(.23,.68,1.1),vec3(1.46,.78,.28),streak);
   c+=vec3(.38,.77,.96)*(.22+heat*.8)*exp(-abs(edge)*740.);
   c+=vec3(.6,.73,.96)*core*(.16+.6*arrive);
   c+=vec3(.7,.93,1.)*exp(-abs(p.y+.055*p.x)*540.-abs(p.x)*3.8)*(.15+arrive);
   c+=vec3(.97,.96,.81)*exp(-d*168.)*(.45+1.4*arrive);
   float openness=1.-smoothstep(.5,.79,progress)*(1.-smoothstep(-.11,.05,edge));
   gl_FragColor=vec4(c,gate*openness);
 }`,81,1),s=a(new N(1,1,248,132),`
 varying vec3 pos;varying vec2 sheet;
 void main(){
   float z=.28+18.*pow(uv.y,1.83);
   float a=uv.x*TAU;
   float n=vein(a,z);
   float angle=a+.142*z+roll+.102*sin(z*.66+elapsed)+.084*n;
   float r=1.27+.27*n+.1*cos(7.*a+z*.76)+.054*cos(18.*a-.75*z+elapsed);
   r+=.11*sin(2.6*z+advance*1.55+2.*a);
   r*=1.+.34*(1.-gate)+.95*smoothstep(.58,.9,progress);
   sheet=vec2(a,z);
   pos=vec3(dir(angle)*r,z);gl_Position=project(pos);
 }`,`
 varying vec3 pos;varying vec2 sheet;
 void main(){
   float a=sheet.x,z=sheet.y,t=elapsed;
   float field=vein(a,z);
   float w=a+field*.108+.063*cos(z*.73+2.*a+t);
   float q=z+advance;
   float sine=sin(w*21.+4.*field+.74*sin(z*.64+3.*a+t));
   float stripe=.5+.5*cos(7.*w+2.*field);
   float rib=pow(.5+.5*sin(q*2.87+3.*a+field*1.17),11.);
   float filament=abs(sine);
   float fibre=exp(-filament*11.)*(1.-smoothstep(.08,.95,fwidth(sine)));
   float marble=.5+.5*cos(47.*w+5.*sin(12.*a+z*.32+t)+z*.74);
   vec3 N=normalize(cross(dFdx(pos),dFdy(pos)));
   float rim=pow(1.-min(1.,abs(dot(normalize(pos),N))),3.);
   float energy=.48+.52*sin(5.*a+field+z*.34+elapsed*.76);
   vec3 dye=iridescence(.45+.37*sin(w*3.-.11*z+elapsed*.34)+.21*field);
   float light=(.045+.17*stripe+.105*marble)*(.46+rim);
   light+=fibre*(.16+.39*stripe)+.21*pow(max(0.,stripe),11.)+.24*rib*stripe;
   float depth=smoothstep(.24,.86,z)*(1.-smoothstep(10.,18.,z));
   gl_FragColor=vec4(dye*light,gate*depth*(.26+.71*energy)*.82);
 }`,82);function c(e,t){let r=new g,i=new N(1,1,1,t);r.index=i.index,r.attributes=i.attributes;let a=new Float32Array(e*4);for(let e=0;e<a.length;e++)a[e]=n();return r.setAttribute(`seed`,new h(a,4)),r.instanceCount=e,r}let l=a(c(520,76),`
 attribute vec4 seed;
 varying vec4 pigment;varying float side;
 void main(){
   float a=TAU*seed.x;
   float z=.3+16.5*pow(uv.y,1.65);
   float n=vein(a,z);
   float angle=a+roll+.14*z+.13*n+.03*sin(z*1.65+5.*a+elapsed);
   float width=(.0012+.009*pow(seed.y,9.))*(1.+z*.17);
   side=uv.x*2.-1.;
   float r=(.96+.24*n+.17*seed.z+.08*cos(z*.71+seed.y*2.))
    *(1.+.44*(1.-gate)+smoothstep(.58,.88,progress));
   vec2 p=dir(angle)*r+dir(angle+1.14)*width*side;
   float bell=.5+.5*cos((z+advance)*(.55+.19*seed.y)+seed.w*21.);
   float light=.017+.25*pow(bell,6.)+.26*pow(seed.w,6.);
   float edge=smoothstep(.38,1.21,z)*(1.-smoothstep(10.,16.,z));
   pigment=vec4(iridescence(seed.z),light*gate*edge*(.6+.4*sin(3.*a+elapsed+z*.33)));
   gl_Position=project(vec3(p,z));
 }`,`
 varying float side;varying vec4 pigment;
 void main(){gl_FragColor=vec4(pigment.rgb,pigment.a*(1.-abs(side)));}
 `,83),u=a(c(5200,5),`
 attribute vec4 seed;varying vec4 pigment;varying vec2 coord;
 void main(){
   float k=seed.w;
   float life=fract(seed.z+advance*(.086+.038*seed.x));
   float z=.075+(1.-life)*8.5;
   float tail=uv.y*power*(.11+.95*pow(k,5.))*(.56+gate*.8);
   float depth=z+tail;
   float a=seed.x*TAU+roll*.65+gate*(depth*.054+.047*sin(depth*.93+seed.y*TAU));
   float r=.16+2.9*pow(seed.y,.73);
   vec2 pos=dir(a)*r;
   float w=(.00041+.00148*pow(k,7.))*(.33+depth*.4);
   pos+=dir(a+1.57)*w*(2.*uv.x-1.);
   float density=smoothstep(.01,.18,life)*(1.-smoothstep(.937,1.,life));
   float light=power*power*(.13+.83*pow(k,4.))*(.44+.64*life);
   vec3 col=iridescence(fract(seed.y*10.));
   pigment=vec4(mix(col,vec3(.93,.99,1.),.18+.5*k),density*light);
   coord=uv;gl_Position=project(vec3(pos,depth));
 }`,`
 varying vec4 pigment;varying vec2 coord;
 void main(){
    float v=1.-abs(2.*coord.x-1.);
    gl_FragColor=vec4(pigment.rgb,pigment.a*v*(1.-coord.y)*smoothstep(0.,.055,coord.y)*1.7);
 }`,84);return r.visible=!1,(e,n,a,c,d,f)=>{let p=c>0&&!t.reduced&&t.fx!==`off`;if(r.visible=!!p&&e>.01&&e<.99,!r.visible)return;let m=t.quality===`performance`||t.fx===`low`,h=(m?.69:1)*c,g=tn(.12,.435,e)*(1-tn(.582,.91,e))*Math.min(1,c*1.55),_=tn(0,1,e);i.elapsed.value=n,i.power.value=Math.sin(Math.PI*e)**1.48*h,i.ratio.value=a,i.progress.value=e,i.gate.value=g,i.tint.value=d,i.roll.value=.19*d+.63*_+Math.sin(4*e)*.09,i.advance.value=(1.1*e+_*2.34)*(c>.85?5.9:2.45),i.bearing.value.set(f.x*.114,f.y*.089),u.geometry.instanceCount=m?1450:t.fx===`high`?5200:3500,l.geometry.instanceCount=m?144:t.fx===`high`?520:360,o.visible=s.visible=l.visible=g>.002}}function rn(e,t){let n=new f;e.add(n);let r=Y(0);for(let e=0;e<5;e++){let i=new N(1,1,660,18),a=new V({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{time:t,phase:r,band:Y(e)},vertexShader:`varying vec2 q;uniform float band,time,phase;varying float amp;
     void main(){
       float a=uv.x*6.28318530718;
       float t=time*.16+phase*3.;
       float u=sin(a*7.+cos(a*5.+t)*1.8+.33*band+t);
       float f=sin(a*15.+u+t*.7)*.018+.041*u;
       float p=.33+band*.038+f+.18*sin(a*2.+t*.6)+.017*uv.y*cos(25.*a);
       float h=1.012+uv.y*(.068+.031*abs(u)+.011*cos(a*17.+t));
       vec3 ray=vec3(sin(p)*cos(a),cos(p),sin(p)*sin(a));
       amp=.55+.45*sin(4.*a+band*.3+t);q=uv;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(ray*h,1.);
     }`,fragmentShader:`varying vec2 q;uniform float band,time,phase;varying float amp;
      void main(){
       float a=q.x*6.2831853,t=time*.51+phase;
       float hair=.58+.21*sin(a*193.+cos(a*23.+t)*3.+t)+.21*sin(a*131.-t);
       float glow=smoothstep(.0,.14,q.y)*pow(clamp(1.-q.y,0.,1.),1.74);
       vec3 col=mix(vec3(.1,1.,.68),vec3(.3,.3,1.),smoothstep(.1,.72,q.y));
       col+=vec3(.92,.2,.59)*pow(max(q.y,0.),3.);
       gl_FragColor=vec4(col,glow*hair*(.26+.74*amp)*.92);
      }`}),o=new T(i,a);o.frustumCulled=!1,n.add(o)}return{hide(){n.visible=!1},draw(e,t,i){n.visible=!0,n.position.copy(e),n.rotation.set(.35,.12+.41*i,.1),n.scale.setScalar(t),r.value=i;let a=-.88+1.83*i,o=1.23+.12*Math.cos(Z*i);return{eye:e.clone().add(X(Math.sin(a)*.75,o,Math.cos(a)*.75).multiplyScalar(t)),center:e.clone().add(X(-.16,.91,-.06).multiplyScalar(t)),up:X(0,1,0),fov:59}}}}var an=e=>Math.min(1,Math.max(0,e)),on=e=>an(e)**2*(3-2*an(e)),sn=C.lerp,cn=X(0,1,0),ln=(e,t,n=45,r=cn)=>({eye:e,center:t,fov:n,up:r});function un(e,t,r,i,c){let l=new f;e.add(l);let u={aurora:16,rings:15,eclipse:17,shadow:17,scale:24,earthrise:12,skim:14,sound:999999,flare:7,storm:13,pole:14,surface:9},p=_e(l,new ae(.014,9e-4,8,60),ve(16767634)),m=be(`#ffe0aa`,.11,.11,.7);p.add(m);let h=new te,g=new f,_=X(568,1.12,538);h.background=new o(529700),h.add(g),g.position.copy(_),g.scale.setScalar(100);let v,y=!1,b,x;async function S(){if(y)return;y=!0,b=Ee(g,{suit:{value:X(.18,.86,1)},time:r}),b.root.scale.setScalar(.01),b.root.visible=!0,b.root.rotation.y=-1.1;let e=_e(g,new a(.019,64),new V({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;void main(){float r=length(q-.5);gl_FragColor=vec4(.19,.83,1.,.44*exp(-r*8.)+.3*exp(-220.*abs(r-.28)));}`}));e.rotation.x=-Math.PI/2;for(let e=1;e<=4;e++){let t=_e(g,new B(.01*e,.01008*e,128),ve(4757141,.32/e));t.rotation.x=-Math.PI/2,t.position.y=-16e-5}let t=_e(g,new B(.009,.00925,40),ve(7068609));t.rotation.x=-Math.PI/2;let n=_e(g,new s(.012,.014,.012,64),Se(r,.52,.14));n.position.y=-.006;try{let[{makeDistrict:e},t,n]=await Promise.all([ce(()=>import(`./london-district-o_BVgbks.js`),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url),fetch(`./geo/london-osm.json`).then(e=>e.json()),fetch(`./terrestrial/streets.json`).then(e=>e.json()).catch(()=>({roads:[]}))]);if(w)return;v=e(c,h,t,n.roads,_,innerWidth<750,{night:1,levels:[1,1,1,1,1,1],chart:1,activity:1}),i.invalidate()}catch{i.hint(`The city model could not load. The rest of the journey is available.`)}}function C(){let e=[],t=J(471),i=[];for(let n=0;n<65e3;n++){let r=t()*Z,a=n<3e4?t()*Z:Math.floor(t()*18)*Z/18+.004*t()+r*1.8,o=n<3e4?.48+.08*t():.58;e.push(r,a,o),i.push(t(),t(),t())}let a=new n;a.setAttribute(`position`,new d(e,3)),a.setAttribute(`seed`,new d(i,3));let o={value:0},s={value:0},c=new V({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:r,level:o,band:s},vertexShader:`attribute vec3 seed;uniform float time,level,band;varying vec3 hue;
       void main(){
       float a=position.x,b=position.y,r=position.z;
       float beat=level*.65+.12*band;
       float R=1.48+sin(4.*a+time*.6)*(.22+beat)+cos(3.*a-2.*b-time*.26)*.14;
       vec3 p=vec3(cos(a)*(R+r*cos(b)),r*sin(b)+(.7+beat)*cos(a*3.+time*.52),sin(a)*(R+r*cos(b)));
       p+=normalize(p)*sin(a*24.+b*8.+time)*band*.25;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
       gl_PointSize=1.3+seed.y*1.65+2.8*beat;
       hue=.56+.43*cos(a+b*.22+vec3(.0,2.,4.)+time*.26);
       }`,fragmentShader:`varying vec3 hue;void main(){gl_FragColor=vec4(hue,.89*exp(-12.*pow(length(gl_PointCoord-.5),2.)));}`}),u=new P(a,c);return l.add(u),u.frustumCulled=!1,{points:u,level:o,band:s}}let w=!1,T;function E(){l.visible=!1,T?.hide(),g.visible=!1,p.visible=!1;let{earth:e,moon:n,sun:r}=t.nodes;for(let t of[e,n,r])t.root.scale.setScalar(t.b.r),t.restore&&(t.pos.copy(t.restore),delete t.restore);t.nodes.earth.bin?.umbra(null),t.group.visible=!0,t.galaxy.visible=!1,x&&(x.points.visible=!1),i.hint(``),i.shutter(0)}function D(e){for(let n of Object.values(t.nodes))n.root.visible=e.includes(n.b.id)}function O(e,n,r){let i=t.nodes[e];i.restore||=i.pos.clone(),i.pos.copy(n),i.root.scale.setScalar(r)}function k(e,n,a,o,s,c,u){let d=t.nodes[o],f=d.b.r,m=d.pos,h=r.value,v=innerWidth<innerHeight,y=v?1.6:1;if(l.visible=!0,e===`aurora`)return D([`earth`]),T??=rn(l,r),d.bin?.update(h,c,X(-.43,-.98,.06).normalize(),1),T.draw(m,f,n);if(e===`rings`){let e=t.pass(n);if(e)return D([`saturn`,`titan`]),ln(e.position.clone().multiplyScalar(f).add(m),e.target.clone().multiplyScalar(f).add(m),58,e.up)}if(e===`sound`)return D([]),x??=C(),x.points.visible=!0,x.points.rotation.set(.54+u.y*.34,h*.17+u.x,.18),x.level.value=s.reduced?0:i.energy(),x.band.value=s.reduced?0:i.energy(!0),ln(X(0,0,6.2*y),X(0,0,0),48);if(e===`eclipse`||e===`shadow`){if(D([`earth`,`sun`,`moon`]),O(`sun`,X(0,0,-18),2.42),O(`moon`,X((n-.5)*4.78,.015,-3),.55),O(`earth`,X(0,0,1.9),.9),e===`shadow`){let e=t.nodes.earth.bin;e?.update(h,c,X(0,0,-1),1);let r=(n-.5)*2.86;return e?.umbra(X(Math.sin(r),.12,-Math.cos(r)).normalize()),ln(X(.36+.6*n,.59,-.94),X(0,.03,1.9),44)}return t.nodes.earth.root.visible=!1,t.nodes.moon.bin?.update(h,c,X(0,0,-1),1),ln(X(0,0,.98),X(0,0,-18),v?43:30)}if(e===`earthrise`){D([`earth`,`moon`]),O(`earth`,X(.31,1.67,-11),1.35),O(`moon`,X(0,-2.6,0),3.07),d.bin?.update(h,c,X(-.78,.21,.32).normalize(),1);let e=3.62+n*.59;return ln(X(-.72+n*1.15,-.45+2.13*on(n),e),X(0,1.14,-5),v?50:33)}if(e===`scale`){if(S(),b?.pose(0,0,h),n<.45){D([]),g.visible=!0;let e=an(n/.45),t=4.2*1040**on(e),r=.074+1.1*e,a=2.15+1.94*on(e*1.15);i.hint(e<.32?`01 / Human scale`:e<.65?`02 / The riverbank`:`03 / Central London · © OpenStreetMap contributors`),i.shutter(on((n-.407)/.043));let o=_.clone().add(X(0,.89,0));return{...ln(o.clone().add(X(Math.sin(a)*t*Math.cos(r),Math.sin(r)*t,Math.cos(a)*t*Math.cos(r))),o,49),city:!0}}g.visible=!1,i.shutter(1-on((n-.45)/.04));let e=1.78+on((n-.45)/.365)**2*57,r=t.nodes.earth.bin;if(r&&n<.68){let e=on((n-.515)/.165);r.group.rotation.set(sn(.898,.35,e),sn(-Math.PI/2,-1.3+h*.019,e),.12*e),r.illuminate(X(-.3,.66,.78).normalize())}let a=t.nodes.earth.pos.clone();if(n<.65&&D([`earth`,`moon`]),n>.77){let e=on((n-.77)/.23);return t.galaxy.visible=!0,t.galaxy.children[0].material.opacity=.7*e,t.galaxy.children[1].material.opacity=e,t.group.scale.setScalar(1-e*.999),ln(X(0,28+e*117,50+e*95),X(0,0,0),52)}i.hint(n<.549?`04 / Across a continent`:n<.69?`05 / Earth and Moon`:`06 / Solar neighbourhood`);let o=a.multiplyScalar(1-on((n-.56)/.225));return ln(o.clone().add(X(0,e*.48*on((n-.51)/.15),e)),o,50)}if(fe[e]&&d.bin?.pointAt){let r=fe[e];t.mode(o,`site`);let i=d.bin.pointAt(r[1],r[2],1).normalize(),a=m.clone().addScaledVector(i,f*1.013),s=cn.clone().addScaledVector(i,-i.y).normalize(),l=X().crossVectors(i,s),u=a.clone().addScaledVector(i,f*(.86-.65*on(n))).addScaledVector(l,f*(1-on(n))*.4).addScaledVector(s,-f*.09);return p.position.copy(a),p.visible=!0,p.quaternion.setFromUnitVectors(X(0,0,1),i),p.scale.setScalar(f*(.74+.1*Math.cos(2*h))),d.bin.update(h,c,i.clone().addScaledVector(s,.92).normalize(),1),ln(u,a,44,s)}if(e===`storm`&&d.bin?.pointAt){let e=d.bin.pointAt(...o===`jupiter`?[-21,-47]:[-19,14],1).normalize(),t=cn.clone().addScaledVector(e,-e.y).normalize(),r=X().crossVectors(e,t),i=on(n),a=Math.sin(i*Math.PI),s=m.clone().addScaledVector(e,f*(3.1-1.8*a)).addScaledVector(r,f*(.61-1.22*i));return d.bin.update(h,c,e.clone().addScaledVector(t,.5).normalize(),1),ln(s,m.clone().addScaledVector(e,f*.9),45,t)}if([`skim`,`flare`,`storm`,`surface`,`pole`].includes(e)){let t=on(n),r=e===`skim`||e===`storm`,i=e===`pole`?t*2.18:Math.sin(t*Math.PI)*.17-.13,a=(e===`storm`?-.76:-.92)+t*(e===`pole`?.56:1.92),o=(3.66-(3.66-(e===`flare`?1.74:r?1.19:1.64))*Math.max(0,Math.sin(n*3.14159))**.76)*f,s=X(Math.sin(a)*Math.cos(i),Math.sin(i),Math.cos(a)*Math.cos(i)),c=X(-Math.sin(i)*Math.sin(a),Math.cos(i),-Math.sin(i)*Math.cos(a));return ln(m.clone().addScaledVector(s,o),m.clone().addScaledVector(c,f*(e===`storm`?-.24:.75)*Math.sin(n*3.14)),47,c)}return a}return{reset(){E(),t.group.scale.setScalar(1)},draw(e,n,...r){return e===`scale`&&(t.group.scale.setScalar(1),n>.77&&i.hint(`07 / A spiral galaxy · artistic view`)),k(e,n,...r)},length:e=>u[e]||10,renderCity(e){v?v.draw(e,r.value,!0,performance.now()):c.render(h,e)},dispose(){w=!0,v?.dispose(),ge(h),ge(l)}}}var dn=C.clamp,fn=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,pn=e=>{let t=dn(e,0,1);return t*t*(3-2*t)},mn=Math.PI/180,hn=X(0,1,0);function gn(e,t,n){let r=document.createElement(`canvas`),i=r.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});if(!i)throw Error(`Graphics acceleration unavailable`);let a=new G({canvas:r,context:i,antialias:!0,alpha:!1});a.setClearColor(198153),e.prepend(r),r.tabIndex=0,r.setAttribute(`aria-label`,`3D environment. Drag to orbit, pinch or scroll to zoom. Use the arrow keys to turn.`);let o=new te,s=new j(46,1,.005,600),c=new AbortController,l=c.signal,u=Y(0),d=Ce(t),p=je(u,Q,t),m=ze(u,innerWidth<740),h=mt(a,t,n),g=gt(a,t,h),_=new H,v=new f;v.add(p.root,m.particles),o.add(d.sky,v);let y=Wt(o,u,t),b=un(o,y,u,n,a),x=Qt(o,t),S=m.u,w=nn(o,t),T,E,D=!0,O=!1,k=0,A=0,M=0,N=``,P=``,I=``,L=null,R=0,z=!0,B=1,V=0,ne=0,re=0,ie=0,ae=0,oe=0,U=``,W=!1,se,ue=!1,fe=0,q=!1,_e=!1,J=0,ve,ye=0,be=0,Z=0,xe=0,Se=0,we=0,Te=!1,Ee=0,De=0,Oe=new Map(Object.entries(pe(`cameras`,{})||{})),ke=new Map,Ae=new H,Me=new ee,Ne=X(0,0,0),Pe={yaw:0,pitch:.5,zoom:1},Fe={...Pe},Ie={eye:X(0,0,5),center:X(0,0,0),up:hn.clone(),fov:46},Le=new Map,Re=new Map,Be=`http://www.w3.org/2000/svg`,Ve=document.createElementNS(Be,`svg`);Ve.setAttribute(`aria-hidden`,`true`),Ve.setAttribute(`class`,`guides`),e.append(Ve);for(let t of K){let n=document.createElement(`button`);n.className=`orbtag`,n.hidden=!0,n.dataset.go=`world/`+t.id,n.innerHTML=`<i></i><span>`+t.name+`</span>`,n.setAttribute(`aria-label`,`Visit `+t.name),n.onpointerenter=()=>{U=t.id,y.hover(U),Q()},n.onpointerleave=()=>{U=``,y.hover(``),Q()},e.append(n),Le.set(t.id,n);let r=document.createElementNS(Be,`line`);Ve.append(r),Re.set(t.id,r)}function Q(){D||document.hidden||O||k||(k=requestAnimationFrame(tt))}function He(){T=e.clientWidth||innerWidth,E=e.clientHeight||innerHeight,s.aspect=T/E,s.updateProjectionMatrix();let[n,r,i]=he[t.quality]||he.auto,o=Math.min(Math.max(devicePixelRatio,t.quality===`auto`?1:1.12),n,Math.sqrt((t.quality===`auto`?208e4:r*135e4)/(T*E)))*B;a.setPixelRatio(o),a.setSize(T,E,!1),S.pixels.value=Math.min(1.8,o*E/850+.24),m.setDensity(i*(t.fx===`low`?.66:1)*(t.quality===`auto`?.84*B:1)),Q()}function Ue(){if(!se){let e=Object.assign({"./bodies.js":()=>ce(()=>import(`./bodies-CJwqkMZ3.js`),__vite__mapDeps([8,1]),import.meta.url)})[`./bodies.js`];e&&(se=e().then(e=>y.setup(e,()=>{Q()})).then(()=>{W=!0,P&&I&&!L&&y.mode(P,I),Q()}).catch(e=>n.error(e)))}}function We(){(t.reduced||t.fx===`off`)&&m.reset(),t.reduced&&(Z=0,xe=0,z=!1,oe=0,Ye()),B=1,V=ne=re=ie=ae=0,He()}function Ge(e,t,n,r={}){e.addEventListener(t,n,{...r,signal:l})}function Ke(){let e=X(0,0,0),n=X(0,1,0),r=de(P),i=s.aspect<.85,a=58.85*Math.max(1.045,(i?1.28:1.52)/s.aspect)*Math.max(1,le/35.66)/Fe.zoom,o=48;if(r){let t=y.nodes[r.id];e.copy(t.pos),a=([`saturn`,`uranus`].includes(r.id)?6.68:r.id===`sun`?4.22:3.96)*Math.max(1,(r.id===`saturn`?1.04:.94)/s.aspect)*r.r/Fe.zoom,a=Math.max(r.r*(r.id===`saturn`?2.6:1.15),a),o=41}let c=X(Math.sin(Fe.yaw)*Math.cos(Fe.pitch),Math.sin(Fe.pitch),Math.cos(Fe.yaw)*Math.cos(Fe.pitch)),l=e.clone().addScaledVector(c,a);if(!t.reduced&&N!==`artifact`){let e=oe?0:r?.r*.042||.55;l.x+=e*(_.x+.48*Math.sin(M*.24)),l.y+=e*(_.y+.34*Math.sin(M*.36))}return r?i?e.y-=a*.092:e.addScaledVector(X().crossVectors(c,n).normalize(),a*.147):(e.y-=a*(i?.029:.028),n.applyAxisAngle(c,i?-.85:-.14)),{eye:l,center:e,up:n,fov:o}}function qe(){N&&N!==`artifact`&&!I&&(Oe.set([N,P,I].join(`/`),{...Pe}),me(`cameras`,Object.fromEntries(Oe)))}function Je(e,i=!0){ue=!1,ye=0,q=_e=!1,fe=0,n.eclipse(!1),i&&qe();let[a,o,c]=e.split(`/`);h.view(e);let l=N,u=P,d=!!(I||c),f=d&&o===u&&[`rings`,`skim`,`surface`,`flare`,`storm`,`pole`,`jezero`,`olympus`].includes(c||I)&&(!I||!c);d&&!f&&l&&i&&!t.reduced&&!t.fast&&g.hold(),P&&y.mode(P,`normal`),N=a,P=a===`world`?o:``,I=c||``,r.style.cursor=N===`artifact`?`pointer`:`grab`,U=``,y.hover(``),b.reset(),Z=xe=0,Te=!1;for(let e of Le.values())e.hidden=!0;if(Ve.style.display=`none`,ft(N)){L=null,R=0,oe=0,we=M,Ae.set(0,0),n.progress(0,!1),Q();return}if(N===`artifact`){L=null,R=0,Ee=M,m.reset(),be=0,Ae.set(0,0),oe=0,we=M,n.progress(0,!1),Q();return}Ue(),i||(Oe.delete([N,P,I].join(`/`)),me(`cameras`,Object.fromEntries(Oe)));let p=P?{sun:-.35,mercury:.18,venus:.2,earth:-.22,moon:.11,mars:.32,saturn:-.15,jupiter:.16,uranus:-.42,neptune:.31,io:.28,europa:.32,titan:-.26}[P]??0:0,_=i&&Oe.get([N,P,I].join(`/`))||{yaw:p,pitch:P?P===`saturn`?.26:.14:.415,zoom:1};Object.assign(Pe,_),Object.assign(Fe,Pe),P&&I&&y.mode(P,I===`rings`?`normal`:I);let v=l===`artifact`&&a===`system`,x=l===`system`&&a===`system`||t.reduced||t.fast||!l||!i,S=M,C=!x&&!d&&l===`world`&&a===`world`&&t.fx!==`off`?Xt(de(u),de(P),K.length):null,w=!x&&!d&&l===`system`&&a===`world`&&t.fx!==`off`,T=x||ft(l)?0:C?C.duration:w?2.24:v?5.2:f?1.57:d?P===u?1.16:1.95:P===u?.72:P?2.84:2.12;T>1.2&&!t.reduced&&t.fx!==`off`&&n.warp?.(T,l===`artifact`,C),L=T?{start:S,duration:T,fold:C,approach:w,intro:v,stageChange:d,continuity:f,from:s.position.clone(),look:Ie.center.clone(),up:s.up.clone(),fov:s.fov,fromBody:u}:null,we=M+T,R=0,z=!t.reduced,De=0,(!L||d)&&I&&y.mode(P,I),t.reduced&&I&&(R=I===`eclipse`||I===`shadow`?.5:I===`earthrise`?.87:I===`rings`?.47:.61),n.progress(0,!!L),Q()}function Ye(){h.moving&&h.skip(),L&&(I&&y.mode(P,I),L=null,we=M),N===`artifact`&&(Ee=M-15),Object.assign(Fe,Pe),Te=!0,n.progress(1,!1),n.endWarp?.(),Q()}function Xe(e){if(!L)return e;let t=dn((M-L.start)/L.duration,0,1);if(t>=1)return L=null,n.progress(1,!1),n.arrive(),e;if(n.progress(t,!0),L.intro){let n=1-(1-dn((t-.52)/.48,0,1))**3,r=e.eye.clone().multiplyScalar(1+1.5*(1-n));return r.applyAxisAngle(hn,(1-n)*-.88),{...e,eye:r,fov:e.fov+(1-n)*18}}if(L.fold)return Zt(L,e,t,s.aspect);if(L.stageChange)return e;let r=L.approach?1-(1-t*t)**4:fn(t),i=Math.sin(r*Math.PI),a=e.eye.distanceTo(L.from),o=L.from.clone().lerp(e.eye,r);o.y+=i*a*.23,o.x+=i*a*.095*Math.sin((de(P)?.index||3)*2.1);let c=L.look.clone().lerp(e.center,L.approach?pn(t*1.74):pn(t*1.15)),l=L.up.clone().lerp(e.up,r);return l.x+=(L.approach?.23:.088)*i,{eye:o,center:c,up:l.normalize(),fov:C.lerp(L.fov,e.fov,r)+i*Math.min(a*.56,14)}}function Ze(e,t){let n=y.nodes[P].pos,r=pn(t),i=L.from.clone().sub(n),a=e.eye.clone().sub(n),o=i.length(),s=a.length(),c=new F().setFromUnitVectors(i.normalize(),a.normalize()),l=new F().slerp(c,r),u=C.lerp(o,s,r)+Math.min(s,o)*.065*Math.sin(Math.PI*r);return{eye:i.applyQuaternion(l).multiplyScalar(u).add(n),center:L.look.clone().lerp(e.center,r),up:L.up.clone().lerp(e.up,r).normalize(),fov:C.lerp(L.fov,e.fov,r)}}function Qe(e){s.far=e.city?22e3:600,s.position.copy(e.eye),s.up.copy(e.up),s.fov=e.fov,s.near=I===`rings`?.001:I===`scale`?dn(e.eye.distanceTo(e.center)*.035,.003,1.3):.012,s.updateProjectionMatrix(),s.lookAt(e.center),s.updateMatrixWorld(),Ie.eye.copy(e.eye),Ie.center.copy(e.center),Ie.up.copy(e.up),Ie.fov=e.fov,d.sky.position.copy(e.eye)}function $e(e,r){let i=M-Ee,a=r?pn(r/.58):0,o=t.reduced||Te||r?1:1-(1-dn(i/4.35,0,1))**3.4,c=u.value,l=!r&&(q||_e)?1:0;fe=e?C.damp(fe,l,l?1.55:2.15,e):l;let f=pn(fe);n.formed(t.reduced||Te||i>1.28);let h=s.aspect<.91,g=Math.max(1,.616/s.aspect);_.lerp(Ae,1-Math.exp(-e*3.5));let y=_.x,b=_.y,x=(7.32-5.1*(1-o)-2.73*f)*g*(1-a*.829),w=(1-o)*.51+.055*y+.027*Math.sin(c*.24)-.22*f;Qe({eye:X(Math.sin(w)*x,.27+.14*b+(1-o)*.52,x*Math.cos(w)),center:X((h?0:-.35)*o-.06*y,-.19-(h?.37:0)-.32*(1-o),-.16-a*2),up:X(.047*(1-o),1,0),fov:43+a*28}),v.rotation.y=y*.069,p.update(c,a,be,y,b,o,n.energy(),f),S.umbra.value=f,p.root.visible=r<.55,p.root.rotation.z=.16*(1-o),S.fade.value=(.24+.76*o)*(1-pn((r-.48)/.09)),S.pulse.value=n.energy(),S.open.value=a,S.aspect.value=s.aspect,S.slant.value=-.29+.085*y+a*.56+f*.59,S.bend.value=.22-.09*b+.064*Math.cos(.27*c)+a*.38+f*.35,S.swirl.value=be,m.step(e),d.intensity.value=.86+a*.12}function et(e){if(Ve.style.display=e?``:`none`,!e)return;let t=[],n=T<720,r=n?37:48,i=[],a=!!document.getElementById(`app`).dataset.task,o=!!document.querySelector(`.chrono`),c=E<510,l=c?65:n?a?Math.min(221,.33*E):o?211:185:o?158:88,u=c?78:n?a?158:116:98;for(let e of K){if(e.parent&&window.atlasPaths?.active!==e.id){Le.get(e.id).hidden||(Le.get(e.id).hidden=!0,Re.get(e.id).style.display=`none`);continue}let t=Le.get(e.id),n=Re.get(e.id),r=y.nodes[e.id],a=Ne.copy(r.pos).project(s),o=(.5+a.x*.5)*T,c=(.5-.5*a.y)*E,l=e.r*E*.5/Math.tan(s.fov*mn/2)/s.position.distanceTo(r.pos);a.z>1||o<0||o>T||c<-20||c>E+10?(t.hidden=!0,n.style.display=`none`):i.push({b:e,x:o,y:c,r:l,el:t,line:n})}let d={mercury:[-34,-83],venus:[20,-53],sun:[-25,15],earth:[-17,70],mars:[54,-44],jupiter:[-27,-28],saturn:[3,32],uranus:[8,28],neptune:[-4,-34]};for(let{b:e,x:s,y:f,r:p,el:m,line:h}of i){let[g,_]=E<510&&e.id===`saturn`?[73,-10]:n?d[e.id]||[0,12]:{mercury:[-37,-46],venus:[24,-31],saturn:[-62,-50],mars:[31,22],jupiter:[-27,24],earth:[-17,24],sun:[0,24]}[e.id]||[0,16],v=dn(s+g,r,T-r),y=f+(_<0?-1:1)*p+_,b=v,x=y,S=Math.max(u+55,E-l),C=1/0,w=n?74:88;for(let e=0;e<79;e++){let s=e*2.399963,l=e===0?0:17+Math.floor((e-1)/9)*20,d=dn(y+Math.cos(s)*l,u,S),f=dn(v+Math.sin(s)*l*1.18,r,T-r),p=Math.abs(d-y)+Math.abs(f-v)*.8;if(!o&&!a&&Math.abs(f-T*(T/E<.82?.776:.747))<(n?78:105)&&Math.abs(d-E*.235)<(n?57:Math.max(77,E*.1))&&(p+=1440),t.some(([e,t])=>Math.abs(e-f)<w&&Math.abs(t-d)<(n?24:28))&&(p+=1300),!n&&f<T*(a?c?.47:.34:.275)&&d>E-(a?235:222)&&(p+=600),!o&&!a&&f>T-(n?70:114)&&Math.abs(d-E*.5)<107&&(p+=450),i.some(e=>Math.abs(e.x-f)<e.r*(e.b.id===`saturn`?1.72:1)+23&&Math.abs(e.y-d)<e.r+11)&&(p+=270),p<C&&(C=p,b=f,x=d),C<26||e>=26&&C<75)break}t.push([b,x]),m.hidden=!1,m.classList.toggle(`lit`,U===e.id),window.atlasPaths&&(m.classList.toggle(`is-target`,window.atlasPaths.active===e.id),m.classList.toggle(`is-kept`,window.atlasPaths.saved.includes(e.id))),m.style.transform=`translate3d(`+b.toFixed(1)+`px,`+x.toFixed(1)+`px,0) translate(-50%,-50%)`;let D=Math.hypot(b-s,x-f)||1;if(h.style.display=D>p+22?``:`none`,D>p+22){let e=(b-s)/D,t=(x-f)/D;h.setAttribute(`x1`,s+e*(p+2)),h.setAttribute(`y1`,f+t*(p+2)),h.setAttribute(`x2`,b-e*(11+Math.abs(e)*19)),h.setAttribute(`y2`,x-t*(11+Math.abs(e)*19))}}}function tt(e){if(k=0,O||D||document.hidden)return;let i=Math.min(.14,Math.max(0,(e-A)/1e3));A=e,(!t.reduced||I&&z)&&(M+=i);let a=t.reduced?0:i;u.value=t.reduced?0:M;let c=a?1-Math.exp(-a*11):1;d.motion.value=u.value;let l=L?dn((M-L.start)/L.duration,0,1):0,f=L?.intro?l:0,m=L?.fold?0:L?.approach?.26:L?.continuity?.015:L?.intro?1:L?.duration>2.6?.71:L?.stageChange?L.duration>1.8?.385:.115:L?.duration>1.8?.38:.03,S=P?(de(P)?.index||0)*.37%1:.33;x.reset();let C=null;w(l,M,s.aspect,L?.fold||L?.approach?0:L?m:0,S,_);let j=!1,F=N===`artifact`||L?.intro&&f<.52;d.chamber.value=F?1-pn(f/.48):0,v.visible=!!F,y.group.visible=!F,y.galaxy.visible=!1,L?.intro&&t.fx===`off`?n.shutter(.5*Math.sin(Math.PI*pn((f-.42)/.2))**2):n.shutter(0),F&&L?.intro&&n.progress(l,!0),!ke.size&&!t.reduced&&(N===`artifact`?be+=Z*a*60:L||(Pe.yaw+=Z*a*60,Pe.pitch=dn(Pe.pitch+xe*a*60,-1.4,1.4)),Z*=Math.exp(-6*a),xe*=Math.exp(-7*a)),$&&!$.active&&performance.now()-$.time>365&&(h.setPeel(!0,$.x,$.y),$.active=!0,U=``,y.hover(``)),ke.size===1&&!q&&!ut&&!L&&!h.moving&&performance.now()-J>360&&(q=!0,h.setPeel(!0,ct/T*2-1,1-lt/E*2),N===`artifact`&&n.eclipse(!0),y.hover(``));let ee=y.resonance,te=h.update(a,s.aspect,{target:P,hit:ee?.id||U,motion:ee?.motion||0,scaled:B,background:!!L||!!window.atlasPaths?.active||!!I,special:I});if(te)h.draw(),N===`singularity`&&M-we>2.4&&Ue();else if(F)$e(a,f),N===`artifact`&&M-Ee>1.3&&Ue();else{_.lerp(Ae,1-Math.exp(-3.8*a)),oe&&!L&&N!==`system`&&(Pe.yaw+=a*oe*.12);for(let e of[`yaw`,`pitch`,`zoom`])Fe[e]+=(Pe[e]-Fe[e])*c;let e=!!L,i=Xe(Ke()),o=N===`system`,f=L?.fold;f&&(f.q=i.orientation,f.k=pn(l/.47)*(1-pn((l-.52)/.34)));let p=!!I&&(!L||L.stageChange);if(y.update(u.value,a,P,s,{overview:o,flight:e,peer:f?.a.id,transfer:f,context:p?I:``,showRing:t.fx!==`off`,spin:o?oe:0,science:t.science}),p){let e=b.length(I);z&&(R=dn((M-we)/e+De,0,1)),R>=1&&z&&(z=!1,n.playing(!1)),i=b.draw(I,R,i,P,t,a,Ae),n.track(R)}if(L?.continuity&&(i=Ze(i,l)),ye>0&&ue)w(ye,M,s.aspect,1,.72,_);else if(ye>0&&P===`earth`){let e=y.nodes.earth.pos,t=i.eye.clone().sub(e).normalize();i.eye.lerp(e.clone().addScaledVector(t,1.5),ye),i.center.lerp(e,ye),i.fov+=ye*12,w(ye,M,s.aspect,.62,.2,_)}L?.stageChange&&!L.continuity&&(t.fx===`off`||t.quality===`performance`)&&n.shutter(.74*(1-l)**3),Qe(i),j=i.city,L?.fold&&(C=x.compose(L,i,y.nodes,l,s.aspect,r.height)),et(o&&!L),d.intensity.value=t.fx===`off`?.35:t.fx===`high`?1.48:o?1.18:.97}if(!te)try{g.draw(o,s,u.value,F,L?Math.sin(l*Math.PI)*m:ye>0?Math.sin(ye*Math.PI)*.62:0,L?.stageChange&&!L.continuity?l:1,j?b.renderCity:null,F?p.optical:null,C)}finally{C&&x.restore()}if(n.frame(i,R,!!L,W),ve){let e=ve;ve=null,r.toBlob(e,`image/png`)}i>0&&t.quality===`auto`&&!L&&(re=i>.067?re+1:0,V+=Math.min(i,.055),ne++,(re>=5||ne>=44)&&(V/ne>.022&&B>.62?(B=Math.max(.6,B*(re>=5?.69:.81)),He(),ie=0,ae=M+12):B<1&&M>ae&&V/ne<.0182&&!h.moving?(ie+=V,ie>=6&&(B=Math.min(1,B+.09),ie=0,ae=M+8,He())):ie=0,V=ne=re=0)),(!t.reduced||z&&I||ke.size&&!q||$&&!$.active)&&Q()}function nt(e){L&&Ye(),I&&I!==`sound`?(R=dn(R+Math.log(e)*.19,0,1),z=!1,n.playing(!1),Q()):N===`artifact`?e>1.06&&n.go(`system`):(Pe.zoom=dn(Pe.zoom*e,.66,P?3.35:4.8),Q())}function rt(e,r){if(I&&I!==`sound`){R=dn(R+e/T,0,1),z=!1,n.playing(!1),Q();return}let i=.0048;n.move(dn(e*.04,-1,1)),N===`artifact`?be+=e*i:(Pe.yaw-=e*i,Pe.pitch=dn(Pe.pitch+r*i,-1.43,1.43)),Z=dn(e*i*.52,-.068,.068)*(N===`artifact`?1:-1),xe=dn(r*i*.45,-.037,.037),t.reduced&&(Z=xe=0),Q()}function it(e){let n=e.clientX/T*2-1,i=1-e.clientY/E*2;h.point(n,i),h.exclusive||h.open||h.moving?Q():(!t.reduced&&t.fx!==`off`&&(Ae.set(n,i),N===`artifact`&&m.wake(n,i)),N===`system`&&!L?(Me.setFromCamera({x:n,y:i},s),U=Me.intersectObjects(y.objects,!1)[0]?.object.userData.id||``,y.hover(U,n,i,e.pointerType===`touch`),r.style.cursor=U?`pointer`:`grab`):N===`world`&&!I&&!L&&y.hover(P,n,i,e.pointerType===`touch`))}let $=null,at=null;Ge(window,`pointerdown`,e=>{if(D||O||!e.isPrimary||e.button!==0)return;let t=e.target.closest?.(`#sky .orbtag,.sg-anchor,.sg-peel`);t&&(at=null,$={id:e.pointerId,el:t,time:performance.now(),x:e.clientX/T*2-1,y:1-e.clientY/E*2,active:!1},Q())},{capture:!0}),Ge(window,`pointermove`,e=>{$?.id===e.pointerId&&($.active?(h.point(2*e.clientX/T-1,1-2*e.clientY/E),Q()):Math.hypot(e.clientX-T*($.x+1)/2,e.clientY-E*(1-$.y)/2)>14&&($=null))},{capture:!0});function ot(e){if(e.type!==`pointerup`||!h.open)return;let t=document.elementFromPoint(e.clientX,e.clientY)?.closest(`.sg-breach button`);t&&n.go(t.dataset.go)}function st(e){e.type===`blur`&&e.target!==window||!$||e.pointerId!=null&&$.id!==e.pointerId||($.active&&(ot(e),h.setPeel(!1),at={el:$.el,until:performance.now()+510},Q()),$=null)}for(let e of[`pointerup`,`pointercancel`,`blur`])Ge(window,e,st,{capture:!0});Ge(window,`click`,e=>{at&&performance.now()<at.until&&at.el.contains(e.target)&&(at=null,e.stopImmediatePropagation(),e.preventDefault())},{capture:!0});let ct=0,lt=0,ut=!1;Ge(r,`pointerleave`,()=>{ke.size||(U=``,y.hover(``),Ae.set(0,0),Q())}),Ge(r,`pointerdown`,e=>{if(e.button===0){if(!t.reduced&&t.fx!==`off`){let t=e.clientX/T*2-1,n=1-e.clientY/E*2;g.strike(t,n,M),N===`artifact`&&m.strike(t,n,M)}if((L||h.moving)&&Ye(),it(e),Q(),r.setPointerCapture(e.pointerId),r.dataset.pointing=`true`,r.focus({preventScroll:!0}),ct=e.clientX,lt=e.clientY,ke.set(e.pointerId,new H(e.clientX,e.clientY)),Z=xe=0,ut=ke.size>1,J=performance.now(),ke.size===2){q=!1,h.setPeel(!1);let[e,t]=ke.values();Se=e.distanceTo(t)}}}),Ge(r,`pointermove`,e=>{it(e);let t=ke.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.set(e.clientX,e.clientY),ke.size===2){let[e,t]=ke.values(),n=e.distanceTo(t);h.exclusive?h.wheel((Se-n)*3):nt(n/Math.max(Se,1)),Se=n}else q||h.open||(Math.abs(ct-e.clientX)+Math.abs(lt-e.clientY)>(e.pointerType===`touch`?11:6)&&(ut=!0),h.exclusive?h.drag(n,r):rt(n,r))}),Ge(r,`pointerup`,e=>{ke.delete(e.pointerId),e.pointerType===`touch`&&y.hover(``),q&&ot(e),q||h.open||!ut&&performance.now()-J>355?(q=!1,h.setPeel(!1),n.eclipse(_e),Q()):h.exclusive||(ut?N===`artifact`&&lt-e.clientY>67&&lt-e.clientY>Math.abs(e.clientX-ct)*1.2&&n.go(`system`):(it(e),N===`artifact`?n.go(`system`):U&&N===`system`&&n.go(`world/`+U)))}),Ge(r,`lostpointercapture`,e=>{ke.delete(e.pointerId),q&&(q=!1,h.setPeel(!1),n.eclipse(_e),Q())}),Ge(r,`pointercancel`,e=>{ke.delete(e.pointerId),q=!1,h.setPeel(!1),y.hover(``),Q()}),Ge(r,`contextmenu`,e=>{N===`artifact`&&e.preventDefault()});function dt(){_e=!_e,n.eclipse(_e),Q()}Ge(r,`blur`,()=>{q&&(q=!1,h.setPeel(!1),n.eclipse(_e),Q())}),Ge(r,`wheel`,e=>{e.preventDefault(),h.exclusive?(h.wheel(e.deltaY),Q()):N===`artifact`&&e.deltaY>10?n.go(`system`):L||nt(Math.exp(-dn(e.deltaY,-150,150)*.00165))},{passive:!1}),Ge(r,`blur`,()=>delete r.dataset.pointing),Ge(r,`keydown`,e=>{delete r.dataset.pointing;let t=e.key;h.exclusive&&(t.startsWith(`Arrow`)||t===` `||t===`Enter`)?(e.preventDefault(),t===`Enter`?n.go(N===`singularity`?`matrix`:`system`):t===` `?h.act(`pin`):h.drag(t===`ArrowLeft`?40:t===`ArrowRight`?-40:0,t===`ArrowUp`?-38:t===`ArrowDown`?38:0),Q()):(t.startsWith(`Arrow`)&&(e.preventDefault(),rt({ArrowLeft:-24,ArrowRight:24}[t]||0,{ArrowDown:-24,ArrowUp:24}[t]||0)),[`=`,`+`,`-`].includes(t)&&nt(t===`-`?.8:1.23),t===` `&&I&&I!==`sound`&&(e.preventDefault(),n.go(`playPass`)),t===` `&&N===`artifact`&&!e.repeat&&(e.preventDefault(),dt()),t===`Enter`&&N===`artifact`&&n.go(`system`))}),Ge(r,`webglcontextlost`,e=>{e.preventDefault(),O=!0,n.lost()}),Ge(document,`visibilitychange`,()=>{A=performance.now(),Q()});let pt=new ResizeObserver(He);return pt.observe(e),He(),{view:Je,skip:Ye,apply:We,zoom:nt,bend:dt,membrane(e,t){e===`seek`?h.seek(t):h.act(e),h.open&&y.hover(``),Q()},get pinned(){return h.pinned},get crossing(){return h.moving},time(e){y.setDay(e),Q()},invalidate:Q,capture(e){ve=e,Q()},dock(e,t=!1){ye=e,ue=t,Q()},play(e){z=e,De=R,we=M,R===1&&e&&(De=R=0),Q()},scrub(e){R=e,z=!1,L&&Ye(),Q()},camera:()=>({mode:N,target:P,special:I,track:R,ready:W,quality:a.getPixelRatio(),calls:a.info.render.calls,triangles:a.info.render.triangles}),spin(e){oe=+!!e,Q()},get playing(){return z},pause(e){e&&(h.reset(),y.hover(``),n.spatial?.({}),ke.clear(),$=null,q=!1),e&&!D&&qe(),D=e,A=performance.now(),e||Q()},reaction(e){S.pulse.value=e,Q()},dispose(){qe(),O=!0,cancelAnimationFrame(k),c.abort(),pt.disconnect(),b.dispose(),p.dispose(),h.dispose(),g.dispose(),y.dispose(),d.dispose(),ge(o),a.dispose(),r.remove(),Ve.remove();for(let e of Le.values())e.remove()}}}export{gn as startDirector};