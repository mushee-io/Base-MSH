"use client";

import * as React from "react";
import { Card, Title, Subtle, Button, Input, Select, Badge } from "@/components/ui";
import { DEMO_AGENT_TASKS } from "@/lib/constants";
import { useDemoStore } from "@/components/demo-store";
import { shortAddr } from "@/lib/utils";
import { Bot, Play, Sparkles, Zap } from "lucide-react";
import { useAccount } from "wagmi";

type Agent = {
  name: string;
  personality: string;
  createdAt: number;
};

const personalities = [
  "Calm analyst",
  "Fast executor",
  "Paranoid risk checker",
  "Airdrop hunter",
  "Friendly helper",
];

export default function AgentsPage() {
  const { isConnected, address } = useAccount();
  const { addActivity, addAddress, addTx } = useDemoStore();

  const [agent, setAgent] = React.useState<Agent | null>(null);
  const [name, setName] = React.useState("Mushee Agent");
  const [personality, setPersonality] = React.useState(personalities[0]);

  // ✅ FIX: ensure taskId is typed as string (prevents SetStateAction<"scan"> issue)
  const [taskId, setTaskId] = React.useState<string>(DEMO_AGENT_TASKS[0]?.id ?? "scan");

  const [running, setRunning] = React.useState(false);
  const [step, setStep] = React.useState(0);
  const [lastReward, setLastReward] = React.useState<string | null>(null);

  const task = React.useMemo(
    () => DEMO_AGENT_TASKS.find((t) => t.id === taskId) ?? DEMO_AGENT_TASKS[0],
    [taskId]
  );

  const createAgent = () => {
    const a: Agent = { name: name.trim() || "Mushee Agent", personality, createdAt: Date.now() };
    setAgent(a);

    const addr = isConnected ? address : addAddress();
    const tx = addTx();

    addActivity({
      type: "system",
      title: "Agent created",
      detail: `${a.name} • ${a.personality}`,
      address: addr,
      txHash: tx,
    });
  };

  const run = async () => {
    if (!agent || !task) return;

    setRunning(true);
    setStep(0);
    setLastReward(null);

    const addr = isConnected ? address : addAddress();
    const tx = addTx();

    addActivity({
      type: "agent_run",
      title: "Agent started",
      detail: `${agent.name} running: ${task.name}`,
      address: addr,
      txHash: tx,
    });

    const ticks = [
      "Queueing job",
      "Pulling onchain signals",
      "Running inference",
      "Preparing transaction intent",
      "Finalizing reward",
    ];

    for (let i = 0; i < ticks.length; i++) {
      setStep(i + 1);
      // eslint-disable-next-line no-await-in-loop
      await new Promise((r) => setTimeout(r, 550));
      addActivity({
        type: "system",
        title: ticks[i],
        detail: `${task.name} • step ${i + 1}/${ticks.length}`,
        address: addr,
        txHash: tx,
      });
    }

    setLastReward(task.reward);
    addActivity({
      type: "agent_run",
      title: "Task completed",
      detail: `Reward earned: ${task.reward} (demo)`,
      address: addr,
      txHash: tx,
    });

    setRunning(false);
  };

  if (!task) {
    return (
      <div className="grid gap-4">
        <Card>
          <Title>Agent Builder</Title>
          <Subtle className="mt-2">No tasks found. Add tasks in DEMO_AGENT_TASKS.</Subtle>
        </Card>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <Card>
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Title>Agent Builder</Title>
              <Badge>{isConnected ? `Wallet ${shortAddr(address)}` : "No wallet — demo mode"}</Badge>
            </div>
            <Subtle className="mt-1">
              Create an agent, choose a task, run it, and watch the activity feed update.
            </Subtle>
          </div>
          <div className="flex items-center gap-2">
            <Badge>Rewards in ETH (Base)</Badge>
            <Badge>Interactive demo</Badge>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <div className="flex items-center gap-2">
            <Bot className="text-baseblue-700" size={18} />
            <Title>Create Agent</Title>
          </div>
          <Subtle className="mt-1">Give it a name and personality — looks and feels real.</Subtle>

          <div className="mt-4 grid gap-3">
            <div>
              <div className="text-xs font-bold text-slate-700 mb-1">Agent name</div>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Mushee Agent" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-700 mb-1">Personality</div>
              <Select value={personality} onChange={(e) => setPersonality(e.target.value)}>
                {personalities.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </Select>
            </div>

            <Button onClick={createAgent}>
              <Sparkles size={16} /> Create Agent
            </Button>

            {agent && (
              <div className="mt-2 glass rounded-2xl p-4">
                <div className="text-sm font-extrabold">{agent.name}</div>
                <div className="text-sm text-slate-600">{agent.personality}</div>
                <div className="mt-2 flex items-center gap-2">
                  <Badge>Ready</Badge>
                  <Badge>Base</Badge>
                </div>
              </div>
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2">
            <Zap className="text-baseblue-700" size={18} />
            <Title>Run Task</Title>
          </div>
          <Subtle className="mt-1">Choose a task and watch it “execute” like an actual product.</Subtle>

          <div className="mt-4 grid gap-3">
            <div>
              <div className="text-xs font-bold text-slate-700 mb-1">Task</div>
              <Select value={taskId} onChange={(e) => setTaskId(e.target.value)}>
                {DEMO_AGENT_TASKS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} • {t.reward}
                  </option>
                ))}
              </Select>
              <div className="mt-2 text-sm text-slate-600">{task.desc}</div>
            </div>

            <Button onClick={run} disabled={!agent || running}>
              <Play size={16} /> {running ? "Running…" : "Run task"}
            </Button>

            <div className="glass rounded-2xl p-4">
              <div className="text-xs font-bold text-slate-700">Live execution</div>
              <div className="mt-2 space-y-2">
                {["Queued", "Signals", "Inference", "Intent", "Reward"].map((label, i) => {
                  const done = step >= i + 1;
                  return (
                    <div key={label} className="flex items-center justify-between">
                      <div className="text-sm font-semibold text-slate-800">{label}</div>
                      <Badge className={done ? "border-baseblue-400" : "opacity-60"}>
                        {done ? "OK" : "…"}
                      </Badge>
                    </div>
                  );
                })}
              </div>

              {lastReward && (
                <div className="mt-4 rounded-xl bg-baseblue-600/10 border border-baseblue-200 p-3">
                  <div className="text-sm font-extrabold text-slate-900">Reward earned</div>
                  <div className="text-sm text-slate-700">{lastReward} paid in ETH on Base (demo)</div>
                </div>
              )}
            </div>

            {!agent && <div className="text-sm text-slate-600">Create an agent first — then run tasks.</div>}
          </div>
        </Card>
      </div>
    </div>
  );
}
