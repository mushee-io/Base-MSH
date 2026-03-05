"use client";

import * as React from "react";
import { useAccount } from "wagmi";
import { useDemoStore } from "@/components/demo-store";

export function WalletWatcher() {
  const { address, isConnected, status } = useAccount();
  const { addActivity, addAddress, addTx } = useDemoStore();
  const prev = React.useRef<{ connected: boolean; addr?: string } | null>(null);

  React.useEffect(() => {
    const p = prev.current;
    if (!p) {
      prev.current = { connected: isConnected, addr: address };
      return;
    }

    if (!p.connected && isConnected) {
      const a = address || addAddress();
      const h = addTx();
      addActivity({
        type: "wallet_connect",
        title: "Wallet connected",
        detail: "Session opened and demo activity seeded.",
        address: a,
        txHash: h,
      });
    }

    if (p.connected && !isConnected) {
      const a = p.addr || addAddress();
      const h = addTx();
      addActivity({
        type: "wallet_disconnect",
        title: "Wallet disconnected",
        detail: "Session closed. Demo activity recorded.",
        address: a,
        txHash: h,
      });
    }

    prev.current = { connected: isConnected, addr: address };
  }, [address, isConnected, addActivity, addAddress, addTx]);

  return null;
}
