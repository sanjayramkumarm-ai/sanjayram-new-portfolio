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

// Scatter ink blobs over the whole screen, timed to flow outward from (x,y)
function drops(x,y,w,h){
  const s=Math.max(w,h)/12,far=Math.hypot(Math.max(x,w-x),Math.max(y,h-y))+s*2
  const list=[]
  const add=(px,py,r,delay)=>list.push({x:px,y:py,r,delay,seed:Math.random()*7})
  for(let gy=-s;gy<h+s*2;gy+=s)for(let gx=-s;gx<w+s*2;gx+=s){
    const px=gx+(Math.random()-.5)*s*.4,py=gy+(Math.random()-.5)*s*.4
    const delay=Math.min(Math.hypot(px-x,py-y)/far,1)*.6+Math.random()*.08
    add(px,py,s*1.25,delay)
    if(Math.random()<.6)add(px+(Math.random()-.5)*s*2.4,py+(Math.random()-.5)*s*2.4,s*(.08+Math.random()*.2),Math.max(delay-.12,0))
  }
  add(x,y,s*1.6,0)
  return list
}

function blob(c,d,r){
  const points=[]
  for(let i=0;i<20;i++){
    const a=i/20*Math.PI*2
    const n=1+Math.sin(a*3+d.seed)*.12+Math.sin(a*7+d.seed*2)*.08
    points.push([d.x+Math.cos(a)*r*n,d.y+Math.sin(a)*r*n])
  }
  c.beginPath()
  points.forEach((p,i)=>{
    const q=points[(i+1)%20],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2
    if(!i)c.moveTo(mx,my);else c.quadraticCurveTo(p[0],p[1],mx,my)
  })
  c.quadraticCurveTo(points[0][0],points[0][1],(points[0][0]+points[1][0])/2,(points[0][1]+points[1][1])/2)
  c.fill()
}

function spread(c,list,duration){
  return new Promise(done=>{
    let start
    const frame=now=>{
      start??=now
      const p=Math.min((now-start)/duration,1)
      for(const d of list){
        const t=Math.min(Math.max((p-d.delay)/.32,0),1)
        if(t)blob(c,d,d.r*(1-(1-t)**3))
      }
      if(p<1)requestAnimationFrame(frame);else done()
    }
    requestAnimationFrame(frame)
  })
}

async function pour(){
  if(busy)return
  if(calm)return swap()
  busy=true
  const b=button.getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2
  const canvas=document.createElement('canvas')
  canvas.className='liquid'
  canvas.width=innerWidth;canvas.height=innerHeight
  document.body.append(canvas)
  const c=canvas.getContext('2d')
  try{
    c.fillStyle=root.dataset.theme==='dark'?'#fff':'#0b0b0d'
    await spread(c,drops(x,y,canvas.width,canvas.height),1000)
    c.fillRect(0,0,canvas.width,canvas.height)
    swap()
    await new Promise(done=>setTimeout(done,120))
    c.globalCompositeOperation='destination-out'
    await spread(c,drops(x,y,canvas.width,canvas.height),900)
  }finally{canvas.remove();busy=false}
}

function mount(){
  const header=document.querySelector('header')
  if(!header)return requestAnimationFrame(mount)
  button.textContent=''
  button.onclick=pour
  header.append(button)
  label()
}
if(button)mount()
