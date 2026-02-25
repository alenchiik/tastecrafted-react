import React from "react";

export function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-5">{children}</div>;
}

export function Button({
  children,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={
        "inline-flex items-center justify-center rounded-xl bg-ochre-500 px-4 py-2 font-semibold text-black " +
        "shadow-sm hover:bg-ochre-600 active:scale-[0.99] disabled:opacity-60 disabled:hover:bg-ochre-500 " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}

export function Input({
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={
        "w-full rounded-xl border border-zinc-200 bg-white px-4 py-2 " +
        "outline-none focus:border-ochre-500 focus:ring-2 focus:ring-ochre-500/20 " +
        className
      }
      {...props}
    />
  );
}

export function Select({
  className = "",
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={
        "w-full rounded-xl border border-zinc-200 bg-white px-4 py-2 " +
        "outline-none focus:border-ochre-500 focus:ring-2 focus:ring-ochre-500/20 " +
        className
      }
      {...props}
    />
  );
}

export function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-zinc-100 bg-white shadow-card">
      {children}
    </div>
  );
}