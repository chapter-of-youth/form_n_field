import './SectionTitle.scss'

// 파란 별표가 붙는 섹션 제목. Studio, Type Playground, In Use가 함께 쓴다
function SectionTitle({ children }) {
  return (
    <h2 className="section-title">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {/* 중심을 지나는 세로획을 60도씩 돌려 여섯 갈래로 만든다 */}
        <path d="M12 1v22M2.47 6.5l19.06 11M2.47 17.5l19.06-11" />
      </svg>
      {children}
    </h2>
  )
}

export default SectionTitle
