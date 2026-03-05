"use client";

import * as React from "react";
import { Card, Title, Subtle, Button, Badge } from "@/components/ui";
import { useDemoStore } from "@/components/demo-store";
import { shortAddr } from "@/lib/utils";
import { Copy, Flame, RefreshCcw, Trash2 } from "lucide-react";

function typeLabel(t: string) {
  if (t === "wallet_connect") return "Wallet";
  if (t === "wallet_disconnect") return "Wallet";
  if (t === "agent_run") return "Agent";
  if (t === "faucet") return "Faucet";
  return "System";
}

export default function ActivityPage() {
  const { activity, addresses, txs, clear, seed } = useDemoStore();
  const [copied, setCopied] = React.useState<string | null>(null);

  const copy = async (v?: string) => {
    if (!v) return;
    try {
      await navigator.clipboard.writeText(v);
      setCopied(v);
      setTimeout(() => setCopied(null), 900);
    } catch {
      // ignore
    }
  };

  return (
    <div className="grid gap-4">
      <Card>
        <div className="flex items-center justify-between gap-3">
          <div>
            <Title>Onchain Activity</Title>
            <Subtle className="mt-1">
              This feed updates when you connect/disconnect, run agents, claim faucet, and click memes.
            </Subtle>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={seed}>
              <RefreshCcw size={16} /> Seed
            </Button>
            <Button variant="secondary" onClick={clear}>
              <Trash2 size={16} /> Clear
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="flex items-center justify-between">
            <Title>Feed</Title>
            <Badge>{activity.length} events</Badge>
          </div>
          <div className="mt-4 space-y-3">
            {activity.length === 0 && (
              <div className="text-sm text-slate-600">No events yet — go connect a wallet or run an agent.</div>
            )}
            {activity.map((e) => (
              <div key={e.id} className="glass rounded-2xl p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge>{typeLabel(e.type)}</Badge>
                      <div className="text-sm font-extrabold text-slate-900">{e.title}</div>
                      <div className="text-xs text-slate-600">{e.t}</div>
                    </div>
                    {e.detail && <div className="mt-1 text-sm text-slate-700">{e.detail}</div>}
                  </div>
                  <Flame size={16} className="text-baseblue-700" />
                </div>

                <div className="mt-3 grid gap-2 md:grid-cols-2">
                  <div className="rounded-xl border border-baseblue-200 bg-white/60 p-3">
                    <div className="text-[11px] font-bold text-slate-600">Address</div>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <div className="font-mono text-sm">{shortAddr(e.address)}</div>
                      <Button variant="ghost" className="px-2" onClick={() => copy(e.address)}>
                        <Copy size={14} />
                      </Button>
                    </div>
                  </div>
                  <div className="rounded-xl border border-baseblue-200 bg-white/60 p-3">
                    <div className="text-[11px] font-bold text-slate-600">Tx</div>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <div className="font-mono text-sm">{shortAddr(e.txHash, 6)}</div>
                      <Button variant="ghost" className="px-2" onClick={() => copy(e.txHash)}>
                        <Copy size={14} />
                      </Button>
                    </div>
                  </div>
                </div>

                {copied && (copied === e.address || copied === e.txHash) && (
                  <div className="mt-2 text-xs font-semibold text-baseblue-700">Copied ✓</div>
                )}
              </div>
            ))}
          </div>
        </Card>

        <div className="grid gap-4">
          <Card>
            <Title>Addresses</Title>
            <Subtle className="mt-1">Click to copy.</Subtle>
            <div className="mt-4 space-y-2">
              {addresses.slice(0, 10).map((a) => (
                <button
                  key={a}
                  onClick={() => copy(a)}
                  className="w-full text-left rounded-xl border border-baseblue-200 bg-white/60 px-3 py-2 font-mono text-sm hover:bg-white/80"
                >
                  {a}
                </button>
              ))}
              {addresses.length === 0 && (
                <div className="text-sm text-slate-600">No addresses yet.</div>
              )}
            </div>
          </Card>

          <Card>
            <Title>Transactions</Title>
            <Subtle className="mt-1">Click to copy.</Subtle>
            <div className="mt-4 space-y-2">
              {txs.slice(0, 10).map((h) => (
                <button
                  key={h}
                  onClick={() => copy(h)}
                  className="w-full text-left rounded-xl border border-baseblue-200 bg-white/60 px-3 py-2 font-mono text-sm hover:bg-white/80"
                >
                  {h}
                </button>
              ))}
              {txs.length === 0 && (
                <div className="text-sm text-slate-600">No tx hashes yet.</div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
