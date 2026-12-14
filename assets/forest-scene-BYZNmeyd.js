import{BoxGeometry as e,BufferGeometry as t,Camera as n,CatmullRomCurve3 as r,Color as i,DataTexture as a,Float32BufferAttribute as o,Group as s,HalfFloatType as c,IcosahedronGeometry as l,InstancedMesh as u,LinearFilter as d,LinearMipmapLinearFilter as f,MathUtils as p,Mesh as m,MeshBasicMaterial as h,Object3D as g,PerspectiveCamera as _,PlaneGeometry as v,Points as y,RepeatWrapping as b,Scene as ee,ShaderMaterial as x,SphereGeometry as S,TubeGeometry as C,UnsignedByteType as w,Vector2 as T,Vector3 as E,WebGLRenderTarget as D,WebGLRenderer as O}from"./three.module-CeVBJVoU.js";import{g as k}from"./index-CPQtOs5s.js";import{t as A}from"./terrestrial-reflection-CcsL5jZQ.js";import{n as j,t as M}from"./water-BmjAg0YQ.js";import{t as N}from"./forest-figure-DMCqRHNh.js";function P(e){let t=new Float32Array(65536);for(let n=32;n>=1;n/=2){let r=256/n,i=Float32Array.from({length:r*r},e),a=.12*n**.22;for(let e=0;e<256;e++){let o=Math.floor(e/n),s=(o+1)%r,c=e/n-o;c*=c*(3-2*c);for(let l=0;l<256;l++){let u=Math.floor(l/n),d=(u+1)%r,f=l/n-u;f*=f*(3-2*f);let p=i[o*r+u]*(1-f)+i[o*r+d]*f,m=i[s*r+u]*(1-f)+i[s*r+d]*f;t[e*256+l]+=a*(p*(1-c)+m*c)}}}let n=new Uint8ClampedArray(4*t.length);for(let r=0;r<t.length;r++)n[r*4]=t[r]*228,n[r*4+1]=128+(t[r]-t[r&-256|r+1&255])*815,n[r*4+2]=128+(t[r]-t[(r+256)%t.length])*815,n[r*4+3]=e()*255;let r=new a(new Uint8Array(n.buffer),256,256);return r.wrapS=r.wrapT=b,r.magFilter=d,r.minFilter=f,r.generateMipmaps=r.needsUpdate=!0,r}var F=`
  uniform sampler2D reliefMap;
  uniform vec3 sky,deep,sun,lightTint;
  uniform float time,haze;
  vec3 keyLight=normalize(vec3(.39,.76,-.48));
  float canopy(vec3 p){
    vec2 q=p.xz-vec2(.51,-.63)*p.y;
    float broad=texture2D(reliefMap,q*.021+time*.00076).r;
    float narrow=texture2D(reliefMap,q*.087).r;
    return smoothstep(.425,.67,.68*broad+.32*narrow);
  }
  vec3 dawn(vec3 dir){
    float shaft=pow(max(0.,dot(dir,normalize(vec3(.10,.16,-1.)))),9.);
    float disk=pow(max(0.,dot(dir,normalize(vec3(.18,.33,-1.)))),41.);
    return sky*(.19+.85*shaft+.15*smoothstep(.0,.55,dir.y))
      +sun*(.11*shaft+.68*disk+.11*pow(max(.0,dot(dir,keyLight)),6.));
  }
  vec3 mist(vec3 p,vec3 c){
    vec3 view=p-cameraPosition;
    float dist=length(view);
    vec3 dir=view/max(.01,dist);
    float depth=max(0.,dist-2.8);
    float low=1.-smoothstep(.0,3.4,p.y);
    float fog=1.-exp(-haze*.045*depth*(.87+low*.44));
    return mix(c,dawn(dir),fog*fog);
  }
`,I=p.lerp,{PI:L,cos:R,sin:z,max:B,min:V,abs:H,sqrt:U}=Math,W=2*L,G=(e,t,n)=>new E(e,t,n);function K(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var q={amazon:[`#050f11`,`#53747b`,`#8bb6a5`,`#255445`,`#e6f5ff`,`#ffb870`,1.04,12],congo:[`#0d0e15`,`#696071`,`#beac90`,`#51593b`,`#ffe9d4`,`#ffc087`,1.18,10],mist:[`#060e16`,`#5b758d`,`#96c9d7`,`#2c5155`,`#e5f5ff`,`#caf2ff`,.78,15],borneo:[`#031117`,`#40697b`,`#78bab4`,`#185659`,`#d9fff7`,`#bcfff6`,.94,13],temperate:[`#0c1017`,`#576974`,`#9caa94`,`#2b4d3f`,`#ffebd1`,`#ffc889`,.64,19],coastal:[`#09111a`,`#66707c`,`#b4b3a6`,`#3c5c4d`,`#ffebcc`,`#fbc481`,.77,8]};function te(e,t){let[n,r,a,o,s,c,l,u]=q[e]||q.amazon,d=K(t),f=e=>new i(e).offsetHSL((d()-.5)*.021,0,0),m=f(r),h=e===`coastal`?1.72:e===`mist`?.94:e===`temperate`?1.17:1.34,g=d()*2,_=e=>.74*z(e*.21+g)-.31*z(e*.31-.1*g),v=e=>_(e)+1.04+.85*z(e*.26+g);return{deep:f(n),sky:m,light:f(a),leaf:f(o),sun:f(s),pollen:f(c),girth:l,height:u,id:e,seed:t,wave:g,path:_,water:v,level:(e,t)=>{let n=e-v(t),r=H(n),i=h*(n<0?1:1.6)+.21*z(t*.82),a=p.smoothstep(r,i-.54,i+.87),o=.22*z(e*1.4+t*.19)+.17*R(t*.92-e*.28)+.031*z(e*7.8+t*2.4),s=(.33+.37*z(t*.33+g))*p.smoothstep(r,3,9);return V(-.46+.74*a+(o+s)*a,.12+p.smoothstep(H(_(t)-e),.81,1.88)*1.74)}}}function J(){let e=[],n=[],r=[],i=[],a=0;return{pos(t,i,o,s,c,l,u=0,d=0,f=0){return e.push(t,i,o),n.push(s,c,l),r.push(u,d,f),a++},pair(e,t,n,r){i.push(e,t,n,t,r,n)},build(){let a=new t;for(let[t,i]of[[`position`,e],[`normal`,n],[`mark`,r]])a.setAttribute(t,new o(i,3));return i.length&&a.setIndex(i),a}}}function Y(e,t,n,i,a){t.length===3&&n[0]>.048&&(t=new r(t).getPoints(6),n=t.map((e,t)=>t<3?I(n[0],n[1],t/3):I(n[1],n[2],(t-3)/3)));let o=G(0,0,0),s=G(0,0,0),c=G(0,0,0),l=0,u=0,d=0;for(let r=0;r<t.length;r++){s.copy(t[V(t.length-1,r+1)]).sub(t[B(0,r-1)]).normalize(),r===0&&o.set(.32,.06,.95),c.crossVectors(o,s).normalize(),o.crossVectors(s,c).normalize();let f=t[r];r>0&&(d+=f.distanceTo(t[r-1]));for(let t=0;t<=i;t++){let s=W*t/i,p=o.x*R(s)+c.x*z(s),m=o.y*R(s)+c.y*z(s),h=o.z*R(s)+c.z*z(s),g=n[r]*(1+.068*z(5*s+d*.6)+.046*R(s*3)),_=e.pos(f.x+p*g,f.y+m*g,f.z+h*g,p,m,h,s,d,a);t||(u=_),r>0&&t>0&&e.pair(l+t-1,l+t,u+t-1,u+t)}l=u}}function X(e,t,n,r,i,a,o,s=5){let c=0,l=R(n),u=z(n),d=o*2-1;for(let n=0;n<=s;n++){let f=n/s,p=f*r,m=i*(.005+z(f*L)**.91)*(1.34-f*.61),h=z(f*L)*(.18+o*.19)+a*f-.12*f*f,g=R(f*L)*(.18+o*.19)*L+a-.24*f,_=t.y+r*h,v=0;for(let i=-1;i<=1;i++){let a=i*m+r*.26*f*f*d,s=t.x+l*p-a*u,h=t.z+u*p+a*l,y=.47*i-.74*f*d,b=e.pos(s,_-m*(.35*H(i)-i*f*d),h,-u*y-l*g,1,l*y-u*g,o,f,i);i===-1&&(v=b),n&&i>-1&&e.pair(c+i,c+i+1,b-1,b)}c=v}}var Z=`
  varying vec3 wp,wn,f;
  attribute vec3 mark;
  uniform float time,wind;
  void main(){
    wp=position;wn=normal;f=mark;
    #ifdef LEAF
      wp+=vec3(.095*sin(time*.76+position.z*.42),.06*cos(.62*time+position.x*2.5),.04*sin(time+position.y))*f.y*wind;
    #endif
    gl_Position=projectionMatrix*modelViewMatrix*vec4(wp,1.);
  }`,ne=`
  ${F}
  varying vec3 wp,wn,f;
  uniform vec3 leaf;
  uniform float mirrored;
  void main(){
    if(mirrored>.5&&wp.y<.0)discard;
    vec3 N=normalize(wn),V=normalize(cameraPosition-wp);
    float spot=canopy(wp);
    vec3 H=normalize(keyLight+V);
    vec3 c;
    #ifdef LEAF
      float mid=abs(f.z);
      vec4 cuticle=texture2D(reliefMap,vec2(f.z*.13,f.y*.45+f.x));
      float vein=(1.-smoothstep(.0,.034,mid))*.6+
        .29*pow(.5+.5*cos((f.y-.17*mid+.055*mid*mid)*112.),7.);
      float edge=smoothstep(.973,.996,mid);
      float holes=smoothstep(.63,.72,cuticle.r)*smoothstep(.55,.98,mid);
      if(holes>.54)discard;
      N=normalize(N+vec3(cuticle.g-.5,.0,cuticle.b-.5)*.36);
      if(dot(N,V)<.0)N=-N;
      float back=max(.0,dot(-N,keyLight));
      float front=max(.0,dot(N,keyLight));
      float gloss=pow(max(.0,dot(H,N)),29.);
      float rim=pow(clamp(1.-dot(N,V),.0,1.),3.);
      c=mix(leaf,lightTint,.19*f.x)*(.16+.95*spot*(.19+front+.57*back));
      c*=mix(.25,1.,f.y)*(.59+.63*cuticle.r+.29*vein);
      c+=sun*(.24*gloss+.042*rim+.011*edge)*(.09+.91*spot);
    #elif defined(BARK)
      // The stem generator duplicates the UV seam. Follow the growth of
      // every branch instead of projecting across a slanted trunk.
      vec2 q=vec2(f.x/6.2831853,f.y);
      vec4 broad=texture2D(reliefMap,q*vec2(1.,.064));
      vec4 furrow=texture2D(reliefMap,q*vec2(4.,.24)+.097*broad.r);
      float crevice=smoothstep(.28,.49,furrow.r);
      float moss=smoothstep(.53,.66,broad.r*.72+furrow.r*.28+f.z*.06);
      vec3 tangent=normalize(vec3(N.z,.01,-N.x));
      N=normalize(N+tangent*(furrow.g-.5)*1.48+vec3(.0,(broad.b-.5)*.42,.0));
      float front=max(dot(N,keyLight),0.);
      float rim=pow(clamp(1.-abs(dot(N,V)),.0,1.),3.);
      float gloss=pow(max(.0,dot(N,H)),17.);
      c=mix(vec3(.052,.042,.037),leaf*.82,moss);
      c*=(.11+.58*front)*(.45+.74*spot)*(.34+.66*crevice);
      c*=.44+.56*smoothstep(-.15,1.3,wp.y);
      c+=sun*(.075*gloss+.041*rim)*(.15+.85*spot)*furrow.r;
      c+=sky*.12*rim;
    #else
      vec4 mineral=texture2D(reliefMap,wp.xz*.29);
      vec4 grit=texture2D(reliefMap,wp.xz*2.34);
      N=normalize(N+vec3(mineral.g-.5,.0,mineral.b-.5)*.62);
      float front=max(dot(N,keyLight),.0);
      float glint=pow(max(.0,dot(N,H)),16.);
      c=mix(vec3(.014,.013,.012),leaf*.51,mineral.r)*(.33+.73*front*spot);
      c*=.24+.77*grit.r;
      c+=sun*.17*spot*glint;
      c*=.38+.62*smoothstep(-.07,.42,wp.y);
    #endif
    gl_FragColor=vec4(mist(wp,c),1.);
    #include <colorspace_fragment>
  }`;function Q(e,t,n,r){let i=new x({uniforms:r,defines:n,side:2,vertexShader:Z,fragmentShader:ne}),a=new m(t,i);e.add(a)}function re(e,n,i,a){let{id:s,seed:c,level:u,path:d,water:f,girth:m,height:h,wave:g}=n,_=K(c),b=K(c+718),ee=[],S=J(),C=J(),w=[],T=[],E=a?41:73,D=s===`temperate`,O=s===`coastal`,k=s===`borneo`,A=new v(58,69,144,186).rotateX(-L/2),j=A.attributes.position;for(let e=0;e<j.count;e++){let t=j.getX(e),n=j.getZ(e)-15,r=p.smoothstep(H(t),8,26);j.setXYZ(e,t,u(t,n)+r*(5.8+1.21*z(n*.54)+.82*R(n*.73+t)),n)}A.computeVertexNormals(),A.setAttribute(`mark`,new o(new Float32Array(j.count*3),3)),Q(e,A,{},i);function M(e,t,n,r,i,a,o,s=_()){for(let c=0;c<o;c++){let o=_()*W,c=_()*2-1,l=(.45+.55*_())*U(1-c*c)*(.78+.14*R(o*3)+.12*z(c*6+o*5)),u=e+R(o)*r*l,d=n+z(o)*r*l,f=t+c*i;w.push(u,f,d),T.push(a*(.45+_()*.92),s*.6+_()*.4,_())}}for(let e=0;e<E;e++){let t=e%2==0?1:-1,n=e<31?7.1-e*1.48:-42+_()*53,i=e<31?2.75+_()*1.63:5.2+_()*14.34,o=d(n)+t*i+(t===1?.75:0),c=u(o,n)-.23,l=(.51+.72*_())*h,f=(_()-.4)*1.8,p=(_()-.5)*1.5,g=_()-.5,v=(.14+_()**1.3*.66)*m,y=e<31?13:6,x=_(),w=[],T=[],E=_()*L,k=e=>G(o+f*e+.39*z(e*5.7+E)*e+g*1.7*z(e*3.5),c+l*e,n+p*e+.57*z(e*5.72)*e);for(let e of[0,.035,.075,.14,.25,.33,.43,.57,.68,.76,.84,.92,1])w.push(k(e)),T.push(v*(1.01-.78*e+.78*Math.exp(-34*e)));if(Y(S,w,T,y,x),e<31)for(let e=0;e<(O?10:6);e++){let r=W*e/(O?10:6)+E,i=(.8+_()*1.49)*(s===`congo`?1.77:O?2.13:1),a=o+R(r)*i,f=n+z(r)*i;if((a-d(f))*t<1.12)continue;let p=(s===`congo`?3.7:O?2.39:1.55)*(.62+.69*b()),m=G(I(o,a,.39)-.28*z(r),c+p*(.19+.31*b()),I(n,f,.42)+.27*R(r)),h=G(a,u(a,f)-.36,f);if(Y(S,[k(p/l),m,h],[v*.44,v*(O?.17:.32),.035],7,x),b()>.36){let e=h.clone().add(G(.61*z(r),-.22,-.61*R(r)));Y(S,[m,m.clone().lerp(e,.41).add(G(.24*z(r),.12,.32*R(r))),e],[v*.23,.079,.012],5,x)}}let A=D?11:7;for(let t=0;t<A;t++){let n=.26+t/A*.67,i=k(n),o=t*2.4+E,c=(1.64+_()*2.34)*(D?1-n*.75:1),l=k(n).add(G(R(o)*c,D?.1:.51+_()*2.64,z(o)*c)),u=i.clone().lerp(l,.55).add(G(_()-.5,(D?-.31:.11)-_()*.43,_()-.5));if(H(l.x-d(l.z))<1.8&&l.y<4.7&&(l.y+=2.65),H(u.x-d(u.z))<1.71&&(u.y=B(u.y,3.33)),Y(S,[i,u,l],[v*.34,.13*v,.018],5,x),e<31&&i.y<10){let e=u.clone().lerp(l,.24);for(let t=0;t<(a?1:3);t++){let n=o+(.29+b())*(t%2==0?-1:1),r=e.clone().add(G(R(n)*(1+b()),.28+b(),z(n)*(1+b())));Y(S,[e,e.clone().lerp(r,.37).add(G(.32*b(),-.32,.15*b())),r],[.064*v,.036*v,.005],4,x),ee.push(r)}}let f=D?1.34:O?1.7:2;for(let t=0;t<(e<31?3:1);t++){let t=l.clone().add(G((_()-.5)*.83,_()*.4,(_()-.5)*.63)),n=f*(.39+.58*_());if(M(t.x,t.y,t.z,n,.35*n+.25,1.12,a?26:e<31?82:43),!(e>=31&&a))for(let n=0;n<(e<31?10:5);n++)X(C,t,_()*W,.29+_()*.67,.06+_()*.13,-.24+.4*_(),_(),3)}if(e<31&&_()<(s===`mist`?.75:.27)){let e=l.clone(),t=[e];for(let n=1;n<=5;n++){let r=e.clone().add(G(.29*z(n*.95+o),-n*.92,.35*R(n+o)));if(r.y<.35||H(r.x-d(r.z))<1.38)break;t.push(r),_()>.42&&M(r.x,r.y,r.z,.27,.4,.74,20)}if(t.length>1){let e=a?t:new r(t).getPoints(t.length*3);Y(S,e,e.map((t,n)=>.027-.024*n/(e.length-1)),4,.98)}}}}for(let e=0;e<(a?460:830);e++){let t=10-_()*42,n=e%2==0?-1:1,r=d(t)+n*(1.2+_()**1.9*8.9),i=u(r,t);if(i<.02)continue;let o=.24+_()**2*.97,s=G(r,i-.04,t),c=_()*W;for(let e=0;e<(a?5:9);e++)X(C,s,c+e*2.4,o*(.49+.6*_()),o*(.04+_()*.1),.24+_()*.69,_(),a?4:7);_()>.42&&M(r,i+.34*o,t,.73*o,.43*o,.72,a?12:43)}if(k)for(let e=0;e<12;e++){let t=(e%2==0?1:-1)*(5+_()*6),n=-6-e*2.6,r=3+_()*9.3;Y(S,[G(t,-.4,n),G(t+.28,r*.52,n-.4),G(t-.42,r*.88,n),G(t-.74,r,n)],[2.8,2.44,1.67,.047],11,.8),M(t-.45,r,n,2.34,1.24,.91,550)}for(let e of ee)M(e.x,e.y,e.z,.79,.27,.93,a?23:62);let N=K(c+163);for(let e=0;e<153;e++){let t=e%2==0?1:-1,n=e<91?7-N()*41:-26-N()*21,r=d(n)+t*((e<91?6.4:0)+N()*17),i=.07+N()**1.5*.49,o=h*(.9+N()*.95),s=(N()-.5)*3;Y(S,[G(r,-.4,n),G(r+s*.12,.25*o,n+.21),G(r+s*.39,.62*o,n-.11),G(r+s,o,n)],[1.37*i,i,.63*i,.12*i],5,.63),e%2==0&&M(r,1.6+_()*1.7,n,2.66,1.97,2.91,a?72:190)}let P=K(c+334),V=J(),q=new l(1,1),te=q.attributes;for(let e=0;e<(a?194:448);e++){let t=8-P()*38,n=e%2==0?-1:1,r=f(t)+n*((O?1.72:s===`mist`?.94:D?1.17:1.34)*(n<0?1:1.6)+P()*1.3-.41),i=u(r,t);if(i<-.29||H(r-d(t))<1.2)continue;let a=.03+P()**2*.32,o=W*P(),c=.21+P()*.52,l=G(),p=G();for(let e=0;e<te.position.count;e++){l.fromBufferAttribute(te.position,e);let n=.87+.16*z(l.z*4.3+l.x*6.5+o);l.multiplyScalar(a*n),l.y*=c,l.z*=.71,p.fromBufferAttribute(te.normal,e),p.y/=c,p.z/=.71,V.pos(r+l.x*R(o)-l.z*z(o),i+l.y,t+l.x*z(o)+l.z*R(o),p.x*R(o)-p.z*z(o),p.y,p.x*z(o)+p.z*R(o))}}q.dispose(),Q(e,V.build(),{},i),Q(e,S.build(),{BARK:1},i),Q(e,C.build(),{LEAF:1},i);let Z=new t;Z.setAttribute(`position`,new o(w,3)),Z.setAttribute(`spore`,new o(T,3));let ne=new x({uniforms:i,depthWrite:!1,transparent:!0,blending:1,vertexShader:`
      ${F}
      uniform float wind,travel,sizeScale,presence;
      varying vec2 slope;
      uniform vec2 pointer;
      uniform vec3 leaf;
      attribute vec3 spore;
      varying vec4 tint;
      void main(){
        vec3 p=position;
        float phi=time*.47+p.y*.29+spore.z*6.28;
        vec2 wake=p.xz-cameraPosition.xz;
        float dynamic=(1.-smoothstep(.0,4.8,length(wake)))*travel;
        p.xz+=vec2(cos(phi),sin(phi*1.48))*(.048+dynamic*.32)*wind;
        p.y+=(.096*sin(p.x*1.35+time*.46)+dynamic*spore.z*.28)*wind;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec4 clip=projectionMatrix*mv;
        vec2 delta=clip.xy/max(.1,clip.w)-pointer;
        float force=(1.-smoothstep(.02,.4,length(delta)))*wind*presence*(1.-smoothstep(2.,17.,-mv.z));
        mv.xy+=vec2(delta.x-delta.y*.37,delta.y+delta.x*.37)*force*1.72;
        gl_Position=projectionMatrix*mv;
        float faraway=1.-smoothstep(21.,46.,-mv.z);
        float dapple=pow(.5+.5*sin(p.x*1.57+p.z*.87+p.y*.56),2.);
        float angle=spore.z*6.28;
        slope=vec2(cos(angle),sin(angle));
        vec3 base=mix(leaf,lightTint,spore.y*.17)*(.04+.32*dapple+spore.z*.12);
        tint=vec4(mist(p,base),(.55+.37*spore.y)*faraway*smoothstep(.25,2.,-mv.z));
        gl_PointSize=clamp((spore.x*sizeScale*79.)/max(1.,-mv.z),1.,29.);
      }`,fragmentShader:`
      varying vec4 tint;
      varying vec2 slope;
      void main(){
        vec2 p=gl_PointCoord-.5;
        vec2 q=mat2(slope.x,slope.y,-slope.y,slope.x)*p;
        float dd=abs(q.x)*1.95+q.y*q.y*2.;
        if(dd>.5)discard;
        float edge=1.-smoothstep(.28,.5,dd);
        gl_FragColor=vec4(tint.rgb*(.86+.28*edge),tint.a*edge);
        #include <colorspace_fragment>
      }`}),re=new y(Z,ne);re.renderOrder=1,e.add(re)}function ie(e,n,r,i){let a=K(n.seed+12),s=n.path(-17.3),c=i?5200:13900,l=[],u=[],d=8+Math.floor(a()*7),f=a()*.45+.65;for(let e=0;e<c;e++){let t=e%d*2.3999,n=.5+.5*Math.cos(5*t),r=a(),i=.24+n*.25,o=Math.max(0,(r-i)/(1-i)),c=t+f+Math.sin(r*7+t)*.23,p=.1+o**1.38*(3.18-.69*n)+.32*Math.exp(-14*r),m=Math.floor(a()*4)*1.57+t,h=Math.max(0,(o-.34)*1.5)**1.36,g=a()**2*(.14+h*.67),_=r*7.6,v=s-.18+.32*Math.sin(_)+Math.cos(c)*p+Math.cos(m)*h+g*(a()-.5),y=-17.3+.21*Math.cos(_)+Math.sin(c)*p+Math.sin(m)*h+g*(a()-.5),b=.53+r*(4.74+n*1.86)+o*.28*Math.sin(_+t)+Math.sin(m*4.3)*h*.68+g*(a()-.5);l.push(v,b,y),u.push(a(),r,a())}let p=new t;p.setAttribute(`position`,new o(l,3)),p.setAttribute(`identity`,new o(u,3));let m=new x({uniforms:r,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
      attribute vec3 identity;
      varying vec4 ink;
      uniform float time,wind,sizeScale,arrival,presence;
      uniform vec3 pollen,leaf,sun,lightTint;
      uniform vec2 pointer;
      void main(){
        float leafMass=identity.y;
        float phi=identity.x*6.283+time*.34;
        float packedMass=smoothstep(.0,.54,arrival+.22-identity.y*.59);
        vec3 rest=vec3(cos(phi)*3.1,.23+sin(phi)*.15,sin(phi)*4.);
        vec3 p=position;
        p.xz+=rest.xz*(1.-packedMass);
        p.y=mix(rest.y,p.y,packedMass);
        p.xz+=vec2(cos(phi+p.y),sin(phi))*leafMass*.059*wind;
        p.x+=.12*leafMass*sin(time*.71+p.y)*wind;
        vec4 view=modelViewMatrix*vec4(p,1.);
        vec4 clip=projectionMatrix*view;
        vec2 off=clip.xy/max(.01,clip.w)-pointer;
        float wake=(1.-smoothstep(.0,.34,length(off)))*wind*presence;
        view.xy+=off*wake*(1.+2.1*identity.x);
        gl_Position=projectionMatrix*view;
        float pointLight=.5+.5*pow(.5+.5*sin(3.*phi),4.);
        vec3 c=mix(sun,pollen,.18+leafMass*.5+.19*identity.x);
        ink=vec4(c,pointLight*(.016+.61*packedMass)*(.03+.97*arrival)*(.38+.62*identity.x));
        gl_PointSize=clamp((1.33+identity.z*2.96)*sizeScale*8./max(1.,-view.z),.7,15.);
      }`,fragmentShader:`
      varying vec4 ink;
      void main(){
        float radius=distance(gl_PointCoord,vec2(.5));
        gl_FragColor=vec4(ink.rgb,ink.a*(1.-smoothstep(.015,.5,radius)));
      }`}),h=new y(p,m);h.renderOrder=5,e.add(h)}function ae(e,t){let r=!t&&e.extensions.has(`EXT_color_buffer_float`),i=new D(64,64,{depthBuffer:!0,samples:t?0:2,type:r?c:w}),a=M(e.domElement),o={...a.uniforms,wet:{value:!1},frame:{value:i.texture},texel:{value:new T(1/640,1/480)}},s=new m(new v(2,2),new x({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:j+`
      varying vec2 st;
      uniform bool wet;
      uniform sampler2D frame;
      uniform vec2 texel;
      float hash(vec2 p){vec3 u=fract(p.xyx*.1031);u+=dot(u,u.yzx+33.33);return fract((u.x+u.y)*u.z);}
      void main(){
        vec2 uv=st-.5;
        float v=dot(uv,uv);
        vec2 p=st;
        vec3 c;
        if(wet){
          vec2 warp=vec2(0.), split=vec2(0.);
          waterBend(st,warp,split);
          p+=warp;
          c=vec3(texture2D(frame,p+split).r,texture2D(frame,p).g,texture2D(frame,p-split).b);
        }else c=texture2D(frame,p).rgb;
        vec3 halo=vec3(0.);
        for(int i=0;i<10;i++){
          float n=float(i),a=2.399963*n;
          vec2 sampleAt=p+vec2(cos(a),sin(a))*(2.+n*1.18)*texel;
          vec3 hit=texture2D(frame,sampleAt).rgb;
          halo+=max(hit-.25,vec3(0.));
        }
        c+=halo*.052;
        c*=mix(1.12,.42,smoothstep(.04,.47,v));
        // Gentle film shoulder. Keep the toe cool, and apply dither after
        // conversion so shadow detail never sparkles along the boardwalk.
        c=1.-exp(-c*1.27);
        c=pow(max(c,vec3(.0)),vec3(1.11,1.067,1.052));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(hash(floor(gl_FragCoord.xy))-.5)*.017;
      }`}));s.frustumCulled=!1;let l=new n;return{resize(e,t){i.setSize(e,t),o.texel.value.set(1/e,1/t)},draw(t,n){e.setRenderTarget(i),e.render(t,n),e.setRenderTarget(null),o.wet.value=a.update(),e.render(s,l)},dispose(){a.dispose(),i.dispose(),s.material.dispose(),s.geometry.dispose()}}}var oe=2*Math.PI,se=(e,t,n)=>new E(e,t,n),ce={fern:`#70df94`,copper:`#ee9a5c`,glacier:`#87e0f4`,indigo:`#ac9cfa`},le=e=>{let t=new Set,n=new Set;e.traverse(e=>{e.geometry&&t.add(e.geometry),e.material&&n.add(e.material),e.isInstancedMesh&&e.dispose()});for(let e of t)e.dispose();for(let e of n)e.dispose();e.clear()},$=(e,t,n)=>{let r=new m(t,n);return e.add(r),r};function ue(e,t){let n=$(e,new S(67,24,16),new x({uniforms:t,side:1,depthWrite:!1,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position-cameraPosition;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${F}
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(dawn(normalize(direction)),1.);
        #include <colorspace_fragment>
      }`}));n.renderOrder=-2}function de(t,n,i){let a=K(i.seed+311),{path:o}=i,s=(e=!1)=>new x({uniforms:n,defines:e?{METAL:1}:{},vertexShader:`
      varying vec3 p,n;
      varying float plank;
      varying vec2 st;
      void main(){
        st=uv;n=normal;plank=0.;
        vec4 pt=vec4(position,1.);
        #ifdef USE_INSTANCING
          pt=instanceMatrix*pt;
          plank=fract(sin(instanceMatrix[3].z*12.4)*427.73);
          n=mat3(instanceMatrix)*normal;
        #endif
        p=pt.xyz;
        gl_Position=projectionMatrix*modelViewMatrix*pt;
      }`,fragmentShader:`
      ${F}
      uniform vec3 walker;
      varying vec3 p,n;
      varying float plank;
      varying vec2 st;
      void main(){
        vec3 V=normalize(cameraPosition-p);
        vec3 N=normalize(n);
        float cover=canopy(p);
        vec3 c;
        #ifdef METAL
          float rim=pow(clamp(1.-abs(dot(N,V)),.0,1.),2.);
          float glint=pow(max(.0,dot(normalize(keyLight+V),N)),24.);
          float reflection=smoothstep(.2,.88,reflect(-V,N).y);
          c=vec3(.006,.009,.012)+sky*(.06+.21*rim)+sun*(.19*reflection+.72*glint)*(.25+.75*cover);
          c*=.24+.76*smoothstep(.0,.77,p.y);
        #else
          // Keep the grain local to each board, even on the turns.
          vec2 q=st*vec2(.18,.7)+vec2(0.,plank);
          vec4 stain=texture2D(reliefMap,p.xz*vec2(.075,.2));
          vec4 wood=texture2D(reliefMap,q+stain.r*.077);
          vec4 grain=texture2D(reliefMap,q*vec2(2.2,1.73)+wood.r*.031);
          float edge=smoothstep(.0,.057,min(st.y,1.-st.y));
          float rain=smoothstep(.34,.66,stain.r*.52+wood.r*.48);
          N=normalize(N+vec3(.017*(grain.g-.5),.0,.092*(grain.b-.5)));
          vec3 reflected=reflect(-V,N);
          float side=pow(max(.0,reflected.y),.42);
          float gleam=pow(max(.0,dot(reflected,normalize(vec3(.06,.24,-1.)))),18.);
          float spec=(.008+.21*gleam)*(.21+.79*rain)*(.19+.81*cover);
          c=mix(vec3(.024,.018,.014),vec3(.076,.052,.035),plank)*(.24+.62*wood.r+.14*grain.r)*(.32+.76*cover);
          c+=sun*spec*(.32+.68*grain.r)+sky*.12*side*rain;
          c*=.32+.68*edge;
          c*=.51+.49*smoothstep(.0,.21,min(st.x,1.-st.x));
          c*=.16+.84*max(.0,N.y);
          vec2 shadow=(p.xz-walker.xz-vec2(-.06,.11))*vec2(2.71,1.44);
          c*=1.-.89*exp(-dot(shadow,shadow));
        #endif
        gl_FragColor=vec4(mist(p,c),1.);
        #include <colorspace_fragment>
      }`}),c=s(),l=s(!0);function d(e,n,r){let i=new u(e,n,r.length),a=new g;r.forEach(([e,t,n,r,o,s,c],l)=>{a.position.set(e,t,n),a.scale.set(r,o,s),a.rotation.y=c,a.updateMatrix(),i.setMatrixAt(l,a.matrix)}),t.add(i)}let f=[],p=[],m=[],_=[];for(let e=0;e<211;e++){let t=10-e*.22,n=o(t),r=Math.atan2(o(t+.1)-o(t-.1),.2);if(f.push([n,.32,t,1.82+.027*a(),.105,.213,r]),e%11==0)for(let e of[-1,1]){let i=n+.865*e;p.push([i,.2,t,.038,1.26,.065,r]),p.push([i,.394,t,.075,.042,.143,r]),p.push([i,.806,t,.052,.066,.124,r]),m.push([i,.758,t,.043,.021,.069,r]),_.push(i,.758,t+.029)}}d(new e,c,f),d(new e,l,p),d(new e,new h({color:`#ffd4a0`}),m);for(let e of[-1,1]){let n=new r(Array.from({length:64},(t,n)=>{let r=10-n*.735;return se(o(r)+.865*e,.84,r)}));$(t,new C(n,144,.022,9),l);let i=new C(n,144,.0038,5);for(let e of[-.22,-.37])$(t,i,l).position.y=e}return _}function fe(e,n,r,i,a){let s=K(r.seed+912),c=[],l=[],u=(e,t,n,r,i)=>{c.push(e,t,n),l.push(s()*oe,r,i)};for(let e=0;e<a.length;e+=3)u(...a.slice(e,e+3),1.3,2);for(let e=0;e<(i?480:963);e++){let e=10-s()*45;u(r.path(e)+(s()-.5)*16,.14+s()**2*7,e,.63+s()*.82,0)}for(let e=0;e<207;e++){let t=8-s()*33,n=r.path(t)+(e%2?1:-1)*(1.15+s()*3.3);u(n,Math.max(.07,r.level(n,t)+.23*s()),t,.57+s(),1)}let d=new t;d.setAttribute(`position`,new o(c,3)),d.setAttribute(`state`,new o(l,3));let f=new x({uniforms:n,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
      attribute vec3 state;
      uniform vec3 pollen,lightTint,sun;
      uniform float time,wind,sizeScale;
      varying vec4 tone;
      void main(){
        float phase=state.x+time*.72;
        vec3 p=position;
        if(state.z<.5)p+=.37*wind*vec3(sin(phase+p.y),sin(phase*.67+p.x),cos(phase*.73));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float d=-mv.z;
        gl_Position=projectionMatrix*mv;
        float brightness=.65+.35*sin(phase*2.3+p.z*1.2);
        float lamp=step(1.5,state.z);
        vec3 color=mix(mix(sun,pollen,.18+.63*state.z),vec3(1.,.53,.24),lamp);
        tone=vec4(color,(.06+.47*brightness*brightness+lamp*.12)*smoothstep(.48,2.,d)*(1.-smoothstep(13.,37.,d)));
        gl_PointSize=clamp((36.+lamp*91.)*sizeScale*state.y/max(1.,d),2.,93.);
      }`,fragmentShader:`
      varying vec4 tone;
      void main(){
        float d=length(gl_PointCoord-.5);
        float core=(1.-smoothstep(.012,.048,d));
        float energy=.39*exp(-13.*d)+core*.98;
        gl_FragColor=vec4(tone.rgb+vec3(.33,.35,.34)*core,tone.a*energy);
      }`}),p=new y(d,f);p.renderOrder=4,e.add(p)}function pe(e,n,r){let i=K(r.seed+37),a=new t,s=[],c=[];for(let e=0;e<20;e++){let t=-1.5-e*1.18,n=-4.2+i()*6.8,r=.3+i()*3.77,a=6.94+i()*.28;for(let[e,i]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])s.push(n+i*a+e*r*(1-.5*i),-.5+13.8*i,t),c.push(e,i)}a.setAttribute(`position`,new o(s,3)),a.setAttribute(`uv`,new o(c,2));let l=$(e,a,new x({uniforms:n,side:2,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      varying vec2 st;
      varying vec3 p;
      uniform float time;
      void main(){
        st=uv;p=position;
        p.x+=.14*sin(time*.2+p.z*.11);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 st;varying vec3 p;
      uniform vec3 sun;uniform float time;
      uniform sampler2D reliefMap;
      void main(){
        float veil=texture2D(reliefMap,vec2(st.x*.52+.25*p.z+time*.0017,st.y*.23)).r;
        float ray=exp(-5.*st.x*st.x)*(.46+.69*veil);
        float edge=smoothstep(.0,.14,st.y)*(1.-smoothstep(.76,1.,st.y));
        float distance=abs(p.z-cameraPosition.z);
        float fade=smoothstep(1.4,4.,distance)*(1.-smoothstep(17.,32.,distance));
        gl_FragColor=vec4(sun,ray*edge*fade*.037);
      }`}));l.renderOrder=3,l.material.forceSinglePass=!0}function me(e,t){return $(e,new v(54,56).rotateX(-Math.PI/2).translate(0,0,-12),new x({uniforms:t,vertexShader:`varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
        varying vec3 p;uniform vec3 sky,lightTint,deep;
        uniform vec2 pixels;uniform sampler2D reflection;
        uniform float time;
        uniform sampler2D reliefMap;
        void main(){
          vec2 uv=gl_FragCoord.xy/pixels;
          float f=pow(1.-abs(normalize(cameraPosition-p).y),2.);
          vec2 wave=texture2D(reliefMap,p.xz*vec2(.13,.49)+time*vec2(.0034,-.017)).gb-.5;
          wave+=.54*(texture2D(reliefMap,p.xz*vec2(.26,1.1)+time*vec2(-.01,.009)).gb-.5);
          vec2 flow=wave*vec2(.021,.047);
          vec3 reflected=texture2D(reflection,uv+flow).rgb;
          reflected=mix(reflected,texture2D(reflection,uv+flow*2.3).rgb,.26);
          vec3 c=deep*.36+sky*.035+reflected*(.35+.56*f);
          c+=lightTint*.089*smoothstep(.16,.32,wave.y);
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`}))}function he(e,t,n=100557,{quality:r=`high`,slug:a=``}={}){let o=document.createElement(`canvas`),c=o.getContext(`webgl2`,{antialias:!0,powerPreference:`high-performance`});if(!c)throw Error(`Forest graphics unavailable. Using the still clearing.`);let l=new O({canvas:o,context:c,antialias:!0,powerPreference:`high-performance`});l.domElement.setAttribute(`aria-hidden`,`true`);let u=r===`performance`||innerWidth<770,d=new _(54,1,.12,86),f=e.parentElement?.querySelector(`.grovecap`),m=new s,h=new ee;h.add(m);let g=A(m,0,u),v=r===`performance`?null:ae(l,u),y=new T,b=new T,x=new E,S={...g.uniforms,mirrored:{value:0},walker:{value:se(200,0,0)},reliefMap:{value:P(K(n+804))},arrival:{value:0},time:{value:0},wind:{value:+!t},travel:{value:0},pointer:{value:b},presence:{value:0},sizeScale:{value:1},seed:{value:n%5717/5717},sky:{value:null},lightTint:{value:null},leaf:{value:null},deep:{value:null},sun:{value:null},pollen:{value:null},haze:{value:1},suit:{value:new i(ce.glacier)}},C=me(h,S),w=new AbortController,D={entry:[9,3.4,2.91],walk:[4.45,1.94,2.07],clearing:[-6.85,2.02,3.31]},j={z:9,y:3,ty:3,amount:0},M=!1,F=1,I=null,L,R=!1,z=!1,B=!1,V=`entry`,H=null,U=0,W=0,G=matchMedia(`(prefers-reduced-motion: reduce)`),q=()=>!!t||G.matches;function J(t,n=!1){if(R||z||!I||!L||!e.clientWidth)return;let r=q()?0:t/1e3,i=Math.max(.01,Math.min(.15,(t-W)/1e3));W=t,S.time.value=r,S.wind.value=+!q(),b.lerp(y,1-Math.exp(-i*7.2)),S.presence.value=p.lerp(S.presence.value,+M,1-Math.exp(-i*7.2));let a=q()?0:b.x*p.clamp(d.aspect,.46,1),o=q()?0:b.y,{z:s,y:c,ty:f,amount:m}=j,_=q()?0:.078*Math.sin(r*.49),ee=B?-.62*F:0,w=m>.01&&!q(),{path:T}=I;S.travel.value=w?m:0,S.arrival.value=p.smoothstep(3-s,.2,9.76),d.position.set(T(s)+_+ee+a*.21,c+(B?.34:0)+.017*Math.sin(r*1.5),s);let E=1-p.smoothstep(d.aspect,.54,1.18),D=T(s-9)+(B?.32*F:0);if(E&&B){let e=d.position.x,t=e+(T(s-4.67)+.272*F-e)*11/4.67,n=e+(T(-17.3)-e)*11/(s+17.3);D=p.lerp(D,p.lerp(t,n,.49*S.arrival.value),E)}let O=f+o*(.87-.53*E)-(B?.49+.54*E:0);if(d.lookAt(x.set(D+a*(1.46-.97*E),O,s-11)),L.root.visible=B&&V!==`entry`,L.root.visible){let e=s-4.67;L.root.position.set(T(e)+.272*F,.372,e),L.root.rotation.y=Math.atan2(T(e+.1)-T(e-.1),.2),L.pose((4.45-s)*Math.PI/.582,m,r)}L.root.visible?S.walker.value.copy(L.root.position):S.walker.value.set(200,0,0);let k=w||Math.abs(y.x-b.x)+Math.abs(y.y-b.y)>.004;S.mirrored.value=1;try{g.render(l,h,d,[C],n||k,t,u?6:12)}finally{S.mirrored.value=0}v?v.draw(h,d):l.render(h,d)}function Y(e){U=0,R||z||document.hidden||q()||!I||(e-W>=1e3/(u?30:60)-1&&J(e),X())}function X(){U||R||z||document.hidden||q()||!I||(U=requestAnimationFrame(Y))}function Z(){let t=e.clientWidth,n=e.clientHeight;if(!t||!n||R)return;let r=Math.min(devicePixelRatio||1,u?1.24:1.69,Math.sqrt((u?5e5:16e5)/(t*n)));d.aspect=t/n,d.fov=54+8*(1-p.smoothstep(d.aspect,.54,1.18));let i=f?Math.min(n*.28,Math.max(0,f.offsetHeight-48)):0;d.setViewOffset(t,n,0,i,t,n),d.updateProjectionMatrix(),l.setPixelRatio(r),l.setSize(t,n,!1),v?.resize(l.domElement.width,l.domElement.height),S.sizeScale.value=r*p.clamp(n/570,.63,1.39),J(performance.now(),!0)}function ne(e,t=!1){if(!D[e]||R)return;V=e,H?.kill();let[n,r,i]=D[e];if(q()||t||Math.abs(n-j.z)<.04){Object.assign(j,{z:n,y:r,ty:i,amount:0}),J(performance.now(),!0);return}let a={t:0},o={...j};H=k.to(a,{t:1,duration:p.clamp(Math.abs(n-j.z)/2.14,1.98,7),ease:`sine.inOut`,onUpdate(){for(let[e,t]of Object.entries({z:n,y:r,ty:i}))j[e]=p.lerp(o[e],t,a.t);j.amount=Math.sin(a.t*Math.PI)**.54},onComplete(){j.amount=0,J(performance.now(),!0)}})}function Q(e){if(I?.id===e||R)return;le(m),I=te(e,n);let t=D.clearing[0];F=I.path(t-4.67)<p.lerp(I.path(t),I.path(-17.3),4.67/10.45)?-1:1;for(let e of[`sky`,`leaf`,`deep`,`sun`,`pollen`])S[e].value=I[e];S.lightTint.value=I.light,S.haze.value=e===`mist`?1.85:e===`coastal`?.74:e===`congo`?1.28:1,h.background=I.sky.clone().lerp(I.sun,.21),ue(m,S),re(m,I,S,u);let r=de(m,S,I);fe(m,S,I,u,r),pe(m,S,I),ie(m,I,S,u),L=N(m,S),J(performance.now(),!0),X()}function oe(e,t){B=!!e,S.suit.value.set(ce[t]||ce.glacier),J(performance.now(),!0)}function $(t){if(q())return;M=!0;let n=e.getBoundingClientRect();y.set((t.clientX-n.left)/n.width*2-1,1-(t.clientY-n.top)/n.height*2)}function he(t){t.preventDefault(),z=!0,e.dataset.scene=`fallback`,cancelAnimationFrame(U)}function ge(){q()?(H?.kill(),ne(V,!0)):X()}let{signal:_e}=w;e.addEventListener(`pointermove`,$,{signal:_e}),e.addEventListener(`pointerleave`,()=>{M=!1,y.set(0,0)},{signal:_e}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(cancelAnimationFrame(U),U=0):X()},{signal:_e}),G.addEventListener(`change`,ge,{signal:_e}),l.domElement.addEventListener(`webglcontextlost`,he,{signal:_e}),e.append(l.domElement);let ve=new ResizeObserver(Z);return Z(),ve.observe(e),f&&ve.observe(f),queueMicrotask(()=>{!I&&!R&&Q(`amazon`)}),{habitat:Q,shot:ne,setAvatar:oe,dispose(){R=!0,w.abort(),ve.disconnect(),H?.kill(),cancelAnimationFrame(U),le(h),S.reliefMap.value.dispose(),v?.dispose(),g.dispose(),l.dispose(),l.forceContextLoss?.(),l.domElement.remove()}}}export{he as createForestScene};