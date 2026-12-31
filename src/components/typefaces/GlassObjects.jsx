import { useEffect, useRef, useState } from 'react'
import { createGlass } from './drawGlass'

// 이미지를 순서대로 놓고 그 위에 요철 유리를 덮는다. 위치와 크기, 회전은 Typefaces.scss에서 정한다
function GlassObjects({ images: srcs }) {
  const rootRef = useRef(null)
  const canvasRef = useRef(null)
  const [isGlass, setIsGlass] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    const images = [...root.querySelectorAll('img')]
    // 여러 번 쓰는 이미지도 한 번만 올린다
    const uniqueSrcs = [...new Set(srcs)]
    const sources = srcs.map((src) => uniqueSrcs.indexOf(src))
    const uniqueImages = uniqueSrcs.map((src) => images[srcs.indexOf(src)])
    let glass = null
    let isDisposed = false

    // CSS로 배치한 이미지의 자리를 읽어 같은 위치에 그린다. 좁은 화면에서 숨긴 이미지는 뺀다
    const draw = () => {
      const visible = images.filter((image) => image.offsetWidth > 0)
      const objects = visible.map((image) => [
        image.offsetLeft + image.offsetWidth / 2,
        image.offsetTop + image.offsetHeight / 2,
        image.offsetWidth,
        ((parseFloat(getComputedStyle(image).rotate) || 0) * Math.PI) / 180,
      ])
      const visibleSources = visible.map((image) => sources[images.indexOf(image)])
      glass.draw(root.clientWidth, root.clientHeight, objects, visibleSources)
    }
    const observer = new ResizeObserver(draw)

    // 그래픽 컨텍스트가 끊기면 CSS 블러 이미지로 돌아간다
    const fallback = () => {
      observer.disconnect()
      setIsGlass(false)
    }
    canvas.addEventListener('webglcontextlost', fallback)

    Promise.all(uniqueImages.map((image) => image.decode()))
      .then(() => {
        if (isDisposed) return
        glass = createGlass(canvas, uniqueImages)
        if (!glass) return
        observer.observe(root)
        setIsGlass(true)
      })
      .catch(() => {})

    return () => {
      isDisposed = true
      observer.disconnect()
      canvas.removeEventListener('webglcontextlost', fallback)
      glass?.dispose()
    }
  }, [srcs])

  return (
    <div
      ref={rootRef}
      className={`typefaces__objects${isGlass ? ' is-glass' : ''}`}
      aria-hidden="true"
    >
      {srcs.map((src, index) => (
        <img key={index} src={src} alt="" draggable="false" />
      ))}
      <canvas ref={canvasRef} />
    </div>
  )
}

export default GlassObjects
