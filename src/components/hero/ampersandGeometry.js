import { BufferGeometry, CatmullRomCurve3, Float32BufferAttribute, MathUtils, Vector3 } from 'three'

// 시안의 &를 따라 잡은 획의 중심선: [x, y, 획 반폭, 앞뒤 위치]
const STROKE = [
  [1194, 693, 3, 10],
  [1150, 716, 20, 10],
  [1080, 728, 40, 10],
  [985, 688, 58, 10],
  [882, 580, 64, 15],
  [790, 445, 62, 25],
  [706, 318, 58, 30],
  [650, 222, 54, 20],
  [664, 136, 44, 5],
  [734, 84, 28, 0],
  [822, 72, 24, 0],
  [908, 104, 40, 0],
  [938, 176, 50, -5],
  [894, 262, 36, -20],
  [792, 316, 17, -45],
  [652, 344, 15, -45],
  [530, 402, 36, -20],
  [448, 500, 68, 0],
  [438, 610, 78, 0],
  [494, 696, 60, 0],
  [590, 738, 42, 0],
  [712, 706, 28, -15],
  [836, 612, 15, -40],
  [934, 512, 16, -40],
  [976, 452, 36, -20],
  [1002, 396, 72, 0],
  [1018, 333, 113, 10],
]

// 획의 단면: 완만하게 볼록한 앞뒷면을 두껍게 띄우고, 옆은 평평한 면 세 개로 각지게 깎는다
//    ___앞면___
//   /          \  깎은 면
//  |            |  옆면
//   \__뒷면___/
const FACE_WIDTH = 0.8 // 전체 폭에서 앞면이 차지하는 비율
const WALL_RATIO = 0.42 // 옆면이 두께에서 차지하는 비율
const MIN_THICKNESS = 0.14 // 얇은 획의 앞뒤 두께(절반)
const THICKNESS_RATIO = 0.42 // 획이 굵을수록 더해지는 두께
const MAX_THICKNESS = 0.44

// 앞뒷면의 볼록한 정도
const THIN_DEPTH = 0.05
const THICK_DEPTH = 0.18
const THICK_WIDTH = 0.75 // 이 반폭부터 굵은 획으로 본다
const FACE_SEGMENTS = 20

const CENTER = [776, 417]
const UNIT = 100 // 시안의 100px = 3D 공간의 1
const LAYER_GAP = 1.6 // 겹치는 획끼리 파고들지 않게 앞뒤 간격을 벌린다
const LENGTH_SEGMENTS = 260

// 한 지점의 단면을 면 단위로 만든다. 점: [좌우, 앞뒤, 법선 좌우, 법선 앞뒤, 앞면의 폭 방향 위치, 옆면 여부]
// 면끼리 꼭짓점을 나누지 않아야 모서리가 날카롭게 남는다
function createSection(halfWidth) {
  const thickness = Math.min(MIN_THICKNESS + halfWidth * THICKNESS_RATIO, MAX_THICKNESS, halfWidth * 1.1)
  const face = halfWidth * FACE_WIDTH
  const wall = thickness * WALL_RATIO
  const bulge = MathUtils.mapLinear(Math.min(halfWidth, THICK_WIDTH), 0, THICK_WIDTH, THIN_DEPTH, THICK_DEPTH)

  const dome = (direction) =>
    Array.from({ length: FACE_SEGMENTS + 1 }, (_, i) => {
      const side = direction * (1 - (2 * i) / FACE_SEGMENTS)
      const slope = (-2 * side * bulge * halfWidth) / face
      const length = Math.hypot(slope, 1)
      const depth = thickness + bulge * halfWidth * (1 - side * side)
      return [side * face, direction * depth, -slope / length, direction / length, side, 0]
    })

  const flat = ([x1, z1], [x2, z2]) => {
    const length = Math.hypot(x2 - x1, z2 - z1) || 1
    const normal = [(z2 - z1) / length, -(x2 - x1) / length]
    return [
      [x1, z1, ...normal, 1, 1],
      [x2, z2, ...normal, 1, 1],
    ]
  }

  return [
    dome(1),
    flat([-face, thickness], [-halfWidth, wall]),
    flat([-halfWidth, wall], [-halfWidth, -wall]),
    flat([-halfWidth, -wall], [-face, -thickness]),
    dome(-1),
    flat([face, -thickness], [halfWidth, -wall]),
    flat([halfWidth, -wall], [halfWidth, wall]),
    flat([halfWidth, wall], [face, thickness]),
  ]
}

export function createAmpersandGeometry() {
  const path = new CatmullRomCurve3(
    STROKE.map(([x, y, , z]) => new Vector3((x - CENTER[0]) / UNIT, (CENTER[1] - y) / UNIT, (z * LAYER_GAP) / UNIT)),
    false,
    'centripetal',
  )
  // 획 반폭도 같은 매개변수로 부드럽게 보간한다
  const widths = new CatmullRomCurve3(
    STROKE.map(([, , width], i) => new Vector3(i, width / UNIT, 0)),
    false,
    'centripetal',
  )

  const point = new Vector3()
  const tangent = new Vector3()
  const width = new Vector3()

  // 길이 방향으로 단면을 늘어놓는다
  const rings = []
  for (let i = 0; i <= LENGTH_SEGMENTS; i++) {
    const t = i / LENGTH_SEGMENTS
    path.getPoint(t, point)
    path.getTangent(t, tangent)
    widths.getPoint(t, width)

    const across = new Vector3(-tangent.y, tangent.x, 0).normalize()
    const halfWidth = Math.max(width.y, 0.02)
    rings.push({ center: point.clone(), across, halfWidth })
  }

  const positions = []
  const normals = []
  const strokes = [] // [앞면의 폭 방향 -1~1, 길이 방향 0~1, 옆면이면 1]
  const indices = []

  // 법선은 단면만으로 계산한다. 획 굵기의 변화가 섞이면 반사가 물결처럼 흔들린다
  rings.forEach(({ center, across, halfWidth }, i) => {
    const faces = createSection(halfWidth)
    const ringSize = faces.flat().length

    for (const face of faces) {
      face.forEach(([x, z, normalX, normalZ, side, isWall], j) => {
        const a = positions.length / 3
        positions.push(center.x + across.x * x, center.y + across.y * x, center.z + z)
        normals.push(across.x * normalX, across.y * normalX, normalZ)
        strokes.push(side, i / LENGTH_SEGMENTS, isWall)

        if (i === LENGTH_SEGMENTS || j === face.length - 1) return
        const c = a + ringSize
        indices.push(a, a + 1, c, a + 1, c + 1, c)
      })
    }
  })

  // 오른쪽 위로 뻗은 획의 잘린 단면
  const { center, across, halfWidth } = rings[LENGTH_SEGMENTS]
  const end = positions.length / 3
  path.getTangent(1, tangent).normalize()
  createSection(halfWidth)
    .flat()
    .forEach(([x, z], j) => {
      positions.push(center.x + across.x * x, center.y + across.y * x, center.z + z)
      normals.push(tangent.x, tangent.y, tangent.z)
      strokes.push(1, 1, 1)
      if (j > 1) indices.push(end, end + j - 1, end + j)
    })

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3))
  geometry.setAttribute('stroke', new Float32BufferAttribute(strokes, 3))
  geometry.setIndex(indices)
  return geometry
}
