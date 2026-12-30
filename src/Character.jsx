import {useFrame} from '@react-three/fiber'
import {useRef} from 'react'
import * as THREE from 'three'

// Change colors here
const skin='#c68862',hair='#1b1411',hoodie='#2b3bff',lime='#c8ff3d',dark='#1c1c1f'

const Part=({c,r=.55,children,...p})=><mesh {...p}>{children}<meshStandardMaterial color={c} roughness={r}/></mesh>
const Ball=({c,size,...p})=><Part c={c} {...p}><sphereGeometry args={[size,32,32]}/></Part>
const Ring=({c,args,...p})=><Part c={c} {...p}><torusGeometry args={args}/></Part>

export default function Character({still}){
  const head=useRef(),irises=useRef(),lids=useRef()
  useFrame(({pointer,clock},d)=>{
    if(still)return
    const h=head.current
    h.rotation.y=THREE.MathUtils.damp(h.rotation.y,pointer.x*.6,5,d)
    h.rotation.x=THREE.MathUtils.damp(h.rotation.x,-pointer.y*.3,5,d)
    irises.current.position.set(pointer.x*.05,pointer.y*.04,0)
    lids.current.scale.y=clock.elapsedTime%4>3.85?.1:1
  })
  return <group>
    <Part c={hoodie} position={[0,-1.15,-.05]} scale={[1.35,1,.8]}><capsuleGeometry args={[.55,.4,8,32]}/></Part>
    <Ring c={hoodie} args={[.4,.17,16,48]} position={[0,-.5,0]} rotation={[1.75,0,0]}/>
    <Part c={lime} position={[0,-1.15,.4]}><boxGeometry args={[.05,.75,.05]}/></Part>
    <group ref={head} position={[0,.35,0]}>
      <Ball c={skin} size={.8}/>
      <Part c={hair} rotation={[-.35,0,0]}><sphereGeometry args={[.84,48,32,0,Math.PI*2,0,Math.PI*.36]}/></Part>
      {[-.4,-.2,0,.2,.4].map((x,i)=><Ball key={x} c={hair} size={.2} position={[x,.68+i*.03,.38]} scale={[1,.8,1.4]} rotation={[-.5,.5,-.4]}/>)}
      <group ref={lids}>
        {[-.28,.28].map(x=><Ball key={x} c="#ffffff" r={.2} size={.2} position={[x,.02,.68]} scale={[1,1.1,.6]}/>)}
        <group ref={irises}>{[-.28,.28].map(x=><group key={x} position={[x,.02,0]}>
          <Ball c="#5a3317" r={.15} size={.11} position={[0,0,.79]} scale={[1,1,.4]}/>
          <Ball c={dark} r={.1} size={.06} position={[0,0,.83]} scale={[1,1,.4]}/>
          <mesh position={[.035,.04,.86]}><sphereGeometry args={[.022,12,12]}/><meshBasicMaterial color="#ffffff"/></mesh>
        </group>)}</group>
      </group>
      {[-.28,.28].map(x=><group key={x}>
        <Ring c={dark} r={.3} args={[.25,.028,12,48]} position={[x,.02,.9]}/>
        <Part c={hair} position={[x,.37,.72]} rotation={[0,0,Math.PI/2-x*.4]}><capsuleGeometry args={[.035,.2,6,12]}/></Part>
      </group>)}
      <Part c={dark} position={[0,.05,.91]}><boxGeometry args={[.08,.035,.035]}/></Part>
      <Ball c={skin} size={.09} position={[0,-.2,.8]}/>
      <Ring c="#6e2f22" args={[.16,.025,8,32,Math.PI]} position={[0,-.36,.73]} rotation={[0,0,Math.PI]}/>
      <Ring c={lime} args={[.87,.06,12,48,Math.PI]} position={[0,0,-.05]}/>
      {[-1,1].map(s=><group key={s} position={[s*.86,-.05,0]} rotation={[0,0,Math.PI/2]}>
        <Part c={lime}><cylinderGeometry args={[.3,.3,.22,32]}/></Part>
        <Part c={dark} position={[0,-s*.14,0]}><cylinderGeometry args={[.19,.19,.08,32]}/></Part>
      </group>)}
    </group>
  </group>
}
