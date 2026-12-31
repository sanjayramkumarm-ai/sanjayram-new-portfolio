import './contact.css'

const EMAIL='sanjayramkumar.m@gmail.com'
const html=`<h2>Let's connect</h2>
<div class="badge">I'd love to hear from you</div>
<p class="intro">Have an internship, a project or a question? I'd like to hear about it.</p>
<svg viewBox="0 0 440 160" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 85C80 125 200 135 260 95C310 60 295 10 255 12C215 16 220 85 270 125C320 165 420 145 428 75C430 55 428 40 420 28"/></svg>
<div class="info">
  <div><b>Email</b><a href="mailto:${EMAIL}">${EMAIL}</a></div>
  <div><b>GitHub</b><a href="https://github.com/sanjayramkumarm-ai" target="_blank" rel="noreferrer">sanjayramkumarm-ai</a></div>
  <div><b>Location</b>Tamil Nadu, India</div>
</div>
<form>
  <label>What is your name?<input name="name" autocomplete="name" required></label>
  <label>What is your email?<input name="email" type="email" autocomplete="email" required></label>
  <label>Your phone number (optional)<input name="phone" type="tel" autocomplete="tel"></label>
  <label>Your company (optional)<input name="company" autocomplete="organization"></label>
  <label class="wide">How can I help you?<textarea name="message" rows="3" required></textarea></label>
  <label class="wide agree"><input type="checkbox" required>You may use these details to reply to me.</label>
  <div class="wide send"><button>Send message</button><p class="status" role="status"></p></div>
</form>`

function mount(){
  const section=document.querySelector('#contact')
  if(!section||section.querySelector('.cf'))return
  const box=document.createElement('div')
  box.className='cf'
  box.innerHTML=html
  box.querySelector('form').addEventListener('submit',e=>{
    e.preventDefault()
    const d=Object.fromEntries(new FormData(e.target))
    const body=[d.message,'',d.name,d.email,d.phone,d.company].join('\n')
    location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio message from '+d.name)}&body=${encodeURIComponent(body)}`
    box.querySelector('.status').textContent='Your email app should open. Press send there to deliver your message.'
  })
  section.appendChild(box)
}
new MutationObserver(mount).observe(document.body,{childList:true,subtree:true})
mount()
