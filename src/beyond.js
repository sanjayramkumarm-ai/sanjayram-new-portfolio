import {ScrollTrigger} from 'gsap/ScrollTrigger'
import './beyond.css'

const lines=['Exploring new technologies','Solving practical problems','Building useful digital products']

function start(){
  const section=document.querySelector('#beyond')
  if(!section)return requestAnimationFrame(start)
  const box=document.createElement('div')
  box.className='ribbons'
  box.innerHTML=lines.map(text=>{
    const half=`<span>${(text+' &#10022; ').repeat(3)}</span>`
    return `<div class="ribbon" role="img" aria-label="${text}"><div aria-hidden="true">${half}${half}</div></div>`
  }).join('')
  section.append(box)
  ScrollTrigger.refresh()
}
start()
