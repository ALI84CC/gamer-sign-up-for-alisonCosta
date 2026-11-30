// src/App.tsx
import { useEffect, useRef } from "react";

import { Button } from "./components/Button";
import { Checkbox } from "./components/Checkbox";
import { FildsInput } from "./components/FildsInput";
import { OperatorStatus } from "./features/sign-up/components/OperatorStatus";
import { PasswordMeter } from "./features/sign-up/components/PasswordMeter";
import { useSignUpForm } from "./features/sign-up/hooks/useSignUpForm";

function App() {
  const {
    errors,
    touched,
    values,
    isSuccess,
    handleSubmit,
    statusMessage,
    resetForm,
    isSubmitting,
    handleChange,
    handleBlur,
    passwordStrength,
  } = useSignUpForm();

  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (isSuccess) {
      successHeadingRef.current?.focus();
    }
  }, [isSuccess]);

  const validations = {
    callsign: /^[a-zA-Z0-9_-]{3,20}$/.test(values.callsign.trim()),
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email),
    password: values.password.length >= 8,
    confirmation:
      values.password.length >= 8 && values.password === values.confirmPassword,
    terms: values.terms,
  };

  return (
    <main className="min-h-screen bg-nexus-bg text-slate-200 font-mono flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* COLUNA ESQUERDA: Status do Operador */}
        <OperatorStatus
          validations={validations}
          callsign={values.callsign}
          isSuccess={isSuccess}
        />

        {/* COLUNA DIREITA: Painel Principal */}
        <div className="md:col-span-7 bg-nexus-card border border-nexus-border p-6 md:p-10 relative">
          {/* Cantos decorativos */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-nexus-accent -mt-[1px] -ml-[1px]" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-nexus-accent -mb-[1px] -mr-[1px]" />

          {/* Região acessível para leitores de tela */}
          <div aria-live="polite" className="sr-only">
            {statusMessage}
          </div>

          {isSuccess ? (
            /* TELA DE SUCESSO */
            <div className="py-12 flex flex-col items-center text-center space-y-6">
              <div className="w-16 h-16 flex items-center justify-center text-[#c0ff2d]">
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  className="w-14 h-14 stroke-current"
                  strokeWidth="2.5"
                >
                  <polygon points="32 4 56 18 56 46 32 60 8 46 8 18" />
                  <polyline points="22 33 29 40 43 25" />
                </svg>
              </div>

              <div className="space-y-2">
                <h2
                  ref={successHeadingRef}
                  tabIndex={-1}
                  className="text-xl md:text-2xl font-black text-white tracking-wider uppercase outline-none"
                >
                  // HANDSHAKE COMPLETE
                </h2>
                <p className="text-xs md:text-sm text-nexus-muted">
                  Operator{" "}
                  <span className="text-[#c0ff2d] font-bold">
                    {values.callsign}
                  </span>{" "}
                  provisioned. Your account is ready.
                </p>
              </div>

              <div className="pt-2">
                <Button type="button" onClick={resetForm}>
                  CONTINUE TO LOG IN
                </Button>
              </div>
            </div>
          ) : (
            /* TELA DE CADASTRO */
            <div className="space-y-6">
              {/* Cabeçalho do formulário */}
              <div className="flex justify-between items-center border-b border-nexus-border pb-4 text-xs uppercase tracking-wider">
                <span className="text-white font-bold">NEW OPERATOR</span>
                <span className="text-nexus-muted">ALL FIELDS REQUIRED</span>
              </div>

              {/* Formulário único */}
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <FildsInput
                  label="CALLSIGN"
                  name="callsign"
                  type="text"
                  placeholder="e.g. Vortex_07"
                  autoComplete="username"
                  helperText="3-20 characters: letters, numbers, _ or -"
                  value={values.callsign}
                  error={touched.callsign ? errors.callsign : undefined}
                  disabled={isSubmitting}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />

                <FildsInput
                  label="EMAIL"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  error={touched.email ? errors.email : undefined}
                  disabled={isSubmitting}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />

                <div className="space-y-2">
                  <FildsInput
                    label="PASSWORD"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="••••••••"
                    value={values.password}
                    error={touched.password ? errors.password : undefined}
                    disabled={isSubmitting}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <PasswordMeter
                    strength={passwordStrength}
                    password={values.password}
                  />
                </div>

                <FildsInput
                  label="CONFIRM PASSWORD"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="••••••••"
                  value={values.confirmPassword}
                  error={
                    touched.confirmPassword ? errors.confirmPassword : undefined
                  }
                  disabled={isSubmitting}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />

                <Checkbox
                  name="terms"
                  label="I agree to the Nexus Terms of Service and Privacy Policy"
                  checked={values.terms}
                  error={errors.terms}
                  disabled={isSubmitting}
                  onChange={handleChange}
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className={
                    isSubmitting
                      ? "!bg-transparent border border-nexus-accent !text-nexus-accent animate-pulse"
                      : ""
                  }
                >
                  {isSubmitting ? "TRANSMITTING..." : "INITIALIZE ACCOUNT"}
                </Button>
              </form>

              {/* Rodapé do painel */}
              <p className="text-center text-xs text-slate-400 pt-2">
                Already an operator?{" "}
                <a
                  href="#login"
                  className="text-nexus-accent font-bold underline hover:brightness-110"
                >
                  Log in
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default App;
