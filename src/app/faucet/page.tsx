"use client";

import * as React from "react";
import { Card, Title, Subtle, Button, Input, Badge } from "@/components/ui";
import { useDemoStore } from "@/components/demo-store";
import { shortAddr } from "@/lib/utils";
import { Coins, Droplets, ShieldCheck } from "lucide-react";
import { useAccount, useChainId } from "wagmi";
import { baseSepolia } from "@/lib/wagmi";

export default function FaucetPage() {
  const { isConnected, address } = useAccount();
  const chainId = useChainId();
  const { addActivity, addTx, addAddress } = useDemoStore();

  const [amount, setAmount] = React.useState("0.02");
  const [busy, setBusy] = React.useState(false);
  const [balance, setBalance] = React.useState(0.031);
  const onSepolia = chainId === baseSepolia.id;

  const claim = async () => {
    setBusy(true);
    const a = (isConnected ? address : addAddress()) || addAddress();
    const tx = addTx();
    addActivity({
      type: "faucet",
      title: "Faucet claim submitted",
      detail: `Claiming ${amount} test ETH on Base Sepolia (demo).`,
      address: a,
      txHash: tx,
    });

    await new Promise((r) => setTimeout(r, 750));

    const num = Math.max(0, Number(amount) || 0);
    setBalance((b) => Number((b + num).toFixed(5)));

    addActivity({
      type: "faucet",
      title: "Faucet claim confirmed",
      detail: `Received ${amount} test ETH (demo).`,
      address: a,
      txHash: tx,
    });

    setBusy(false);
  };

  return (
    <div className="grid gap-4">
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Title>Base Sepolia Faucet</Title>
              <Badge>{isConnected ? `Wallet ${shortAddr(address)}` : "Demo mode"}</Badge>
            </div>
            <Subtle className="mt-1">
              Claim test tokens for demos. This is simulated — it generates realistic activity.
            </Subtle>
          </div>
          <div className="flex items-center gap-2">
            <Badge>{onSepolia ? "On Base Sepolia" : "Switch to Base Sepolia"}</Badge>
            <Badge>Testnet</Badge>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <div className="flex items-center gap-2">
            <Droplets className="text-baseblue-700" size={18} />
            <Title>Claim</Title>
          </div>
          <Subtle className="mt-1">Pick an amount and hit claim.</Subtle>

          <div className="mt-4 grid gap-3">
            <div>
              <div className="text-xs font-bold text-slate-700 mb-1">Amount (test ETH)</div>
              <Input value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>

            <Button onClick={claim} disabled={busy}>
              <Coins size={16} /> {busy ? "Claiming…" : "Claim test ETH"}
            </Button>

            <div className="rounded-2xl border border-baseblue-200 bg-white/60 p-4">
              <div className="text-xs font-bold text-slate-600">Demo balance</div>
              <div className="mt-1 text-3xl font-extrabold">{balance} ETH</div>
              <div className="mt-2 text-sm text-slate-700">
                Feels real, but it’s safe — no real funds move.
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-baseblue-700" size={18} />
            <Title>Notes</Title>
          </div>
          <Subtle className="mt-1">For a real faucet, wire to a backend + contract.</Subtle>

          <div className="mt-4 space-y-3 text-sm text-slate-700">
            <div className="glass rounded-2xl p-4">
              <div className="font-bold">Connect wallet</div>
              <div className="text-slate-600 mt-1">
                When you connect/disconnect, Mushee logs activity with demo addresses and tx hashes.
              </div>
            </div>
            <div className="glass rounded-2xl p-4">
              <div className="font-bold">Switch to Base Sepolia</div>
              <div className="text-slate-600 mt-1">
                This page is designed for testnet play. It still works in demo mode.
              </div>
            </div>
            <div className="glass rounded-2xl p-4">
              <div className="font-bold">Add real onchain calls later</div>
              <div className="text-slate-600 mt-1">
                Replace the simulated tx with a viem call + explorer links.
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
