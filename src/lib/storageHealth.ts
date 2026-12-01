import { useEffect, useState } from 'react'
import { db } from '../db'
import { withTimeout } from './async'

/**
 * True when reads from the database stop answering. That happens when another copy of the app
 * (a background Chrome tab, or an instance opened from the share sheet) holds a lock, so the
 * user gets told what to do instead of seeing empty screens.
 */
export function useStorageStuck() {
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    let cancelled = false
    const probe = () =>
      withTimeout(db.expenses.count(), 5000, 'storage busy').then(
        () => !cancelled && setStuck(false),
        () => !cancelled && setStuck(true),
      )
    void probe()
    const timer = setInterval(probe, 15_000)
    const onVisible = () => document.visibilityState === 'visible' && void probe()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      cancelled = true
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])
  return stuck
}

/**
 * Lets go of the database when the browser freezes this page in the background, so a frozen copy
 * can't hold a lock that blocks the copy in front of the user. It reopens on the next query.
 */
export function releaseDatabaseWhenFrozen() {
  const release = () => db.close({ disableAutoOpen: false })
  document.addEventListener('freeze', release)
  window.addEventListener('pagehide', release)
}
