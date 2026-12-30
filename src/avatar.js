import * as THREE from 'three'

function start(){
  const box=document.querySelector('.editorial em')
  if(!box)return requestAnimationFrame(start)
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  renderer.domElement.style.cssText='display:block;width:100%;height:100%'
  box.replaceChildren(renderer.domElement)

  const scene=new THREE.Scene()
  const camera=new THREE.PerspectiveCamera(30,1,.1,20)
  camera.position.set(0,-.1,4.5)
  scene.add(new THREE.HemisphereLight('#ffffff','#667744',2.2))
  const sun=new THREE.DirectionalLight('#ffffff',1.5);sun.position.set(2,3,4);scene.add(sun)

  const add=(parent,geo,color,x=0,y=0,z=0)=>{
    const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,roughness:.6}))
    m.position.set(x,y,z);parent.add(m);return m
  }
  const ball=r=>new THREE.SphereGeometry(r,32,32)
  // Change colors here
  const skin='#b97a55',hair='#17120f',shirt='#2b3bff'

  add(scene,new THREE.CapsuleGeometry(.62,.7,8,32),shirt,0,-1.55,-.1).scale.set(1.4,1,.8)
  add(scene,new THREE.CylinderGeometry(.22,.25,.4,24),skin,0,-.72,0)
  const head=new THREE.Group();scene.add(head)
  add(head,ball(.75),skin)
  add(head,new THREE.SphereGeometry(.8,32,32,0,Math.PI*2,0,Math.PI*.42),hair).rotation.x=-.35
  const eyes=[-.25,.25].map(x=>add(head,ball(.08),hair,x,.05,.71))
  ;[-.74,.74].forEach(x=>add(head,ball(.15),skin,x,-.05,0))
  add(head,new THREE.TorusGeometry(.18,.03,8,32,Math.PI),'#5a2a1e',0,-.2,.73).rotation.z=Math.PI

  let px=0,py=0
  addEventListener('pointermove',e=>{
    const r=box.getBoundingClientRect()
    px=(e.clientX-r.x-r.width/2)/innerWidth
    py=(e.clientY-r.y-r.height/2)/innerHeight
  })
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
  const draw=(t=0)=>{
    if(!calm){
      head.rotation.y+=(px*1.4-head.rotation.y)*.08
      head.rotation.x+=(py*.8-head.rotation.x)*.08
      head.position.y=Math.sin(t/600)*.03
      eyes.forEach(e=>e.scale.y=t%4000>3850?.1:1)
    }
    renderer.render(scene,camera)
  }
  new ResizeObserver(()=>{renderer.setSize(box.clientWidth,box.clientHeight,false);camera.aspect=box.clientWidth/box.clientHeight;camera.updateProjectionMatrix();draw()}).observe(box)
  if(!calm)new IntersectionObserver(([e])=>renderer.setAnimationLoop(e.isIntersecting?draw:null)).observe(box)
}
start()
