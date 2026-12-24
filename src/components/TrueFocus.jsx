import { useLayoutEffect, useRef, useState } from 'react'
import './TrueFocus.scss'

const CORNERS = ['top-left', 'top-right', 'bottom-left', 'bottom-right']

// React Bits의 True Focus를 구절 단위로, 포인터를 올린 곳에 초점이 맞도록 고친 버전
// lines: 줄마다 구절을 담은 배열, initial: 처음에 초점이 맞는 구절
function TrueFocus({ lines, initial }) {
  const [active, setActive] = useState(initial)
  const rootRef = useRef(null)
  const activeRef = useRef(null)
  const frameRef = useRef(null)

  // 초점이 바뀔 때, 그리고 화면 크기나 웹폰트 로드로 글자 크기가 바뀔 때 모서리를 다시 맞춘다
  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => {
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = activeRef.current
      Object.assign(frameRef.current.style, {
        left: `${offsetLeft}px`,
        top: `${offsetTop}px`,
        width: `${offsetWidth}px`,
        height: `${offsetHeight}px`,
      })
    })

    observer.observe(rootRef.current)
    rootRef.current.querySelectorAll('.true-focus__phrase').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [active])

  return (
    <p className="true-focus" ref={rootRef}>
      {lines.map((phrases) => (
        <span key={phrases.join(' ')} className="true-focus__line">
          {phrases.map((phrase) => (
            <span
              key={phrase}
              ref={phrase === active ? activeRef : null}
              className={`true-focus__phrase${phrase === active ? ' is-active' : ''}`}
              onPointerEnter={() => setActive(phrase)}
            >
              {`${phrase} `}
            </span>
          ))}
        </span>
      ))}

      <span className="true-focus__frame" ref={frameRef} aria-hidden="true">
        {CORNERS.map((corner) => (
          <span key={corner} className={corner} />
        ))}
      </span>
    </p>
  )
}

export default TrueFocus
