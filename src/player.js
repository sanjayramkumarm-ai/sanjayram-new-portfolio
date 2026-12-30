import './player.css'

// To use a real recording, put it at public/piano.mp3 and write '/piano.mp3' here
const song=''
const chords=[[262,330,392,523],[220,262,330,440],[175,220,262,349],[196,247,294,392]]

let on=true,ctx,out,timer,step=0,audio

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

const button=document.createElement('button')
button.className='music'
button.innerHTML='<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span></span>'
function draw(){
  button.classList.toggle('playing',on)
  button.lastChild.textContent=on?'Music on':'Music off'
  button.setAttribute('aria-pressed',on)
}
const sounding=()=>song?!!audio&&!audio.paused:ctx?.state==='running'
function play(){
  on=true
  if(song){
    if(!audio){audio=new Audio(song);audio.loop=true;audio.volume=.12}
    audio.play().catch(()=>{})
  }else{
    if(!ctx){ctx=new AudioContext();out=ctx.createGain();out.connect(ctx.destination)}
    ctx.resume();out.gain.value=.25
    clearInterval(timer);timer=setInterval(next,420)
  }
  draw()
}
function stop(){
  on=false;clearInterval(timer);audio?.pause()
  if(out)out.gain.value=0
  draw()
}
button.onclick=()=>on&&sounding()?stop():play()

// If the browser blocked sound, start on the first interaction
const unlock=e=>{
  if(on&&!sounding()&&!e.target.closest?.('.music'))play()
}
;['pointerdown','keydown','touchend'].forEach(type=>addEventListener(type,unlock,true))

function mount(){
  const header=document.querySelector('header')
  if(!header)return requestAnimationFrame(mount)
  header.append(button);play()
}
mount()

