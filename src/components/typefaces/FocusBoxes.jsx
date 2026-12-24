import { useRef, useState } from 'react'
import './FocusBoxes.scss'

// 앵커마다 움직이는 변. x는 왼쪽(-1)과 오른쪽(1), y는 위(-1)와 아래(1)
const CORNERS = [
  { x: -1, y: -1 },
  { x: 1, y: -1 },
  { x: 1, y: 1 },
  { x: -1, y: 1 },
]
const EDGES = [
  { x: 0, y: -1 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
]

const MIN_SIZE = 72 // px
const KEY_STEP = 12 // px
const KEYS = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

// 한 축의 위치와 크기를 옮긴다. 모든 값은 영역에 대한 비율이고, side가 0이면 이동, 아니면 그쪽 변만 조절한다
function moveAxis(start, size, delta, side, min, max) {
  if (side === 0) return [clamp(start + delta, 0, 1 - size), size]
  const end = start + size
  if (side < 0) {
    const next = clamp(start + delta, Math.max(0, end - max), end - min)
    return [next, end - next]
  }
  return [start, clamp(end + delta, start + min, Math.min(1, start + max)) - start]
}

function moveBox(box, dx, dy, handle, area, maxSize) {
  let [x, y, w, h] = box
  // 변 가운데의 앵커는 한 축만 바꾼다
  if (!handle || handle.x) {
    ;[x, w] = moveAxis(x, w, dx, handle?.x ?? 0, MIN_SIZE / area.width, maxSize[0])
  }
  if (!handle || handle.y) {
    ;[y, h] = moveAxis(y, h, dy, handle?.y ?? 0, MIN_SIZE / area.height, maxSize[1])
  }
  return [x, y, w, h]
}

const percent = (value) => `${(value * 100).toFixed(3)}%`

function handleCursor({ x, y }) {
  if (!x) return 'is-ns'
  if (!y) return 'is-ew'
  return x === y ? 'is-nwse' : 'is-nesw'
}

// 여러 박스를 한 번에 드러내는 clip-path. 왼쪽 위 모서리를 거쳐 사각형들을 한 줄로 잇는다
function toClipPath(boxes) {
  const points = boxes.flatMap(([x, y, w, h]) => [
    [0, 0],
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
    [x, y],
  ])
  return `polygon(${[...points, [0, 0]].map((point) => point.map(percent).join(' ')).join(', ')})`
}

// 끌어서 옮기고 크기를 바꿀 수 있는 창. 창 안에서만 children이 보인다
// initial: [x, y, 너비, 높이]의 배열로, 슬라이드에 대한 비율이다
function FocusBoxes({ initial, maxSize = [1, 1], hasEdges = true, children }) {
  const [boxes, setBoxes] = useState(initial)
  const [topIndex, setTopIndex] = useState(null) // 마지막에 잡은 박스가 맨 위로 온다
  const rootRef = useRef(null)
  const dragRef = useRef(null)

  const replaceBox = (index, next) =>
    setBoxes((prev) => prev.map((box, i) => (i === index ? next : box)))

  const startDrag = (event, index, handle) => {
    if (event.button !== 0 || dragRef.current) return
    event.stopPropagation()
    event.currentTarget.setPointerCapture(event.pointerId)
    setTopIndex(index)
    dragRef.current = {
      id: event.pointerId,
      index,
      handle,
      box: boxes[index],
      x: event.clientX,
      y: event.clientY,
      area: rootRef.current.getBoundingClientRect(),
    }
  }

  const drag = (event) => {
    const start = dragRef.current
    if (start?.id !== event.pointerId) return
    const dx = (event.clientX - start.x) / start.area.width
    const dy = (event.clientY - start.y) / start.area.height
    replaceBox(start.index, moveBox(start.box, dx, dy, start.handle, start.area, maxSize))
  }

  const endDrag = (event) => {
    if (dragRef.current?.id === event.pointerId) dragRef.current = null
  }

  // 방향키로 이동하고, Shift와 함께 누르면 오른쪽 아래 모서리로 크기를 바꾼다
  const moveByKey = (event, index) => {
    const direction = KEYS[event.key]
    if (!direction) return
    event.preventDefault()
    const area = rootRef.current.getBoundingClientRect()
    const dx = (direction[0] * KEY_STEP) / area.width
    const dy = (direction[1] * KEY_STEP) / area.height
    const handle = event.shiftKey ? CORNERS[2] : null
    replaceBox(index, moveBox(boxes[index], dx, dy, handle, area, maxSize))
  }

  return (
    <div className="focus-boxes" ref={rootRef}>
      <div
        className="focus-boxes__scene"
        style={{ clipPath: toClipPath(boxes) }}
        aria-hidden="true"
      >
        {children}
      </div>

      {boxes.map(([x, y, w, h], index) => (
        // swiper-no-swiping: 박스를 끄는 동안 슬라이드가 넘어가지 않게 한다
        <div
          key={index}
          className="focus-boxes__box swiper-no-swiping"
          style={{
            left: percent(x),
            top: percent(y),
            width: percent(w),
            height: percent(h),
            zIndex: index === topIndex ? 1 : undefined,
          }}
          role="group"
          tabIndex={0}
          aria-label={`포커싱 박스 ${index + 1}. 방향키로 이동, Shift와 방향키로 크기 조절`}
          onPointerDown={(event) => startDrag(event, index, null)}
          onPointerMove={drag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onFocus={() => setTopIndex(index)}
          onKeyDown={(event) => moveByKey(event, index)}
        >
          {[...(hasEdges ? EDGES : []), ...CORNERS].map((handle) => (
            <span
              key={`${handle.x},${handle.y}`}
              className={`handle ${handleCursor(handle)}`}
              style={{ left: `${(handle.x + 1) * 50}%`, top: `${(handle.y + 1) * 50}%` }}
              onPointerDown={(event) => startDrag(event, index, handle)}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export default FocusBoxes
