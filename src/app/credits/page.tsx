import { Card, Title, Subtle, Badge } from "@/components/ui";
import { MUSHEE_TWITTER, MUSHEE_WEBSITE } from "@/lib/constants";

export default function CreditsPage() {
  return (
    <div className="grid gap-4">
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Title>Credits</Title>
              <Badge>Mushee</Badge>
            </div>
            <Subtle className="mt-1">
              Official links and quick context for anyone testing the demo.
            </Subtle>
          </div>
          <Badge>Blue + Cream</Badge>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <Title>Mushee</Title>
          <Subtle className="mt-1">Network intelligence + AI agents for onchain workflows.</Subtle>

          <div className="mt-4 space-y-2">
            <a
              href={MUSHEE_WEBSITE}
              target="_blank"
              rel="noreferrer"
              className="block glass rounded-2xl p-4 hover:bg-white/70 transition"
            >
              <div className="text-sm font-extrabold">Website</div>
              <div className="mt-1 font-mono text-sm text-slate-700">{MUSHEE_WEBSITE}</div>
            </a>
            <a
              href={MUSHEE_TWITTER}
              target="_blank"
              rel="noreferrer"
              className="block glass rounded-2xl p-4 hover:bg-white/70 transition"
            >
              <div className="text-sm font-extrabold">Twitter</div>
              <div className="mt-1 font-mono text-sm text-slate-700">{MUSHEE_TWITTER}</div>
            </a>
          </div>
        </Card>

        <Card>
          <Title>Demo notes</Title>
          <Subtle className="mt-1">How this was designed.</Subtle>
          <div className="mt-4 space-y-3 text-sm text-slate-700">
            <div className="glass rounded-2xl p-4">
              <div className="font-extrabold">Looks real</div>
              <div className="text-slate-600 mt-1">Every click can generate addresses + tx hashes in the Activity tab.</div>
            </div>
            <div className="glass rounded-2xl p-4">
              <div className="font-extrabold">Connect wallet included</div>
              <div className="text-slate-600 mt-1">RainbowKit + wagmi. Works out of the box on Vercel.</div>
            </div>
            <div className="glass rounded-2xl p-4">
              <div className="font-extrabold">No risky behavior</div>
              <div className="text-slate-600 mt-1">It’s a demo UI — no real contracts are deployed here.</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
