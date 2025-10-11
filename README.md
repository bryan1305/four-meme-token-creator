# Four.meme Token Creator

A TypeScript-based automation tool for creating meme tokens on Binance Smart Chain (BSC) using the [Four.meme](https://four.meme) platform programmatically.

## Overview

This project provides a programmatic interface to create and launch meme tokens on BSC through Four.meme's API and smart contracts. Instead of using the Four.meme web interface manually, you can automate the entire token creation process with this tool.

## Features

- ✅ Automated authentication with Four.meme platform
- ✅ Image upload for token logo
- ✅ Token metadata creation
- ✅ Smart contract deployment on BSC
- ✅ Complete transaction handling and confirmation
- ✅ Type-safe development with TypeScript

## Prerequisites

- Node.js (v16 or higher)
- Yarn package manager
- A BSC wallet with private key
- BNB for gas fees
- Basic understanding of blockchain and token creation

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd four-meme-token-creator
```

2. Install dependencies:
```bash
yarn install
```

3. Create a `.env` file in the project root:
```bash
touch .env
```

4. Add your configuration to `.env`:
```env
PRIVATE_KEY=0x... # Your BSC wallet private key
RPC_URL=https://bsc-dataseed.binance.org # Optional, defaults to Binance public RPC
```

## Configuration

### Token Parameters

The current implementation uses these default parameters:
- **Total Supply**: 1,000,000,000 tokens
- **Raised Amount**: 24 BNB
- **Sale Rate**: 80% of total supply
- **LP Trading Fee**: 0.25%
- **Buy/Sell Fee**: 1%
- **Network**: Binance Smart Chain (BSC)

These can be modified in `src/api/four-meme-api.ts` in the `createTokenData` function.

## Usage

### Basic Usage

1. Place your token image in the `src/images/` directory

2. Edit `src/index.ts` to configure your token details:

```typescript
const imagePath = path.join(__dirname, 'images', 'your-image.png');
const tokenDetails: PrepareTokenDetails = {
    name: 'Your Token Name',
    symbol: 'SYMBOL',
    description: 'Your token description',
    imagePath: imagePath,
    twitter: 'https://x.com/your-twitter'
};
```

3. Build the project:
```bash
yarn build
```

4. Run the token creator:
```bash
yarn start
```

### Development Mode

To run directly with ts-node:
```bash
yarn start
```

## Project Structure

```
four-meme-token-creator/
├── src/
│   ├── api/
│   │   └── four-meme-api.ts      # Four.meme API integration
│   ├── constants/
│   │   └── index.ts               # Contract addresses and constants
│   ├── images/                    # Token logo images
│   │   ├── image1.png
│   │   └── image2.png
│   ├── services/
│   │   ├── factory.ts             # Smart contract interaction
│   │   ├── four-meme-service.ts   # Main service orchestrator
│   │   └── wallet.ts              # Wallet management
│   ├── utils/
│   │   ├── config.ts              # Environment configuration
│   │   └── web3.ts                # Web3 client setup
│   └── index.ts                   # Entry point
├── .env                           # Environment variables (create this)
├── package.json
├── tsconfig.json
└── README.md
```

## How It Works

1. **Initialization**: Creates a wallet client from your private key
2. **Authentication**: 
   - Requests a nonce from Four.meme API
   - Signs a message with your wallet
   - Receives an access token
3. **Image Upload**: Uploads your token logo to Four.meme servers
4. **Token Creation**:
   - Sends token metadata to the API
   - Receives encoded creation arguments and backend signature
5. **Deployment**:
   - Calls the factory contract on BSC
   - Estimates gas and executes transaction
   - Waits for confirmation
6. **Confirmation**: Returns the deployed token address

## Smart Contracts

- **Factory Contract**: `0x5c952063c7fc8610FFDB798152D69F0B9550762b`
- **WBNB Address**: `0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c`
- **Network**: Binance Smart Chain (BSC)

## API Endpoints

Base URL: `https://four.meme/meme-api/v1`

- `POST /private/user/nonce/generate` - Get authentication nonce
- `POST /private/user/login/dex` - Verify signature and login
- `POST /private/token/upload` - Upload token image
- `POST /private/token/create` - Create token metadata

## Important Notes

⚠️ **Security Warnings**:
- Never share your private key
- Never commit `.env` file to version control
- Ensure you have sufficient BNB for gas fees
- Test thoroughly on testnet before mainnet deployment

⚠️ **Financial Considerations**:
- Token creation involves real blockchain transactions
- Gas fees are required and non-refundable
- Understand the risks of token creation
- This is for educational purposes

## Dependencies

- **viem** - Ethereum library for wallet and contract interactions
- **axios** - HTTP client for API requests
- **form-data** - Multipart form data handling
- **dotenv** - Environment variable management
- **TypeScript** - Type-safe development

## Troubleshooting

### Common Issues

**Error: "Please set PRIVATE_KEY in .env file"**
- Ensure `.env` file exists in project root
- Verify `PRIVATE_KEY` is set correctly with `0x` prefix

**Gas estimation failed**
- Ensure wallet has sufficient BNB balance
- Check RPC endpoint is working
- Verify factory contract address is correct

**Authentication failed**
- Check wallet private key is valid
- Ensure internet connection is stable
- Verify Four.meme API is accessible

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Disclaimer

This tool is provided as-is for educational purposes. Users are responsible for understanding and complying with all applicable laws and regulations. Token creation and trading involve financial risk. Always do your own research (DYOR) and never invest more than you can afford to lose.

## Support

For issues and questions:
- Open an issue on GitHub
- Check Four.meme documentation
- Review BSC documentation

---

Developer: [@Manokil](https://t.me/Rust0x_726)


**Note**: This project is not officially affiliated with Four.meme. Use at your own risk.

