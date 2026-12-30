function start(){
  const about=document.querySelector('#about')
  if(!about)return requestAnimationFrame(start)
  if(about.querySelector('.facts'))return
  about.insertAdjacentHTML('beforeend',`<dl class="facts">
    <div><dt>Education</dt><dd>B.Tech Artificial Intelligence &amp; Data Science, second year</dd></div>
    <div><dt>College</dt><dd>Panimalar Engineering College</dd></div>
    <div><dt>Focus</dt><dd>Mobile apps, web development and computer vision</dd></div>
  </dl>`)
}
start()
