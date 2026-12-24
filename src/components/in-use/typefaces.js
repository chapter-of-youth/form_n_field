import perfumeImage from '../../assets/use-mockup/mockup-elise-perfume.webp'
import wineImage from '../../assets/use-mockup/mockup-elise-wine.webp'
import jewelryImage from '../../assets/use-mockup/mockup-elise-jewerly.webp'

// 첫 번째가 처음에 크게 보이는 목업이다
// focusY: 썸네일의 세로 가운데에 놓을 이미지 속 높이(0~1)
const PERFUME = {
  image: perfumeImage,
  alt: 'Rêverie de Mai perfume bottle and box',
  lines: ['Packaging Design', 'Rêverie de Mai Perfume'],
  focusY: 0.52,
}
const WINE = {
  image: wineImage,
  alt: 'Château de Valcourt wine bottle',
  lines: ['Label Design', 'Château de Valcourt Wine'],
  focusY: 0.57,
}
const JEWELRY = {
  image: jewelryImage,
  alt: 'Maison Aurelia jewelry packaging set',
  lines: ['Brand Identity', 'Maison Aurelia Jewelry'],
  focusY: 0.48,
}

// Next Typeface를 누르면 이 순서로 넘어가고, 마지막 다음은 처음으로 돌아온다
// TODO: Mono, Mellow, Forma는 Élise의 목업을 빌려 쓰고 있다. 이미지가 준비되면 교체한다
export const TYPEFACES = [
  { id: 'elise', name: 'Élise', projects: [PERFUME, WINE, JEWELRY] },
  { id: 'mono', name: 'Mono', projects: [WINE, JEWELRY, PERFUME] },
  { id: 'mellow', name: 'Mellow', projects: [JEWELRY, PERFUME, WINE] },
  { id: 'forma', name: 'Forma', projects: [PERFUME, JEWELRY, WINE] },
]
