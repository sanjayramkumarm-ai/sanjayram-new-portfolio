import './theme.css'
const root=document.documentElement
const button=document.createElement('button')
button.className='theme'
const apply=t=>{root.dataset.theme=t;button.textContent=t==='dark'?'Light mode':'Dark mode'}
let saved
try{saved=localStorage.getItem('theme')}catch{}
apply(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))
button.onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';apply(t);try{localStorage.setItem('theme',t)}catch{}}
document.body.append(button)
