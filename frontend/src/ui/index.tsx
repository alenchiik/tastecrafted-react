import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={["mx-auto w-full max-w-6xl px-4", className ?? ""].join(" ")}>
      {children}
    </div>
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed";
  const primary = "bg-amber-500 text-white hover:opacity-90";
  const secondary = "border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50";

  const styles = variant === "primary" ? primary : secondary;

  return <button className={[base, styles, className ?? ""].join(" ")} {...props} />;
}

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  const base =
    "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100";
  return <input className={[base, className ?? ""].join(" ")} {...props} />;
}