import './contact.css'

const EMAIL='sanjayramkumar.m@gmail.com'
const steps=[
  {key:'name',q:"What's your name?",help:"So I know who I'm talking to."},
  {key:'email',q:"What's your email?",help:"I'll reply to this address."},
  {key:'message',q:'How can I help?',help:'An internship, a project or a question.'}
]

function build(section){
  const answers={}
  let i=0
  const box=document.createElement('div')
  box.className='ask'
  box.innerHTML=`<p class="step" aria-live="polite"></p><div class="bar"><i></i></div>
    <h2></h2><p class="help"></p>
    <form novalidate><div class="field"></div><p class="error" role="alert"></p>
    <div class="row"><button type="submit" class="next"></button><button type="button" class="back">Back</button></div></form>
    <p class="links">Or email <a href="mailto:${EMAIL}">${EMAIL}</a> or visit <a href="https://github.com/sanjayramkumarm-ai" target="_blank" rel="noreferrer">GitHub</a></p>`
  const $=s=>box.querySelector(s)

  function show(focus){
    const s=steps[i]
    $('.step').textContent=`Question ${i+1} of ${steps.length}`
    $('.bar i').style.width=`${(i+1)/steps.length*100}%`
    $('h2').textContent=s.q
    $('.help').textContent=s.help
    $('.error').textContent=''
    const input=document.createElement(s.key==='message'?'textarea':'input')
    if(s.key==='message')input.rows=3
    else input.type=s.key==='email'?'email':'text'
    input.name=s.key
    input.autocomplete=s.key==='message'?'off':s.key
    input.setAttribute('aria-label',s.q)
    input.value=answers[s.key]||''
    $('.field').replaceChildren(input)
    $('.next').textContent=i===steps.length-1?'Open email draft':'Next'
    $('.back').hidden=i===0
    if(focus)input.focus({preventScroll:true})
  }

  const current=()=>$('.field').firstChild

  $('form').addEventListener('submit',e=>{
    e.preventDefault()
    const input=current(),value=input.value.trim()
    if(!value)return $('.error').textContent='Please type an answer to continue.'
    if(input.type==='email'&&!input.checkValidity())return $('.error').textContent='Enter an email like name@example.com.'
    answers[steps[i].key]=value
    if(i<steps.length-1){i++;return show(true)}
    const subject=encodeURIComponent(`Portfolio message from ${answers.name}`)
    const body=encodeURIComponent(`${answers.message}\n\n${answers.name}\n${answers.email}`)
    location.href=`mailto:${EMAIL}?subject=${subject}&body=${body}`
    $('.help').textContent='Your email app should open. Press send there to deliver your message.'
  })
  $('.back').addEventListener('click',()=>{answers[steps[i].key]=current().value;i--;show(true)})

  section.appendChild(box)
  show(false)
}

function mount(){
  const section=document.querySelector('#contact')
  if(section&&!section.querySelector('.ask'))build(section)
}
new MutationObserver(mount).observe(document.body,{childList:true,subtree:true})
mount()
