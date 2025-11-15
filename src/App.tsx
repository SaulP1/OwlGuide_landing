import ActionPanel from './components/ActionPanel/ActionPanel'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.app}>
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>
      <main id="main-content">
        <ActionPanel />
      </main>
    </div>
  )
}

export default App
