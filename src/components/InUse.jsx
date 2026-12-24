import { ArrowUpRight } from 'lucide-react'
import useMediaQuery from '../hooks/useMediaQuery'
import SectionTitle from './SectionTitle'
import useMockup from './in-use/useMockup'
import perfumeImage from '../assets/use-mockup/mockup-elise-perfume.webp'
import './InUse.scss'

// TODO: 나머지 서체와 썸네일이 준비되면 목록으로 바꾼다
const PROJECT = {
  id: 'elise',
  typeface: 'Élise',
  image: perfumeImage,
  alt: 'Rêverie de Mai perfume bottle and box set in Élise',
  lines: ['Packaging Design', 'Rêverie de Mai Perfume'],
}

function InUse() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const mockup = useMockup()
  // 모션 감소 설정에서는 처음부터 커진 배치를 보여준다
  const phase = reducedMotion ? 'expanded' : mockup.phase

  return (
    <section id="in-use" className="in-use" {...mockup.sectionProps}>
      <div className="inner">
        <div className="in-use__head">
          <SectionTitle>In Use</SectionTitle>
          {/* TODO: 전체 목록 주소가 정해지면 교체 */}
          <a className="in-use__all" href="#in-use">
            View all
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className={`in-use__stage is-${phase}`}>
          {/* 키보드나 탭으로 눌러도 목업이 붙는다 */}
          <button type="button" className="in-use__frame" {...mockup.frameProps}>
            {/* pathLength로 점선 개수를 고정해 크기가 변해도 이음매가 어긋나지 않는다 */}
            <svg aria-hidden="true">
              <rect width="100%" height="100%" rx="10" pathLength="100" />
            </svg>
            Bring it here
          </button>

          <h3 className={`in-use__name is-${PROJECT.id}`}>{PROJECT.typeface}</h3>

          <div className="in-use__info">
            {PROJECT.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            {/* TODO: 프로젝트 주소가 정해지면 교체 */}
            <a className="in-use__link" href="#in-use">
              View Project
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className={`in-use__mockup ${mockup.isHovered ? 'is-hovered' : ''}`} {...mockup.mockupProps}>
            <img src={PROJECT.image} alt={PROJECT.alt} draggable="false" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default InUse
