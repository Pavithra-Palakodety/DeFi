/**
 * DeFi Monitoring Agent - Complete Setup Guide
 */

# DeFi Monitoring Frontend

A modern React + TypeScript frontend for the Autonomous DeFi Monitoring Agent built with Algorand and AlgoKit.

## Features

✨ **Key Features:**
- 🔍 Real-time wallet risk analysis
- 🐋 Whale transaction detection
- 📊 Liquidity pool monitoring
- 🛡️ Comprehensive risk scoring
- 🔗 Algorand wallet integration
- 📱 Responsive design with modern UI

## Tech Stack

- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** DaisyUI + Tailwind CSS
- **UI Components:** Custom components with Tailwind
- **Algorand:** AlgoKit utilities + AlgoSDK
- **Wallet:** @txnlab/use-wallet
- **Notifications:** Notistack
- **HTTP Client:** Fetch API

## Setup Instructions

### 1. Prerequisites
- Node.js >= 20.0
- npm >= 9.0
- Backend Flask server running on `http://localhost:5000`

### 2. Install Dependencies

```bash
cd projects/DeFi_Ai-frontend
npm install
```

### 3. Generate App Clients (AlgoKit)

```bash
npm run generate:app-clients
```

This creates type-safe clients for your Algorand smart contracts.

### 4. Start Development Server

```bash
npm run dev
```

The frontend will open at `http://localhost:5173` (or the next available port).

## Project Structure

```
src/
├── components/
│   ├── DeFiMonitor.tsx        # Main DeFi monitoring component
│   ├── Account.tsx            # Account management
│   ├── ConnectWallet.tsx      # Wallet connection modal
│   ├── Transact.tsx           # Transaction demo
│   ├── AppCalls.tsx           # Smart contract calls
│   └── ErrorBoundary.tsx      # Error handling
├── services/
│   └── defiService.ts         # Backend API communication
├── utils/
│   └── network/
│       └── getAlgoClientConfigs.ts  # Network configuration
├── interfaces/
│   └── network.ts             # TypeScript interfaces
├── styles/
│   └── App.css                # Application styles
├── App.tsx                    # Main app component
├── Home.tsx                   # Home page
└── main.tsx                   # Entry point
```

## Key Components

### DeFiMonitor Component

The main component for wallet analysis with features:
- Input fields for wallet metrics (price drop %, large transactions, liquidity)
- Real-time backend communication
- Risk score display with color coding
- Alert notifications
- Recommendation engine

**Usage:**
```typescript
<DeFiMonitor openModal={openDeFiMonitor} closeModal={toggleDeFiMonitor} />
```

### defiService

Service module for backend API communication:

```typescript
// Analyze wallet data
const result = await analyzeWallet({
  price_drop: 25,
  large_transaction: true,
  liquidity: 20
})

// Check backend status
const isOnline = await getBackendStatus()
```

## Configuration

### Backend Connection

The frontend is configured to connect to the Flask backend at `http://localhost:5000`.

To change this, edit [src/services/defiService.ts](src/services/defiService.ts):

```typescript
const BACKEND_URL = 'http://localhost:5000'
```

### Algorand Network

Configure your Algorand network in environment variables:

```env
VITE_ALGOD_NETWORK=localnet
VITE_ALGOD_SERVER=http://localhost
VITE_ALGOD_PORT=4001
VITE_ALGOD_TOKEN=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
```

## Build & Deploy

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

### Preview Build
```bash
npm run preview
```

## API Integration

### Backend Endpoints

**Home**
- `GET /` - Server health check
- Returns: `"AI Agent is running"`

**Wallet Analysis**
- `POST /analyze` - Analyze wallet for risks
- Request body:
  ```json
  {
    "price_drop": 25,
    "large_transaction": true,
    "liquidity": 20
  }
  ```
- Response:
  ```json
  {
    "risk_score": 100,
    "alerts": [
      "⚠️ High Risk: Price dropped significantly",
      "🐋 Whale Alert: Large transaction detected",
      "🚨 Low Liquidity: Possible rug pull risk"
    ]
  }
  ```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Backend Not Connecting

**Error:** "Backend server is offline"

**Solution:** Ensure the Flask backend is running:
```bash
python c:\Users\pavit\DeFi_Ai\.algokit\backend\app.py
```

### Node Modules Issues

**Error:** "Cannot find module..."

**Solution:** Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use

**Error:** "EADDRINUSE: address already in use :::5173"

**Solution:** Use a different port:
```bash
npm run dev -- --port 5174
```

## Performance Tips

1. Use localhost for development (faster than IP address)
2. Enable caching in browser DevTools
3. Use production build for performance testing
4. Monitor network requests in DevTools

## Security Considerations

⚠️ **Important:**
- Never expose wallet private keys
- Don't store sensitive data in local storage
- Use HTTPS in production
- Validate all user inputs
- Use Content Security Policy headers

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run generate:app-clients` | Generate AlgoKit clients |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## Dependencies Overview

| Package | Purpose |
|---------|---------|
| react | UI framework |
| typescript | Type safety |
| vite | Build tool & dev server |
| @algorandfoundation/algokit-utils | Algorand utilities |
| algosdk | Algorand SDK |
| @txnlab/use-wallet | Wallet integration |
| tailwindcss | Utility CSS framework |
| daisyui | Component library |
| notistack | Toast notifications |

## Contributing

To add new features:

1. Create a new component in `src/components/`
2. Add TypeScript interfaces in `src/interfaces/`
3. Create services in `src/services/` for API calls
4. Update styles in `src/styles/App.css`
5. Test in development mode

## License

MIT

## Support

For issues and questions:
- Check the [AlgoKit documentation](https://github.com/algorandfoundation/algokit-cli)
- Review [Algorand Developer Docs](https://developer.algorand.org/)
- Check wallet documentation for @txnlab/use-wallet

## Next Steps

1. ✅ Frontend setup complete
2. ⏳ Connect to smart contracts
3. ⏳ Add advanced analytics
4. ⏳ Implement alerts system
5. ⏳ Deploy to production

---

**Built with ❤️ using Algorand & AlgoKit**
