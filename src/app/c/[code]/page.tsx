import { notFound, redirect } from "next/navigation";

import { Notice } from "@/components/notice";
import { cardController } from "@/controllers/card.controller";

export default async function CardRedirectPage(props: PageProps<"/c/[code]">) {
  const { code } = await props.params;
  const result = await cardController.resolveRedirect(code);

  if (result.kind === "not_found") {
    notFound();
  }

  if (result.kind === "disabled") {
    return (
      <Notice eyebrow="Turned off" title="This card is no longer in use">
        The business has switched this card off. Nothing to see here.
      </Notice>
    );
  }

  // No destination yet: send the visitor to the activation form with the code
  // already filled in, instead of showing a dead end.
  if (result.kind === "needs_activation") {
    redirect(`/activate?code=${encodeURIComponent(code)}`);
  }

  redirect(result.reviewUrl);
}
