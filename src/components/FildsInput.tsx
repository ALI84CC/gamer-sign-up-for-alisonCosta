// src/components/FildsInput.tsx
import type { ComponentPropsWithoutRef } from "react";

interface FildsInputProps extends ComponentPropsWithoutRef<"input"> {
  name: string;
  label: string;
  error?: string;
  helperText?: string;
  sucesso?: boolean;
}

export function FildsInput({
  name,
  label,
  error,
  helperText,
  sucesso,
  disabled = false,
  type = "text",
  ...props
}: FildsInputProps) {
  return (
    <div className="flex flex-col space-y-1.5 w-full font-mono text-left">
      <label
        htmlFor={name}
        className="text-[10px] font-bold uppercase tracking-widest text-nexus-muted flex items-center gap-1"
      >
        <span>&gt;</span> {label}
      </label>

      <div className="relative">
        <input
          id={name}
          name={name}
          type={type}
          disabled={disabled}
          aria-invalid={!!error}
          className={`w-full bg-black px-4 py-2.5 rounded-none text-sm text-slate-100 placeholder:text-nexus-muted border outline-none transition-colors
            ${
              error
                ? "border-nexus-weak bg-nexus-weak/5"
                : sucesso
                  ? "border-nexus-strong focus:border-nexus-strong"
                  : "border-nexus-border hover:border-slate-300 focus:border-nexus-accent"
            }`}
          {...props}
        />

        {/* Ícone Indicador Lateral de Sucesso */}
        {sucesso && !error && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-nexus-strong text-xs">
            ✓
          </span>
        )}
      </div>

      {/* Dica auxiliar (ex: Callsign) */}
      {helperText && !error && (
        <span className="text-[11px] text-nexus-muted">{helperText}</span>
      )}

      {/* Mensagem de Erro */}
      {error && (
        <span
          role="alert"
          className="text-[11px] text-nexus-weak flex items-center gap-1 tracking-wide mt-1"
        >
          ⚠ {error}
        </span>
      )}
    </div>
  );
}
