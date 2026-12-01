import React from 'react'

/** Site-wide credit shown at the bottom of every screen. */
export default function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Site credits">
      <div className="site-footer-inner">
        <p className="site-footer-credit">
          <span>Developed by</span>
          <a href="https://pointfex.com" rel="noreferrer">
            <img
              src="/brand/pointfex/pointfex-horizontal-dark.png"
              alt="Pointfex"
              width="1800"
              height="600"
              loading="lazy"
              decoding="async"
            />
          </a>
        </p>
        <p className="site-footer-legal">
          © {new Date().getFullYear()} Ṭullāb al-Bayān · Al Bayan Institute
        </p>
      </div>
    </footer>
  )
}
