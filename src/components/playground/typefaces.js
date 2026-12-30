// 이탤릭이 함께 있는 서체의 스타일 목록을 만든다
const withItalics = (weights) =>
  weights.flatMap(([name, weight]) => [
    { name, weight },
    { name: name === 'Regular' ? 'Italic' : `${name} Italic`, weight, italic: true },
  ])

const SINGLE = [{ name: 'Regular', weight: 400 }]

// 굵기를 추가하면 index.html의 구글 폰트 주소에도 넣는다
// specimen: 입력 칸 아래의 서체 소개
//   glyph: 서체의 특징이 잘 드러나는 대표 글자
//   guides: 대문자 높이, 소문자 높이, 밑선, 내려긋는 획의 끝. 글자 크기를 1000으로 본 값이다
//   about, uses: 서체 설명과 추천 사용처
//   original: 원래 서체의 이름과 소개 페이지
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
    specimen: {
      glyph: 'G',
      guides: [698, 548, 0, -266],
      about:
        'Forma is a geometric sans serif built on clean lines and near-perfect circles. Its balanced proportions and consistent strokes bring clarity and a quiet sense of warmth to every word.',
      original: {
        name: 'Poppins',
        href: 'https://fonts.google.com/specimen/Poppins?preview.lang=en_Latn',
      },
      uses: ['Branding', 'Digital Interfaces', 'Signage'],
    },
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
    specimen: {
      glyph: 'g',
      guides: [750, 469, 0, -250],
      about:
        'Élise pairs delicate serifs with a striking contrast between thick and thin strokes. Its graceful curves and refined details lend a timeless elegance to every composition.',
      original: {
        name: 'Bodoni Moda',
        href: 'https://fonts.google.com/specimen/Bodoni+Moda?preview.lang=en_Latn',
      },
      uses: ['Editorial', 'Fashion', 'Luxury Packaging'],
    },
  },
  {
    name: 'Mono',
    fontFamily: "'Russo One', 'Pretendard Variable', sans-serif",
    styles: SINGLE,
    specimen: {
      glyph: 'R',
      guides: [700, 530, 0, -172],
      about:
        'Mono is a bold display typeface defined by angular curves and solid forms. Its structured shapes and compact proportions give words a strong, industrial presence.',
      original: {
        name: 'Russo One',
        href: 'https://fonts.google.com/specimen/Russo+One?preview.lang=en_Latn',
      },
      uses: ['Technology', 'Sports', 'Posters'],
    },
  },
  {
    name: 'Mellow',
    fontFamily: "'LOTTERIA CHAB', sans-serif",
    styles: SINGLE,
    specimen: {
      glyph: 'B',
      guides: [766, 547, -94, -375],
      about:
        'Mellow brings a playful personality to type through soft curves and generous, rounded forms. Its plump letterforms give every word a cheerful, lighthearted expression.',
      original: {
        name: 'LOTTERIA CHAB',
        href: 'https://www.sandollcloud.com/free-font/18128/Lotteria-chab',
      },
      uses: ['Food & Beverage', 'Packaging', 'Beauty'],
    },
  },
]
