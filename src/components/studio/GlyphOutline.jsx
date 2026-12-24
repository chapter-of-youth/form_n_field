// Playfair(opsz 12, wght 400)의 소문자 a에서 추출해 겹친 획을 합친 윤곽선. 베이스라인이 y=0이다
const OUTLINE =
  'M118 -21Q158 14 226 14Q281 14 324 -11Q361 -33 390 -75Q390 -30 413 -8Q437 14 486 14Q523 14 551 2Q580 -11 605 -34L587 -66Q570 -54 553 -45Q536 -37 520 -37Q503 -37 494 -48Q486 -59 486 -83V-343Q486 -440 443 -485Q401 -529 305 -529Q245 -529 198 -513Q151 -496 124 -468Q97 -439 97 -402Q97 -372 114 -355Q131 -337 159 -337Q183 -337 198 -349Q212 -361 212 -380Q212 -395 206 -407Q199 -420 192 -431Q186 -442 186 -451Q186 -467 212 -478Q239 -489 278 -489Q334 -489 362 -465Q390 -441 390 -392V-341Q386 -323 368 -312Q345 -298 309 -288Q274 -278 234 -267Q194 -257 158 -239Q123 -222 100 -193Q78 -164 78 -117Q78 -57 118 -21Z'
const COUNTER =
  'M390 -292V-117Q367 -85 338 -68Q304 -47 265 -47Q226 -47 204 -69Q182 -91 182 -128Q182 -165 201 -188Q220 -210 249 -224Q278 -238 308 -248Q338 -258 363 -270Q381 -279 390 -292Z'

// 속공간에서 파랗게 선택된 곡선 구간. COUNTER의 일부와 같은 좌표다
const SELECTED = 'M182 -128Q182 -165 201 -188Q220 -210 249 -224Q278 -238 308 -248'

// 엑스하이트, 어깨, 베이스라인
const GUIDES = [-512, -343, 0]

const ANCHOR_SIZE = 26
const ANCHORS = [
  [305, -529],
  [97, -402],
  [159, -337],
  [486, -343],
  [308, -248],
  [182, -128],
  [118, -21],
  [486, 14],
  [606, -34],
]

function GlyphOutline() {
  return (
    <svg className="studio__glyph" viewBox="-133 -572 1054 620" aria-hidden="true">
      {GUIDES.map((y) => (
        <path key={y} className="guide" d={`M-133 ${y}h1054`} />
      ))}

      <path className="outline" d={OUTLINE + COUNTER} />
      <path className="selected" d={SELECTED} />

      {/* 맨 위 앵커의 베지어 핸들 */}
      <path className="selected" d="M125 -529H485" />
      <circle cx="125" cy="-529" r="14" />
      <circle cx="485" cy="-529" r="14" />

      {ANCHORS.map(([x, y]) => (
        <rect
          key={`${x},${y}`}
          x={x - ANCHOR_SIZE / 2}
          y={y - ANCHOR_SIZE / 2}
          width={ANCHOR_SIZE}
          height={ANCHOR_SIZE}
        />
      ))}
    </svg>
  )
}

export default GlyphOutline
