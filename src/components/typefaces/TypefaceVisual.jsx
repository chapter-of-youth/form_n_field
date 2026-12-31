import useMediaQuery from '../../hooks/useMediaQuery'
import GlassObjects from './GlassObjects'
import FocusBoxes from './FocusBoxes'

// 좁은 화면에서는 스크롤할 자리가 남도록 박스의 최대 크기를 제한한다
const COMPACT_MAX = [0.8, 0.45]

function TypefaceVisual({ name, images, outline, boxes, compactBoxes, mobileBoxes }) {
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const isTablet = useMediaQuery('(min-width: 768px)')
  const layout = isDesktop ? 'desktop' : isTablet ? 'tablet' : 'mobile'
  const initial = { desktop: boxes, tablet: compactBoxes, mobile: mobileBoxes }[layout]

  return (
    <>
      <h2 className="typefaces__name">{name}</h2>
      <GlassObjects images={images} />

      <FocusBoxes
        key={layout}
        initial={initial}
        maxSize={isDesktop ? undefined : COMPACT_MAX}
        hasEdges={isDesktop}
      >
        <svg
          className="typefaces__outline"
          viewBox={`0 ${-outline.HEIGHT} ${outline.WIDTH} ${outline.HEIGHT}`}
          style={{ width: `${outline.WIDTH / 1000}em`, height: `${outline.HEIGHT / 1000}em` }}
        >
          <path d={outline.OUTLINE} />
          <path d={outline.HANDLES} />
          <path className="ends" d={outline.HANDLE_ENDS} />
          <path className="anchors" d={outline.ANCHORS} />
        </svg>
        {images.map((image, index) => (
          <img key={index} src={image} alt="" draggable="false" />
        ))}
      </FocusBoxes>
    </>
  )
}

export default TypefaceVisual
