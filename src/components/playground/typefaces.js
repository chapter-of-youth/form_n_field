// 이탤릭이 함께 있는 서체의 스타일 목록을 만든다
const withItalics = (weights) =>
  weights.flatMap(([name, weight]) => [
    { name, weight },
    { name: name === 'Regular' ? 'Italic' : `${name} Italic`, weight, italic: true },
  ])

const SINGLE = [{ name: 'Regular', weight: 400 }]

// 굵기를 추가하면 index.html의 구글 폰트 주소에도 넣는다
export const TYPEFACES = [
  {
    name: 'Forma',
    fontFamily: "'Poppins', 'Pretendard Variable', sans-serif",
    styles: withItalics([
      ['Light', 300],
      ['Regular', 400],
      ['Medium', 500],
      ['SemiBold', 600],
      ['Bold', 700],
      ['Black', 900],
    ]),
  },
  {
    name: 'Élise',
    fontFamily: "'Bodoni Moda', serif",
    styles: withItalics([
      ['Regular', 400],
      ['Medium', 500],
      ['SemiBold', 600],
      ['Bold', 700],
    ]),
  },
  { name: 'Mono', fontFamily: "'Russo One', 'Pretendard Variable', sans-serif", styles: SINGLE },
  { name: 'Mellow', fontFamily: "'LOTTERIA CHAB', sans-serif", styles: SINGLE },
]
