import './ink.css'

const root=document.documentElement
const button=document.querySelector('.theme')
const change=button?.onclick
// Bigger number = slower ink
const duration=1300

// One ink shape: an uneven blob plus splatter drops
function ink(x,y,r,wobble){
  let d=''
  for(let i=0;i<=120;i++){
    const a=i/120*Math.PI*2
    const n=1+wobble*(Math.sin(a*5+1)*.5+Math.sin(a*11+4)*.3+Math.sin(a*23)*.2)
    d+=`${i?'L':'M'}${x+Math.cos(a)*r*n} ${y+Math.sin(a)*r*n}`
  }
  d+='Z'
  for(let i=0;i<14;i++){
    const a=i*2.4, far=r*(1.25+(i%4)*.12), s=r*(.025+(i%3)*.018)
    const cx=x+Math.cos(a)*far, cy=y+Math.sin(a)*far
    d+=`M${cx-s} ${cy}a${s} ${s} 0 1 1 ${s*2} 0a${s} ${s} 0 1 1 ${-s*2} 0Z`
  }
  return `path("${d}")`
}

if(button&&change){
  let busy=false
  button.onclick=()=>{
    if(busy)return
    if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches)return change()
    busy=true
    const b=button.getBoundingClientRect()
    const x=b.x+b.width/2, y=b.y+b.height/2
    const full=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))/.75
    root.classList.add('inking')
    const view=document.startViewTransition(change)
    view.ready.then(()=>root.animate(
      {clipPath:[ink(x,y,1,.2),ink(x,y,full*.25,.22),ink(x,y,full*.55,.18),ink(x,y,full,.1)]},
      {duration,easing:'cubic-bezier(.6,0,.3,1)',fill:'both',pseudoElement:'::view-transition-new(root)'}))
    view.finished.finally(()=>{root.classList.remove('inking');busy=false})
  }
}
