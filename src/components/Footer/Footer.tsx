import styles from './Footer.module.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.brand}>
            <h2 className={styles.brandName}>OwlGuide</h2>
            <p className={styles.brandTagline}>
              Intelligent academic assistance for students
            </p>
          </div>
          <nav className={styles.nav} aria-label="Footer navigation">
            <ul className={styles.navList}>
              <li>
                <a href="#features" className={styles.navLink}>
                  Features
                </a>
              </li>
              <li>
                <a href="#get-started" className={styles.navLink}>
                  Get Started
                </a>
              </li>
              {/* TODO: Add more footer links (About, Contact, Privacy, Terms) */}
            </ul>
          </nav>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} OwlGuide. All rights reserved.
          </p>
          {/* TODO: Add social media links if needed */}
        </div>
      </div>
    </footer>
  )
}

export default Footer
