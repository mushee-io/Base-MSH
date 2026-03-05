# Mushee on Base — Interactive Demo

This is a **clickable, investor-friendly** demo for **Mushee on Base**.

## What’s inside
- ✅ RainbowKit **Connect Wallet** (Base + Base Sepolia)
- ✅ Agent Builder (create agent → choose task → run → reward)
- ✅ Onchain-looking **Activity Feed** (addresses + tx hashes you can copy)
- ✅ Faucet simulation (Base Sepolia style)
- ✅ Meme Vault (click to “mint” a meme and generate activity)
- ✅ Coinbase tab (beautiful placeholder + “under development”)

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Push to GitHub
2. Import into Vercel
3. (Optional but recommended) set an env var:

- `NEXT_PUBLIC_WC_PROJECT_ID` = your WalletConnect Project ID

> The demo will still run without it, but WalletConnect may require a real ID for some wallets.

## Notes
This is a **demo UI**. It generates realistic activity visuals and hashes, but it does not move funds.
