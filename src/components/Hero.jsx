import { lazy, Suspense, useState } from 'react'
import useMediaQuery from '../hooks/useMediaQuery'
import ampersandImage from '../assets/ampersand.webp'
import shadowImage from '../assets/ampersand-shadow.webp'
import './Hero.scss'

const GlassAmpersand = lazy(() => import('./hero/GlassAmpersand'))

function supportsWebGL() {
  const gl = document.createElement('canvas').getContext('webgl2')
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  return Boolean(gl)
}

function Hero() {
  const isWide = useMediaQuery('(min-width: 768px)')
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [hasWebGL] = useState(supportsWebGL)

  return (
    <section id="hero" className="hero">
      <div className="inner">
        <div className="hero__visual">
          <div className="hero__shadow" aria-hidden="true">
            <img src={shadowImage} alt="" />
          </div>

          <svg className="hero__orbit" viewBox="0 0 712 264" aria-hidden="true">
            <g transform="translate(356 132) rotate(-15.9)">
              <ellipse rx="365" ry="82" />
              <circle cx="326" cy="-36.9" r="3.6" />
              <circle cx="-352" cy="21.7" r="3.6" />
            </g>
          </svg>

          <h1 className="hero__title" aria-label="Form & Field">
            <span className="form">Form</span>
            <span className="field">Field</span>
          </h1>

          <div className="hero__glass" aria-hidden="true">
            {/* 모바일과 WebGL 미지원 환경은 미리 캡처한 이미지로 대신한다 */}
            {isWide && hasWebGL ? (
              <Suspense fallback={null}>
                <GlassAmpersand animated={!reducedMotion} />
              </Suspense>
            ) : (
              <img src={ampersandImage} alt="" />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
