import './loader.css'

// Change your words here
const words = ['Waking up ideas', 'Stacking the code', 'Welcome to my world']
const seconds = 3

if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const box=document.createElement('div')
  box.className='loader'
  box.innerHTML=`<img src="/me.webp" alt="">
    <p></p>
    <div class="bar"><div></div></div>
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
    setTimeout(()=>{box.remove();document.documentElement.style.overflow='';scrollTo(0,0)},600)
  }
  const step=now=>{
    start??=now
    const p=Math.min((now-start)/(seconds*1000),1)
    box.querySelector('p').textContent=words[Math.min(words.length-1,Math.floor(p*words.length))]
    box.querySelector('.bar div').style.width=p*100+'%'
    box.querySelector('output').textContent=Math.round(p*100)+'%'
    if(p<1&&!done)requestAnimationFrame(step);else finish()
  }
  box.querySelector('button').onclick=finish
  requestAnimationFrame(step)
}
