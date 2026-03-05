"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Badge } from "@/components/ui";
import { useAccount, useChainId } from "wagmi";
import { base, baseSepolia } from "@/lib/wagmi";

export function WalletBar() {
  const { isConnected } = useAccount();
  const chainId = useChainId();

  const chainLabel =
    chainId === base.id
      ? "Base"
      : chainId === baseSepolia.id
        ? "Base Sepolia"
        : "Unknown";

  return (
    <div className="glass rounded-2xl px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Badge>{isConnected ? "Connected" : "Not connected"}</Badge>
        <Badge>{chainLabel}</Badge>
        <div className="hidden md:block text-sm text-slate-600">
          Click around — everything is interactive and generates demo onchain-looking activity.
        </div>
      </div>
      <ConnectButton chainStatus="icon" showBalance={false} />
    </div>
  );
}
