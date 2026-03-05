export const MUSHEE_TWITTER = "https://x.com/mushee_io";
export const MUSHEE_WEBSITE = "https://mushee.xyz/";

export const DEMO_AGENT_TASKS = [
  {
    id: "scan",
    name: "Scan wallet activity",
    desc: "Pulls recent Base transactions and tags patterns (demo data).",
    reward: "0.00018 ETH",
  },
  {
    id: "risk",
    name: "Risk check",
    desc: "Flags suspicious interactions and creates a lightweight report.",
    reward: "0.00012 ETH",
  },
  {
    id: "hunt",
    name: "Airdrop hunter",
    desc: "Finds eligible campaigns and prepares claim steps (no signing).",
    reward: "0.00025 ETH",
  },
  {
    id: "bridge",
    name: "Bridge readiness",
    desc: "Simulates bridging checks and estimates gas (demo).",
    reward: "0.00010 ETH",
  }
] as const;

export const DEMO_MEMES = [
  { title: "Based & Busy", caption: "When the agent runs while you sleep." },
  { title: "Gas? Never heard of her", caption: "Feels like one click." },
  { title: "Builder mode", caption: "Ship it. Then ship it again." },
  { title: "Onchain vibes", caption: "Every click looks like activity." },
  { title: "Wallet rizz", caption: "Connect, create, earn." },
  { title: "Blue + Cream", caption: "Aesthetic is a feature." }
];
