import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import './curve.css'

// Change your words here
const words = 'Mobile apps &#10022; Web experiences &#10022; Computer vision &#10022;&#160;'
// Change the curve shape here
const shape = 'M-100 230 C 100 30, 300 30, 500 180 S 900 330, 1100 110'
// Bigger number = faster
const speed = 90

function start(){
  const hero=document.querySelector('.hero')
  if(!hero||document.querySelector('.intro'))return requestAnimationFrame(start)
  hero.insertAdjacentHTML('afterend',`<div class="curve">
    <svg viewBox="0 0 1000 340" role="img" aria-label="Mobile apps, web experiences and computer vision">
      <path id="wave" d="${shape}" fill="none"/>
      <text><textPath href="#wave">${words.repeat(5)}</textPath></text>
    </svg></div>`)
  ScrollTrigger.sort();ScrollTrigger.refresh()
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  document.fonts.ready.then(()=>{
    const path=document.querySelector('.curve textPath')
    const length=path.getComputedTextLength()/5
    gsap.fromTo(path,{attr:{startOffset:0}},{attr:{startOffset:-length},duration:length/speed,ease:'none',repeat:-1})
  })
}
start()
