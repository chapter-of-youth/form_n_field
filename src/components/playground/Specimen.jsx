import { ArrowUpRight } from 'lucide-react'

// 고른 서체의 대표 글자와 설명, 추천 사용처. 내용은 typefaces.js에 있다
function Specimen({ name, glyph, guides, about, original, uses, style }) {
  return (
    <div className="playground__specimen">
      {/* 어느 서체든 맨 위 가이드 라인이 그래픽의 윗변에 오게 한다 */}
      <svg
        className="playground__glyph"
        viewBox={`0 ${-guides[0]} 1054 1150`}
        aria-hidden="true"
      >
        {guides.map((y) => (
          <path key={y} d={`M0 ${-y}h1054`} />
        ))}
        <text x="527" style={style}>
          {glyph}
        </text>
      </svg>

      <div className="playground__body">
        <div className="playground__about">
          <p className="playground__label">About {name}</p>
          <p>{about}</p>
          <p className="playground__original">
            Original Typeface
            <a href={original.href} target="_blank" rel="noreferrer">
              {original.name}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </p>
        </div>
        <div className="playground__uses">
          <p className="playground__label">Best for</p>
          <ul>
            {uses.map((use) => (
              <li key={use}>{use}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Specimen
