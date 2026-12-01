import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import { App } from './App'
import './styles.css'
import { isSafeToReload } from './App'
import { setUpUpdates } from './lib/update'
import { releaseDatabaseWhenFrozen } from './lib/storageHealth'
import { ErrorBoundary } from './components/ErrorBoundary'

// Ask the browser not to evict our data under storage pressure: it lives only on this phone.
navigator.storage?.persist?.().catch(() => {})

setUpUpdates(isSafeToReload)
releaseDatabaseWhenFrozen()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <HashRouter>
        <App />
      </HashRouter>
    </ErrorBoundary>
  </StrictMode>,
)
