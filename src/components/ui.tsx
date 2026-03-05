import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("glass rounded-2xl p-5", className)}>{children}</div>;
}

export function Title({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("text-lg font-semibold tracking-tight", className)}>
      {children}
    </div>
  );
}

export function Subtle({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("text-sm text-slate-600", className)}>{children}</div>
  );
}

export function Button({
  className,
  variant = "primary",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition active:translate-y-[1px] disabled:opacity-50 disabled:cursor-not-allowed";
  const styles =
    variant === "primary"
      ? "bg-baseblue-600 text-white hover:bg-baseblue-700 shadow-soft"
      : variant === "secondary"
        ? "bg-white/70 border border-baseblue-200 text-slate-900 hover:bg-white"
        : "bg-transparent text-slate-800 hover:bg-white/50";

  return <button className={cn(base, styles, className)} {...props} />;
}

export function Badge({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-baseblue-200 bg-white/70 px-2.5 py-1 text-xs font-semibold text-slate-800",
        className
      )}
    >
      {children}
    </span>
  );
}

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-xl border border-baseblue-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-baseblue-300",
        className
      )}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  children: React.ReactNode;
}) {
  return (
    <select
      className={cn(
        "w-full rounded-xl border border-baseblue-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-baseblue-300",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
