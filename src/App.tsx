import { useEffect, useState } from 'react'
import { SnackbarProvider } from 'notistack'
import { SupportedWallet, WalletId, WalletManager, WalletProvider } from '@txnlab/use-wallet-react'
import Home from './Home'
import LoadingScreen from './components/LoadingScreen'
import { getAlgodConfigFromViteEnvironment, getKmdConfigFromViteEnvironment } from './utils/network/getAlgoClientConfigs'

function getSupportedWallets(): SupportedWallet[] {
  if (import.meta.env.VITE_ALGOD_NETWORK === 'localnet') {
    const kmdConfig = getKmdConfigFromViteEnvironment()

    return [
      {
        id: WalletId.KMD,
        options: {
          baseServer: kmdConfig.server,
          token: String(kmdConfig.token),
          port: String(kmdConfig.port),
        },
      },
    ]
  }

  return [{ id: WalletId.DEFLY }, { id: WalletId.PERA }, { id: WalletId.EXODUS }]
}

function AppContent() {
  const [isLoading, setIsLoading] = useState(true)
  const [loadingMessage, setLoadingMessage] = useState('Initializing DeFi Risk Monitor...')

  useEffect(() => {
    let isMounted = true

    const initializeApp = async () => {
      const steps = [
        'Loading Algorand configuration...',
        'Connecting to blockchain network...',
        'Setting up wallet connections...',
        'Initializing AI analysis engine...',
        'Ready!',
      ]

      for (const [index, step] of steps.entries()) {
        if (!isMounted) {
          return
        }

        setLoadingMessage(step)
        await new Promise((resolve) => setTimeout(resolve, index === steps.length - 1 ? 300 : 500))
      }

      if (isMounted) {
        setIsLoading(false)
      }
    }

    void initializeApp()

    return () => {
      isMounted = false
    }
  }, [])

  if (isLoading) {
    return <LoadingScreen message={loadingMessage} />
  }

  return <Home />
}

function App() {
  const algodConfig = getAlgodConfigFromViteEnvironment()
  const [walletManager] = useState(
    () =>
      new WalletManager({
        wallets: getSupportedWallets(),
        defaultNetwork: algodConfig.network,
        networks: {
          [algodConfig.network]: {
            algod: {
              baseServer: algodConfig.server,
              port: algodConfig.port,
              token: String(algodConfig.token),
            },
          },
        },
        options: {
          resetNetwork: true,
        },
      }),
  )

  return (
    <SnackbarProvider
      maxSnack={3}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      autoHideDuration={4000}
    >
      <WalletProvider manager={walletManager}>
        <AppContent />
      </WalletProvider>
    </SnackbarProvider>
  )
}

export default App
