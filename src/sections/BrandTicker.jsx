function BrandTicker() {
  return (
    <div className="ticker" aria-label="온결의 브랜드 문구">
      <div className="ticker-track">
        {[0, 1, 2, 3].map((item) => (
          <span className="ticker-item" key={item} aria-hidden={item > 0}>
            GOOD COFFEE, KIND MOMENTS <i aria-hidden="true">✳</i> 오늘도 다정하게, 온결
          </span>
        ))}
      </div>
    </div>
  )
}

export default BrandTicker
