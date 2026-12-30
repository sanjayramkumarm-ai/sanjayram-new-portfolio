import './fan.css'

const colors=['#d94a2b','#eca52d','#2f6d91','#2f7a52','#e8a3ad','#2b3bff']

function start(){
  const logo=document.querySelector('.logo')
  const links=[...document.querySelectorAll('header nav a')]
  if(!logo||!links.length)return requestAnimationFrame(start)

  const menu=document.createElement('dialog')
  menu.className='fan'
  menu.setAttribute('aria-label','Menu')
  menu.innerHTML='<button class="fan-close">Close</button>'
  links.forEach((link,i)=>{
    const strip=document.createElement('a')
    strip.href=link.getAttribute('href')
    strip.textContent=link.textContent
    strip.style.cssText=`--a:${i*14}deg;--c:${colors[i%colors.length]}`
    strip.onclick=e=>{e.preventDefault();menu.close();go(strip.hash)}
    menu.append(strip)
  })
  document.body.append(menu)

  menu.onclick=e=>{if(e.target===menu||e.target.className==='fan-close')menu.close()}
  logo.setAttribute('aria-haspopup','dialog')
  logo.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();menu.showModal()},true)
}
start()


function go(hash){
  const section=document.querySelector(hash)
  if(!section)return
  // Pinned sections move, so measure the holder around them
  const box=section.closest('.pin-spacer')||section
  requestAnimationFrame(()=>{
    scrollTo({top:box.getBoundingClientRect().top+scrollY,behavior:'instant'})
    history.replaceState(null,'',hash)
  })
}

