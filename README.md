# DeFi Risk Monitor Frontend

A professional React-based frontend for autonomous DeFi portfolio risk analysis and monitoring, powered by AI and Algorand blockchain technology.

## Features

- **Real-time Risk Analysis**: Instant portfolio risk scoring based on price drops, whale activity, and liquidity levels
- **AI-Powered Insights**: Intelligent risk assessment and trading recommendations
- **Wallet Integration**: Secure connection to Algorand wallets (Pera, Defly, Exodus)
- **Professional UI**: Modern dark theme with glassmorphism effects and responsive design
- **Live Monitoring**: Real-time backend connectivity status and system health indicators

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + DaisyUI components
- **Blockchain**: Algorand SDK + AlgoKit utilities
- **Wallet**: @txnlab/use-wallet for multi-wallet support
- **Notifications**: Notistack for toast notifications
- **Backend**: Python Flask API for AI analysis

## Quick Start

### Prerequisites

- Node.js 20+ and npm 9+
- AlgoKit CLI 2.0.0+
- Running DeFi Risk Monitor backend

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to `http://localhost:5173`

### Environment Setup

Copy `.env.template` to `.env` and configure:

```env
VITE_ALGOD_SERVER=localhost
VITE_ALGOD_PORT=4001
VITE_ALGOD_TOKEN=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
VITE_ALGOD_NETWORK=localnet
```

## Usage

1. **Connect Wallet**: Click "Connect Wallet" and select your preferred Algorand wallet
2. **Monitor Status**: Check backend connectivity in the header status indicator
3. **Analyze Portfolio**: Click "Analyze Portfolio" to open the risk analysis modal
4. **Input Metrics**: Enter price drop percentage, liquidity level, and whale activity status
5. **Get Results**: Receive instant AI-powered risk assessment and recommendations

## Project Structure

```
src/
├── components/
│   ├── ConnectWallet.tsx      # Wallet connection interface
│   ├── DeFiMonitor.tsx        # Risk analysis modal
│   ├── LoadingScreen.tsx      # Professional loading screen
│   └── ErrorBoundary.tsx      # Error handling component
├── services/
│   └── defiService.ts         # API communication
├── utils/
│   └── network/               # Network configuration
├── App.tsx                    # Main application component
├── Home.tsx                   # Landing page
└── main.tsx                   # Application entry point
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run generate:app-clients` - Generate Algorand app clients

### VS Code Integration

This project is optimized for VS Code with recommended extensions for:
- React development
- TypeScript support
- Algorand development
- Debugging capabilities

## Backend Integration

The frontend communicates with a Python Flask backend that provides:
- AI-powered risk analysis algorithms
- Portfolio health assessment
- Whale activity detection
- Liquidity risk evaluation

Ensure the backend is running on `http://localhost:5000` for full functionality.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of the DeFi Risk Monitor system, built with AlgoKit and Algorand technology.

# Algorand Wallet integrations

The template comes with [`use-wallet`](https://github.com/txnlab/use-wallet) integration, which provides a React hook for connecting to an Algorand wallet providers. The following wallet providers are included by default:
- LocalNet:
- - [KMD/Local Wallet](https://github.com/TxnLab/use-wallet#kmd-algorand-key-management-daemon) - Algorand's Key Management Daemon (KMD) is a service that manages Algorand private keys and signs transactions. Works best with AlgoKit LocalNet and allows you to easily test and interact with your dApps locally.
- TestNet and others:
- - [Pera Wallet](https://perawallet.app).
- - [Defly Wallet](https://defly.app).
- - [Exodus Wallet](https://www.exodus.com).
- - [Daffi Wallet](https://www.daffi.me).

Refer to official [`use-wallet`](https://github.com/txnlab/use-wallet) documentation for detailed guidelines on how to integrate with other wallet providers (such as WalletConnect v2). Too see implementation details on the use wallet hook and initialization of extra wallet providers refer to [`App.tsx`](./src/App.tsx).

# Tools

This project makes use of React and Tailwind to provider a base project configuration to develop frontends for your Algorand dApps and interactions with smart contracts. The following tools are in use:

- [AlgoKit Utils](https://github.com/algorandfoundation/algokit-utils-ts) - Various TypeScript utilities to simplify interactions with Algorand and AlgoKit.
- [React](https://reactjs.org/) - A JavaScript library for building user interfaces.
- [use-wallet](https://github.com/txnlab/use-wallet) - A React hook for connecting to an Algorand wallet providers.
- [npm](https://www.npmjs.com/): Node.js package manager
It has also been configured to have a productive dev experience out of the box in [VS Code](https://code.visualstudio.com/), see the [.vscode](./.vscode) folder.
# Integrating with smart contracts and application clients

Refer to the detailed guidance on [integrating with smart contracts and application clients](./src/contracts/README.md). In essence, for any smart contract codebase generated with AlgoKit or other tools that produce compile contracts into ARC34 compliant app specifications, you can use the `algokit generate` command to generate TypeScript or Python typed client. Once generated simply drag and drop the generated client into `./src/contracts` and import it into your React components as you see fit.
