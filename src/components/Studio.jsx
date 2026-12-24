import { ArrowDown } from 'lucide-react'
import SectionTitle from './SectionTitle'
import TrueFocus from './TrueFocus'
import GlyphOutline from './studio/GlyphOutline'
import './Studio.scss'

const COPY = [
  ['We shape', 'the way'],
  ['words', 'are seen', 'and felt.'],
]

function Studio() {
  return (
    <section id="studio" className="studio">
      <div className="inner">
        <div className="studio__head">
          <SectionTitle>Studio</SectionTitle>
          <p className="studio__meta">
            <span>
              Form &amp; Field<sup>®</sup>
            </span>
            <span>Seoul, KR</span>
          </p>
        </div>

        <div className="studio__content">
          <div className="studio__copy">
            <TrueFocus lines={COPY} initial="are seen" />
          </div>

          <div className="studio__info">
            <GlyphOutline />
            <div className="studio__body">
              <p className="studio__about">
                Form &amp; Field is an independent type studio based in Seoul. We design typefaces
                for books, brands and screens.
              </p>
              <a className="studio__link" href="#typefaces">
                Explore typefaces
                <ArrowDown aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Studio
