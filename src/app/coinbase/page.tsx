"use client";

import { Card, Title, Subtle, Button, Badge } from "@/components/ui";
import { ExternalLink, Lock, ShieldCheck } from "lucide-react";

export default function CoinbasePage() {
  return (
    <div className="grid gap-4">
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Title>Coinbase</Title>
              <Badge>Integration</Badge>
            </div>
            <Subtle className="mt-1">
              Connect your Coinbase account to sync balances and activity.
            </Subtle>
          </div>
          <Badge>Under development</Badge>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-baseblue-700" size={18} />
            <Title>Connect Coinbase</Title>
          </div>
          <Subtle className="mt-1">This section is intentionally a beautiful placeholder.</Subtle>

          <div className="mt-4 space-y-3">
            <div className="glass rounded-2xl p-4">
              <div className="flex items-center gap-2 text-sm font-bold">
                <Lock size={16} className="text-baseblue-700" /> OAuth (coming soon)
              </div>
              <div className="mt-1 text-sm text-slate-600">
                In production, this would open Coinbase OAuth and return a token to your backend.
              </div>
            </div>

            <Button disabled>
              Connect Coinbase (soon)
              <ExternalLink size={16} />
            </Button>

            <div className="text-sm text-slate-600">
              Status: <span className="font-bold text-slate-800">Still under development</span>
            </div>
          </div>
        </Card>

        <Card>
          <Title>What will land here</Title>
          <Subtle className="mt-1">A realistic roadmap-style view.</Subtle>
          <div className="mt-4 space-y-3">
            {[
              { t: "Sync balances", d: "Read balances and show in dashboard." },
              { t: "Import activity", d: "Pull Coinbase transaction history." },
              { t: "One-click funding", d: "Fund Base wallet from Coinbase." },
              { t: "Security", d: "Scopes, refresh tokens, and revocation." },
            ].map((x) => (
              <div key={x.t} className="glass rounded-2xl p-4">
                <div className="font-extrabold">{x.t}</div>
                <div className="text-sm text-slate-600 mt-1">{x.d}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
