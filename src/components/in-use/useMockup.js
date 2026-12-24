import { useCallback, useEffect, useRef, useState } from 'react'

const DOCK_TIME = 1000 // 붙은 뒤 커지기까지의 시간(ms)
const DROP_MARGIN = 48 // 손을 뗀 위치가 이만큼 벗어나도 붙는다(px)

// 목업의 단계: floating(따라다님) → docked(박스에 붙음) → expanded(커짐)
function useMockup() {
  const [phase, setPhase] = useState('floating')
  const [isHovered, setIsHovered] = useState(false)
  const mockupRef = useRef(null)
  const frameRef = useRef(null)
  const motion = useRef({ x: 0, y: 0, grab: null })

  const isFloating = phase === 'floating'

  const dock = useCallback(() => {
    setPhase((current) => (current === 'floating' ? 'docked' : current))
  }, [])

  useEffect(() => {
    if (phase !== 'docked') return
    const timer = setTimeout(() => setPhase('expanded'), DOCK_TIME)
    return () => clearTimeout(timer)
  }, [phase])

  // 처음 자리에서 떨어진 거리로 위치를 옮긴다
  const moveTo = (x, y) => {
    Object.assign(motion.current, { x, y })
    mockupRef.current.style.setProperty('--x', `${x}px`)
    mockupRef.current.style.setProperty('--y', `${y}px`)
  }

  // 목업의 중심을 마우스 위치에 맞춘다
  const follow = (event) => {
    if (!isFloating || event.pointerType !== 'mouse') return
    const mockup = mockupRef.current
    const stage = mockup.parentElement.getBoundingClientRect()
    moveTo(
      event.clientX - stage.left - mockup.offsetLeft - mockup.offsetWidth / 2,
      event.clientY - stage.top - mockup.offsetTop - mockup.offsetHeight / 2,
    )
    setIsHovered(true)
  }

  // 목업의 중심이 박스 안(또는 margin만큼 가까이)에 있는지
  const isOverFrame = (margin) => {
    const mockup = mockupRef.current.getBoundingClientRect()
    const frame = frameRef.current.getBoundingClientRect()
    const x = mockup.left + mockup.width / 2
    const y = mockup.top + mockup.height / 2
    return (
      x > frame.left - margin &&
      x < frame.right + margin &&
      y > frame.top - margin &&
      y < frame.bottom + margin
    )
  }

  return {
    phase,
    isHovered,
    // 마우스: 섹션 안에서만 나타나 따라다니다가 박스에 들어가면 붙는다
    sectionProps: {
      onPointerEnter: follow,
      onPointerMove: follow,
      onPointerLeave: () => setIsHovered(false),
    },
    frameProps: {
      ref: frameRef,
      onPointerEnter: (event) => event.pointerType === 'mouse' && dock(),
      onClick: dock,
    },
    // 터치: 목업을 직접 끌어서 박스로 가져간다
    mockupProps: {
      ref: mockupRef,
      onPointerDown: (event) => {
        if (!isFloating) return
        const { x, y } = motion.current
        event.currentTarget.setPointerCapture(event.pointerId)
        motion.current.grab = { x: event.clientX - x, y: event.clientY - y }
      },
      onPointerMove: (event) => {
        const { grab } = motion.current
        if (!isFloating || !grab) return
        moveTo(event.clientX - grab.x, event.clientY - grab.y)
        if (isOverFrame(0)) dock()
      },
      onPointerUp: () => {
        if (isFloating && motion.current.grab && isOverFrame(DROP_MARGIN)) dock()
        motion.current.grab = null
      },
      onPointerCancel: () => {
        motion.current.grab = null
      },
    },
  }
}

export default useMockup
