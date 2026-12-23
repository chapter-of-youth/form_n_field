import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, MeshTransmissionMaterial } from '@react-three/drei'
import { AdditiveBlending, BackSide, CanvasTexture, SRGBColorSpace } from 'three'
import { createAmpersandGeometry } from './ampersandGeometry'
import { drawBackdrop } from './drawBackdrop'

const FPS = 30
const FOV = 25
const TILT = [0.24, -0.32, 0]
const VIEW_HEIGHT = 8.87 // 캔버스 높이에 해당하는 3D 공간의 크기
const CAMERA_Z = VIEW_HEIGHT / 2 / Math.tan((FOV * Math.PI) / 360)

// 화면에 보일 때만 초당 30번 그린다
function FrameTicker() {
  const canvas = useThree((state) => state.gl.domElement)
  const advance = useThree((state) => state.advance)

  useEffect(() => {
    let frame = 0
    let last = 0

    const tick = (now) => {
      frame = requestAnimationFrame(tick)
      if (now - last < 1000 / FPS - 2) return
      last = now
      advance(now / 1000)
    }

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(tick)
    })
    observer.observe(canvas)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [canvas, advance])

  return null
}

// 재질의 셰이더를 크리스털에 맞게 고친다
// - 난수를 고정해 색 경계의 자글거림을 없앤다
// - 색 분산과 명암을 획의 가장자리에만 걸어 가운데는 투명하게 남긴다
function tuneGlass(material) {
  const compile = material.onBeforeCompile
  material.onBeforeCompile = (shader, renderer) => {
    compile(shader, renderer)
    shader.vertexShader = shader.vertexShader
      .replace('void main() {', 'attribute vec3 stroke;\nvarying vec3 vStroke;\nvoid main() {\n  vStroke = stroke;')
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', 'varying vec3 vStroke;\nvoid main() {')
      .replace('float randomCoords = rand(runningSeed++);', 'float randomCoords = 0.5;')
      .replace(
        'float aberration = chromaticAberration * sampleProgress;',
        'float aberration = chromaticAberration * sampleProgress * smoothstep(0.3, 1.0, abs(vStroke.x));',
      )
      .replace(
        'totalDiffuse = mix( totalDiffuse, transmission, material.transmission );',
        `float edge = abs(vStroke.x);
        // 오른쪽 아래를 향한 면일수록 어둡다
        float away = 0.5 + 0.5 * dot(normalize(n.xy + 1e-4), vec2(0.6, -0.8));
        // 획을 따라 불규칙하게 강해지고 약해지는 반사
        float accent = 0.5 + 0.3 * sin(vStroke.y * 31.0 + 0.6) + 0.2 * sin(vStroke.y * 73.0 + 2.0);
        // 앞면: 아주 옅은 회색 바탕에 가장자리만 살짝 진하다
        float face = 0.075 + smoothstep(0.55, 1.0, edge) * mix(0.05, 0.3, away) * mix(0.5, 1.1, accent);
        // 옆면: 면마다 고른 명암으로 각을 살린다
        float wall = mix(0.1, 0.62, away * away) * mix(0.7, 1.1, accent);
        float shade = min(mix(face, wall, vStroke.z), 0.9);
        transmission *= 1.0 - shade * vec3(1.0, 0.97, 0.92);
        // 앞면과 옆면이 만나는 모서리에 맺히는 빛
        transmission += (1.0 - vStroke.z) * smoothstep(0.955, 0.985, edge) * 0.35;
        totalDiffuse = mix( totalDiffuse, transmission, material.transmission );`,
      )
  }
  material.needsUpdate = true
}

function Ampersand({ animated }) {
  const group = useRef(null)
  const glass = useRef(null)
  const canvas = useThree((state) => state.gl.domElement)
  const size = useThree((state) => state.size)
  const pixelRatio = useThree((state) => state.viewport.dpr)
  const geometry = useMemo(() => createAmpersandGeometry(), [])
  const [backdrop, setBackdrop] = useState(null)

  // 글자 위치가 바뀔 때만 배경을 다시 그린다
  useEffect(() => {
    let cancelled = false
    let texture = null

    document.fonts.ready.then(() => {
      if (cancelled) return
      const image = document.createElement('canvas')
      drawBackdrop(image, canvas.closest('.hero__visual'), canvas.getBoundingClientRect(), pixelRatio)
      texture = new CanvasTexture(image)
      texture.colorSpace = SRGBColorSpace
      setBackdrop(texture)
    })

    return () => {
      cancelled = true
      texture?.dispose()
    }
  }, [canvas, size.width, size.height, pixelRatio])

  useLayoutEffect(() => {
    if (backdrop && glass.current) tuneGlass(glass.current)
  }, [backdrop])

  useFrame(({ clock }) => {
    if (!animated || !group.current) return
    const time = clock.elapsedTime
    group.current.position.y = Math.sin(time * 0.9) * 0.09
    group.current.rotation.x = Math.sin(time * 0.6) * 0.04
    group.current.rotation.y = Math.sin(time * 0.45) * 0.06
    group.current.rotation.z = Math.sin(time * 0.5) * 0.012
  })

  if (!backdrop) return null

  return (
    <group ref={group}>
      {/* 옆면의 두께가 보이도록 살짝 비스듬히 세운다 */}
      <group rotation={TILT} position={[0, -0.2, 0]}>
        <mesh geometry={geometry}>
          {/* buffer를 직접 넘기면 매 프레임 배경을 다시 그리는 과정이 생략된다 */}
          <MeshTransmissionMaterial
            ref={glass}
            buffer={backdrop}
            resolution={1}
            samples={10}
            roughness={0}
            ior={1.52}
            thickness={1.8}
            chromaticAberration={0.3}
            anisotropicBlur={0}
            envMapIntensity={2.4}
          />
        </mesh>
        {/* 유리 뒷면의 모서리가 비쳐 보이게 한다 */}
        <mesh geometry={geometry} renderOrder={1}>
          <meshPhysicalMaterial
            side={BackSide}
            transparent
            blending={AdditiveBlending} // 밝은 반사만 더해 바탕이 탁해지지 않는다
            opacity={0.1}
            depthTest={false}
            depthWrite={false}
            metalness={1}
            roughness={0.05}
            iridescence={1}
            iridescenceIOR={1.8}
            iridescenceThicknessRange={[380, 380]}
          />
        </mesh>
      </group>
    </group>
  )
}

function GlassAmpersand({ animated }) {
  return (
    <Canvas
      className="hero__glass-canvas"
      flat
      frameloop={animated ? 'never' : 'demand'} // 움직일 때는 FrameTicker가 직접 그린다
      dpr={[1, 1.5]}
      camera={{ fov: FOV, position: [0, 0, CAMERA_Z], near: 1, far: 50 }}
      resize={{ scroll: false }}
    >
      {animated && <FrameTicker />}
      <Ampersand animated={animated} />

      {/* 반사용 조명. 처음 한 번만 그린다 */}
      <Environment resolution={256} frames={1}>
        {/* 짙은 회색 스튜디오에 흰 조명판을 세워 어두운 반사와 선명한 하이라이트를 함께 만든다 */}
        <color attach="background" args={['#26262b']} />
        <Lightformer intensity={7} position={[-3.5, 4, 8]} scale={[4, 0.7, 1]} />
        <Lightformer intensity={5} position={[4.5, 1, 8]} scale={[0.5, 5, 1]} />
        <Lightformer intensity={6} position={[0, 6, 4]} scale={[10, 1.2, 1]} />
        <Lightformer intensity={5} position={[-6, 1, 3]} scale={[1, 8, 1]} />
        <Lightformer intensity={4} position={[6, -1, 4]} scale={[1, 6, 1]} />
        {/* 흰 조명 옆의 색 조명이 모서리에 무지갯빛으로 맺힌다 */}
        <Lightformer intensity={5} color="#ff8a2b" position={[-5.5, 3.5, 3]} scale={[0.5, 5, 1]} />
        <Lightformer intensity={5} color="#2f6bff" position={[5.5, 3, 4]} scale={[0.6, 5, 1]} />
        <Lightformer intensity={4} color="#ffb03a" position={[3, -5, 4]} scale={[5, 0.5, 1]} />
        <Lightformer intensity={4} color="#4fd2ff" position={[-3, -5, 4]} scale={[5, 0.5, 1]} />
      </Environment>
    </Canvas>
  )
}

export default GlassAmpersand
