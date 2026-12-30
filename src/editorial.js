import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import './editorial.css'

function start(){
  const h1=document.querySelector('.hero h1')
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
  if(!h1||document.querySelector('.intro')||(!calm&&!h1.querySelector('.w')))return requestAnimationFrame(start)
  gsap.getTweensOf(h1).forEach(t=>t.kill())
  gsap.set(h1,{clearProps:'transform'})
  h1.className='editorial'
  h1.setAttribute('aria-label','Creative software developer, Sanjayram')
  h1.innerHTML=`<i>Crea<em><img src="/me.webp" alt="" onerror="this.remove()"></em>tive</i>
    <i>Software developer</i>
    <i>Sanjayram<sup>&#10042;</sup></i>`
  if(!calm)gsap.from(h1.children,{y:60,opacity:0,stagger:.15,duration:1,ease:'power3.out'})
  ScrollTrigger.refresh()
}
start()



