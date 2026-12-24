import appleImage from '../../assets/typefaces/typeface-forma-apple.webp'
import lilyImage from '../../assets/typefaces/typeface-elise-lilly.webp'
import * as formaOutline from './formaOutline'
import * as eliseOutline from './eliseOutline'

// 서체별 비주얼. 오브젝트의 위치와 서체명의 크기는 Typefaces.scss에서 정한다
// count: 같은 이미지를 놓는 횟수
// boxes: 포커싱 박스의 처음 위치 [x, y, 너비, 높이]. 슬라이드에 대한 비율이다
// compactBoxes: 태블릿과 모바일에서 쓰는 박스
export const VISUALS = {
  forma: {
    image: appleImage,
    count: 3,
    outline: formaOutline,
    // 글자 o와 사과 윗면, 글자 m과 사과 꼭지, 사과 껍질
    boxes: [
      [0.177, 0.345, 0.168, 0.34],
      [0.4766, 0.135, 0.1875, 0.51],
      [0.5, 0.7, 0.27, 0.2],
    ],
    compactBoxes: [
      [0.17, 0.2, 0.32, 0.27],
      [0.5, 0.32, 0.4, 0.24],
    ],
  },
  elise: {
    image: lilyImage,
    count: 2,
    outline: eliseOutline,
    // 글자 l과 꽃잎 끝, 글자 e와 꽃잎, 수술과 암술
    boxes: [
      [0.371, 0.14, 0.094, 0.485],
      [0.655, 0.44, 0.14, 0.245],
      [0.545, 0.72, 0.29, 0.2],
    ],
    compactBoxes: [
      [0.27, 0.17, 0.3, 0.23],
      [0.27, 0.43, 0.5, 0.2],
    ],
  },
}
