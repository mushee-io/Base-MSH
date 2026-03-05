"use client";

import * as React from "react";
import { fakeAddress, fakeTxHash, fmtTime } from "@/lib/utils";

export type ActivityType =
  | "wallet_connect"
  | "wallet_disconnect"
  | "agent_run"
  | "faucet"
  | "system";

export type ActivityItem = {
  id: string;
  t: string; // time label
  type: ActivityType;
  title: string;
  detail?: string;
  txHash?: string;
  address?: string;
};

export type DemoState = {
  addresses: string[];
  txs: string[];
  activity: ActivityItem[];
};

type DemoContextValue = DemoState & {
  addActivity: (item: Omit<ActivityItem, "id" | "t">) => void;
  seed: () => void;
  addAddress: (addr?: string) => string;
  addTx: (tx?: string) => string;
  clear: () => void;
};

const DemoContext = React.createContext<DemoContextValue | null>(null);

function makeId() {
  return `${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<DemoState>(() => {
    return {
      addresses: [],
      txs: [],
      activity: [],
    };
  });

  const addActivity = React.useCallback(
    (item: Omit<ActivityItem, "id" | "t">) => {
      setState((s) => {
        const next: ActivityItem = {
          id: makeId(),
          t: fmtTime(new Date()),
          ...item,
        };
        return { ...s, activity: [next, ...s.activity].slice(0, 24) };
      });
    },
    []
  );

  const addAddress = React.useCallback((addr?: string) => {
    const a = addr || fakeAddress();
    setState((s) => ({ ...s, addresses: [a, ...s.addresses].slice(0, 24) }));
    return a;
  }, []);

  const addTx = React.useCallback((tx?: string) => {
    const h = tx || fakeTxHash();
    setState((s) => ({ ...s, txs: [h, ...s.txs].slice(0, 24) }));
    return h;
  }, []);

  const seed = React.useCallback(() => {
    setState((s) => {
      if (s.addresses.length || s.txs.length || s.activity.length) return s;
      const a1 = fakeAddress();
      const a2 = fakeAddress();
      const h1 = fakeTxHash();
      const h2 = fakeTxHash();
      const base: DemoState = {
        addresses: [a1, a2],
        txs: [h1, h2],
        activity: [
          {
            id: makeId(),
            t: fmtTime(new Date(Date.now() - 1000 * 60 * 18)),
            type: "system",
            title: "Mushee demo initialized",
            detail: "Loaded sample onchain-looking activity (demo data).",
            txHash: h1,
            address: a1,
          },
          {
            id: makeId(),
            t: fmtTime(new Date(Date.now() - 1000 * 60 * 9)),
            type: "system",
            title: "Agents ready",
            detail: "Create an agent and run a task to generate activity.",
            txHash: h2,
            address: a2,
          },
        ],
      };
      return base;
    });
  }, []);

  const clear = React.useCallback(() => {
    setState({ addresses: [], txs: [], activity: [] });
  }, []);

  const value: DemoContextValue = {
    ...state,
    addActivity,
    seed,
    addAddress,
    addTx,
    clear,
  };

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemoStore() {
  const ctx = React.useContext(DemoContext);
  if (!ctx) throw new Error("useDemoStore must be used within DemoStoreProvider");
  return ctx;
}
