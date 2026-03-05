"use client";

import * as React from "react";
import { Card, Title, Subtle, Button, Badge } from "@/components/ui";
import { DEMO_MEMES } from "@/lib/constants";
import { useDemoStore } from "@/components/demo-store";
import { shortAddr } from "@/lib/utils";
import { Laugh, Sparkles } from "lucide-react";
import { useAccount } from "wagmi";

function MemeArt({ title }: { title: string }) {
  // Lightweight inline SVG so it works everywhere without external assets.
  const seed = title.length * 13;
  const c1 = `hsl(${(seed * 7) % 360} 90% 65%)`;
  const c2 = `hsl(${(seed * 11) % 360} 90% 70%)`;

  return (
    <svg viewBox="0 0 900 420" className="w-full h-auto rounded-2xl">
      <defs>
        <linearGradient id={`g_${seed}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={c1} stopOpacity="0.55" />
          <stop offset="1" stopColor={c2} stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <rect width="900" height="420" rx="28" fill={`url(#g_${seed})`} />
      <circle cx="720" cy="90" r="70" fill="rgba(255,255,255,0.40)" />
      <circle cx="210" cy="310" r="130" fill="rgba(255,255,255,0.24)" />
      <text x="52" y="110" fontSize="40" fontWeight="800" fill="rgba(9,20,40,0.86)">
        {title}
      </text>
      <text x="52" y="165" fontSize="20" fontWeight="700" fill="rgba(9,20,40,0.62)">
        Mushee Meme Vault • Demo
      </text>
      <text x="52" y="365" fontSize="18" fontWeight="700" fill="rgba(9,20,40,0.58)">
        Click “Mint (demo)” to generate an onchain-looking tx.
      </text>
    </svg>
  );
}

export default function MemesPage() {
  const { isConnected, address } = useAccount();
  const { addActivity, addTx, addAddress } = useDemoStore();
  const [minted, setMinted] = React.useState<Record<string, number>>({});

  const mint = async (title: string) => {
    const a = (isConnected ? address : addAddress()) || addAddress();
    const tx = addTx();
    addActivity({
      type: "system",
      title: "Meme mint started",
      detail: `Minting “${title}” (demo).`,
      address: a,
      txHash: tx,
    });
    await new Promise((r) => setTimeout(r, 600));
    setMinted((m) => ({ ...m, [title]: (m[title] || 0) + 1 }));
    addActivity({
      type: "system",
      title: "Meme minted",
      detail: `Minted “${title}”. NFT metadata saved (demo).`,
      address: a,
      txHash: tx,
    });
  };

  return (
    <div className="grid gap-4">
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Title>Meme Vault</Title>
              <Badge>{isConnected ? `Wallet ${shortAddr(address)}` : "Demo mode"}</Badge>
            </div>
            <Subtle className="mt-1">Because every serious demo needs a little chaos.</Subtle>
          </div>
          <div className="flex items-center gap-2">
            <Badge>Clickable</Badge>
            <Badge>Onchain-looking</Badge>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {DEMO_MEMES.map((m) => (
          <Card key={m.title} className="overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Laugh className="text-baseblue-700" size={18} />
                <Title>{m.title}</Title>
              </div>
              <Badge>{minted[m.title] ? `Minted: ${minted[m.title]}` : "Not minted"}</Badge>
            </div>
            <Subtle className="mt-1">{m.caption}</Subtle>

            <div className="mt-4">
              <MemeArt title={m.title} />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <Button onClick={() => mint(m.title)}>
                <Sparkles size={16} /> Mint (demo)
              </Button>
              <div className="text-xs text-slate-600">Tx + address added to Activity</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
