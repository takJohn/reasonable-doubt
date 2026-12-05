import * as T from './vendor/three.module.js'
import {jurors} from './case.mjs'
const host=document.querySelector('#room')
const artwork='./room.jpg'
const names=jurors.map(juror=>juror.name)
const anchors=[.122,.365,.625,.875]
host.style.background='center 46% / 100% auto no-repeat url("'+artwork+'"), #2c2a25'
const buttons=names.map((name,i)=>{
  const button=document.createElement('button')
  button.className='portrait-target'
  button.setAttribute('aria-label',name)
  button.innerHTML='<span><b>'+name+'</b><small hidden></small></span>'
  button.onclick=()=>{
    const roster=document.querySelector('#person')
    if(roster&&!roster.disabled){
      roster.querySelectorAll('button')[i].click()
      document.querySelector('#msg').focus({preventScroll:true})
    }
  }
  host.append(button)
  return button
})
let renderer,scene,camera,painting
// Coordinates on the original 1536 × 1024 painting, measured from top left.
const portraits=[
  [186,448], [560,418], [960,425], [1344,435]
]
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const clock={value:0}
const filmOn={value:1}
const viewSize={value:new T.Vector2(1536,1024)}
const focusLight={value:new T.Vector2(.5,0)}
const parallax={value:new T.Vector2(0,0)}
const talkWeight={value:new T.Vector4(0,0,0,0)}
const happyWeight={value:new T.Vector4(0,0,0,0)}
const angryWeight={value:new T.Vector4(0,0,0,0)}
const seatMood=['neutral','neutral','neutral','neutral']
let targetSeat=.5,targetFocus=0,pointerX=0,pointerY=0
window.addEventListener('pointermove',e=>{
  const w=window.innerWidth,h=window.innerHeight
  if(!w||!h)return
  pointerX=Math.max(-1,Math.min(1,(e.clientX/w-.5)*2))
  pointerY=Math.max(-1,Math.min(1,(e.clientY/h-.5)*2))
})
document.documentElement.addEventListener('pointerleave',()=>{pointerX=0;pointerY=0})
function portraitMaterial(fgTex,bgTex,talkTex,happyTex,angryTex){
  const hasLayers=Boolean(bgTex)
  const hasTalk=Boolean(talkTex)
  const hasHappy=Boolean(happyTex)
  const hasAngry=Boolean(angryTex)
  const material=new T.MeshBasicMaterial({map:fgTex,toneMapped:false})
  material.onBeforeCompile=shader=>{
    shader.uniforms.juryTime=clock
    shader.uniforms.viewSize=viewSize
    shader.uniforms.focusLight=focusLight
    shader.uniforms.parallax=parallax
    shader.uniforms.talkWeight=talkWeight
    shader.uniforms.happyWeight=happyWeight
    shader.uniforms.angryWeight=angryWeight
    shader.uniforms.filmOn=filmOn
    shader.uniforms.hasLayers={value:hasLayers?1:0}
    shader.uniforms.hasTalk={value:hasTalk?1:0}
    shader.uniforms.hasHappy={value:hasHappy?1:0}
    shader.uniforms.hasAngry={value:hasAngry?1:0}
    shader.uniforms.bgMap={value:bgTex||fgTex}
    shader.uniforms.talkMap={value:talkTex||fgTex}
    shader.uniforms.happyMap={value:happyTex||fgTex}
    shader.uniforms.angryMap={value:angryTex||fgTex}
    shader.uniforms.faces={value:portraits.map(p=>new T.Vector2(...p))}
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_pars_fragment>',`#include <map_pars_fragment>
      uniform float juryTime;
      uniform vec2 viewSize;
      uniform vec2 focusLight;
      uniform vec2 parallax;
      uniform vec4 talkWeight;
      uniform vec4 happyWeight;
      uniform vec4 angryWeight;
      uniform float filmOn;
      uniform float hasLayers;
      uniform float hasTalk;
      uniform float hasHappy;
      uniform float hasAngry;
      uniform sampler2D bgMap;
      uniform sampler2D talkMap;
      uniform sampler2D happyMap;
      uniform sampler2D angryMap;
      uniform vec2 faces[4];
      float softMask(vec2 at,vec2 centre,vec2 radius){
        vec2 d=(at-centre)/radius;
        return 1.0-smoothstep(.35,1.0,dot(d,d));
      }
      float pick4(vec4 v,int i){
        return i==0?v.x:(i==1?v.y:(i==2?v.z:v.w));
      }
      vec2 animateFace(vec2 uv){
        if(filmOn<.5)return uv;
        vec2 size=vec2(1536.,1024.);
        vec2 p=vec2(uv.x,1.-uv.y)*size;
        vec2 src=p;
        for(int i=0;i<4;i++){
          vec2 f=faces[i];
          if(abs(p.x-f.x)>190. || abs(p.y-f.y)>340.)continue;
          float id=float(i), t=juryTime;
          float breath=sin(t*(1.26+.09*id)+id*2.);
          src.y-=(1.8*breath)*softMask(p,f+vec2(0.,157.),vec2(182.,170.));
          float head=softMask(p,f,vec2(133.,158.));
          src.y-=head*(2.3*breath);
          src.x-=head*(1.6*sin(t*.73+id));
        }
        return vec2(src.x/size.x,1.-src.y/size.y);
      }
      vec3 blendTalking(vec2 uv,vec3 base){
        if(hasTalk<.5 && hasHappy<.5 && hasAngry<.5)return base;
        vec2 p=vec2(uv.x,1.-uv.y)*vec2(1536.,1024.);
        for(int i=0;i<4;i++){
          float tw=hasTalk>.5?pick4(talkWeight,i):0.;
          float hw=hasHappy>.5?pick4(happyWeight,i):0.;
          float aw=hasAngry>.5?pick4(angryWeight,i):0.;
          if(tw+hw+aw<.005)continue;
          vec2 c=faces[i]+vec2(0.,16.);
          if(abs(p.x-c.x)>88. || abs(p.y-c.y)>108.)continue;
          float m=softMask(p,c,vec2(76.,98.));
          if(m>.001){
            if(tw>.005)base=mix(base,texture2D(talkMap,uv).rgb,m*tw);
            if(hw>.005)base=mix(base,texture2D(happyMap,uv).rgb,m*hw);
            if(aw>.005)base=mix(base,texture2D(angryMap,uv).rgb,m*aw);
          }
        }
        return base;
      }
      float llHash(vec2 p){
        p=fract(p*vec2(123.34,456.21));
        p+=dot(p,p+45.32);
        return fract(p.x*p.y);
      }
      vec3 sampleMultiplane(vec2 uv){
        if(hasLayers<.5){
          vec2 fuv=animateFace(uv);
          return blendTalking(fuv,texture2D(map,fuv).rgb);
        }
        vec2 px=1./max(viewSize,vec2(1.));
        vec2 bgUv=(uv-.5)/1.045+.5+parallax*vec2(-.012,.007);
        vec2 fgBase=(uv-.5)/1.032+.5+parallax*vec2(.013,-.006);
        vec2 fgUv=animateFace(fgBase);
        vec2 bStep=px*2.2;
        vec3 bg=texture2D(bgMap,bgUv).rgb*.36
               +(texture2D(bgMap,bgUv+vec2(bStep.x,0.)).rgb+texture2D(bgMap,bgUv-vec2(bStep.x,0.)).rgb
                +texture2D(bgMap,bgUv+vec2(0.,bStep.y)).rgb+texture2D(bgMap,bgUv-vec2(0.,bStep.y)).rgb)*.11
               +(texture2D(bgMap,bgUv+bStep).rgb+texture2D(bgMap,bgUv-bStep).rgb
                +texture2D(bgMap,bgUv+vec2(bStep.x,-bStep.y)).rgb+texture2D(bgMap,bgUv+vec2(-bStep.x,bStep.y)).rgb)*.05;
        float bgLum=dot(bg,vec3(.3,.55,.15));
        bg=mix(bg,vec3(bgLum)*vec3(.95,.93,1.04),.10)*.92;
        vec4 fg=texture2D(map,fgUv);
        fg.rgb=blendTalking(fgUv,fg.rgb);
        float aboveTable=smoothstep(.24,.27,fgBase.y);
        float shA=texture2D(map,fgUv+vec2(-parallax.x*.004,.006+parallax.y*.002)).a*aboveTable;
        bg*=1.-shA*.28*(1.-fg.a*.85);
        // Pale late-afternoon daylight rim along the silhouettes
        vec2 rimOff=vec2(0.,px.y*2.4);
        float rimOpen=1.-texture2D(map,fgUv+rimOff).a;
        vec3 fgCol=fg.rgb+vec3(1.,.90,.74)*(fg.a*rimOpen*aboveTable*.20);
        vec2 inkStep=px*1.35;
        float innerA=min(min(texture2D(map,fgUv+vec2(inkStep.x,0.)).a,texture2D(map,fgUv-vec2(inkStep.x,0.)).a),
                         min(texture2D(map,fgUv+vec2(0.,inkStep.y)).a,texture2D(map,fgUv-vec2(0.,inkStep.y)).a));
        float inkEdge=clamp(fg.a-innerA,0.,1.)*aboveTable;
        fgCol=mix(fgCol,vec3(.18,.14,.11),inkEdge*.30);
        return mix(bg,fgCol,fg.a);
      }
      vec3 lastLanternPass(vec3 c,vec2 uv){
        float lum=dot(c,vec3(.3,.55,.15));
        c*=mix(vec3(.96,.96,1.02),vec3(1.03,1.01,.96),smoothstep(.15,.85,lum));
        float breath=filmOn>.5?(1.+.008*sin(juryTime*1.1)):1.;
        vec2 lampD=(uv-vec2(.5,.74))*vec2(1.,1.45);
        float lampF=max(0.,1.-dot(lampD,lampD)/.50);
        c+=(c*.40+lum*.30)*vec3(1.,.88,.68)*(lampF*lampF*.11*breath);
        if(focusLight.y>.001){
          vec2 fd=(uv-vec2(focusLight.x,.56))*vec2(1.45,1.15);
          float ff=max(0.,1.-dot(fd,fd)/.15);
          float focus=ff*ff;
          c*=1.-focusLight.y*.09*(1.-focus);
          c+=(c*.36+lum*.26)*vec3(1.,.88,.68)*(focus*.15*focusLight.y);
        }
        vec2 px=1.8/max(viewSize,vec2(1.));
        vec2 hUv=hasLayers>.5?(uv-.5)/1.045+.5+parallax*vec2(-.012,.007):uv;
        vec3 h=(texture2D(bgMap,hUv+px).rgb+texture2D(bgMap,hUv-px).rgb
               +texture2D(bgMap,hUv+vec2(px.x,-px.y)).rgb+texture2D(bgMap,hUv+vec2(-px.x,px.y)).rgb)*.25;
        float hl=dot(h,vec3(.3,.55,.15));
        c+=h*smoothstep(.68,1.,hl)*vec3(1.,.82,.58)*.14;
        c=c*1.04/(1.+.04*c);
        c=c*.985+vec3(.014,.013,.012);
        float g=llHash(floor(gl_FragCoord.xy)+vec2(19.7,7.3))-.5;
        c+=g*.012*(.35+.65*(1.-abs(lum*2.-1.)));
        vec2 q=uv-.5;
        c*=1.-dot(q,q)*.36;
        return max(c,0.);
      }
      `).replace('#include <map_fragment>',`diffuseColor.rgb*=lastLanternPass(sampleMultiplane(vMapUv),vMapUv);`)
  }
  return material
}
function loadTex(loader,url){
  return new Promise((resolve,reject)=>loader.load(url,tex=>{tex.colorSpace=T.SRGBColorSpace;resolve(tex)},undefined,reject))
}
try{
  renderer=new T.WebGLRenderer({alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  host.prepend(renderer.domElement)
  scene=new T.Scene()
  camera=new T.OrthographicCamera(-.5,.5,.5,-.5,.1,5)
  camera.position.z=1
  const loader=new T.TextureLoader()
  const loadTalk=loadTex(loader,'./room-talk.jpg').catch(()=>null)
  const loadHappy=loadTex(loader,'./room-happy.jpg').catch(()=>null)
  const loadAngry=loadTex(loader,'./room-angry.jpg').catch(()=>null)
  Promise.all([
    Promise.all([loadTex(loader,'./room-fg.png'),loadTex(loader,'./room-bg.jpg')])
      .catch(()=>loadTex(loader,artwork).then(tex=>[tex,null])),
    loadTalk,loadHappy,loadAngry
  ]).then(([[fgTex,bgTex],talkTex,happyTex,angryTex])=>{
      painting=new T.Mesh(new T.PlaneGeometry(1,1),portraitMaterial(fgTex,bgTex,talkTex,happyTex,angryTex))
      scene.add(painting)
      layout()
      let last=0
      function setMoodStatic(){
        const is=(i,m)=>seatMood[i]===m?1:0
        talkWeight.value.set(is(0,'talking'),is(1,'talking'),is(2,'talking'),is(3,'talking'))
        happyWeight.value.set(is(0,'happy'),is(1,'happy'),is(2,'happy'),is(3,'happy'))
        angryWeight.value.set(is(0,'angry'),is(1,'angry'),is(2,'angry'),is(3,'angry'))
      }
      function updateMotion(){
        renderer.setAnimationLoop(null)
        if(motion.matches || document.hidden){
          clock.value=0
          filmOn.value=0
          parallax.value.set(0,0)
          focusLight.value.set(targetSeat,targetFocus)
          setMoodStatic()
          renderer.render(scene,camera)
          return
        }
        filmOn.value=1
        renderer.setAnimationLoop(ms=>{
          if(ms-last<15)return
          last=ms;clock.value=ms/1000
          focusLight.value.x+=(targetSeat-focusLight.value.x)*.12
          focusLight.value.y+=(targetFocus-focusLight.value.y)*.12
          const seatPan=targetFocus*(targetSeat-.5)*.45
          const tx=Math.max(-1,Math.min(1,pointerX*.85+seatPan))
          const ty=pointerY*.75
          parallax.value.x+=(tx-parallax.value.x)*.08
          parallax.value.y+=(ty-parallax.value.y)*.08
          const is=(i,m)=>seatMood[i]===m?1:0
          talkWeight.value.x+=(is(0,'talking')-talkWeight.value.x)*.14
          talkWeight.value.y+=(is(1,'talking')-talkWeight.value.y)*.14
          talkWeight.value.z+=(is(2,'talking')-talkWeight.value.z)*.14
          talkWeight.value.w+=(is(3,'talking')-talkWeight.value.w)*.14
          happyWeight.value.x+=(is(0,'happy')-happyWeight.value.x)*.14
          happyWeight.value.y+=(is(1,'happy')-happyWeight.value.y)*.14
          happyWeight.value.z+=(is(2,'happy')-happyWeight.value.z)*.14
          happyWeight.value.w+=(is(3,'happy')-happyWeight.value.w)*.14
          angryWeight.value.x+=(is(0,'angry')-angryWeight.value.x)*.14
          angryWeight.value.y+=(is(1,'angry')-angryWeight.value.y)*.14
          angryWeight.value.z+=(is(2,'angry')-angryWeight.value.z)*.14
          angryWeight.value.w+=(is(3,'angry')-angryWeight.value.w)*.14
          renderer.render(scene,camera)
        })
      }
      motion.addEventListener('change',updateMotion)
      document.addEventListener('visibilitychange',updateMotion)
      updateMotion()
    })
}catch{ /* The same painting and targets also work without WebGL. */ }
function layout(){
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  const drawHeight=w*2/3,top=(h-drawHeight)*.46
  if(renderer&&painting){
    renderer.setSize(w,h)
    viewSize.value.set(w,drawHeight)
    painting.scale.y=drawHeight/h
    painting.position.y=.5-(top+drawHeight/2)/h
    renderer.render(scene,camera)
  }
  buttons.forEach((b,i)=>{
    b.style.left=anchors[i]*100+'%'
    b.style.top=Math.max(0,top+drawHeight*.28)+'px'
    b.style.height=Math.max(40,Math.min(h-3,top+drawHeight*.78)-parseFloat(b.style.top))+'px'
  })
}
function sync(){
  const roster=document.querySelector('#person')
  const activeSeat=roster?Number(roster.dataset.selected):-1
  if(activeSeat>=0 && anchors[activeSeat]!=null){
    targetSeat=anchors[activeSeat]
    targetFocus=1
  }else{
    targetFocus=0
  }
  seatMood.fill('neutral')
  const activeSpeakers=new Set()
  for(const el of document.querySelectorAll('.exchange .line')){
    const who=(el.querySelector('strong')?.textContent||'').split(' · ')[0].trim()
    const idx=names.indexOf(who)
    if(idx>=0)activeSpeakers.add(idx)
  }
  const latestMood=['','','','']
  for(const el of document.querySelectorAll('.past .line')){
    const who=(el.querySelector('strong')?.textContent||'').split(' · ')[0].trim()
    const idx=names.indexOf(who)
    if(idx>=0 && el.dataset.mood)latestMood[idx]=el.dataset.mood
  }
  for(let i=0;i<4;i++){
    if(latestMood[i]==='happy' || latestMood[i]==='angry')seatMood[i]=latestMood[i]
    else if(activeSpeakers.has(i))seatMood[i]=latestMood[i]||'talking'
  }
  if(renderer&&painting&&(motion.matches||document.hidden)){
    focusLight.value.set(targetSeat,targetFocus)
    const is=(i,m)=>seatMood[i]===m?1:0
    talkWeight.value.set(is(0,'talking'),is(1,'talking'),is(2,'talking'),is(3,'talking'))
    happyWeight.value.set(is(0,'happy'),is(1,'happy'),is(2,'happy'),is(3,'happy'))
    angryWeight.value.set(is(0,'angry'),is(1,'angry'),is(2,'angry'),is(3,'angry'))
    renderer.render(scene,camera)
  }
  buttons.forEach((b,i)=>{
    const vote=roster?.querySelectorAll('button')[i]?.dataset.vote
    const badge=b.querySelector('small')
    badge.textContent=vote||''
    badge.hidden=!vote
    const selected=Boolean(roster)&&activeSeat===i
    b.querySelector('b').textContent=vote&&!selected?'Talk to '+names[i]:names[i]
    b.setAttribute('aria-label',vote?(selected?'Talking to ':'Talk to ')+names[i]+', '+vote:names[i])
    if(roster)b.setAttribute('aria-pressed',String(activeSeat===i))
    else b.removeAttribute('aria-pressed')
    b.disabled=!roster||roster.disabled
    b.classList.toggle('chosen',selected)
  })
}
new ResizeObserver(layout).observe(host)
new MutationObserver(sync).observe(document.querySelector('#play'),{childList:true,subtree:true,attributes:true,attributeFilter:['data-selected','disabled']})
sync();layout()
