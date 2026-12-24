import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import useMediaQuery from '../../hooks/useMediaQuery'

// slots: 목업마다 놓이는 썸네일 자리. 크게 보이는 목업은 바뀌기 전의 자리를 기억한다
const INITIAL = { current: 0, previous: null, slots: [1, 1, 2] }

// 서체 하나의 목업과 정보. mockup은 마우스를 따라다니는 첫 슬라이드에만 넘긴다
function Slide({ typeface, nextName, phase, mockup, isActive, isVisible, onNext }) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [{ current, previous, slots }, setView] = useState(INITIAL)
  const thumbsRef = useRef(null)
  const { id, name, projects } = typeface

  // 누른 썸네일과 큰 목업의 자리를 맞바꾼다. 바뀌는 중에는 새로 누르지 못한다
  const select = (index) => {
    if (previous !== null && !reducedMotion) return
    setView({
      current: index,
      previous: current,
      slots: slots.map((slot, i) => (i === current ? slots[index] : slot)),
    })
  }

  // 누른 썸네일이 사라지므로 초점을 같은 자리에 온 썸네일로 옮긴다
  useEffect(() => {
    if (previous === null) return
    const buttons = thumbsRef.current.querySelectorAll('button')
    if (document.activeElement === buttons[current]) {
      buttons[previous].focus({ preventScroll: true })
    }
  }, [current, previous])

  return (
    <div
      className={`in-use__stage is-${phase} ${isVisible ? '' : 'is-away'}`}
      inert={!isActive}
    >
      {mockup && (
        // 키보드나 탭으로 눌러도 목업이 붙는다
        <button type="button" className="in-use__frame" {...mockup.frameProps}>
          {/* pathLength로 점선 개수를 고정해 크기가 변해도 이음매가 어긋나지 않는다 */}
          <svg aria-hidden="true">
            <rect width="100%" height="100%" rx="10" pathLength="100" />
          </svg>
          Bring it here
        </button>
      )}

      <h3 className={`in-use__name is-${id}`}>{name}</h3>

      <div className="in-use__info">
        {projects[current].lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
        {/* TODO: 프로젝트 주소가 정해지면 교체 */}
        <a className="in-use__link" href="#in-use">
          View Project
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>

      <ul ref={thumbsRef} className="in-use__thumbs">
        {projects.map(({ image, alt, focusY }, index) => (
          <li
            key={image}
            className={`in-use__thumb ${index === current ? 'is-current' : ''}`}
            style={{ '--focus-y': focusY, '--slot': slots[index] }}
          >
            <button type="button" onClick={() => select(index)}>
              <img src={image} alt={`${alt} set in ${name}`} draggable="false" />
            </button>
          </li>
        ))}
      </ul>

      <button type="button" className="in-use__next" onClick={onNext}>
        Next Typeface — <strong>{nextName}</strong>
        <ArrowRight aria-hidden="true" />
      </button>

      <div
        className={`in-use__mockup ${mockup?.isHovered ? 'is-hovered' : ''}`}
        {...mockup?.mockupProps}
      >
        {projects.map(({ image, alt }, index) => {
          const isCurrent = index === current
          const isRevealing = isCurrent && previous !== null
          return (
            <img
              key={image}
              className={`${isCurrent ? 'is-current' : ''} ${isRevealing ? 'is-revealing' : ''}`}
              src={image}
              alt={`${alt} set in ${name}`}
              hidden={!isCurrent && index !== previous}
              aria-hidden={!isCurrent}
              draggable="false"
              onAnimationEnd={() => setView((view) => ({ ...view, previous: null }))}
            />
          )
        })}
      </div>
    </div>
  )
}

export default Slide
