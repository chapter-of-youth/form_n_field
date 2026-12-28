import perfumeImage from '../../assets/use-mockup/mockup-elise-perfume.webp'
import wineImage from '../../assets/use-mockup/mockup-elise-wine.webp'
import jewelryImage from '../../assets/use-mockup/mockup-elise-jewerly.webp'
import audioImage from '../../assets/use-mockup/mockup-mono-audio.webp'
import drinkImage from '../../assets/use-mockup/mockup-mono-drink.webp'
import wearImage from '../../assets/use-mockup/mockup-mono-wear.webp'
import donutImage from '../../assets/use-mockup/mockup-mellow-donut.webp'
import jellyImage from '../../assets/use-mockup/mockup-mellow-jelly.webp'
import lipBalmImage from '../../assets/use-mockup/mockup-mellow-lipbalm.webp'
import posterImage from '../../assets/use-mockup/mockup-forma-exhibition_poster.webp'
import stationeryImage from '../../assets/use-mockup/mockup-forma-identity_card.webp'
import shopImage from '../../assets/use-mockup/mockup-forma-select_shop.webp'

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
const AUDIO = {
  image: audioImage,
  alt: 'Solaris One stereo amplifier front panel',
  lines: ['Product Design', 'Solaris One Amplifier'],
  focusY: 0.53,
}
const DRINK = {
  image: drinkImage,
  alt: 'Blitz energy drink can',
  lines: ['Packaging Design', 'Blitz Energy Drink'],
  focusY: 0.52,
}
const WEAR = {
  image: wearImage,
  alt: 'Vortex performance wear jersey',
  lines: ['Apparel Design', 'Vortex Performance Wear'],
  focusY: 0.42,
}
const DONUT = {
  image: donutImage,
  alt: 'Glazy donut box with glazed donuts and coffee',
  lines: ['Brand Identity', 'Glazy Donuts & Coffee'],
  focusY: 0.4,
}
const JELLY = {
  image: jellyImage,
  alt: 'Jellow fruity jelly pouch',
  lines: ['Packaging Design', 'Jellow Fruity Jelly'],
  focusY: 0.42,
}
const LIP_BALM = {
  image: lipBalmImage,
  alt: 'Mwah! cherry lip balm stick',
  lines: ['Label Design', 'Mwah! Cherry Kiss Lip Balm'],
  focusY: 0.5,
}
const POSTER = {
  image: posterImage,
  alt: 'Shape of Things exhibition poster series',
  lines: ['Poster Design', 'Shape of Things Exhibition'],
  focusY: 0.45,
}
const STATIONERY = {
  image: stationeryImage,
  alt: 'Axis business cards, letterhead and envelopes',
  lines: ['Brand Identity', 'Axis Stationery'],
  focusY: 0.42,
}
const SHOP = {
  image: shopImage,
  alt: 'Common select shop bag, box and tag',
  lines: ['Retail Branding', 'Common Select Shop'],
  focusY: 0.65,
}

// Next Typeface를 누르면 이 순서로 넘어가고, 마지막 다음은 처음으로 돌아온다
export const TYPEFACES = [
  { id: 'elise', name: 'Élise', projects: [PERFUME, WINE, JEWELRY] },
  { id: 'mono', name: 'Mono', projects: [AUDIO, DRINK, WEAR] },
  { id: 'mellow', name: 'Mellow', projects: [DONUT, JELLY, LIP_BALM] },
  { id: 'forma', name: 'Forma', projects: [POSTER, STATIONERY, SHOP] },
]
