import styles from './Header.module.css'

const Header = () => {
  return (
    <header className={styles.header} role="banner">
      <div className={styles.container}>
        <div className={styles.logo}>
          {/* TODO: Replace with actual logo image */}
          <span className={styles.logoText} aria-label="OwlGuide Home">
            🦉 OwlGuide
          </span>
        </div>
        <nav className={styles.nav} aria-label="Main navigation">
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
            {/* TODO: Add more navigation links as needed */}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
