"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Bot, Coins, Flame, LayoutDashboard, Laugh, Link2, ScrollText } from "lucide-react";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/agents", label: "Agents", icon: Bot },
  { href: "/activity", label: "Activity", icon: ScrollText },
  { href: "/faucet", label: "Faucet", icon: Coins },
  { href: "/memes", label: "Memes", icon: Laugh },
  { href: "/coinbase", label: "Coinbase", icon: Link2 },
  { href: "/credits", label: "Credits", icon: Flame },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <div className="glass rounded-2xl p-3">
      <div className="flex items-center justify-between px-2 py-2">
        <div className="text-sm font-extrabold tracking-tight">
          <span className="text-baseblue-700">Mushee</span>
          <span className="text-slate-800"> on Base</span>
        </div>
        <div className="text-[11px] font-semibold text-slate-600">Demo</div>
      </div>
      <div className="mt-1 grid gap-1">
        {nav.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition",
                active
                  ? "bg-baseblue-600 text-white shadow-soft"
                  : "text-slate-800 hover:bg-white/60"
              )}
            >
              <Icon size={16} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
