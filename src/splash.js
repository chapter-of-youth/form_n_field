const FIRST_PASS = 1300 // 다섯 단어가 처음으로 모두 선명해지는 시간(ms). 애니메이션은 index.html에 있다
const HOLD_TIME = 200 // 첫 문장이 완성된 뒤 읽을 수 있게 머무는 시간(ms)
const MAX_TIME = 8000 // 준비가 끝나지 않아도 이 시간이 지나면 걷는다(ms)
const EXIT_TIME = 900 // 걷히는 전환이 끝나는 시간(ms). 전환은 index.html에 있다
const START_TIME = 300 // 애니메이션이 시작됐다는 신호가 없어도 이만큼만 기다린다(ms)

const splash = document.getElementById('splash')
// 모션 감소 설정에서는 애니메이션이 없다
const [animation] = splash.querySelector('.splash__text').getAnimations()
let isFinished = false

// 문장이 처음으로 완성된 때. 페이지를 만드는 동안 문장이 끊기지 않게 그 뒤에 시작한다
export const sentenceDrawn = Promise.race([
  Promise.resolve(animation?.ready).catch(() => {}),
  new Promise((resolve) => setTimeout(resolve, START_TIME)),
]).then(() => animation && new Promise((resolve) => setTimeout(resolve, FIRST_PASS)))

// index.html의 스플래시를 걷는다. 여러 번 불러도 한 번만 동작한다
// 문장이 처음 완성될 때까지는 기다리고, 반복되는 중이면 바로 걷는다
export function finishSplash() {
  if (isFinished) return
  isFinished = true

  // performance.now()는 페이지를 열기 시작한 때부터 잰 시간이다
  const elapsed = animation ? (animation.currentTime ?? 0) : performance.now()
  setTimeout(() => {
    splash.classList.add('is-done')
    document.getElementById('root').inert = false
    setTimeout(() => splash.remove(), EXIT_TIME)
  }, Math.max(0, FIRST_PASS + HOLD_TIME - elapsed))
}

// 가려진 페이지가 뒤에서 스크롤되지 않게 한다
splash.addEventListener('wheel', (event) => event.preventDefault(), { passive: false })
setTimeout(finishSplash, MAX_TIME)
