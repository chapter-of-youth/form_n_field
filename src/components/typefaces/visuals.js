import appleImage from '../../assets/typefaces/typeface-forma-apple.webp'
import lilyImage from '../../assets/typefaces/typeface-elise-lilly.webp'
import metalImage from '../../assets/typefaces/typeface-mono-metal.webp'
import pinkBalloon from '../../assets/typefaces/typeface-mellow-balloon1.webp'
import magentaBalloon from '../../assets/typefaces/typeface-mellow-balloon2.webp'
import * as formaOutline from './formaOutline'
import * as eliseOutline from './eliseOutline'
import * as monoOutline from './monoOutline'
import * as mellowOutline from './mellowOutline'

// 서체별 비주얼. 오브젝트의 위치와 서체명의 크기는 Typefaces.scss에서 정한다
// images: 놓는 순서대로 쓰는 이미지. 뒤에 있을수록 위에 겹치고, 한 서체에 최대 두 종류 여섯 개까지 쓴다
// boxes: 포커싱 박스의 처음 위치 [x, y, 너비, 높이]. 슬라이드에 대한 비율이다
// compactBoxes: 태블릿에서 쓰는 박스
// mobileBoxes: 모바일에서 쓰는 박스. 하나는 글자에 걸치고, 하나는 크게 아래에 두어 하단을 채운다
export const VISUALS = {
  forma: {
    images: [appleImage, appleImage, appleImage],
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
    // 글자 m과 사과 꼭지, 사과 껍질
    mobileBoxes: [
      [0.5, 0.15, 0.4, 0.31],
      [0.12, 0.52, 0.6, 0.3],
    ],
  },
  elise: {
    images: [lilyImage, lilyImage],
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
    // 글자 l, i와 꽃잎 끝, 수술과 아래 꽃잎
    mobileBoxes: [
      [0.27, 0.17, 0.3, 0.23],
      [0.2, 0.44, 0.62, 0.35],
    ],
  },
  mono: {
    images: [metalImage, metalImage, metalImage],
    outline: monoOutline,
    // 글자 M과 큐브 모서리, 글자 n과 큐브 윗면, 큐브 모서리 확대
    boxes: [
      [0.105, 0.36, 0.205, 0.26],
      [0.55, 0.19, 0.213, 0.45],
      [0.27, 0.66, 0.27, 0.21],
    ],
    compactBoxes: [
      [0.55, 0.12, 0.204, 0.32],
      [0.17, 0.55, 0.5, 0.2],
    ],
    // 글자 n과 작은 큐브, 큰 큐브의 모서리
    mobileBoxes: [
      [0.55, 0.12, 0.204, 0.32],
      [0.1, 0.53, 0.6, 0.33],
    ],
  },
  mellow: {
    images: [
      pinkBalloon,
      pinkBalloon,
      magentaBalloon,
      pinkBalloon,
      magentaBalloon,
      magentaBalloon,
    ],
    outline: mellowOutline,
    // 글자 e와 풍선 윗면, 글자 w와 진분홍 풍선, 풍선 매듭
    boxes: [
      [0.243, 0.33, 0.16, 0.33],
      [0.772, 0.15, 0.21, 0.46],
      [0.41, 0.74, 0.235, 0.2],
    ],
    compactBoxes: [
      [0.76, 0.115, 0.2, 0.36],
      [0.36, 0.62, 0.5, 0.2],
    ],
    // 글자 w와 진분홍 풍선, 큰 풍선과 매듭
    mobileBoxes: [
      [0.76, 0.115, 0.2, 0.36],
      [0.28, 0.54, 0.62, 0.31],
    ],
  },
}
