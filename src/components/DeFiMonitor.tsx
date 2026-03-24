import { useEffect, useState } from 'react'
import { enqueueSnackbar } from 'notistack'
import { AnalysisResult, WalletAnalysisData, analyzeWallet, getBackendStatus } from '../services/defiService'

interface DeFiMonitorProps {
  openModal: boolean
  closeModal: () => void
}

const getRiskColor = (score: number) => {
  if (score >= 80) return 'text-red-600'
  if (score >= 60) return 'text-orange-600'
  if (score >= 40) return 'text-yellow-600'
  return 'text-green-600'
}

const getRiskLabel = (score: number) => {
  if (score >= 80) return 'CRITICAL'
  if (score >= 60) return 'HIGH'
  if (score >= 40) return 'MEDIUM'
  return 'LOW'
}

const getRiskBadge = (score: number) => {
  if (score >= 80) return 'CR'
  if (score >= 60) return 'HI'
  if (score >= 40) return 'MD'
  return 'LO'
}

const getRecommendationBadge = (score: number) => {
  if (score >= 80) return 'NO'
  if (score >= 60) return 'CA'
  if (score >= 40) return 'OB'
  return 'OK'
}

export default function DeFiMonitor({ openModal, closeModal }: DeFiMonitorProps) {
  const [loading, setLoading] = useState(false)
  const [backendOnline, setBackendOnline] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [priceDropInput, setPriceDropInput] = useState('15')
  const [largeTransactionInput, setLargeTransactionInput] = useState(false)
  const [liquidityInput, setLiquidityInput] = useState('50')

  useEffect(() => {
    if (!openModal) {
      return
    }

    void (async () => {
      const status = await getBackendStatus()
      setBackendOnline(status)

      if (!status) {
        enqueueSnackbar('Backend server is offline. Please start the backend first.', {
          variant: 'warning',
        })
      }
    })()
  }, [openModal])

  const handleAnalyze = async () => {
    if (!backendOnline) {
      enqueueSnackbar('Backend server is offline', { variant: 'error' })
      return
    }

    setLoading(true)

    try {
      const analysisData: WalletAnalysisData = {
        price_drop: Number.parseFloat(priceDropInput) || 0,
        large_transaction: largeTransactionInput,
        liquidity: Number.parseFloat(liquidityInput) || 100,
      }

      const result = await analyzeWallet(analysisData)
      setAnalysisResult(result)
      enqueueSnackbar('Wallet analysis completed.', { variant: 'success' })
    } catch (error) {
      enqueueSnackbar(`Analysis failed: ${String(error)}`, { variant: 'error' })
      setAnalysisResult(null)
    } finally {
      setLoading(false)
    }
  }

  if (!openModal) {
    return null
  }

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-4xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/20">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold">AI</span>
          </div>
          <div>
            <h3 className="font-bold text-xl text-white">DeFi Risk Analysis</h3>
            <p className="text-sm text-gray-400">Real-time portfolio monitoring</p>
          </div>
        </div>

        {!backendOnline && (
          <div className="alert alert-error mb-6 border border-red-500/20">
            <span>Backend server is offline. Please start the backend first.</span>
          </div>
        )}

        <div className="space-y-6 mb-8 p-6 bg-slate-800/50 rounded-xl border border-white/10">
          <h4 className="font-semibold text-lg text-white mb-4">Portfolio Metrics</h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text text-white">Price Drop (%)</span>
              </label>
              <input
                type="number"
                placeholder="15"
                className="input input-bordered bg-slate-700 border-slate-600 text-white placeholder-gray-400 focus:border-blue-500"
                value={priceDropInput}
                onChange={(event) => setPriceDropInput(event.target.value)}
                disabled={loading || !backendOnline}
                min="0"
                step="0.1"
              />
              <label className="label">
                <span className="label-text-alt text-gray-400">Higher values indicate greater risk</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text text-white">Large Transaction</span>
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    className="checkbox checkbox-primary border-slate-600"
                    checked={largeTransactionInput}
                    onChange={(event) => setLargeTransactionInput(event.target.checked)}
                    disabled={loading || !backendOnline}
                  />
                  <span className="text-sm text-gray-400">Whale activity detected</span>
                </div>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text text-white">Liquidity Level (%)</span>
              </label>
              <input
                type="number"
                placeholder="50"
                className="input input-bordered bg-slate-700 border-slate-600 text-white placeholder-gray-400 focus:border-blue-500"
                value={liquidityInput}
                onChange={(event) => setLiquidityInput(event.target.value)}
                disabled={loading || !backendOnline}
                min="0"
                max="100"
                step="1"
              />
              <label className="label">
                <span className="label-text-alt text-gray-400">Lower values indicate risk</span>
              </label>
            </div>
          </div>

          <button className="btn btn-primary w-full btn-lg" onClick={handleAnalyze} disabled={loading || !backendOnline}>
            {loading ? (
              <>
                <span className="loading loading-spinner loading-md"></span>
                Analyzing Portfolio...
              </>
            ) : (
              <>Analyze Portfolio</>
            )}
          </button>
        </div>

        {analysisResult && (
          <div className="space-y-6 p-6 bg-slate-800/50 rounded-xl border border-white/10">
            <h4 className="font-bold text-xl text-white mb-4">Analysis Results</h4>

            <div className="card bg-gradient-to-r from-slate-700 to-slate-800 border border-white/10">
              <div className="card-body text-center">
                <div className="text-6xl mb-4">{getRiskBadge(analysisResult.risk_score)}</div>
                <div className={`text-5xl font-bold mb-2 ${getRiskColor(analysisResult.risk_score)}`}>
                  {analysisResult.risk_score}
                </div>
                <div className={`text-lg font-semibold ${getRiskColor(analysisResult.risk_score)}`}>
                  {getRiskLabel(analysisResult.risk_score)} RISK
                </div>
                <div className="text-sm text-gray-400 mt-2">Overall Portfolio Risk Score</div>
              </div>
            </div>

            {analysisResult.alerts.length > 0 ? (
              <div className="space-y-3">
                <h5 className="font-semibold text-lg text-white">Risk Alerts:</h5>
                <div className="space-y-3">
                  {analysisResult.alerts.map((alert, index) => (
                    <div key={index} className="alert alert-warning shadow-lg border border-yellow-500/20">
                      <span className="text-yellow-200">{alert}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="alert alert-success shadow-lg border border-green-500/20">
                <span className="text-green-200">No significant risks detected. Portfolio appears safe.</span>
              </div>
            )}

            <div
              className={`alert shadow-lg border ${
                analysisResult.risk_score >= 60
                  ? 'alert-error border-red-500/20'
                  : analysisResult.risk_score >= 40
                    ? 'alert-warning border-yellow-500/20'
                    : 'alert-info border-blue-500/20'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl">{getRecommendationBadge(analysisResult.risk_score)}</div>
                <div>
                  <div className="font-semibold text-white mb-1">Recommendation:</div>
                  <div className="text-gray-200">
                    {analysisResult.risk_score >= 80
                      ? 'CRITICAL: Do not trade. High risk of loss. Consider exiting positions immediately.'
                      : analysisResult.risk_score >= 60
                        ? 'HIGH: Extreme caution recommended. Consider reducing position sizes and setting stop losses.'
                        : analysisResult.risk_score >= 40
                          ? 'MEDIUM: Monitor closely. Be prepared to exit if market conditions worsen.'
                          : 'LOW: Conditions appear favorable. Continue monitoring and consider gradual position increases.'}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="stat bg-slate-700/50 rounded-lg border border-white/10">
                <div className="stat-title text-gray-400">Price Volatility</div>
                <div className="stat-value text-2xl text-blue-400">
                  {Number.parseFloat(priceDropInput) > 20 ? 'HIGH' : Number.parseFloat(priceDropInput) > 10 ? 'MEDIUM' : 'LOW'}
                </div>
                <div className="stat-desc text-gray-400">{priceDropInput}% drop</div>
              </div>

              <div className="stat bg-slate-700/50 rounded-lg border border-white/10">
                <div className="stat-title text-gray-400">Whale Activity</div>
                <div className="stat-value text-2xl text-purple-400">{largeTransactionInput ? 'DETECTED' : 'NONE'}</div>
                <div className="stat-desc text-gray-400">Large transactions</div>
              </div>

              <div className="stat bg-slate-700/50 rounded-lg border border-white/10">
                <div className="stat-title text-gray-400">Liquidity Health</div>
                <div className="stat-value text-2xl text-green-400">
                  {Number.parseFloat(liquidityInput) < 30 ? 'CRITICAL' : Number.parseFloat(liquidityInput) < 50 ? 'LOW' : 'GOOD'}
                </div>
                <div className="stat-desc text-gray-400">{liquidityInput}% available</div>
              </div>
            </div>
          </div>
        )}

        <div className="modal-action mt-6">
          <button className="btn btn-outline" onClick={closeModal}>
            Close
          </button>
        </div>
      </div>
      <div className="modal-backdrop" onClick={closeModal}></div>
    </div>
  )
}
