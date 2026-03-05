import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { base, baseSepolia } from "wagmi/chains";

export const appName = "Mushee";

const projectId = process.env.NEXT_PUBLIC_WC_PROJECT_ID || "demo";

export const wagmiConfig = getDefaultConfig({
  appName,
  projectId,
  chains: [base, baseSepolia],
  ssr: true,
});

export { base, baseSepolia };
