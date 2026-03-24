import { useEffect, useState } from 'react'
import { useWallet } from '@txnlab/use-wallet-react'
import ConnectWallet from './components/ConnectWallet'
import DeFiMonitor from './components/DeFiMonitor'

const BACKEND_URL = 'http://localhost:5000/'

export default function Home() {
  const [openWalletModal, setOpenWalletModal] = useState(false)
  const [openDeFiMonitor, setOpenDeFiMonitor] = useState(false)
  const [backendStatus, setBackendStatus] = useState(false)
  const { activeAddress } = useWallet()

  useEffect(() => {
    void checkBackendStatus()
    const interval = window.setInterval(() => {
      void checkBackendStatus()
    }, 30000)

    return () => window.clearInterval(interval)
  }, [])

  const checkBackendStatus = async () => {
    try {
      const response = await fetch(BACKEND_URL, {
        method: 'GET',
        signal: AbortSignal.timeout(3000),
      })
      setBackendStatus(response.ok)
    } catch {
      setBackendStatus(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="navbar bg-base-300/80 backdrop-blur-md shadow-lg border-b border-white/10">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              DeFi Risk Monitor
            </div>
          </div>
        </div>

        <div className="flex-none gap-4">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${backendStatus ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span className="text-sm text-gray-300">Backend: {backendStatus ? 'Online' : 'Offline'}</span>
          </div>

          {activeAddress && (
            <div className="badge badge-primary badge-outline">
              <span className="text-xs">Connected: {activeAddress.slice(0, 6)}...{activeAddress.slice(-4)}</span>
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Autonomous DeFi Risk Analysis
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Monitor your DeFi portfolio in real time. Get instant risk assessments, whale activity alerts,
            and liquidity analysis powered by AI and Algorand blockchain technology.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
            <div className="card bg-base-200/50 backdrop-blur-sm border border-white/10 hover:border-blue-500/50 transition-colors">
              <div className="card-body text-center">
                <div className="text-3xl mb-2">AI</div>
                <h3 className="font-semibold text-white">Real-time Analysis</h3>
                <p className="text-sm text-gray-400">Instant risk scoring and alerts</p>
              </div>
            </div>

            <div className="card bg-base-200/50 backdrop-blur-sm border border-white/10 hover:border-purple-500/50 transition-colors">
              <div className="card-body text-center">
                <div className="text-3xl mb-2">WL</div>
                <h3 className="font-semibold text-white">Whale Detection</h3>
                <p className="text-sm text-gray-400">Monitor large transaction activity</p>
              </div>
            </div>

            <div className="card bg-base-200/50 backdrop-blur-sm border border-white/10 hover:border-green-500/50 transition-colors">
              <div className="card-body text-center">
                <div className="text-3xl mb-2">LP</div>
                <h3 className="font-semibold text-white">Liquidity Monitoring</h3>
                <p className="text-sm text-gray-400">Track pool health and risks</p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-md mx-auto">
          <div className="card bg-base-200/80 backdrop-blur-sm border border-white/20 shadow-2xl">
            <div className="card-body">
              <h2 className="card-title text-center text-2xl mb-6 text-white">Get Started</h2>

              {!backendStatus && (
                <div className="alert alert-warning mb-4 border border-yellow-500/20">
                  <span>Backend server is offline. Please start the backend first.</span>
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="badge badge-primary">1</div>
                  <div className="flex-1">
                    <button
                      className={`btn w-full ${activeAddress ? 'btn-success' : 'btn-primary'}`}
                      onClick={() => setOpenWalletModal((current) => !current)}
                    >
                      {activeAddress ? 'Wallet Connected' : 'Connect Wallet'}
                    </button>
                  </div>
                </div>

                {activeAddress && (
                  <div className="flex items-center gap-4">
                    <div className="badge badge-primary">2</div>
                    <div className="flex-1">
                      <button
                        className="btn btn-secondary w-full"
                        onClick={() => setOpenDeFiMonitor((current) => !current)}
                        disabled={!backendStatus}
                      >
                        Analyze Portfolio
                      </button>
                    </div>
                  </div>
                )}

                {!activeAddress && <div className="text-center text-gray-400 text-sm">Connect your wallet to start monitoring</div>}
              </div>

              <div className="divider"></div>
              <div className="text-center text-xs text-gray-500">
                Powered by Algorand and AI | Built with React and TypeScript
              </div>
            </div>
          </div>
        </div>
      </div>

      <ConnectWallet openModal={openWalletModal} closeModal={() => setOpenWalletModal(false)} />
      <DeFiMonitor openModal={openDeFiMonitor} closeModal={() => setOpenDeFiMonitor(false)} />
    </div>
  )
}
