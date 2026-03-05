import type { Metadata } from "next";
import "@/styles/globals.css";
import { Providers } from "./providers";
import { SiteNav } from "@/components/site-nav";
import { WalletBar } from "@/components/wallet-bar";
import { DemoStoreProvider } from "@/components/demo-store";
import { WalletWatcher } from "@/components/wallet-watcher";

export const metadata: Metadata = {
  title: "Mushee on Base — Demo",
  description: "Interactive demo for Mushee on Base: agents, tasks, activity, faucet, memes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <DemoStoreProvider>
            <WalletWatcher />
            <div className="min-h-screen gridbg">
              <div className="mx-auto max-w-7xl px-4 py-6">
                <div className="grid gap-4 md:grid-cols-[280px_1fr]">
                  <div className="md:sticky md:top-6 h-fit">
                    <SiteNav />
                    <div className="mt-4 hidden md:block text-xs text-slate-600 glass rounded-2xl p-4">
                      <div className="font-bold text-slate-800">What this demo shows</div>
                      <ul className="mt-2 space-y-1 list-disc pl-4">
                        <li>Connect wallet (RainbowKit)</li>
                        <li>Create an agent + run tasks</li>
                        <li>Activity feed (demo tx + addresses)</li>
                        <li>Testnet faucet simulation</li>
                        <li>Memes tab (because why not)</li>
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <WalletBar />
                    {children}
                    <div className="text-xs text-slate-600 px-1">
                      Demo data only — no funds are moved. Swap to Base Sepolia for faucet play.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </DemoStoreProvider>
        </Providers>
      </body>
    </html>
  );
}
