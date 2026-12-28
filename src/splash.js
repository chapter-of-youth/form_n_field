const MIN_TIME = 1500 // 빨리 준비돼도 이만큼은 보여준다(ms)
const MAX_TIME = 8000 // 준비가 끝나지 않아도 이 시간이 지나면 걷는다(ms)
const EXIT_TIME = 900 // 걷히는 전환이 끝나는 시간(ms). 전환은 index.html에 있다

const DRAW_TIME = 1200 // 그리기가 끝났다는 신호가 없어도 이만큼만 기다린다(ms)

const splash = document.getElementById('splash')
let isFinished = false

// &의 선이 다 그려지는 때. 페이지를 만드는 동안에는 선이 멈추므로 그 뒤에 시작한다
export const splashDrawn = Promise.race([
  Promise.allSettled(
    splash.querySelector('.splash__glyph path').getAnimations().map(({ finished }) => finished),
  ),
  new Promise((resolve) => setTimeout(resolve, DRAW_TIME)),
])

// index.html의 스플래시를 걷는다. 여러 번 불러도 한 번만 동작한다
export function finishSplash() {
  if (isFinished) return
  isFinished = true

  // performance.now()는 페이지를 열기 시작한 때부터 잰 시간이다
  setTimeout(() => {
    splash.classList.add('is-done')
    document.getElementById('root').inert = false
    setTimeout(() => splash.remove(), EXIT_TIME)
  }, Math.max(0, MIN_TIME - performance.now()))
}

// 가려진 페이지가 뒤에서 스크롤되지 않게 한다
splash.addEventListener('wheel', (event) => event.preventDefault(), { passive: false })
setTimeout(finishSplash, MAX_TIME)
