import { useWallet, Wallet, WalletId } from '@txnlab/use-wallet-react'

interface ConnectWalletProps {
  openModal: boolean
  closeModal: () => void
}

export default function ConnectWallet({ openModal, closeModal }: ConnectWalletProps) {
  const { wallets, activeAddress } = useWallet()

  const isKmd = (wallet: Wallet) => wallet.id === WalletId.KMD

  if (!openModal) {
    return null
  }

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-md bg-gradient-to-br from-slate-800 to-slate-900 border border-white/20">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold">ID</span>
          </div>
          <div>
            <h3 className="font-bold text-xl text-white">Connect Wallet</h3>
            <p className="text-sm text-gray-400">Choose your wallet provider</p>
          </div>
        </div>

        {activeAddress ? (
          <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">OK</span>
              </div>
              <div>
                <div className="text-white font-semibold">Wallet Connected</div>
                <div className="text-gray-400 text-sm font-mono">
                  {activeAddress.slice(0, 6)}...{activeAddress.slice(-4)}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3 mb-6">
            <h4 className="font-semibold text-white mb-4">Available Wallets</h4>
            {wallets?.map((wallet) => (
              <button
                data-test-id={`${wallet.id}-connect`}
                className="btn btn-outline w-full justify-start gap-3 h-auto p-4 hover:bg-white/5 border-white/20"
                key={`provider-${wallet.id}`}
                onClick={() => wallet.connect()}
              >
                {isKmd(wallet) ? (
                  <div className="w-8 h-8 bg-gray-600 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">LN</span>
                  </div>
                ) : (
                  <img alt={`wallet_icon_${wallet.id}`} src={wallet.metadata.icon} className="w-8 h-8 rounded-lg" />
                )}
                <div className="text-left">
                  <div className="text-white font-semibold">{isKmd(wallet) ? 'LocalNet Wallet' : wallet.metadata.name}</div>
                  <div className="text-gray-400 text-sm">
                    {isKmd(wallet) ? 'Development wallet' : 'Connect to your wallet'}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        <div className="modal-action">
          <button className="btn btn-outline" onClick={closeModal}>
            Close
          </button>
          {activeAddress && (
            <button
              className="btn btn-error"
              data-test-id="logout"
              onClick={async () => {
                const activeWallet = wallets?.find((wallet) => wallet.isActive)

                if (activeWallet) {
                  await activeWallet.disconnect()
                  return
                }

                localStorage.removeItem('@txnlab/use-wallet:v3')
                window.location.reload()
              }}
            >
              Disconnect Wallet
            </button>
          )}
        </div>
      </div>
      <div className="modal-backdrop" onClick={closeModal}></div>
    </div>
  )
}
