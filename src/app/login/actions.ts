"use server";

import { redirect } from "next/navigation";

import { authController } from "@/controllers/auth.controller";
import type { LoginFormState } from "@/interfaces/auth";

export async function loginAction(
  _previousState: LoginFormState,
  formData: FormData,
): Promise<LoginFormState> {
  const result = await authController.login({ password: formData.get("password") ?? "" });

  if (result.ok) {
    redirect("/dashboard");
  }

  return result;
}
