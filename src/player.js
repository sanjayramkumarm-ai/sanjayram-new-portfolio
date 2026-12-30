import './player.css'

// To use your own song, put it in public/music and add: src:'/music/song.mp3'
const tracks=[
  {title:'Playground',artist:'Browser synth',speed:260,wave:'triangle',notes:[262,330,392,523,440,392,330,294]},
  {title:'Night Code',artist:'Browser synth',speed:420,wave:'sine',notes:[220,262,330,262,196,247,294,247]},
  {title:'Lime Bounce',artist:'Browser synth',speed:200,wave:'square',notes:[330,392,330,494,440,392,294,392]}
]

let i=0,playing=false,muted=false,volume=.4,ctx,gain,timer,step=0,audio

const level=()=>{
  const v=muted?0:volume
  if(gain)gain.gain.value=v*.25
  if(audio)audio.volume=v
}
function note(){
  const t=tracks[i],o=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime
  o.type=t.wave
  o.frequency.value=t.notes[step++%t.notes.length]
  g.gain.setValueAtTime(t.wave==='square'?.25:.8,now)
  g.gain.exponentialRampToValueAtTime(.001,now+t.speed/1000*1.5)
  o.connect(g).connect(gain)
  o.start(now);o.stop(now+t.speed/1000*1.5)
}
function stop(){
  clearInterval(timer);audio?.pause();playing=false;draw()
}
function play(){
  const t=tracks[i]
  if(t.src){
    if(!audio){audio=new Audio(t.src);audio.onended=()=>change(1)}
    level()
    audio.play().catch(()=>{stop();alert('Could not play '+t.src)})
  }else{
    if(!ctx){ctx=new AudioContext();gain=ctx.createGain();gain.connect(ctx.destination)}
    ctx.resume();level();clearInterval(timer);timer=setInterval(note,t.speed)
  }
  playing=true;draw()
}
function change(n){
  const was=playing
  stop();audio=null;step=0
  i=(i+n+tracks.length)%tracks.length
  if(was)play();else draw()
}

const bars='<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>'
const mini=document.createElement('div')
mini.className='player'
mini.innerHTML=`<button data-do="play"></button><button data-do="open" aria-expanded="false">${bars}<span class="name"></span></button>`
const panel=document.createElement('div')
panel.className='panel'
panel.hidden=true
panel.innerHTML=`${bars}<strong class="name"></strong><small></small>
  <div><button data-do="prev" aria-label="Previous track">&#9198;</button><button data-do="play"></button><button data-do="next" aria-label="Next track">&#9197;</button></div>
  <label>Volume <input type="range" min="0" max="1" step="0.05" value="${volume}"></label>
  <div><button data-do="mute"></button><button data-do="open">Close</button></div>`

function draw(){
  for(const root of [mini,panel]){
    root.classList.toggle('playing',playing&&!muted)
    root.querySelector('.name').textContent=tracks[i].title
    const b=root.querySelector('[data-do=play]')
    b.innerHTML=playing?'&#10074;&#10074;':'&#9654;'
    b.setAttribute('aria-label',playing?'Pause':'Play')
  }
  panel.querySelector('small').textContent=tracks[i].artist
  panel.querySelector('[data-do=mute]').textContent=muted?'Unmute':'Mute'
}
const toggle=()=>{
  panel.hidden=!panel.hidden
  mini.querySelector('[data-do=open]').setAttribute('aria-expanded',!panel.hidden)
}
const click=e=>{
  const action=e.target.closest('button')?.dataset.do
  if(action==='play')playing?stop():play()
  if(action==='prev')change(-1)
  if(action==='next')change(1)
  if(action==='mute'){muted=!muted;level();draw()}
  if(action==='open')toggle()
}
mini.onclick=panel.onclick=click
panel.querySelector('input').oninput=e=>{volume=+e.target.value;muted=false;level();draw()}
addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)toggle()})

function start(){
  const header=document.querySelector('header')
  if(!header)return requestAnimationFrame(start)
  header.append(mini);document.body.append(panel);draw()
}
start()
