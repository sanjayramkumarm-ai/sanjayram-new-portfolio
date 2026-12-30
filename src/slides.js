import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import './slides.css'
gsap.registerPlugin(ScrollTrigger)

function start(){
  if(!document.querySelector('.hero')||document.querySelector('.intro'))return requestAnimationFrame(start)
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  setTimeout(()=>{
    const slides=[...document.querySelectorAll('.hero,.curve,#about,#skills,#projects,#journey,#beyond,#contact,footer')]
      .filter((el,i,all)=>!all.some(o=>o!==el&&o.contains(el)))
    slides.forEach((el,i)=>{
      const box=el.parentElement.classList.contains('pin-spacer')?el.parentElement:el
      box.style.position='relative';box.style.zIndex=i+1
      el.classList.add('slide')
      if(getComputedStyle(el).backgroundColor==='rgba(0, 0, 0, 0)')el.classList.add('solid')
      // Projects already has its own sideways scroll
      if(el.id==='skills'||el.id==='projects'||i===slides.length-1)return
      ScrollTrigger.create({trigger:el,pin:true,pinSpacing:false,invalidateOnRefresh:true,
        start:()=>el.offsetHeight<innerHeight?'top top':'bottom bottom',
        end:()=>'+='+Math.min(el.offsetHeight,innerHeight)})
    })
    ScrollTrigger.sort();ScrollTrigger.refresh()
  },100)
}
start()

