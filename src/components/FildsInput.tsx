// src/components/FildsInput.tsx
import { useState, type ComponentPropsWithoutRef } from "react";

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
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = type === "password";
  const inputType = isPasswordField
    ? showPassword
      ? "text"
      : "password"
    : type;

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
          type={inputType}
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

        {/* Botão de Mostrar/Ocultar Senha */}
        {isPasswordField && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center text-nexus-muted hover:text-slate-100 text-xs cursor-pointer"
          >
            {showPassword ? "🙈" : "👁"}
          </button>
        )}

        {/* Ícone de Sucesso (apenas se não for campo de senha) */}
        {!isPasswordField && sucesso && !error && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-nexus-strong text-xs">
            ✓
          </span>
        )}
      </div>

      {helperText && !error && (
        <span className="text-[11px] text-nexus-muted">{helperText}</span>
      )}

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
