import './water.css'

function start(){
  const h1=document.querySelector('.hero h1.editorial')
  if(!h1||document.querySelector('.loader'))return requestAnimationFrame(start)
  document.fonts.ready.then(()=>setTimeout(()=>water(h1),1500))
}

function water(h1){
  const canvas=document.createElement('canvas')
  canvas.className='water'
  canvas.setAttribute('aria-hidden','true')
  const gl=canvas.getContext('webgl',{preserveDrawingBuffer:true})
  if(!gl)return
  h1.append(canvas)

  const program=gl.createProgram()
  const shader=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(program,s)}
  shader(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x+1.,1.-p.y)*.5;gl_Position=vec4(p,0,1);}')
  shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec2 v;uniform sampler2D page,wave;uniform vec2 px;
  void main(){
    float x=texture2D(wave,v+vec2(px.x,0)).r-texture2D(wave,v-vec2(px.x,0)).r;
    float y=texture2D(wave,v+vec2(0,px.y)).r-texture2D(wave,v-vec2(0,px.y)).r;
    vec2 bend=vec2(x,y)*.04;
    vec3 c=vec3(texture2D(page,v+bend*1.08).r,texture2D(page,v+bend).g,texture2D(page,v+bend*.92).b);
    float shine=(x+y)*-.4;
    gl_FragColor=vec4(c+shine,1);
  }`)
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return canvas.remove()
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  const p=gl.getAttribLocation(program,'p')
  gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0)
  const texture=unit=>{
    gl.activeTexture(gl.TEXTURE0+unit)
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
    ;[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE))
    ;[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR))
  }
  texture(0);texture(1)
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,1)
  gl.uniform1i(gl.getUniformLocation(program,'wave'),1)

  let w,h,a,b,data,frames=0,running=false

  // Copy the title and picture into an image the water can bend
  function paint(){
    const box=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio,2)
    const page=document.createElement('canvas')
    canvas.width=page.width=box.width*d;canvas.height=page.height=box.height*d
    const c=page.getContext('2d'),dark=document.documentElement.dataset.theme==='dark'
    c.scale(d,d)
    c.fillStyle=dark?'#1c1c1f':'#f3efe3';c.fillRect(0,0,box.width,box.height)
    const walker=document.createTreeWalker(h1,NodeFilter.SHOW_TEXT)
    for(let node;(node=walker.nextNode());){
      const text=node.textContent.trim()
      if(!text)continue
      const range=document.createRange();range.selectNodeContents(node)
      const r=range.getBoundingClientRect(),s=getComputedStyle(node.parentElement)
      c.font=`${s.fontWeight} ${s.fontSize} ${s.fontFamily}`
      c.letterSpacing=s.letterSpacing==='normal'?'0px':s.letterSpacing
      c.fillStyle=dark?'#f3efe3':'#1c1c1f'
      c.fillText(text.toUpperCase(),r.left-box.left,r.top-box.top+c.measureText(text).fontBoundingBoxAscent)
    }
    const img=h1.querySelector('em img')
    if(img?.complete&&img.naturalWidth){
      const e=img.parentElement.getBoundingClientRect(),r=img.getBoundingClientRect()
      c.save();c.beginPath()
      ;[[0,0],[1,0],[1,1],[.22,1],[.22,.62],[0,.62]].forEach(([x,y])=>c.lineTo(e.left-box.left+x*e.width,e.top-box.top+y*e.height))
      c.clip();c.drawImage(img,r.left-box.left,r.top-box.top,r.width,r.height);c.restore()
    }
    gl.viewport(0,0,canvas.width,canvas.height)
    gl.activeTexture(gl.TEXTURE0)
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,page)
    w=Math.ceil(box.width/4);h=Math.ceil(box.height/4)
    a=new Float32Array(w*h);b=new Float32Array(w*h);data=new Uint8Array(w*h)
    gl.uniform2f(gl.getUniformLocation(program,'px'),1/w,1/h)
    draw()
  }
  function draw(){
    for(let i=0;i<data.length;i++)data[i]=Math.max(0,Math.min(255,128+a[i]*90))
    gl.activeTexture(gl.TEXTURE1)
    gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,w,h,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,data)
    gl.drawArrays(gl.TRIANGLES,0,3)
  }
  function tick(){
    for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
      const i=y*w+x
      b[i]=((a[i-1]+a[i+1]+a[i-w]+a[i+w])/2-b[i])*.975
    }
    ;[a,b]=[b,a]
    draw()
    if(--frames>0)requestAnimationFrame(tick);else running=false
  }
  function drop(e,size,force){
    const r=canvas.getBoundingClientRect()
    const cx=Math.round((e.clientX-r.left)/r.width*w),cy=Math.round((e.clientY-r.top)/r.height*h)
    for(let y=-size;y<=size;y++)for(let x=-size;x<=size;x++){
      const px=cx+x,py=cy+y,near=1-Math.hypot(x,y)/size
      if(near>0&&px>0&&py>0&&px<w-1&&py<h-1)a[py*w+px]-=near*force
    }
    frames=240
    if(!running){running=true;requestAnimationFrame(tick)}
  }
  canvas.addEventListener('pointermove',e=>drop(e,4,.5))
  canvas.addEventListener('pointerdown',e=>drop(e,9,2))

  paint()
  h1.classList.add('wet')
  new MutationObserver(paint).observe(document.documentElement,{attributeFilter:['data-theme']})
  let timer
  addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(paint,300)})
}

if(!matchMedia('(prefers-reduced-motion: reduce)').matches)start()

