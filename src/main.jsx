import {createRoot} from 'react-dom/client'
import {Component,lazy,Suspense,useEffect,useRef,useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import {nav,skills,projects} from './data'
import './styles.css'
gsap.registerPlugin(ScrollTrigger)
const Scene=lazy(()=>import('./Scene'))
const still=matchMedia('(prefers-reduced-motion: reduce)').matches
const mail='sanjayramkumar.m@gmail.com', git='https://github.com/sanjayramkumarm-ai'

class Safe extends Component{state={bad:false};static getDerivedStateFromError(){return{bad:true}}
  render(){return this.state.bad?<p className="fallback">The 3D toys can’t run on this device. Everything else works.</p>:this.props.children}}

function Intro({done}){
  const ref=useRef()
  useEffect(()=>{const c=gsap.context(()=>{
    gsap.timeline({onComplete:done})
      .from('.intro b',{yPercent:120,rotate:20,stagger:.06,duration:.6,ease:'back.out(2)'})
      .to(ref.current,{clipPath:'circle(0% at 50% 50%)',duration:.8,ease:'power3.inOut'},'+=.4')},ref)
    return()=>c.revert()},[])
  return <div className="intro" ref={ref}><p aria-label="Sanjayram">{[...'SANJAYRAM'].map((l,i)=><b key={i} aria-hidden="true">{l}</b>)}</p>
    <button onClick={done} autoFocus>Skip intro</button></div>
}

function App(){
  const [intro,setIntro]=useState(!still),[menu,setMenu]=useState(false),[open,setOpen]=useState(0),[seen,setSeen]=useState(true)
  const hero=useRef()
  useEffect(()=>{const o=new IntersectionObserver(([e])=>setSeen(e.isIntersecting));o.observe(hero.current);return()=>o.disconnect()},[])
  useEffect(()=>{if(still)return
    const lenis=new Lenis({anchors:true}),raf=t=>lenis.raf(t*1000)
    lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(raf)
    const c=gsap.context(()=>{
      gsap.to('.big',{xPercent:-30,ease:'none',scrollTrigger:{trigger:'.foot',start:'top bottom',end:'bottom bottom',scrub:true}})
      gsap.from('.line',{scaleY:0,transformOrigin:'top',ease:'none',scrollTrigger:{trigger:'.path',start:'top 75%',end:'bottom 60%',scrub:true}})})
    return()=>{c.revert();gsap.ticker.remove(raf);lenis.destroy()}},[])
  return <>
    {intro&&<Intro done={()=>setIntro(false)}/>}
    <div inert={intro}>
    <a className="skip" href="#about">Skip to content</a>
    <header><a href="#top" className="logo">SANJAYRAM</a>
      <button className="menu" aria-expanded={menu} aria-controls="nav" onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button>
      <nav id="nav" className={menu?'open':''}>{nav.map(([id,l])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{l}</a>)}</nav></header>
    <main id="top">
      <section className="hero" ref={hero}>
        <h1>The creative <span>playground</span></h1>
        <div className="stage" aria-hidden="true"><Safe><Suspense fallback={<p className="fallback">Unpacking the toys…</p>}><Scene still={still} active={seen}/></Suspense></Safe></div>
        <div className="lead"><p>I’m Sanjayram CK, a software developer building mobile, web and computer vision projects.</p>
          <a className="btn" href="#projects">See my projects</a></div>
      </section>
      <section id="about" className="white split"><h2>I like taking an idea all the way to launch</h2>
        <div><p>I’m a second-year B.Tech student in Artificial Intelligence & Data Science at Panimalar Engineering College.</p>
        <p>I enjoy building applications from first design through backend integration and deployment. I’ve developed and launched an Android app with its own backend, along with several web projects.</p></div></section>
      <section id="skills" className="dark"><h2>Skills and technologies</h2>
        {Object.entries(skills).map(([k,v])=><div className="row" key={k}><h3>{k}</h3><ul>{v.map(s=><li key={s}>{s}</li>)}</ul></div>)}</section>
      <section id="projects"><h2>Featured projects</h2>
        {projects.map((p,i)=><article key={p.name} className={open===i?'card open':'card'} style={{background:p.bg,color:p.fg}}>
          <h3><button aria-expanded={open===i} onClick={()=>{setOpen(i);setTimeout(()=>ScrollTrigger.refresh(),500)}}>{p.name}</button></h3>
          <div className="more" inert={open!==i}><div><p>{p.text}</p><p><small>{p.tags}</small></p><a className="btn" href={p.url} target="_blank" rel="noreferrer">Open {p.name}</a></div></div></article>)}</section>
      <section id="journey" className="blue"><h2>My development journey</h2>
        <ol className="path"><i className="line"/>
          <li><h3>Started B.Tech in 2025</h3><p>Artificial Intelligence & Data Science at Panimalar Engineering College.</p></li>
          <li><h3>Shipped to the web and Android</h3><p>FamSafe, Face Extraction and VolunteerHub are online to try.</p></li>
          <li><h3>Building DAYTIM now</h3><p>A calendar and productivity platform with a 3D interface.</p></li>
          <li><h3>Next: a software internship</h3><p>I’m looking for a team to learn and build with.</p></li></ol></section>
      <section id="beyond" className="lime split"><h2>Beyond the code</h2>
        <p>I enjoy exploring new technologies, solving practical problems and turning them into useful digital products.</p></section>
      <section id="contact" className="white"><h2>Let’s build something</h2>
        <p>Have an internship opening or an idea? Write to me.</p>
        <p><a className="btn" href={'mailto:'+mail}>Email me</a> <a className="btn alt" href={git} target="_blank" rel="noreferrer">View my GitHub</a></p></section>
    </main>
    <footer className="foot dark"><p className="big" aria-hidden="true">SANJAYRAM SANJAYRAM</p>
      <p>© {new Date().getFullYear()} Sanjayram CK <a href="#top">Back to top</a></p></footer>
    </div></>
}
createRoot(document.getElementById('root')).render(<App/>)

import './theme'

import './fx'

import './case'

import './curve'

import './editorial'



import './slides'

import './loader'


import './fan'

import './brief'

import './player'

import './skills.css'

import './projects'

import './journey.css'

import './beyond'


import './hero-buttons.css'


import './reveal'

import './about.css'

import './lost'
import './portal'

import './about-font.css'

import './water'

import './ripple'

import './about.js'

import './contact.js'
