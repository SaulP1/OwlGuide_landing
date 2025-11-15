import styles from './ActionPanel.module.css'

const ActionPanel = () => {
  const actions = [
    {
      id: 'form-help',
      href: '#', // TODO: Replace with actual route
      label: 'Guided Form Assistant',
      description:
        'Hop on a quick AI-assisted call to complete university forms without stress. Answer simple questions, and we’ll auto-fill your details accurately—no more confusion or errors.',
    },
    {
      id: 'course-advising',
      href: '#', // TODO: Replace with actual route
      label: 'Personalized Course Planner',
      description:
        'Chat with an AI advisor to get tailored course recommendations and academic planning tips. Build your schedule with confidence and avoid costly mistakes.',
    },
    {
      id: 'class-registration',
      href: '#', // TODO: Replace with actual route
      label: 'Navigation Guide',
      description:
        'Need help finding anything on your university portal? Our AI chatbot and on-screen overlay guide you step-by-step to the right buttons and pages—registration, financial aid, or any other task.',
    },
  ]

  return (
    <section
      id="get-started"
      className={styles.actionPanel}
      aria-labelledby="action-panel-heading"
    >
      <div className={styles.container}>
        <img
          src="/owl-image.png"
          alt="OwlGuide Logo"
          className={styles.logo}
        />
        <h1 id="action-panel-heading" className={styles.heading}>
          OwlGuide
        </h1>
        <div className={styles.actions}>
          {actions.map((action) => (
            <div key={action.id} className={styles.actionItem}>
              <a
                href={action.href}
                className={styles.actionButton}
                aria-describedby={`${action.id}-desc`}
                aria-label={action.label}
              >
                {action.label}
              </a>
              <p id={`${action.id}-desc`} className={styles.actionDescription}>
                {action.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ActionPanel
