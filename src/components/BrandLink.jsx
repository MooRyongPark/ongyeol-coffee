function BrandLink({ href, label, className = '' }) {
  return (
    <a className={`brand${className ? ` ${className}` : ''}`} href={href} aria-label={label}>
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path d="M8 12h15v8a6 6 0 0 1-6 6h-3a6 6 0 0 1-6-6v-8Z" />
          <path d="M23 14h2a3 3 0 0 1 0 6h-2M11 7c0 1.5 2 1.5 2 3M17 6c0 1.5 2 1.5 2 3" />
        </svg>
      </span>
      <span className="brand-copy">
        <strong>온결</strong>
        <small>COFFEE & EVERYDAY</small>
      </span>
    </a>
  )
}

export default BrandLink
