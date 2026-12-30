import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import './fx.css'
gsap.registerPlugin(ScrollTrigger)
const $=(s,r=document)=>[...r.querySelectorAll(s)]
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
const fine=matchMedia('(hover: hover) and (pointer: fine)').matches
const make=cls=>document.body.appendChild(Object.assign(document.createElement('div'),{className:cls,ariaHidden:'true'}))

const chars=t=>t.split(' ').map(w=>`<i class="w">${[...w].map(c=>`<b>${c}</b>`).join('')}</i>`).join(' ')
const words=el=>{const t=el.textContent;el.setAttribute('aria-label',t);el.innerHTML=t.split(' ').map(w=>`<i class="w mask" aria-hidden="true"><b>${w}</b></i>`).join(' ')}
function scramble(el){
  const text=el.textContent,o={n:0},set='abcdefghijklmnopqrstuvwxyz'
  gsap.to(o,{n:text.length,duration:.8,ease:'none',onUpdate:()=>{el.textContent=[...text].map((c,i)=>i<o.n||c===' '?c:set[Math.random()*26|0]).join('')}})
}

function nav(){
  const bar=make('progress')
  gsap.to(bar,{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}})
  $('nav a').forEach(a=>{const s=document.querySelector(a.hash)
    ScrollTrigger.create({trigger:s,start:'top 50%',end:'bottom 50%',refreshPriority:-1,toggleClass:{targets:a,className:'active'}})})
}

function showcase(){
  gsap.matchMedia().add('(min-width: 900px) and (min-height: 600px)',()=>{
    const s=document.querySelector('#projects')
    s.classList.add('h')
    const openAll=()=>$('.more[inert]',s).forEach(m=>m.removeAttribute('inert'))
    const watch=new MutationObserver(openAll)
    openAll();watch.observe(s,{subtree:true,attributeFilter:['inert']})
    const dist=()=>s.scrollWidth-s.clientWidth
    const tween=gsap.to('#projects > h2, #projects > .card',{x:()=>-dist(),ease:'none',
      scrollTrigger:{trigger:s,pin:true,scrub:.5,start:'top top',end:()=>'+='+dist(),invalidateOnRefresh:true,refreshPriority:1}})
    const focus=e=>{const c=e.target.closest('.card');if(c)setTimeout(()=>scrollTo(0,tween.scrollTrigger.start+Math.min(dist(),c.offsetLeft-innerWidth*.05)),120)}
    s.addEventListener('focusin',focus)
    return()=>{watch.disconnect();$('.card:not(.open) .more',s).forEach(m=>m.setAttribute('inert',''));s.classList.remove('h');s.removeEventListener('focusin',focus)}
  })
}

function reveals(){
  const on=(trigger,start='top 75%')=>({trigger,start,once:true})
  gsap.from('.hero h1 b',{yPercent:110,rotate:12,opacity:0,stagger:.03,ease:'back.out(1.7)'})
  gsap.from('.lead > *',{y:30,opacity:0,stagger:.15,delay:.5})
  $('section h2').forEach(h=>gsap.from($('b',h),{yPercent:110,stagger:.07,ease:'power4.out',scrollTrigger:on(h,'top 85%')}))
  gsap.from('#about > div p',{x:80,opacity:0,stagger:.2,scrollTrigger:on('#about > div')})
  $('.row').forEach(r=>{gsap.from($('li',r),{scale:0,rotate:-20,stagger:.05,ease:'back.out(2)',scrollTrigger:on(r,'top 85%')})
    ScrollTrigger.create({...on(r,'top 85%'),onEnter:()=>scramble(r.querySelector('h3'))})})
  gsap.from('.path li',{x:-60,opacity:0,stagger:.2,scrollTrigger:on('.path')})
  gsap.from('#contact .btn',{y:60,rotate:8,opacity:0,stagger:.15,clearProps:'opacity',scrollTrigger:on('#contact','top 60%')})
  $('#skills,#journey,#beyond').forEach(s=>gsap.fromTo(s,{clipPath:'inset(0% 6% 0% 6% round 56px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none',scrollTrigger:{trigger:s,start:'top bottom',end:'top 30%',scrub:true}}))
  gsap.fromTo('#beyond > p',{y:100},{y:-20,ease:'none',scrollTrigger:{trigger:'#beyond',scrub:true}})
  gsap.to('.hero h1',{yPercent:-25,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})
  const hint=make('hint');hint.textContent='scroll'
  gsap.to(hint,{autoAlpha:0,scrollTrigger:{start:0,end:200,scrub:true}})
}

function pointer(){
  const dot=make('dot'),ring=make('ring')
  document.documentElement.classList.add('has-cursor')
  const to=(el,d)=>[gsap.quickTo(el,'x',{duration:d}),gsap.quickTo(el,'y',{duration:d})]
  const a=to(dot,.08),b=to(ring,.35)
  addEventListener('pointermove',e=>{
    a[0](e.clientX);a[1](e.clientY);b[0](e.clientX);b[1](e.clientY)
    const t=e.target,hot=t.closest('a,button'),card=t.closest('.card'),c=document.body.style.cursor
    const label=t.tagName==='CANVAS'?(c.startsWith('grab')?'DRAG':'EXPLORE'):!hot&&card?'VIEW':''
    ring.textContent=label;ring.className='ring'+(label?' label':hot?' big':'')
  })
  $('.btn,.theme,.logo').forEach(el=>{
    const pull=el.classList.contains('btn')?.18:.1
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect()
      gsap.to(el,{x:(e.clientX-r.x-r.width/2)*pull,y:(e.clientY-r.y-r.height/2)*pull,duration:.3})})
    el.addEventListener('pointerleave',()=>gsap.to(el,{x:0,y:0,duration:.6,ease:'elastic.out(1,.4)'}))
  })
  $('.card').forEach(card=>{
    const h=card.querySelector('h3')
    card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.x)/r.width-.5,y=(e.clientY-r.y)/r.height-.5
      gsap.to(card,{rotationY:x*5,rotationX:-y*5,transformPerspective:1000,duration:.4})
      gsap.to(h,{x:x*24,duration:.4})})
    card.addEventListener('pointerleave',()=>{gsap.to(card,{rotationX:0,rotationY:0,duration:.6});gsap.to(h,{x:0,duration:.6})})
  })
}

function start(){
  if(!document.querySelector('.hero')||document.querySelector('.intro'))return requestAnimationFrame(start)
  if(!calm){
    const h1=document.querySelector('.hero h1')
    h1.setAttribute('aria-label','The creative playground')
    h1.innerHTML=`${chars('The creative')}<span>${chars('playground')}</span>`
    $('section h2').forEach(words)
    showcase();reveals()
    if(fine)pointer()
  }
  nav();ScrollTrigger.sort();ScrollTrigger.refresh()
}
start()
