import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import useMediaQuery from '../hooks/useMediaQuery'
import { finishSplash, setSplashProgress } from '../splash'
import ampersandImage from '../assets/ampersand.webp'
import ampersandMobileImage from '../assets/ampersand-mobile.webp'
import shadowImage from '../assets/ampersand-shadow.webp'
import './Hero.scss'

const GlassAmpersand = lazy(async () => {
  const module = await import('./hero/GlassAmpersand')
  setSplashProgress(0.92)
  return module
})

// 파란 타원 궤도와 그 위를 도는 두 점의 출발 위치
const ORBIT = {
  rx: 365,
  ry: 82,
  dots: [
    [326, -36.9],
    [-352, 21.7],
  ],
}

// 점의 출발 위치에서 시작해 타원을 한 바퀴 도는 경로. 반대편까지 반 바퀴씩 두 번 잇는다
function orbitPath(x, y) {
  const arc = `a${ORBIT.rx} ${ORBIT.ry} 0 0 1`
  return `M${x} ${y} ${arc} ${-2 * x} ${-2 * y} ${arc} ${2 * x} ${2 * y}`
}

function supportsWebGL() {
  const gl = document.createElement('canvas').getContext('webgl2')
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  return Boolean(gl)
}

function Hero() {
  const isWide = useMediaQuery('(min-width: 768px)')
  const isDiagonal = useMediaQuery('(min-width: 480px)') // Hero.scss에서 글자를 대각선으로 놓는 너비
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [hasWebGL] = useState(supportsWebGL)
  const isLive = isWide && hasWebGL
  const heroRef = useRef(null)

  // 새로고침으로 아래쪽에서 시작하면 &가 그려지지 않으므로 기다리지 않는다
  useEffect(() => {
    setSplashProgress(0.88) // 페이지가 만들어졌다
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) finishSplash()
    })
    observer.observe(heroRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={heroRef} id="hero" className="hero">
      <div className="inner">
        <div className={`hero__visual${isLive ? '' : ' is-static'}`}>
          <div className="hero__shadow" aria-hidden="true">
            <img src={shadowImage} alt="" />
          </div>

          <svg className="hero__orbit" viewBox="0 0 712 264" aria-hidden="true">
            <g transform="translate(356 132) rotate(-15.9)">
              <ellipse rx={ORBIT.rx} ry={ORBIT.ry} />
              {ORBIT.dots.map(([x, y]) => (
                <circle key={x} r="3.6" style={{ offsetPath: `path("${orbitPath(x, y)}")` }} />
              ))}
            </g>
          </svg>

          <h1 className="hero__title" aria-label="Form & Field">
            <span className="form">Form</span>
            <span className="field">Field</span>
          </h1>

          <div className="hero__glass" aria-hidden="true">
            {/* 모바일과 WebGL 미지원 환경은 각 배치에 맞춰 미리 캡처한 이미지로 대신한다 */}
            {isLive ? (
              <Suspense fallback={null}>
                <GlassAmpersand animated={!reducedMotion} onReady={finishSplash} />
              </Suspense>
            ) : (
              <img
                src={isDiagonal ? ampersandImage : ampersandMobileImage}
                alt=""
                onLoad={() => document.fonts.ready.then(finishSplash)}
              />
            )}
          </div>
        </div>

        <p className="hero__intro">
          Independent Type Foundry /
          <br />
          Seoul, South Korea
        </p>

        <a className="hero__scroll" href="#studio">
          <ArrowDown aria-hidden="true" />
          Scroll to explore
        </a>
      </div>
    </section>
  )
}

export default Hero
