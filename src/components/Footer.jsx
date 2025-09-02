function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="container">
      <p>© {year} Your Name. All rights reserved.</p>
    </footer>
  )
}

export default Footer



