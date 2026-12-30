import Character from './Character'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {ContactShadows,Environment,Lightformer,RoundedBox} from '@react-three/drei'
import {useEffect,useRef,useState} from 'react'
import * as THREE from 'three'

const small=matchMedia('(max-width: 760px), (pointer: coarse)').matches
const seg=small?24:64

function useDark(){
  const read=()=>document.documentElement.dataset.theme==='dark'
  const [dark,set]=useState(read)
  useEffect(()=>{const o=new MutationObserver(()=>set(read()));o.observe(document.documentElement,{attributeFilter:['data-theme']});return()=>o.disconnect()},[])
  return dark
}

// Every object can be hovered, clicked (its own action) and dragged. It springs home on release.
function Toy({home,action,still,delay=0,children}){
  const ref=useRef(),inner=useRef()
  const s=useRef({vx:0,vy:0,hover:false,drag:null,t:0,moved:0}).current
  useFrame(({clock},d)=>{
    if(still)return
    const o=ref.current,g=inner.current,dt=Math.min(d,.033),t=clock.elapsedTime+delay
    if(!s.drag){
      s.vx+=((home[0]-o.position.x)*25-s.vx*4)*dt
      s.vy+=((home[1]+Math.sin(t)*.14-o.position.y)*25-s.vy*4)*dt
      o.position.x+=s.vx*dt;o.position.y+=s.vy*dt
    }
    s.t=Math.max(0,s.t-dt*1.4)
    const k=s.t,wave=Math.sin(k*Math.PI)
    g.rotation.set(action==='flip'?k*Math.PI*2:Math.sin(t*.5)*.25,action==='spin'?k*Math.PI*4:home[2]===0?k*Math.PI*2:t*.2,Math.sin(t*.7)*.15)
    g.position.set(0,action==='hop'?wave*.9:0,action==='press'?-wave*1.2:0)
    const size=(s.hover?1.15:1)+(action==='pulse'?wave*.5:0)
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x,size,10,dt))
  })
  const point=e=>e.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,0,1),-home[2]),new THREE.Vector3())
  const local=e=>ref.current.parent.worldToLocal(point(e))
  const end=()=>{s.drag=null;document.body.style.cursor=''}
  return <group ref={ref} position={home}
    onPointerOver={e=>{e.stopPropagation();s.hover=true;document.body.style.cursor='grab'}}
    onPointerOut={()=>{s.hover=false;if(!s.drag)document.body.style.cursor=''}}
    onPointerDown={e=>{e.stopPropagation();e.target.setPointerCapture(e.pointerId);s.moved=0;s.drag=ref.current.position.clone().sub(local(e));document.body.style.cursor='grabbing'}}
    onPointerMove={e=>{if(!s.drag||still)return;const p=local(e).add(s.drag);p.x=THREE.MathUtils.clamp(p.x,-3,3);p.y=THREE.MathUtils.clamp(p.y,-2,2)
      s.moved+=p.distanceTo(ref.current.position);ref.current.position.x=p.x;ref.current.position.y=p.y;s.vx=s.vy=0}}
    onPointerUp={()=>{if(s.moved<.15)s.t=1;end()}}
    onPointerCancel={end} onLostPointerCapture={end}>
    <group ref={inner}>{children}</group>
  </group>
}

const Mat=({c,m=.2,r=.25})=><meshStandardMaterial color={c} metalness={m} roughness={r}/>

// The centerpiece: a little robot whose eyes follow you.
function Buddy({still}){
  const head=useRef(),eyes=useRef(),ring=useRef()
  useFrame(({pointer,clock},d)=>{
    if(still)return
    const k=Math.min(scrollY/innerHeight,1),h=head.current
    h.rotation.y=THREE.MathUtils.damp(h.rotation.y,pointer.x*.5+k*2,4,d)
    h.rotation.x=THREE.MathUtils.damp(h.rotation.x,-pointer.y*.3,4,d)
    eyes.current.position.set(pointer.x*.1,pointer.y*.07,.72)
    eyes.current.scale.y=clock.elapsedTime%4>3.85?.1:1
    ring.current.rotation.z+=d*.3
  })
  return <group ref={head}>
    <RoundedBox args={[1.8,1.5,1.3]} radius={.45} smoothness={small?3:6}><Mat c="#2b3bff" m={.35}/></RoundedBox>
    <RoundedBox args={[1.35,.9,.1]} radius={.04} position={[0,0,.64]}><Mat c="#121216" m={.6} r={.1}/></RoundedBox>
    <group ref={eyes} position={[0,0,.72]}>{[-.3,.3].map(x=><mesh key={x} position={[x,0,0]}><capsuleGeometry args={[.1,.16,6,16]}/><meshBasicMaterial color="#c8ff3d"/></mesh>)}</group>
    <mesh position={[0,.98,0]}><cylinderGeometry args={[.035,.035,.5]}/><Mat c="#d7d9e0" m={1}/></mesh>
    <mesh position={[0,1.28,0]}><sphereGeometry args={[.14,24,24]}/><Mat c="#c8ff3d"/></mesh>
    {[-1,1].map(x=><mesh key={x} position={[x,0,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.3,.3,.2,32]}/><Mat c="#d7d9e0" m={1} r={.2}/></mesh>)}
    <mesh ref={ring} rotation={[1.35,.2,0]}><torusGeometry args={[1.55,.025,12,seg*2]}/><Mat c="#d7d9e0" m={1} r={.15}/></mesh>
  </group>
}

function World({still,dark}){
  const group=useRef(),key=useRef()
  const width=useThree(s=>s.viewport.width)
  useFrame(({camera,pointer},d)=>{
    if(still)return
    const k=Math.min(scrollY/innerHeight,1),m=small?0:1
    camera.position.x=THREE.MathUtils.damp(camera.position.x,pointer.x*.5*m,3,d)
    camera.position.y=THREE.MathUtils.damp(camera.position.y,pointer.y*.3*m+k*1.2,3,d)
    camera.position.z=THREE.MathUtils.damp(camera.position.z,6+k*1.5,3,d)
    camera.lookAt(0,0,0)
    group.current.rotation.z=THREE.MathUtils.damp(group.current.rotation.z,-k*.25,3,d)
    key.current.intensity=THREE.MathUtils.damp(key.current.intensity,dark?1.2:2.4,3,d)
  })
  const toys=[
    [[-2.3,1.1,-.6],'spin',<mesh><torusKnotGeometry args={[.32,.11,seg*2,16]}/><Mat c="#d7d9e0" m={1} r={.15}/></mesh>],
    [[2.2,1.2,-.4],'pulse',<mesh><icosahedronGeometry args={[.55,0]}/><meshPhysicalMaterial color="#6fbcff" transparent opacity={.65} roughness={.05} clearcoat={1} flatShading/></mesh>],
    [[2.1,-1,.3],'flip',<mesh rotation={[0,0,.8]}><capsuleGeometry args={[.22,.55,8,seg]}/><Mat c="#c8ff3d"/></mesh>],
    [[-2.1,-1,.4],'press',<group><RoundedBox args={[.8,.8,.4]} radius={.12}><Mat c={dark?'#f3efe3':'#1c1c1f'}/></RoundedBox><mesh position={[0,0,.23]}><boxGeometry args={[.4,.09,.04]}/><Mat c="#c8ff3d"/></mesh></group>],
    [[.9,1.7,-1.5],'hop',<mesh><torusGeometry args={[.38,.16,16,seg]}/><Mat c="#ff4fa3"/></mesh>],
  ].slice(0,small?3:5)
  return <>
    <ambientLight intensity={dark?.35:.9}/>
    <directionalLight ref={key} position={[3,4,5]} intensity={dark?1.2:2.4}/>
    <pointLight position={[-3,-1,2]} color={dark?'#c8ff3d':'#ffffff'} intensity={dark?8:2}/>
    <Environment resolution={64} frames={1}>
      <Lightformer intensity={2} position={[0,3,3]} scale={[6,2,1]}/>
      <Lightformer intensity={1.5} color="#6b78ff" position={[-4,0,2]} scale={[2,4,1]}/>
      <Lightformer intensity={1} position={[4,-1,2]} scale={[2,3,1]}/>
    </Environment>
    <group scale={Math.min(1.1,width/5.8)}>
      <group ref={group}>
        <Toy home={[0,0,0]} action="hop" still={still}><Character still={still}/></Toy>
        {toys.map(([home,action,mesh],i)=><Toy key={action} home={home} action={action} still={still} delay={i*1.7}>{mesh}</Toy>)}
      </group>
      <ContactShadows position={[0,-1.75,0]} scale={9} far={4} blur={2.5} opacity={dark?.6:.3} resolution={small?128:256}/>
    </group>
  </>
}

export default function Scene({still,active}){
  const dark=useDark()
  return <Canvas dpr={[1,small?1.25:1.5]} camera={{position:[0,0,6],fov:45}} frameloop={!active?'never':still?'demand':'always'} style={{touchAction:'pan-y'}}>
    <World still={still} dark={dark}/>
  </Canvas>
}

