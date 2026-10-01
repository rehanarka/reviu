"use client";

import { useActionState } from "react";

import { Button } from "@/components/button";
import { TextField } from "@/components/text-field";
import type { LoginAction, LoginResult } from "@/interfaces/auth";

type LoginFailure = Extract<LoginResult, { ok: false }>;

const ERROR_MESSAGES: Record<Exclude<LoginFailure["type"], "validation">, string> = {
  invalid_credentials: "That password doesn't match.",
  not_configured:
    "Admin login isn't configured. Set ADMIN_PASSWORD and SESSION_SECRET in your environment.",
};

export function LoginForm({ action }: { action: LoginAction }) {
  const [state, formAction, isPending] = useActionState(action, null);

  const error = state && !state.ok ? state : null;
  const fieldError = error?.type === "validation" ? error.fieldErrors?.password?.[0] : undefined;
  const formError = error && error.type !== "validation" ? ERROR_MESSAGES[error.type] : null;

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <TextField
        name="password"
        type="password"
        label="Admin password"
        placeholder="••••••••"
        error={fieldError}
      />

      {formError ? (
        <p role="alert" className="rounded-xl border border-danger/40 bg-danger/10 p-3 text-sm text-danger">
          {formError}
        </p>
      ) : null}

      <Button type="submit" variant="primary" disabled={isPending}>
        {isPending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
