import styles from './Features.module.css'

const Features = () => {
  const features = [
    {
      id: 'personalized-guidance',
      title: 'Personalized Guidance',
      description:
        'Get tailored assistance based on your specific academic needs and preferences.',
      // TODO: Replace with icon component or image
      icon: '✨',
    },
    {
      id: 'auto-fill',
      title: 'Smart Auto-Fill',
      description:
        'Automatically populate forms with your information, reducing errors and saving time.',
      icon: '⚡',
    },
    {
      id: 'email-generation',
      title: 'Email Generation',
      description:
        'Generate professional emails to professors and advisors with just a few clicks.',
      icon: '📧',
    },
    {
      id: 'accessibility',
      title: 'Fully Accessible',
      description:
        'Designed with accessibility in mind, ensuring all students can use OwlGuide effectively.',
      icon: '♿',
    },
  ]

  return (
    <section
      id="features"
      className={styles.features}
      aria-labelledby="features-heading"
    >
      <div className={styles.container}>
        <h2 id="features-heading" className={styles.heading}>
          {/* TODO: Replace with final copy */}
          Why Choose OwlGuide?
        </h2>
        <p className={styles.intro}>
          {/* TODO: Replace with final copy */}
          Streamline your academic processes with powerful features designed for
          students
        </p>
        <div className={styles.featureGrid}>
          {features.map((feature) => (
            <article
              key={feature.id}
              className={styles.feature}
              aria-labelledby={`feature-${feature.id}-title`}
            >
              <div className={styles.featureIcon} aria-hidden="true">
                {feature.icon}
              </div>
              <h3
                id={`feature-${feature.id}-title`}
                className={styles.featureTitle}
              >
                {feature.title}
              </h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
