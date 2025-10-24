# 1inch API & SDK Tutorial

A comprehensive tutorial repository demonstrating how to interact with the 1inch API and use the 1inch SDK for token swaps and DeFi operations. This repository accompanies a [YouTube video tutorial](https://www.youtube.com/watch?v=vxiIgS1vRjM).

## 🚀 Features

This tutorial covers:

- **Token Balance Checking** - Check token balances for any wallet
- **Price Queries** - Get current token prices and market data
- **Token Information** - Retrieve detailed token metadata
- **Transaction History** - View wallet transaction history
- **Portfolio Analysis** - Analyze wallet portfolio composition
- **Token Approvals** - Handle ERC-20 token approvals
- **Token Swapping** - Execute token swaps using 1inch SDK

## 📋 Prerequisites

- Node.js (v18 or higher)
- pnpm package manager
- A wallet with private key
- 1inch Developer Portal API token
- RPC node URL (Alchemy, Infura, or similar)

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd 1inch_tutorial
```

2. Install dependencies:
```bash
pnpm install
```

3. Create a `.env` file in the root directory:
```env
PRIVATE_KEY=your_wallet_private_key_here
NODE_URL=your_rpc_node_url_here
DEV_PORTAL_API_TOKEN=your_1inch_api_token_here
```

## 🔧 Configuration

The project requires three environment variables:

- `PRIVATE_KEY`: Your wallet's private key (keep this secure!)
- `NODE_URL`: RPC endpoint URL (Alchemy, Infura, etc.)
- `DEV_PORTAL_API_TOKEN`: Get this from the [1inch Developer Portal](https://portal.1inch.dev/)

## 📚 Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm balance` | Check token balances |
| `pnpm history` | View transaction history |
| `pnpm portfolio` | Analyze portfolio composition |
| `pnpm prices` | Get current token prices |
| `pnpm token` | Get token information |
| `pnpm approve` | Handle token approvals |
| `pnpm swap` | Execute token swaps |
| `pnpm dev` | Run the main application |
| `pnpm watch` | Run with file watching |
| `pnpm check` | TypeScript type checking |
| `pnpm build` | Build the project |
| `pnpm start` | Run the built application |

## 🎯 Usage Examples

### Check Token Balances
```bash
pnpm balance
```

### Get Token Prices
```bash
pnpm prices
```

### Execute a Token Swap
```bash
pnpm swap
```

### View Transaction History
```bash
pnpm history
```

## 📁 Project Structure

```
src/
├── index.ts          # Main application entry point
├── config.ts         # Environment configuration
├── constants.ts      # Application constants
├── balance.ts        # Balance checking functionality
├── history.ts        # Transaction history
├── portfolio.ts      # Portfolio analysis
├── prices.ts         # Price queries
├── token.ts          # Token information
├── approve.ts        # Token approvals
└── swap.ts           # Token swapping
```

## 🔗 Dependencies

- **@1inch/fusion-sdk**: Official 1inch Fusion SDK
- **ethers**: Ethereum library for blockchain interactions
- **viem**: TypeScript interface for Ethereum
- **axios**: HTTP client for API requests
- **dotenv**: Environment variable management

## ⚠️ Security Notes

- **Never commit your private key or API tokens to version control**
- Use environment variables for sensitive data
- Consider using hardware wallets for production applications
- Test with small amounts first

## 🎥 YouTube Tutorial

This repository accompanies a YouTube video tutorial. Watch the video for step-by-step instructions and detailed explanations of each feature.

## 🤝 Contributing

Feel free to submit issues, feature requests, or pull requests to improve this tutorial.

## 📄 License

This project is licensed under the ISC License.

## 🔗 Useful Links

- [1inch Developer Portal](https://portal.1inch.dev/)
- [1inch API Documentation](https://docs.1inch.io/)
- [1inch Fusion SDK Documentation](https://docs.1inch.io/docs/fusion-sdk/introduction/)
- [Ethers.js Documentation](https://docs.ethers.org/)
- [Viem Documentation](https://viem.sh/)

## ⚡ Quick Start

1. Set up your environment variables
2. Run `pnpm install` to install dependencies
3. Try `pnpm balance` to check your first token balance
4. Explore other scripts to learn different 1inch functionalities

---

**Happy DeFi trading! 🚀**
