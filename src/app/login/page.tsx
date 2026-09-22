import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { BrandMark } from "@/components/brand-mark";
import { LoginForm } from "@/components/login-form";
import { getAdminSession } from "@/lib/auth";

import { loginAction } from "./actions";

export const metadata: Metadata = {
  title: "Admin sign in — Reviu",
};

export default async function LoginPage() {
  if (await getAdminSession()) {
    redirect("/dashboard");
  }

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="reviu-rise w-full max-w-sm">
        <BrandMark />
        <h1 className="mt-5 font-display text-2xl text-ink">Admin sign in</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Card issuing and dashboard access. One account, no sign-up.
        </p>
        <div className="mt-6 rounded-2xl border border-line bg-paper-deep/60 p-6">
          <LoginForm action={loginAction} />
        </div>
        <Link
          href="/"
          className="mt-6 inline-block text-sm font-medium text-ink-soft transition hover:text-ink"
        >
          ← Back to the site
        </Link>
      </div>
    </main>
  );
}
