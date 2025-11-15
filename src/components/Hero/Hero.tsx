import { useState } from 'react'
import styles from './Hero.module.css'

const Hero = () => {
  const [isVoicePressed, setIsVoicePressed] = useState(false)

  const handleVoiceClick = () => {
    setIsVoicePressed(!isVoicePressed)
    // TODO: Implement voice interaction functionality
  }

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 id="hero-heading" className={styles.heading}>
            {/* TODO: Replace with final headline copy */}
            Streamline Your Academic Journey
          </h1>
          <p className={styles.subtitle}>
            {/* TODO: Replace with final subtitle copy */}
            OwlGuide helps students navigate complex university tasks with
            personalized guidance, auto-fill, and intelligent automation.
          </p>
          <div className={styles.ctaGroup}>
            <a
              href="#get-started"
              className={styles.ctaButton}
              aria-label="Get started with OwlGuide"
            >
              Get Started
            </a>
            <button
              type="button"
              className={styles.voiceButton}
              onClick={handleVoiceClick}
              aria-pressed={isVoicePressed}
              aria-label="Try voice interaction"
            >
              <span className={styles.voiceIcon} aria-hidden="true">
                🎤
              </span>
              <span className={styles.voiceText}>Try voice</span>
            </button>
          </div>
        </div>
        {/* TODO: Add hero image with lazy loading */}
        <div className={styles.imagePlaceholder}>
          <p className={styles.imagePlaceholderText}>Hero Image</p>
          <p className={styles.imagePlaceholderNote}>
            TODO: Replace with actual image (use loading="lazy")
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
