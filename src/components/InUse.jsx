import { ArrowUpRight } from 'lucide-react'
import useMediaQuery from '../hooks/useMediaQuery'
import SectionTitle from './SectionTitle'
import Slide from './in-use/Slide'
import { TYPEFACES } from './in-use/typefaces'
import useMockup from './in-use/useMockup'
import useSlides from './in-use/useSlides'
import './InUse.scss'

function InUse() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const mockup = useMockup()
  const { active, isSliding, slidesRef, next } = useSlides(TYPEFACES.length, reducedMotion)
  // 모션 감소 설정에서는 처음부터 커진 배치를 보여준다
  const phase = reducedMotion ? 'expanded' : mockup.phase
  // 나머지 서체는 첫 목업이 커진 뒤에 준비한다
  const typefaces = phase === 'expanded' ? TYPEFACES : TYPEFACES.slice(0, 1)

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

        <div ref={slidesRef} className="in-use__slides">
          {typefaces.map((typeface, index) => (
            <Slide
              key={typeface.id}
              typeface={typeface}
              nextName={TYPEFACES[(index + 1) % TYPEFACES.length].name}
              phase={phase}
              mockup={index === 0 ? mockup : undefined}
              isActive={index === active && !isSliding}
              isVisible={index === active || isSliding}
              onNext={next}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default InUse
