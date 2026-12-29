import { useState } from 'react'
import SectionTitle from './SectionTitle'
import { Select, Slider } from './playground/Controls'
import Specimen from './playground/Specimen'
import { TYPEFACES } from './playground/typefaces'
import './Playground.scss'

// [최소, 최대, 간격]
const SIZE = [3, 16, 0.1] // 화면 너비에 대한 비율. Playground.scss의 --unit을 곱한다
const TRACKING = [-0.1, 0.2, 0.005] // em
const PLACEHOLDER = 'Type here'

const fontStyle = ({ fontFamily }, { weight, italic }) => ({
  fontFamily,
  fontWeight: weight,
  fontStyle: italic ? 'italic' : 'normal',
})

function Playground() {
  const [text, setText] = useState('Good morning.')
  const [typefaceName, setTypefaceName] = useState('Forma')
  const [styleName, setStyleName] = useState('Bold')
  const [size, setSize] = useState(10)
  const [tracking, setTracking] = useState(-0.03)

  const typeface = TYPEFACES.find(({ name }) => name === typefaceName)
  // 고른 스타일이 없는 서체에서는 Regular로 보여주고, 다시 돌아오면 고른 스타일을 되살린다
  const style =
    typeface.styles.find(({ name }) => name === styleName) ??
    typeface.styles.find(({ name }) => name === 'Regular')

  return (
    <section id="playground" className="playground">
      <div className="inner">
        <SectionTitle>Type Playground</SectionTitle>

        <div className="playground__content">
          <div
            className="playground__text"
            style={{
              ...fontStyle(typeface, style),
              '--size': size,
              letterSpacing: `${tracking}em`,
            }}
          >
            <textarea
              aria-label="Type your own text"
              placeholder={PLACEHOLDER}
              rows="1"
              spellCheck="false"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
            {/* 같은 글자를 겹쳐 입력창의 높이를 맞추고, 입력 전에는 커서를 대신 보여준다 */}
            <div className="playground__mirror" aria-hidden="true">
              {text}
              {/* 줄을 바꾸지 않는 빈 글자. 마지막 줄이 비어 있어도 높이를 만든다 */}
              <span className="playground__caret">{'\u2060'}</span>
              {!text && PLACEHOLDER}
            </div>
          </div>

          <div className="playground__controls">
            <Select
              label="Typeface"
              value={typeface.name}
              options={TYPEFACES.map(({ name, fontFamily }) => ({ name, style: { fontFamily } }))}
              onChange={setTypefaceName}
            />
            <Select
              label="Style"
              value={style.name}
              options={typeface.styles.map((item) => ({
                name: item.name,
                style: fontStyle(typeface, item),
              }))}
              onChange={setStyleName}
            />
            <Slider label="Size" value={size} range={SIZE} onChange={setSize} />
            <Slider label="Tracking" value={tracking} range={TRACKING} onChange={setTracking} />
          </div>

          <Specimen name={typeface.name} {...typeface.specimen} style={fontStyle(typeface, style)} />
        </div>
      </div>
    </section>
  )
}

export default Playground
