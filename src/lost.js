import './lost.css'

if(!['/','/index.html'].includes(location.pathname))lost()

function lost(){
  const box=document.createElement('dialog')
  box.className='lost'
  box.innerHTML=`<canvas aria-hidden="true"></canvas><output></output>
    <div><h1>404</h1><p>You warped too far. Dodge the rocks.</p>
    <button>Play</button> <a href="/">Go home</a></div>`
  document.body.append(box)
  box.showModal()
  box.oncancel=e=>e.preventDefault()

  const canvas=box.querySelector('canvas'),c=canvas.getContext('2d')
  const panel=box.querySelector('div'),score=box.querySelector('output')
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
  const colors=['#c8ff3d','#ff8fc4','#8fd3ff','#ffb84d']
  let w,h,ship,stars,rocks=[],playing=false,time=0,wait=0,last=0

  function resize(){
    w=canvas.width=innerWidth;h=canvas.height=innerHeight
    ship={x:w/2,y:h*.7}
    stars=Array.from({length:260},()=>({a:Math.random()*7,d:Math.random()*Math.max(w,h),s:Math.random()+.3}))
  }
  const move=(x,y)=>{ship.x=Math.max(0,Math.min(w,x));ship.y=Math.max(0,Math.min(h,y))}
  canvas.onpointermove=canvas.onpointerdown=e=>move(e.clientX,e.clientY)
  box.addEventListener('keydown',e=>{
    const k={ArrowLeft:[-40,0],ArrowRight:[40,0],ArrowUp:[0,-40],ArrowDown:[0,40]}[e.key]
    if(k){e.preventDefault();move(ship.x+k[0],ship.y+k[1])}
  })

  box.querySelector('button').onclick=()=>{
    rocks=[];time=0;wait=0;playing=true;panel.hidden=true
    if(calm)requestAnimationFrame(frame)
  }

  function crash(){
    playing=false;panel.hidden=false
    panel.querySelector('h1').textContent='GG, but not enough.'
    panel.querySelector('p').textContent=`You lasted ${time.toFixed(1)} seconds.`
    panel.querySelector('button').textContent='Try again'
  }

  function frame(now){
    const dt=Math.min((now-last)/1000,.033)||.016;last=now
    const speed=playing?1+time/12:.6
    c.fillStyle='#0b0b1a';c.fillRect(0,0,w,h)

    for(const s of stars){
      const old=s.d
      s.d+=(s.d+30)*s.s*speed*dt*1.6
      c.strokeStyle='#fff';c.lineWidth=s.s*1.6;c.beginPath()
      c.moveTo(w/2+Math.cos(s.a)*old,h/2+Math.sin(s.a)*old)
      c.lineTo(w/2+Math.cos(s.a)*s.d,h/2+Math.sin(s.a)*s.d)
      c.stroke()
      if(s.d>Math.max(w,h))s.d=Math.random()*40
    }

    if(playing){
      time+=dt;wait-=dt
      score.textContent=time.toFixed(1)+' s'
      if(wait<0){
        wait=Math.max(.18,.7-time*.02)
        const aim=Math.random()<.4
        rocks.push({x:aim?ship.x:Math.random()*w,y:aim?ship.y:Math.random()*h,z:8,color:colors[rocks.length%4]})
      }
      for(const r of rocks){
        r.z-=dt*4*speed
        const k=1/Math.max(r.z,1),x=w/2+(r.x-w/2)*k,y=h/2+(r.y-h/2)*k
        c.fillStyle=r.color;c.beginPath();c.arc(x,y,42*k,0,7);c.fill()
        if(r.z<=1&&!r.done){r.done=true;if(Math.hypot(x-ship.x,y-ship.y)<54)crash()}
      }
      rocks=rocks.filter(r=>r.z>.8)
      c.fillStyle='#fff';c.beginPath()
      c.moveTo(ship.x,ship.y-20);c.lineTo(ship.x+16,ship.y+16);c.lineTo(ship.x,ship.y+7);c.lineTo(ship.x-16,ship.y+16)
      c.fill()
    }
    if(!calm||playing)requestAnimationFrame(frame)
  }

  resize()
  addEventListener('resize',resize)
  requestAnimationFrame(frame)
}
