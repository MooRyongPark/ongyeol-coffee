function TextLink({ href, children }) {
  return (
    <a className="text-link" href={href}>
      {children} <span aria-hidden="true">→</span>
    </a>
  )
}

export default TextLink
