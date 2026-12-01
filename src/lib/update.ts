import { registerSW } from 'virtual:pwa-register'

let reloadPending = false

/**
 * Registers the service worker. A new version takes over in the background; the page then reloads
 * to run it, unless the user is mid-entry (add/edit screens), in which case the reload waits until
 * they're back on a tab screen. Also checks for updates whenever the app comes to the foreground.
 */
export function setUpUpdates(isSafeToReload: () => boolean) {
  registerSW({
    immediate: true,
    onNeedReload() {
      if (isSafeToReload()) window.location.reload()
      else reloadPending = true
    },
    onRegisteredSW(_url, registration) {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') void registration?.update().catch(() => {})
      })
    },
  })
}

/** Call on navigation: applies an update that arrived while the user was busy. */
export function applyPendingUpdate(isSafeToReload: () => boolean) {
  if (reloadPending && isSafeToReload()) window.location.reload()
}
