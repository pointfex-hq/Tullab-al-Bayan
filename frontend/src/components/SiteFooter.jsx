import React from 'react'

/** Site-wide credit shown at the bottom of every screen. */
export default function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Site credits">
      <p>
        © 2026 <a href="https://pointfex.com/" rel="noreferrer">Pointfex</a>{' '}
        <span className="site-footer-credit">• Developed by Team Helium</span>
      </p>
    </footer>
  )
}
