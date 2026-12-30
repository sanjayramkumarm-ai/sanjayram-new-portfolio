import './reveal.css'

const loader=document.querySelector('.loader')
if(loader){
  const watch=new MutationObserver(()=>{
    if(!loader.classList.contains('out'))return
    watch.disconnect()
    document.querySelectorAll('.hero h1 > i, .hero .btn').forEach((el,i)=>el.animate(
      [{opacity:0,translate:'0 30px'},{opacity:1,translate:'0 0'}],
      {duration:700,delay:200+i*110,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'}))
  })
  watch.observe(loader,{attributeFilter:['class']})
}
