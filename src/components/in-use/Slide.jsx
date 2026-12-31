import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import useMediaQuery from '../../hooks/useMediaQuery'
import FocusCorners from '../FocusCorners'

// slots: 목업마다 놓이는 썸네일 자리. 크게 보이는 목업은 바뀌기 전의 자리를 기억한다
const INITIAL = { current: 0, previous: null, slots: [1, 1, 2] }

// 서체 하나의 목업과 정보. onExpand는 프레임 안의 목업에서 시작하는 첫 슬라이드에만 넘긴다
function Slide({ typeface, nextName, isExpanded, onExpand, isActive, isVisible, onNext }) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [{ current, previous, slots }, setView] = useState(INITIAL)
  const thumbsRef = useRef(null)
  const { id, name, projects } = typeface
  const [category, title] = projects[0].lines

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
      className={`in-use__stage ${isExpanded ? 'is-expanded' : ''} ${isVisible ? '' : 'is-away'}`}
      inert={!isActive}
    >
      {onExpand && (
        // 목업 위에 겹치는 버튼. 누르면 목업이 커진다
        <button
          type="button"
          className="in-use__frame"
          aria-label={`${name} 목업 크게 보기`}
          onClick={onExpand}
        >
          <FocusCorners />
        </button>
      )}

      <h3 className={`in-use__name is-${id}`}>{name}</h3>

      {onExpand && (
        // 목업이 커지기 전에 미리 보여주는 정보. 커지면 아래의 in-use__info가 대신한다
        <div className="in-use__caption">
          <p>
            <strong>{title}</strong>
          </p>
          <p>{category}</p>
        </div>
      )}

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

      <div className="in-use__mockup">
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
