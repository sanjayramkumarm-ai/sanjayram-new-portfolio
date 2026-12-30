import {ScrollTrigger} from 'gsap/ScrollTrigger'
import './brief.css'

function start(){
  const contact=document.querySelector('#contact')
  if(!contact)return requestAnimationFrame(start)
  const form=document.createElement('form')
  form.className='brief'
  form.innerHTML=`<h3>Start a new project together</h3>
    <label>Your name<input name="name" required></label>
    <label>Your email<input name="email" type="email" required></label>
    <label>Project type<select name="type"><option>Website</option><option>Mobile app</option><option>Computer vision</option><option>Something else</option></select></label>
    <label>About your project<textarea name="message" rows="4" required></textarea></label>
    <button>Open email to send</button>`
  form.onsubmit=e=>{
    e.preventDefault()
    const d=Object.fromEntries(new FormData(form))
    const body=`Name: ${d.name}\nEmail: ${d.email}\nProject type: ${d.type}\n\n${d.message}`
    location.href=`mailto:sanjayramkumar.m@gmail.com?subject=${encodeURIComponent('New project: '+d.type)}&body=${encodeURIComponent(body)}`
  }
  contact.append(form)
  ScrollTrigger.refresh()
}
start()
