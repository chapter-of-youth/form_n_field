import useMediaQuery from '../../hooks/useMediaQuery'
import appleImage from '../../assets/typefaces/typeface-forma-apple.webp'
import GlassObjects from './GlassObjects'
import FocusBoxes from './FocusBoxes'
import { ANCHORS, HANDLE_ENDS, HANDLES, OUTLINE, WIDTH } from './formaOutline'

const APPLES = 3

// 박스의 처음 위치: 글자 o와 사과 윗면, 글자 m과 사과 꼭지, 사과 껍질
const BOXES = [
  [0.177, 0.345, 0.168, 0.34],
  [0.4766, 0.135, 0.1875, 0.51],
  [0.5, 0.7, 0.27, 0.2],
]
// 좁은 화면은 두 개만 두고, 스크롤할 자리가 남도록 최대 크기를 제한한다
const COMPACT_BOXES = [
  [0.17, 0.2, 0.32, 0.27],
  [0.5, 0.32, 0.4, 0.24],
]
const COMPACT_MAX = [0.8, 0.45]

function FormaVisual({ name }) {
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  return (
    <>
      <h2 className="typefaces__name">{name}</h2>
      <GlassObjects src={appleImage} count={APPLES} />

      <FocusBoxes
        key={isDesktop ? 'desktop' : 'compact'}
        initial={isDesktop ? BOXES : COMPACT_BOXES}
        maxSize={isDesktop ? undefined : COMPACT_MAX}
        hasEdges={isDesktop}
      >
        <svg
          className="typefaces__outline"
          viewBox={`0 -700 ${WIDTH} 700`}
          style={{ width: `${WIDTH / 1000}em` }}
        >
          <path d={OUTLINE} />
          <path d={HANDLES} />
          <path className="ends" d={HANDLE_ENDS} />
          <path className="anchors" d={ANCHORS} />
        </svg>
        {Array.from({ length: APPLES }, (_, index) => (
          <img key={index} src={appleImage} alt="" draggable="false" />
        ))}
      </FocusBoxes>
    </>
  )
}

export default FormaVisual
