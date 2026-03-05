import { connectorsForWallets } from "@rainbow-me/rainbowkit";
import {
  coinbaseWallet,
  injectedWallet,
  walletConnectWallet,
} from "@rainbow-me/rainbowkit/wallets";
import { createConfig, http } from "wagmi";
import { base, baseSepolia } from "wagmi/chains";

export const appName = "Mushee";

const projectId = process.env.NEXT_PUBLIC_WC_PROJECT_ID || "demo";
export const chains = [base, baseSepolia] as const;

const connectors = connectorsForWallets(
  [
    {
      groupName: "Wallets",
      // ✅ IMPORTANT: return wallet objects via functions (CreateWalletFn)
      wallets: [
        (params) => injectedWallet({ ...params, chains }),
        (params) => coinbaseWallet({ ...params, appName, chains }),
        (params) => walletConnectWallet({ ...params, projectId, chains }),
      ],
    },
  ],
  { appName, projectId }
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
