import './ripple.css'

function start(){
  const hero=document.querySelector('.hero')
  if(!hero)return requestAnimationFrame(start)
  const canvas=document.createElement('canvas')
  canvas.className='ripple'
  canvas.setAttribute('aria-hidden','true')
  hero.append(canvas)
  const ctx=canvas.getContext('2d'),size=6
  let w,h,a,b,image,frames=0,running=false

  function resize(){
    w=canvas.width=Math.ceil(hero.clientWidth/size)
    h=canvas.height=Math.ceil(hero.clientHeight/size)
    a=new Float32Array(w*h);b=new Float32Array(w*h)
    image=ctx.createImageData(w,h)
  }
  function tick(){
    for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
      const i=y*w+x
      b[i]=((a[i-1]+a[i+1]+a[i-w]+a[i+w])/2-b[i])*.965
    }
    ;[a,b]=[b,a]
    const d=image.data
    for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
      const i=y*w+x,p=i*4
      const slope=a[i-1]-a[i+1]+a[i-w]-a[i+w]
      const light=slope>0
      d[p]=light?255:30
      d[p+1]=light?255:60
      d[p+2]=light?255:170
      d[p+3]=Math.min(Math.abs(slope)*140,120)
    }
    ctx.putImageData(image,0,0)
    if(--frames>0)requestAnimationFrame(tick)
    else{running=false;ctx.clearRect(0,0,w,h);a.fill(0);b.fill(0)}
  }
  function drop(e,radius,force){
    const box=canvas.getBoundingClientRect()
    const cx=Math.round((e.clientX-box.left)/size),cy=Math.round((e.clientY-box.top)/size)
    for(let y=-radius;y<=radius;y++)for(let x=-radius;x<=radius;x++){
      const px=cx+x,py=cy+y,near=1-Math.hypot(x,y)/radius
      if(near>0&&px>0&&py>0&&px<w-1&&py<h-1)a[py*w+px]-=near*force
    }
    frames=180
    if(!running){running=true;requestAnimationFrame(tick)}
  }

  resize()
  addEventListener('resize',resize)
  hero.addEventListener('pointermove',e=>drop(e,4,.6),{passive:true})
  hero.addEventListener('pointerdown',e=>drop(e,10,2.5),{passive:true})
}

if(!matchMedia('(prefers-reduced-motion: reduce)').matches)start()

