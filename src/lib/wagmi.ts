import { connectorsForWallets } from "@rainbow-me/rainbowkit";
import {
  coinbaseWallet,
  injectedWallet,
  walletConnectWallet,
} from "@rainbow-me/rainbowkit/wallets";
import { createConfig, http } from "wagmi";
import { base, baseSepolia } from "wagmi/chains";

export const appName = "Mushee";

// WalletConnect projectId is required for WalletConnect.
// For demo builds we provide a harmless fallback, but for real usage
// set NEXT_PUBLIC_WC_PROJECT_ID in Vercel.
const projectId = process.env.NEXT_PUBLIC_WC_PROJECT_ID || "demo";

export const chains = [base, baseSepolia] as const;

// IMPORTANT: We intentionally avoid MetaMask SDK connector here.
// It can pull optional React-Native deps during bundling and break CI.
const connectors = connectorsForWallets(
  [
    {
      groupName: "Wallets",
      wallets: [
        injectedWallet({ chains }),
        coinbaseWallet({ appName, chains }),
        walletConnectWallet({ projectId, chains }),
      ],
    },
  ],
  {
    appName,
    projectId,
  }
);

export const wagmiConfig = createConfig({
  chains,
  connectors,
  transports: {
    [base.id]: http(),
    [baseSepolia.id]: http(),
  },
  ssr: true,
});

export { base, baseSepolia };
