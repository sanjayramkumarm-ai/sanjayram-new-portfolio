import './case.css'
const items={
'FamSafe':{id:'famsafe',url:'https://www.famsafe.in/',why:'Help family members share their location and reach each other in an emergency.',
 features:['Live location sharing','SOS alerts','Trusted contacts','Family groups'],tech:['Flutter','Node.js','Express','Socket.IO','MongoDB Atlas','Render','Vercel'],
 role:'I made the Android app and wrote the Node.js and Express backend with live updates over Socket.IO. I hosted it on Render, released the APK, built the download website and connected famsafe.in.'},
'DAYTIM':{id:'daytim',url:'https://daytim-website.vercel.app/',why:'A modern calendar and productivity platform for schedules, tasks and daily activities. It is still in development.',
 features:['Interactive schedule and task interface (in development)','3D experience with a real-time mechanical clock (in development)','Smart scheduling and task tracking (being designed)','AI-powered assistant (being designed)'],tech:['React.js','JavaScript','React Three Fiber','Motion','Anime.js'],
 role:'I am developing the platform, building its 3D and scroll interactions, designing its features and making it responsive.'},
'Face Extraction':{id:'face',url:'https://face-extraction-sanjay.streamlit.app/',why:'Pick out 8 useful face images from a 10-second video, sorted by head pose and eye state.',
 features:['Poses: up, down, left, right, 60° left and 60° right','Eyes open and eyes closed','Results shown in a grid','Panel listing found and missing poses'],tech:['Python','OpenCV','MediaPipe','Streamlit'],
 role:'I made the app, tuned the yaw and pitch values for MediaPipe head-pose sorting and built the Streamlit results page.'},
'VolunteerHub':{id:'volunteerhub',url:'https://voluntess.vercel.app/',why:'Give volunteers a simple place to find opportunities and join them.',
 features:['Find volunteer opportunities','Join an opportunity','Simple, easy-to-use design'],tech:['HTML','CSS','JavaScript','Vercel'],
 role:'I built the website, kept its design simple and deployed it on Vercel.'}}

const list=a=>a.map(x=>`<li>${x}</li>`).join('')
const resume='<a class="btn" href="/resume.pdf" download="Sanjayram-CK-Resume.pdf">Download resume</a>'
const dialog=document.createElement('dialog')
dialog.className='case';dialog.setAttribute('data-lenis-prevent','');dialog.setAttribute('aria-labelledby','case-title')

function show(name){
  const p=items[name]
  dialog.innerHTML=`<button class="btn close">Close</button><h2 id="case-title">${name}</h2>
  <div class="shot"><img src="/shots/${p.id}.png" alt="Screenshot of ${name}"><p hidden>Screenshot not added yet</p></div>
  <h3>Overview and purpose</h3><p>${p.why}</p><h3>Features</h3><ul>${list(p.features)}</ul>
  <h3>Technology</h3><ul class="chips">${list(p.tech)}</ul><h3>My contribution</h3><p>${p.role}</p>
  <p><a class="btn" href="${p.url}" target="_blank" rel="noreferrer">Open live ${name}</a></p>`
  const img=dialog.querySelector('img')
  img.onerror=()=>{img.hidden=true;img.nextElementSibling.hidden=false}
  dialog.querySelector('.close').onclick=()=>dialog.close()
  dialog.showModal();dialog.scrollTop=0
  document.documentElement.style.overflow='hidden'
}
dialog.onclose=()=>{document.documentElement.style.overflow=''}

function start(){
  if(!document.querySelector('.hero'))return requestAnimationFrame(start)
  document.body.append(dialog)
  document.querySelectorAll('.card').forEach(card=>{
    const name=card.querySelector('h3').textContent.trim()
    const b=Object.assign(document.createElement('button'),{className:'btn study',textContent:'Read case study'})
    b.onclick=()=>show(name)
    card.querySelector('.more > div').append(b)
  })
  const add=(sel,pos,html)=>document.querySelector(sel).insertAdjacentHTML(pos,html)
  add('#about > div','afterbegin','<p><strong>I’m Sanjayram CK, a software developer.</strong> I like turning an idea into something people can open and use.</p>')
  add('.path li p','beforeend',' 2025 to present, second year.')
  add('.lead','beforeend',resume)
  add('#contact','beforeend',`<p>Email: <a href="mailto:sanjayramkumar.m@gmail.com">sanjayramkumar.m@gmail.com</a></p><p>${resume}</p>`)
}
start()
