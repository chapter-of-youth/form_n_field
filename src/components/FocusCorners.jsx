import './FocusCorners.scss'

const CORNERS = ['top-left', 'top-right', 'bottom-left', 'bottom-right']

// 부모의 네 모서리에 놓이는 파란 꺾쇠. Studio의 True Focus와 In Use의 프레임이 함께 쓴다
function FocusCorners() {
  return (
    <span className="focus-corners" aria-hidden="true">
      {CORNERS.map((corner) => (
        <span key={corner} className={corner} />
      ))}
    </span>
  )
}

export default FocusCorners
