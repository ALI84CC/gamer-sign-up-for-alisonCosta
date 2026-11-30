// src/features/sign-up/hooks/useSignUpForm.ts
import type { ChangeEvent, FocusEvent, FormEvent } from "react";
import { useState } from "react";
import { calculateStrength } from "../utils/calculateStrength";

export interface FormValues {
  callsign: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

export interface FormTouched {
  callsign: boolean;
  email: boolean;
  password: boolean;
  confirmPassword: boolean;
}

export function useSignUpForm() {
  const [values, setValues] = useState<FormValues>({
    callsign: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const [touched, setTouched] = useState<FormTouched>({
    callsign: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const passwordStrength = calculateStrength(values.password);

  const validateField = (
    name: keyof FormValues,
    currentValues: FormValues,
  ): string => {
    switch (name) {
      case "callsign": {
        const trimmed = currentValues.callsign.trim();
        if (!trimmed) return "Callsign is required";
        if (trimmed.length < 3) return "Callsign must be at least 3 characters";
        if (trimmed.length > 20)
          return "Callsign must be 20 characters or less";

        const validPattern = /^[A-Za-z0-9_-]+$/;
        if (!validPattern.test(trimmed)) {
          return "Only letters, numbers, underscores, and hyphens allowed";
        }
        return "";
      }
      case "email": {
        if (!currentValues.email) return "Email is required";
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(currentValues.email)) {
          return "Please enter a valid email address";
        }
        return "";
      }
      case "password": {
        if (!currentValues.password) return "Password is required";
        if (currentValues.password.length < 8) {
          return "Password must be at least 8 characters";
        }
        return "";
      }
      case "confirmPassword": {
        if (!currentValues.confirmPassword)
          return "Please confirm your password";
        if (currentValues.confirmPassword !== currentValues.password) {
          return "Passwords do not match";
        }
        return "";
      }
      case "terms": {
        if (!currentValues.terms)
          return "You must accept the terms and conditions";
        return "";
      }
      default:
        return "";
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const fieldName = name as keyof FormValues;
    const fieldValue = type === "checkbox" ? checked : value;

    const updatedValues = {
      ...values,
      [fieldName]: fieldValue,
    };

    setValues(updatedValues);

    // Regra do Briefing: Erro de terms limpa assim que o checkbox muda
    if (fieldName === "terms") {
      setErrors((prev) => {
        const next = { ...prev };
        if (fieldValue) delete next.terms;
        return next;
      });
      return;
    }

    // Revalida apenas se o campo já foi tocado (onBlur ou após um submit)
    if (touched[fieldName as keyof FormTouched]) {
      const fieldError = validateField(fieldName, updatedValues);

      setErrors((prev) => {
        const next = { ...prev };
        if (fieldError) {
          next[fieldName] = fieldError;
        } else {
          delete next[fieldName];
        }

        return next;
      });
    }

    // Regra do Briefing: Digitar no password revalida o confirmPassword se ele já foi tocado
    if (fieldName === "password" && touched.confirmPassword) {
      const confirmError = validateField("confirmPassword", updatedValues);
      setErrors((prev) => {
        const next = { ...prev };
        if (confirmError) next.confirmPassword = confirmError;
        else delete next.confirmPassword;
        return next;
      });
    }
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    const fieldName = e.target.name as keyof FormTouched;

    // Regra do Briefing: Sair de um campo nunca preenchido não mostra erro
    if (!values[fieldName]) return;

    setTouched((prev) => ({ ...prev, [fieldName]: true }));

    const fieldError = validateField(fieldName, values);
    setErrors((prev) => {
      if (fieldError) return { ...prev, [fieldName]: fieldError };
      const next = { ...prev };
      delete next[fieldName];
      return next;
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const allFields: (keyof FormValues)[] = [
      "callsign",
      "email",
      "password",
      "confirmPassword",
      "terms",
    ];
    const validationErrors: Record<string, string> = {};

    allFields.forEach((field) => {
      const error = validateField(field, values);
      if (error) {
        validationErrors[field] = error;
      }
    });

    const errorKeys = Object.keys(validationErrors);

    if (errorKeys.length > 0) {
      setErrors(validationErrors);
      setTouched({
        callsign: true,
        email: true,
        password: true,
        confirmPassword: true,
      });

      const count = errorKeys.length;
      setStatusMessage(
        `${count} ${count === 1 ? "field needs" : "fields need"} attention.`,
      );

      // Regra do Briefing: Move o foco para o primeiro campo inválido
      const firstInvalidField = document.getElementsByName(errorKeys[0])[0];
      firstInvalidField?.focus();

      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setStatusMessage("Transmitting registration data...");

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setStatusMessage("Operator provisioned. Your account is ready.");
    }, 2000);
  };

  const resetForm = () => {
    setValues({
      callsign: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    });
    setTouched({
      callsign: false,
      email: false,
      password: false,
      confirmPassword: false,
    });
    setErrors({});
    setIsSuccess(false);
    setStatusMessage("");
  };

  return {
    values,
    touched,
    errors,
    passwordStrength,
    isSubmitting,
    isSuccess,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    statusMessage,
  };
}
