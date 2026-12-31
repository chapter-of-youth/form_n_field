const FIRST_PASS = 1300 // 다섯 단어가 모두 선명해지는 시간(ms). 애니메이션은 index.html에 있다
const HOLD_TIME = 200 // 문장이 완성된 뒤 읽을 수 있게 머무는 시간(ms)
const MAX_TIME = 8000 // 준비가 끝나지 않아도 이 시간이 지나면 걷는다(ms)
const EXIT_TIME = 900 // 걷히는 전환이 끝나는 시간(ms). 전환은 index.html에 있다
const FILL_TIME = 400 // 로딩 선이 끝까지 차는 시간(ms)
const START_TIME = 300 // 애니메이션이 시작됐다는 신호가 없어도 이만큼만 기다린다(ms)

const splash = document.getElementById('splash')
const line = splash.querySelector('.splash__line')
// 마지막 단어의 애니메이션. 모션 감소 설정에서는 없다
const [animation] = splash.querySelector('.splash__text span:last-child').getAnimations()
let isFinished = false
let progress = 0
let lineMove = null

// 로딩 선이 다음 단계를 기다리며 나아갈 곳(0~1). 단계가 실제로 끝날 때마다 불러 선을 앞으로 민다
// 다음 단계가 늦어도 멈춰 보이지 않게 길게 느려지며 나아가고, 순서가 바뀌어도 뒤로 가지 않는다
export function setSplashProgress(value) {
  if (value <= progress) return
  progress = value

  // 지금 길이. 행렬을 그대로 넘기면 길이가 0일 때 중간 과정 없이 튀므로 숫자로 읽는다
  const from = new DOMMatrix(getComputedStyle(line).transform).a
  const timing =
    value === 1
      ? { duration: FILL_TIME, easing: 'ease-out' }
      : { duration: MAX_TIME, easing: 'cubic-bezier(0.1, 0.6, 0.3, 1)' }
  if (!animation) timing.duration = 0

  line.style.animation = 'none' // 스크립트가 도착하기 전까지의 움직임을 이어받는다
  lineMove?.cancel()
  lineMove = line.animate(
    { transform: [`scaleX(${from})`, `scaleX(${value})`] },
    { ...timing, fill: 'forwards' },
  )
}

// 문장이 완성된 때. 페이지를 만드는 동안 문장이 끊기지 않게 그 뒤에 시작한다
export const sentenceDrawn = Promise.race([
  Promise.resolve(animation?.ready).catch(() => {}),
  new Promise((resolve) => setTimeout(resolve, START_TIME)),
]).then(() => animation && new Promise((resolve) => setTimeout(resolve, FIRST_PASS)))

// 로딩 선을 끝까지 채우고 index.html의 스플래시를 걷는다. 여러 번 불러도 한 번만 동작한다
// 문장이 완성될 때까지는 기다리고, 이미 완성됐으면 선이 차는 대로 걷는다
export function finishSplash() {
  if (isFinished) return
  isFinished = true
  setSplashProgress(1)

  // performance.now()는 페이지를 열기 시작한 때부터 잰 시간이다
  const elapsed = animation ? (animation.currentTime ?? 0) : performance.now()
  setTimeout(() => {
    splash.classList.add('is-done')
    document.getElementById('root').inert = false
    setTimeout(() => splash.remove(), EXIT_TIME)
  }, Math.max(FILL_TIME, FIRST_PASS + HOLD_TIME - elapsed))
}

// 첫 스크립트가 실행됐고, 이어서 미리 받는 파일까지 모두 도착하면 더 채운다
setSplashProgress(0.7)
if (document.readyState === 'complete') setSplashProgress(0.8)
else window.addEventListener('load', () => setSplashProgress(0.8), { once: true })

// 가려진 페이지가 뒤에서 스크롤되지 않게 한다
splash.addEventListener('wheel', (event) => event.preventDefault(), { passive: false })
setTimeout(finishSplash, MAX_TIME)
