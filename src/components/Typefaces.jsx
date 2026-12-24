import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import useMediaQuery from '../hooks/useMediaQuery'
import GlassObjects from './typefaces/GlassObjects'
import appleImage from '../assets/typefaces/typeface-forma-apple.webp'
import './Typefaces.scss'

// id는 Typefaces.scss의 슬라이드 배경색 이름과 같다
const TYPEFACES = [
  { id: 'forma', name: 'Forma', category: 'Grotesk', styles: 12 },
  { id: 'elise', name: 'Élise', category: 'Serif', styles: 8 },
  { id: 'mono', name: 'Mono', category: 'Monospaced', styles: 6 },
  { id: 'mellow', name: 'Mellow', category: 'Rounded', styles: 10 },
]

const pad = (number) => String(number).padStart(2, '0')

function Typefaces() {
  const [swiper, setSwiper] = useState(null)
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  return (
    <section id="typefaces" className="typefaces" aria-label="Featured Typefaces">
      <Swiper loop grabCursor speed={reducedMotion ? 0 : 800} onSwiper={setSwiper}>
        {TYPEFACES.map(({ id, name, category, styles }, index) => (
          <SwiperSlide key={id} className={`is-${id}`}>
            {({ isActive }) => (
              // 화면 밖 슬라이드의 링크에는 키보드 초점이 가지 않게 한다
              <div className="inner" inert={!isActive}>
                <div className="typefaces__head">
                  <p>
                    <span>
                      {pad(index + 1)} / {pad(TYPEFACES.length)}
                    </span>
                    <span>Featured Typefaces</span>
                  </p>
                  <p className="typefaces__spec">
                    <span>{category}</span>
                    <span>{styles} Styles</span>
                  </p>
                </div>

                {/* TODO: 나머지 서체명과 오브젝트, 포커싱 박스 */}
                {id === 'forma' && (
                  <>
                    <h2 className="typefaces__name">{name}</h2>
                    <GlassObjects src={appleImage} count={3} />
                  </>
                )}

                {/* TODO: 상세 페이지 주소가 정해지면 교체 */}
                <a className="typefaces__link" href={`#${id}`}>
                  Explore {name}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="typefaces__nav">
        <button type="button" aria-label="이전 서체" onClick={() => swiper?.slidePrev()}>
          <ArrowLeft aria-hidden="true" />
        </button>
        <button type="button" aria-label="다음 서체" onClick={() => swiper?.slideNext()}>
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}

export default Typefaces
