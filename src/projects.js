import {ScrollTrigger} from 'gsap/ScrollTrigger'
import './projects.css'

const shots={'FamSafe':'famsafe','DAYTIM':'daytim','Face Extraction':'face','VolunteerHub':'volunteerhub'}

function start(){
  const cards=document.querySelectorAll('#projects .card')
  if(!cards.length)return requestAnimationFrame(start)
  cards.forEach(card=>{
    const name=card.querySelector('h3').textContent.trim()
    const img=new Image()
    img.className='preview'
    img.alt='Screenshot of '+name
    img.onload=()=>{card.classList.add('has-shot');ScrollTrigger.refresh()}
    img.onerror=()=>img.remove()
    img.src=`/shots/${shots[name]}.png`
    card.append(img)
  })
}
start()
