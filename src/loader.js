import './loader.css'

// Change the loading time here
const seconds = 3

if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const box=document.createElement('div')
  box.className='loader'
  box.innerHTML=`<div class="stagebox">
      <div class="runner"><img src="/me.webp" alt=""></div>
      <p class="name">SANJAYRAM</p>
    </div>
    <output>0%</output>
    <button>Skip intro</button>`
  document.body.append(box)
  document.documentElement.style.overflow='hidden'

  let done=false,start
  const finish=()=>{
    if(done)return
    done=true
    document.querySelector('.intro button')?.click()
    box.classList.add('out')
    setTimeout(()=>{box.remove();document.documentElement.style.overflow='';scrollTo(0,0)},700)
  }
  const step=now=>{
    start??=now
    const p=Math.min((now-start)/(seconds*1000),1)
    box.style.setProperty('--p',p)
    box.querySelector('output').textContent=Math.round(p*100)+'%'
    if(p<1&&!done)requestAnimationFrame(step);else finish()
  }
  box.querySelector('button').onclick=finish
  requestAnimationFrame(step)
}
