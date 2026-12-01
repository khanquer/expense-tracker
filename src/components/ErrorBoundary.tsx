import { Component, type ReactNode } from 'react'

/** Shows the error and a reload button instead of a blank screen. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="screen" style={{ paddingTop: 48 }}>
        <div className="card stack" style={{ textAlign: 'center', alignItems: 'center' }}>
          <strong style={{ fontSize: '1.15rem' }}>Something went wrong</strong>
          <span className="muted small">
            {this.state.error.message} · Version {__APP_VERSION__}
          </span>
          <button className="btn btn-filled" onClick={() => window.location.reload()}>
            Reload
          </button>
        </div>
      </div>
    )
  }
}
