import type { FieldErrors } from "@/interfaces/common";

export type LoginResult =
  | { ok: true }
  | { ok: false; type: "validation"; fieldErrors: FieldErrors }
  | { ok: false; type: "invalid_credentials" }
  | { ok: false; type: "not_configured" };

export type LoginFormState = LoginResult | null;

export type LoginAction = (state: LoginFormState, formData: FormData) => Promise<LoginFormState>;
