// src/features/sign-up/components/OperatorStatus.tsx
interface OperatorStatusProps {
  callsign: string;
  isSuccess?: boolean; // Movido para fora de validations
  validations: {
    callsign: boolean;
    email: boolean;
    password: boolean;
    confirmation: boolean;
    terms: boolean;
  };
}
export function OperatorStatus({
  callsign,
  validations,
  isSuccess = false,
}: OperatorStatusProps) {
  const totalValidos = Object.values(validations).filter(Boolean).length;

  const statusItems = [
    {
      label: "CALLSIGN",
      isValid: validations.callsign,
      pendingText: "PENDING",
    },
    { label: "EMAIL", isValid: validations.email, pendingText: "PENDING" },
    {
      label: "PASSWORD",
      isValid: validations.password,
      pendingText: "PENDING",
    },
    {
      label: "CONFIRMATION",
      isValid: validations.confirmation,
      pendingText: "PENDING",
    },
    { label: "TERMS", isValid: validations.terms, pendingText: "REQUIRED" },
  ];

  const statusBadge = isSuccess ? "LOCKED" : `${totalValidos}/5 READY`;

  return (
    <div className="md:col-span-5 space-y-6 md:space-y-12 md:pr-4 text-left font-mono">
      {/* 1. Barra Superior: Logo + Contador (No mobile o contador fica aqui) */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 border border-nexus-accent flex items-center justify-center p-0.5 rounded-full">
            <div className="w-2 h-2 bg-nexus-accent rounded-full animate-pulse" />
          </div>
          <span className="text-sm font-bold tracking-widest uppercase text-slate-100">
            NEONCORE
          </span>
        </div>

        {/* Visível APENAS no Mobile (md:hidden) */}
        <span className="text-xs text-nexus-accent font-bold md:hidden">
          {statusBadge}
        </span>
      </div>

      {/* 2. Título Principal e Subtítulo */}
      <div className="space-y-2 md:space-y-3">
        <h1 className="text-3xl md:text-5xl font-black tracking-tighter uppercase text-slate-100 leading-none">
          // JOIN THE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-nexus-muted">
            NEXUS
          </span>
        </h1>
        <p className="text-[11px] text-nexus-muted uppercase tracking-wider">
          INITIALIZE YOUR NEONCORE IDENTITY.
        </p>
      </div>

      {/* 3. Bloco Operator ID (Linha única no mobile, bloco completo no desktop) */}
      <div className="border-t border-nexus-border pt-4 md:pt-6 space-y-4">
        <div className="flex justify-between items-center md:items-end">
          <div className="flex items-center justify-between w-full md:block">
            <span className="text-[10px] text-nexus-muted uppercase md:block">
              OPERATOR ID
            </span>
            <span className="text-sm md:text-xl font-bold tracking-wide uppercase text-slate-100">
              {callsign.trim() || "UNASSIGNED"}
            </span>
          </div>

          {/* Visível APENAS no Desktop (hidden md:inline) */}
          <span className="hidden md:inline text-xs text-nexus-accent font-bold whitespace-nowrap">
            {statusBadge}
          </span>
        </div>

        {/* 4. Lista de 5 itens: Oculta no mobile (hidden), visível no desktop (md:block) */}
        <div className="hidden md:block space-y-1.5 text-xs text-nexus-muted uppercase">
          {statusItems.map((item) => (
            <div
              key={item.label}
              className="flex justify-between border-b border-nexus-border/30 py-1"
            >
              <span>{item.label}</span>
              <span
                className={
                  isSuccess
                    ? "text-nexus-strong"
                    : item.isValid
                      ? "text-nexus-strong"
                      : "text-nexus-muted"
                }
              >
                {item.isValid ? "OK" : item.pendingText}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
