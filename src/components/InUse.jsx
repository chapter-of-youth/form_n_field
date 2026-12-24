import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SectionTitle from './SectionTitle'
import './InUse.scss'

function InUse() {
  // 목업이 점선 박스에 안착하면 박스는 커지고 서체명은 정보 자리로 작아진다
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <section id="in-use" className="in-use">
      <div className="inner">
        <div className="in-use__head">
          <SectionTitle>In Use</SectionTitle>
          {/* TODO: 전체 목록 주소가 정해지면 교체 */}
          <a className="in-use__all" href="#in-use">
            View all
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className={`in-use__stage${isExpanded ? ' is-expanded' : ''}`}>
          {/* TODO: 목업을 넣으면 안착했을 때만 커지게 한다. 지금은 눌러서 두 배치를 오간다 */}
          <button
            type="button"
            className="in-use__frame"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {/* pathLength로 점선 개수를 고정해 크기가 변해도 이음매가 어긋나지 않는다 */}
            <svg aria-hidden="true">
              <rect width="100%" height="100%" rx="10" pathLength="100" />
            </svg>
            Bring it here
          </button>

          <h3 className="in-use__name is-elise">Élise</h3>
        </div>
      </div>
    </section>
  )
}

export default InUse
