import React, { ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error: error }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
          <div className="max-w-md w-full">
            <div className="card bg-base-200/80 backdrop-blur-sm border border-red-500/20 shadow-2xl">
              <div className="card-body text-center">
                {/* Error Icon */}
                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-red-400 text-2xl">⚠️</span>
                </div>

                <h1 className="text-2xl font-bold text-white mb-4">Oops! Something went wrong</h1>

                <div className="text-gray-300 mb-6">
                  {this.state.error?.message.includes('Attempt to get default algod configuration')
                    ? (
                      <div className="space-y-3">
                        <p className="text-sm">
                          Please make sure to set up your environment variables correctly.
                        </p>
                        <div className="bg-slate-800/50 p-3 rounded-lg text-left">
                          <p className="text-xs text-gray-400 mb-2">Create a .env file based on .env.template and fill in:</p>
                          <ul className="text-xs text-gray-300 space-y-1">
                            <li>• VITE_ALGOD_SERVER</li>
                            <li>• VITE_ALGOD_PORT</li>
                            <li>• VITE_ALGOD_TOKEN</li>
                            <li>• VITE_ALGOD_NETWORK</li>
                          </ul>
                        </div>
                      </div>
                    )
                    : (
                      <div className="bg-slate-800/50 p-3 rounded-lg">
                        <p className="text-sm text-red-300 font-mono">
                          {this.state.error?.message}
                        </p>
                      </div>
                    )}
                </div>

                <div className="space-y-3">
                  <button
                    className="btn btn-primary w-full"
                    onClick={() => window.location.reload()}
                  >
                    🔄 Reload Application
                  </button>
                  <button
                    className="btn btn-outline w-full"
                    onClick={() => this.setState({ hasError: false, error: null })}
                  >
                    Try Again
                  </button>
                </div>

                <div className="divider"></div>
                <div className="text-xs text-gray-500">
                  If the problem persists, please check the console for more details.
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
