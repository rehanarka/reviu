import { notFound, redirect } from "next/navigation";

import { cardController } from "@/controllers/card.controller";

export default async function CardRedirectPage(props: PageProps<"/c/[code]">) {
  const { code } = await props.params;
  const result = await cardController.resolveRedirect(code);

  if (result.kind === "not_found") {
    notFound();
  }

  // No destination yet: send the visitor to the activation form with the code
  // already filled in, instead of showing a dead end.
  if (result.kind === "needs_activation") {
    redirect(`/activate?code=${encodeURIComponent(code)}`);
  }

  redirect(result.reviewUrl);
}
