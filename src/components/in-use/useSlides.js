import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const SMALL = 0.8 // 넘어가는 동안의 배율

// 다음 슬라이드로 넘기는 모션: 작아지기 → 옆으로 넘어가기 → 다시 커지기
function useSlides(count, reducedMotion) {
  const [active, setActive] = useState(0)
  const [isSliding, setIsSliding] = useState(false)
  const slidesRef = useRef(null)
  const shouldFocus = useRef(false)

  const next = () => {
    if (isSliding) return
    shouldFocus.current = true
    if (reducedMotion) setActive((active + 1) % count)
    else setIsSliding(true)
  }

  useLayoutEffect(() => {
    if (!isSliding) return
    const root = slidesRef.current
    const slides = [...root.children]
    const width = root.clientWidth
    const styles = getComputedStyle(root)
    const gap = parseFloat(styles.columnGap)
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    const padding = parseFloat(styles.getPropertyValue('--card-padding')) * rem
    const state = { scale: 1, shift: 0 }

    // 배율과 넘어간 정도(0~1)로 모든 슬라이드의 자리를 정한다
    const place = () => {
      const { scale, shift } = state
      const card = (1 - scale) / (1 - SMALL)
      const step = width * scale + gap + padding * 2 * scale
      slides.forEach((slide, index) => {
        const order = (index - active + count) % count
        // 마지막 순서의 슬라이드는 왼쪽(이전)에 놓는다
        const position = order === count - 1 ? -1 : order
        slide.style.transform = `translateX(${(position - shift) * step}px) scale(${scale})`
        slide.style.setProperty('--card', card)
      })
    }
    place()

    const timeline = gsap
      .timeline({
        onUpdate: place,
        onComplete: () => {
          setActive((active + 1) % count)
          setIsSliding(false)
        },
      })
      .to(state, { scale: SMALL, duration: 0.4, ease: 'power2.inOut' })
      .to(state, { shift: 1, duration: 0.6, ease: 'power2.inOut' }, 0.32)
      .to(state, { scale: 1, duration: 0.45, ease: 'power2.inOut' }, 0.84)

    return () => {
      timeline.kill()
      slides.forEach((slide) => {
        slide.style.removeProperty('transform')
        slide.style.removeProperty('--card')
      })
    }
  }, [isSliding, active, count])

  // 누른 버튼이 화면 밖으로 나가므로 초점을 새 슬라이드의 버튼으로 옮긴다
  useEffect(() => {
    if (isSliding || !shouldFocus.current) return
    shouldFocus.current = false
    slidesRef.current.children[active].querySelector('.in-use__next').focus({ preventScroll: true })
  }, [active, isSliding])

  return { active, isSliding, slidesRef, next }
}

export default useSlides
