import './portal.css'

const root=document.documentElement
const button=document.querySelector('.theme')
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
let busy=false

function label(){
  const text='Switch to '+(root.dataset.theme==='dark'?'light':'dark')+' mode'
  button.setAttribute('aria-label',text)
  button.title=text
}
function swap(){
  const next=root.dataset.theme==='dark'?'light':'dark'
  root.dataset.theme=next
  try{localStorage.setItem('theme',next)}catch{}
  label()
}

async function travel(){
  if(busy)return
  if(calm)return swap()
  busy=true
  const b=button.getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2
  const size=2*Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+60
  const gate=document.createElement('div')
  gate.className='gate '+(root.dataset.theme==='dark'?'to-light':'to-dark')
  gate.style.left=x+'px';gate.style.top=y+'px'
  document.body.append(gate)
  const small={width:b.width+'px',height:b.width+'px',rotate:'0deg'}
  const big={width:size+'px',height:size+'px',rotate:'540deg'}
  const timing={duration:800,easing:'cubic-bezier(.7,0,.3,1)',fill:'forwards'}
  try{
    await gate.animate([small,big],timing).finished
    swap()
    await new Promise(done=>setTimeout(done,150))
    await gate.animate([big,small],timing).finished
  }finally{gate.remove();busy=false}
}

function mount(){
  const header=document.querySelector('header')
  if(!header)return requestAnimationFrame(mount)
  button.textContent=''
  button.onclick=travel
  header.append(button)
  label()
}
if(button)mount()
