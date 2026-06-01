import { Component, type ReactNode } from 'react'

interface Props { children: ReactNode; fallback?: string }
interface State { error: Error | null }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{
          padding: '2rem', background: '#1a0020', color: '#f87171',
          fontFamily: 'monospace', fontSize: '0.85rem', borderRadius: '8px',
          margin: '1rem', border: '1px solid #7c3aed'
        }}>
          <strong>{this.props.fallback ?? 'Erro no componente'}:</strong>
          <pre style={{ marginTop: '0.5rem', whiteSpace: 'pre-wrap' }}>
            {this.state.error.message}
          </pre>
        </div>
      )
    }
    return this.props.children
  }
}
