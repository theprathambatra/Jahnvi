const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const assetRoot=new URL('.',document.currentScript.src)
const src=i=>new URL('p'+i+(i>=200&&i<=223?'.jpeg':'.png'),assetRoot).href
if($(".hero")){
function clock(){$('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})}
clock();setInterval(clock,15000)
let field=$('input')
field.oninput=()=>{let n=field.value.trim();field.style.fontSize=Math.min(1,9/Math.max(1,n.length))+'em';field.style.width=Math.max(9.1,n.length)+'ch';$('.tip').style.visibility=n?'hidden':'visible';$('#bye').textContent=n?'Have a story, '+n+'?':'Have a story?'}
$('form').onsubmit=e=>{e.preventDefault();field.blur()}
}
let photos=[],idx=0
function show(n){idx=(n+photos.length)%photos.length;$('#zoom img').src=src(photos[idx]);$('#zoom span').textContent=(idx+1)+' / '+photos.length;if(!$('#zoom').open)$('#zoom').showModal()}
all('#zoom div button').forEach((b,i)=>b.onclick=()=>show(idx+2*i-1))
onkeydown=e=>{if($('#zoom').open&&['ArrowRight','ArrowLeft'].includes(e.key))show(idx+(e.key==='ArrowRight'?1:-1))}
function gallery(el,ids,title){el.replaceChildren();ids.forEach((id,i)=>{let b=document.createElement('button');b.innerHTML='<img loading="lazy" src="'+src(id)+'" alt="'+title+' '+(i+1)+'">';b.onclick=()=>{photos=ids;show(i)};el.append(b)})}
if($("#timeline")){
;[['Apr 2026 – Present','WPP | Burson Global','Senior Account Executive','I work on Mastercard, Riyadh Air and Signify, covering monthly PR planning, news monitoring, press releases and media outreach.'],['Apr 2025 – Feb 2026','Jajabor Brand Consultancy','PR Executive','I worked on accounts including BIBA, Supertails, Kapiva, B Capital and Kuhoo Finance. I pitched stories, arranged speaking opportunities and coordinated creators and store events.'],['Jul 2023 – Nov 2024','Delhi Duty Free Services','CRM & Social Media Associate','I managed Instagram, Facebook and X through Meltwater, and handled customer questions through Zendesk and Magento.'],['Aug – Nov 2021','Collegedunia','Content Writer Intern','I wrote more than 100 news and exam articles for Prepp and edited over 50 freelance pieces.'],['2020 – 2023','Maharaja Agrasen Institute of Management Studies','Journalism & Mass Communication','Alongside my bachelor’s degree, I completed Reuters training in digital journalism, studied social media marketing and helped organise campus events.']].forEach(([date,place,role,body])=>$('#timeline').insertAdjacentHTML('beforeend','<details><summary><small>'+date+'</small>'+place+'</summary><p><b>'+role+'</b><br>'+body+'</p></details>'))
}
const menu=$('#menu'),burger=$('#burger'),motion=!matchMedia('(prefers-reduced-motion:reduce)').matches
burger.onclick=()=>{menu.showModal();burger.setAttribute('aria-expanded','true')}
menu.onclose=()=>burger.setAttribute('aria-expanded','false')
all('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
all('[data-photos]').forEach(el=>gallery(el,el.dataset.photos.split(',').map(Number),el.dataset.name))
const intro=$('.intro')
if(intro){
 const titles=all('.intro-frame strong'),sound=$('#sound'),skip=$('#skip')
 let audio,muted=true,frame=0,finished=false,revealTimer
 const reel=intro.querySelector('.intro-camera img')
 if(reel.complete&&reel.naturalWidth)intro.style.setProperty('--reel-ratio',reel.naturalWidth/reel.naturalHeight)
 else reel.addEventListener('load',()=>intro.style.setProperty('--reel-ratio',reel.naturalWidth/reel.naturalHeight),{once:true})
 // The cut list and both shutter leaves share one clock.
 const sequence=[
  [0,''],[165,'NEED'],[615,1],[985,'MONEY'],[1310,2],
  [1580,'FOR'],[1805,3],[2010,'MY'],[2195,4],[2360,'PORSCHE'],[2510,2],
  [2630,'NEED'],[2725,3],[2810,'MONEY'],[2885,1],[2955,'FOR',true],[3025,4],
  [3090,'MY'],[3155,2],[3220,'PORSCHE'],[3285,3],
  [3350,'NEED',true],[3415,4],[3480,'MONEY'],[3545,2],[3610,'FOR'],[3675,1],
  [3740,'MY',true],[3805,3],[3870,'PORSCHE'],[3935,4],[4000,'NEED',true]
 ]
 const shutters=all('.intro-mask')
 function sizeWord(){
  const vw=intro.clientWidth,vh=intro.clientHeight
  titles.forEach(title=>title.style.fontSize='100px')
  const widths=titles.map(title=>title.getBoundingClientRect().width)
  titles.forEach((title,i)=>{
   const target=title.textContent==='PORSCHE'?.98:.90
   title.style.fontSize=Math.min(vw*target*100/widths[i],vh*(vw/vh>1.15?1.12:.91))+'px'
  })
 }
 const AudioEngine=window.AudioContext||window.webkitAudioContext
 function beat(index,shot=false){
  if(muted||!audio||audio.state!=='running')return
  const t=audio.currentTime,osc=audio.createOscillator(),gain=audio.createGain()
  osc.type=shot?'triangle':'sine';osc.frequency.setValueAtTime(shot?78:118+(index%5)*17,t)
  osc.frequency.exponentialRampToValueAtTime(shot?64:38,t+.15)
  gain.gain.setValueAtTime(.001,t);gain.gain.linearRampToValueAtTime(.23,t+.008)
  gain.gain.exponentialRampToValueAtTime(.001,t+.22)
  osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+.24)
  const buffer=audio.createBuffer(1,Math.floor(audio.sampleRate*(shot?.20:.055)),audio.sampleRate)
  const noise=buffer.getChannelData(0)
  for(let i=0;i<noise.length;i++)noise[i]=(Math.random()*2-1)*(1-i/noise.length)
  const click=audio.createBufferSource(),filter=audio.createBiquadFilter(),vol=audio.createGain()
  click.buffer=buffer;filter.type=shot?'lowpass':'highpass';filter.frequency.value=shot?270:1900;vol.gain.value=shot?.12:.055
  click.connect(filter).connect(vol).connect(audio.destination);click.start(t)
 }
 function finish(){
  if(finished)return
  finished=true;cancelAnimationFrame(frame);clearTimeout(revealTimer)
  removeEventListener('resize',sizeWord);removeEventListener('keydown',escapeIntro)
  if(audio&&audio.state!=='closed')audio.close().catch(()=>{})
  intro.remove();document.body.classList.add('ready')
 }
 function escapeIntro(e){if(e.key==='Escape')finish()}
 function playShutter(){
  // Height is relative to half the viewport. Switch scenes only at full closure.
  const keys=[
    [0,0],[2500,0],[2830,.10],[3150,.36],[3450,.66],[3780,.90],
    [3970,.985],[4060,1],[4120,1],[4320,.934],[4480,.934],[4650,.76],
    [4800,.34],[4940,.055],[5050,0]
  ].map(([ms,scale])=>({offset:ms/5050,transform:'scaleY('+scale+')'}))
  return shutters.map(el=>el.animate(keys,{duration:5050,fill:'forwards',easing:'linear'}))
 }
 function playFilm(){
  // Prepare the edit in advance, so fast cuts never depend on layout during playback.
  const timing={duration:5050,fill:'both'}
  function cuts(el,choose){
   el.animate(sequence.map(([ms,value,reverse])=>({
    offset:ms/5050,easing:'steps(1,end)',...choose(ms,value,reverse)
   })),timing)
  }
  titles.forEach(title=>cuts(title.parentElement,(ms,value,reverse)=>({
   opacity:value===title.textContent?1:0,
   backgroundColor:reverse?'#e33429':'#000',
   color:reverse?'#000':'#e33429'
  })))
  all('.intro-camera').forEach((camera,i)=>{
   cuts(camera,(ms,value)=>({opacity:value===i+1?(ms<2750?1:.61):0}))
   const first=sequence.find(([ms,value])=>value===i+1)[0]
   const dir=i%2?1:-1
   camera.animate([
    {transform:'translate('+2*dir+'%,1%) scale(1.08)'},
    {transform:'translate('+-1*dir+'%,1.5%) scale(1.15)',offset:.18},
    {transform:'translate('+-4*dir+'%,2%) scale(1.26)'}
   ],{delay:first,duration:4060-first,fill:'both'})
  })
  $('.intro-film').animate([{opacity:1,offset:0,easing:'steps(1,end)'},{opacity:0,offset:4090/5050},{opacity:0}],timing)
 }
 skip.onclick=finish
 sound.onclick=async()=>{
  if(!AudioEngine)return
  try{
   audio??=new AudioEngine();await audio.resume()
   muted=!muted;sound.textContent=muted?'click to unmute':'click to mute'
   sound.setAttribute('aria-pressed',String(!muted))
   sound.setAttribute('aria-label',muted?'Unmute opening animation':'Mute opening animation')
   if(!muted)beat(0)
  }catch{sound.hidden=true}
 }
 if(!AudioEngine)sound.hidden=true
 if(!motion||location.hash||performance.getEntriesByType('navigation')[0]?.type==='back_forward')finish()
 else{
  addEventListener('resize',sizeWord,{passive:true})
  addEventListener('keydown',escapeIntro)
  let previous=-1,leaves
  function tick(){
   if(finished)return
   const elapsed=leaves[0].currentTime||0
   if(elapsed>=4060)return
   let index=sequence.length-1
   while(index>0&&elapsed<sequence[index][0])index--
   if(previous!==index){
    previous=index
    const [at,value]=sequence[index]
    if(at>=2810&&!intro.dataset.phase)intro.dataset.phase='rush'
    if(value&&(at<2630||typeof value==='string'))beat(index,typeof value==='number')
   }
   frame=requestAnimationFrame(tick)
  }
  document.fonts.ready.then(()=>{if(intro.isConnected){sizeWord()}})
  Promise.race([
    Promise.allSettled([reel.decode(),document.fonts.load('400 100px A')]),
    new Promise(resolve=>setTimeout(resolve,950))
  ]).then(()=>{
    if(finished)return
    document.body.classList.add('played-film')
    sizeWord()
    playFilm()
    leaves=playShutter()
    leaves[0].finished.then(finish,finish)
    revealTimer=setTimeout(finish,5500)
    frame=requestAnimationFrame(tick)
  }).catch(finish)
 }
 const pin=$('#proud'),heading=$('.pin h2'),deck=all('.pin .poster'),skills=all('#person section a'),note=$('.note blockquote'),hire=$('.hire'),out=$('.all')
 const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
 let queued=false
 function paint(){
  queued=false
  const h=innerHeight,mobile=innerWidth<720,r=pin.getBoundingClientRect(),u=clamp(-r.top/(r.height-$('.pin').offsetHeight||1))
  const centers=skills.map(a=>{let b=a.getBoundingClientRect();return (b.top+b.height/2)/h})
  const reveal=smooth(1.16-note.getBoundingClientRect().top/h),contact=1-hire.getBoundingClientRect().top/h
  note.style.clipPath='inset(0 0 '+(100-100*reveal)+'% 0)'
  skills.forEach((a,i)=>{let n=smooth((centers[i]-.58)/.32);a.style.opacity=1-n*.91;a.style.filter='blur('+n*7+'px)';a.style.transform='translateY('+n*35+'px)'})
  if(r.bottom>0&&r.top<h){
   let punch=smooth((u-.70)/.24)
   heading.style.transform='scale('+(1+.12*smooth(u*3)+punch*9)+')'
   heading.style.opacity=1-smooth((u-.72)/.16)
   deck.forEach((card,i)=>{
    let travel=clamp((u-i*.132)/.46),side=i%2?1:-1
    let shift=(1-travel)*92-travel*99
    let x=side*((mobile?13:26)+5*Math.sin(travel*6))
    card.style.transform='translate(-50%,-50%) translate('+x+'vw,'+shift+'svh) rotate('+(side*(travel*28-14))+'deg)'
    card.style.visibility=travel>0&&travel<1?'visible':'hidden'
   })
   out.style.opacity=smooth((u-.83)/.14)
   out.style.visibility=u>.85?'visible':'hidden'
  }
  if(contact>0&&contact<2)all('.hire b').forEach((b,i)=>b.style.translate=((i%2?-1:1)*Math.max(0,1-smooth((contact-.08*i)/.65))*75)+'vw 0')
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(paint)}}
 if(motion){addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);document.fonts.ready.then(schedule);schedule()}
}
const track=$('#track')
if(track){
 const n=track.children.length
 let down=false,lastX=0,dist=0,speed=0,frame=0
 const width=()=>track.children[1].offsetLeft-track.children[0].offsetLeft
 const controls=all('.reel-nav button')
 const update=()=>{
  const current=Math.max(0,Math.min(n-1,Math.round(track.scrollLeft/width())))
  $('#counter').textContent=String(current+1).padStart(2,'0')+' / '+n
  controls[0].disabled=current===0
  controls[1].disabled=current===n-1
 }
 function moveFrame(direction){
  cancelAnimationFrame(frame)
  track.scrollTo({left:width()*(Math.round(track.scrollLeft/width())+direction),behavior:motion?'smooth':'instant'})
 }
 controls.forEach((b,i)=>b.onclick=()=>moveFrame(i?1:-1))
 addEventListener('resize',update)
 track.onscroll=update;update()
 track.ondragstart=e=>e.preventDefault()
 track.onpointerdown=e=>{if(e.pointerType==='touch')return;cancelAnimationFrame(frame);down=true;lastX=e.clientX;speed=dist=0}
 track.onpointermove=e=>{if(!down)return;speed=lastX-e.clientX;lastX=e.clientX;dist+=Math.abs(speed);if(dist>4){track.setPointerCapture(e.pointerId);track.scrollLeft+=speed}}
 function coast(){speed*=.92;track.scrollLeft+=speed;if(Math.abs(speed)>1)frame=requestAnimationFrame(coast)}
 function release(){if(down&&motion)coast();down=false}
 addEventListener('pointerup',release);addEventListener('pointercancel',release)
 track.addEventListener('click',e=>{if(dist>4&&e.detail&&e.pointerType!=='touch')e.stopPropagation()},true)
 track.onwheel=e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&((e.deltaY>0&&track.scrollLeft+track.clientWidth<track.scrollWidth-2)||(e.deltaY<0&&track.scrollLeft>1))){e.preventDefault();track.scrollLeft+=e.deltaY}}
 addEventListener('keydown',e=>{if(!$('dialog[open]')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();moveFrame(e.key==='ArrowRight'?1:-1)}})
}
if($('#spin')){
 const groups=[['A pet brand','An airline','A fashion label','A bookstore','A coffee shop'],['a midnight launch','a pop-up studio','a city treasure hunt','a blind tasting','a radio show'],['first-time flyers','dog parents','college friends','brides-to-be','night owls']]
 const slots=all('.slots button'),pick=[0,2,4]
 function spin(i){pick[i]=(pick[i]+1+Math.floor(Math.random()*4))%5;slots[i].textContent=groups[i][pick[i]];if(motion)slots[i].animate([{transform:'rotateX(-90deg)'},{transform:'rotateX(0)'}],{duration:350});$('#idea').textContent=slots[0].textContent+' hosts '+slots[1].textContent+' for '+slots[2].textContent+'. What’s tomorrow’s headline?'}
 slots.forEach((b,i)=>b.onclick=()=>spin(i));$('#spin').onclick=()=>slots.forEach((_,i)=>spin(i));$('#spin').click()
}
function mailVisibility(){$('.envelope').classList.toggle('show',scrollY>innerHeight*.55)};addEventListener('scroll',mailVisibility,{passive:true});mailVisibility()
addEventListener('pageshow',e=>{if(e.persisted&&menu.open)menu.close()})
