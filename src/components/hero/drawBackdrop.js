import { ASCENT, DESCENT, GLYPHS, UNITS_PER_EM } from './glyphs'

function drawWord(ctx, element, origin) {
  const style = getComputedStyle(element)
  const fontSize = parseFloat(style.fontSize)
  const letterSpacing = parseFloat(style.letterSpacing) || 0
  const rect = element.getBoundingClientRect()
  const scaleX = rect.width / element.offsetWidth
  const unit = fontSize / UNITS_PER_EM
  const baseline = rect.top + rect.height / 2 + ((ASCENT - DESCENT) / 2) * unit

  ctx.fillStyle = style.color
  let x = 0
  for (const letter of element.textContent) {
    const [advance, outline] = GLYPHS[letter]
    ctx.save()
    ctx.translate(rect.left - origin.left + x * scaleX, baseline - origin.top)
    ctx.scale(unit * scaleX, -unit)
    ctx.fill(new Path2D(outline))
    ctx.restore()
    x += advance * unit + letterSpacing
  }
}

function drawOrbit(ctx, svg, origin) {
  const ellipse = svg.querySelector('ellipse')
  const { a, b, c, d, e, f } = ellipse.getScreenCTM()
  const style = getComputedStyle(ellipse)

  ctx.save()
  ctx.translate(-origin.left, -origin.top)
  ctx.save()
  ctx.transform(a, b, c, d, e, f)
  ctx.beginPath()
  ctx.ellipse(0, 0, ellipse.rx.baseVal.value, ellipse.ry.baseVal.value, 0, 0, Math.PI * 2)
  ctx.restore()
  ctx.strokeStyle = style.stroke
  ctx.lineWidth = parseFloat(style.strokeWidth)
  ctx.stroke()
  ctx.restore()
}

// WebGL은 HTML을 굴절시킬 수 없어, 유리 뒤의 글자와 궤도를 같은 위치에 한 장으로 그려 둔다
export function drawBackdrop(canvas, visual, origin, pixelRatio) {
  canvas.width = Math.round(origin.width * pixelRatio)
  canvas.height = Math.round(origin.height * pixelRatio)

  const ctx = canvas.getContext('2d')
  ctx.fillStyle = getComputedStyle(document.body).backgroundColor
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.scale(pixelRatio, pixelRatio)

  drawOrbit(ctx, visual.querySelector('.hero__orbit'), origin)
  visual.querySelectorAll('.hero__title span').forEach((word) => drawWord(ctx, word, origin))
}
