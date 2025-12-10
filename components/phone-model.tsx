"'use client'"

import { Canvas } from "'@react-three/fiber'"
import { useGLTF, OrbitControls } from "'@react-three/drei'"
import { Euler } from "'three'"
import { useEffect } from "'react'"

const MODEL_URL = "'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/iphone_16_pro_max-YLu3VROGSinynOMubiKXRlf4ycAlFk.glb'"

function Model({ rotation }: { rotation: Euler }) {
  const { scene } = useGLTF(MODEL_URL)
  
  // Preload the model
  useEffect(() => {
    useGLTF.preload(MODEL_URL)
  }, [])

  useEffect(() => {
    scene.rotation.set(rotation.x, rotation.y, rotation.z)
  }, [rotation, scene])

  return <primitive object={scene} scale={0.4} />
}

export default function PhoneModel({ rotation }: { rotation: Euler }) {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
      <Model rotation={rotation} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  )
}

