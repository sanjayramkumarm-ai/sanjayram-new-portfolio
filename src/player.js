import './player.css'

// To use a real recording, put it at public/piano.mp3 and write '/piano.mp3' here
const song=''
const chords=[[262,330,392,523],[220,262,330,440],[175,220,262,349],[196,247,294,392]]

let wanted=true,volume=.25,ctx,out,meter,data,timer,step=0,audio,frame

function setup(){
  ctx=new AudioContext()
  out=ctx.createGain();meter=ctx.createAnalyser()
  meter.fftSize=512;data=new Uint8Array(meter.frequencyBinCount)
  out.connect(meter).connect(ctx.destination)
  if(song){audio=new Audio(song);audio.loop=true;ctx.createMediaElementSource(audio).connect(out)}
  ctx.onstatechange=draw
}
function key(freq,length,loud){
  const now=ctx.currentTime
  ;[1,2,3].forEach(h=>{
    const o=ctx.createOscillator(),g=ctx.createGain()
    o.frequency.value=freq*h
    g.gain.setValueAtTime(0,now)
    g.gain.linearRampToValueAtTime(loud/(h*h),now+.01)
    g.gain.exponentialRampToValueAtTime(.0001,now+length/h)
    o.connect(g).connect(out)
    o.start(now);o.stop(now+length)
  })
}
function next(){
  if(ctx.state!=='running')return
  const chord=chords[Math.floor(step/8)%chords.length]
  if(step%8===0)key(chord[0]/2,3.5,.18)
  key(chord[[0,1,2,3,2,1,2,1][step%8]],2,.14)
  step++
}
const sounding=()=>wanted&&ctx?.state==='running'&&(!song||!audio.paused)

const wave='<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>'
const button=document.createElement('button')
button.className='music'
button.innerHTML=wave+'<span class="state"></span>'
button.setAttribute('aria-expanded','false')

const panel=document.createElement('div')
panel.className='sound-panel'
panel.hidden=true
panel.innerHTML=wave+`<strong>Piano Instrumental</strong>
  <button class="toggle"></button>
  <label>Volume <input type="range" min="0" max="1" step="0.05" value="${volume}"></label>
  <button class="shut">Close</button>`

const bars=[button,panel].map(el=>el.querySelectorAll('.eq i'))
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches

function move(){
  meter.getByteFrequencyData(data)
  bars.forEach(set=>set.forEach((bar,i)=>bar.style.transform=`scaleY(${.25+data[[2,3,4,6,9][i]]/220})`))
  frame=requestAnimationFrame(move)
}
function draw(){
  const live=sounding()
  button.querySelector('.state').textContent=live?'Music on':'Music off'
  panel.querySelector('.toggle').textContent=live?'Pause':'Play'
  cancelAnimationFrame(frame)
  if(live&&!calm)move()
  else bars.forEach(set=>set.forEach(bar=>bar.style.transform=''))
}
function play(){
  wanted=true
  if(!ctx)setup()
  ctx.resume().then(draw)
  out.gain.value=volume
  audio?.play().then(draw).catch(()=>{})
  clearInterval(timer)
  if(!song)timer=setInterval(next,420)
  draw()
}
function pause(){
  wanted=false;clearInterval(timer);audio?.pause()
  if(out)out.gain.value=0
  draw()
}
function open(show){
  panel.hidden=!show
  button.setAttribute('aria-expanded',show)
}

button.onclick=()=>open(panel.hidden)
panel.querySelector('.toggle').onclick=()=>sounding()?pause():play()
panel.querySelector('.shut').onclick=()=>open(false)
panel.querySelector('input').oninput=e=>{volume=+e.target.value;if(out&&wanted)out.gain.value=volume}
addEventListener('keydown',e=>{if(e.key==='Escape')open(false)})

// If the browser blocked sound, start on the first interaction
const unlock=e=>{if(wanted&&!sounding()&&!panel.contains(e.target))play()}
;['pointerdown','keydown','touchend'].forEach(type=>addEventListener(type,unlock,true))

function mount(){
  const header=document.querySelector('header')
  if(!header)return requestAnimationFrame(mount)
  header.append(button);document.body.append(panel);play()
}
mount()
