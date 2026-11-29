// src/components/Button.tsx
import type { ComponentPropsWithoutRef, ReactNode } from "react";

export interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  texto?: string;
  variant?: "primary" | "secondary";
  children?: ReactNode;
}

export function Button({
  texto,
  variant = "primary",
  children,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const baseStyles =
    "w-full font-bold uppercase tracking-wider text-sm py-3.5 px-6 rounded-none transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const variantStyles =
    variant === "primary"
      ? "bg-[#c0ff2d] text-black hover:brightness-110 shadow-[0_0_15px_rgba(192,255,45,0.3)]"
      : "bg-slate-800 text-slate-200 hover:bg-slate-700";

  return (
    <button
      type={type}
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {children || texto}
    </button>
  );
}
