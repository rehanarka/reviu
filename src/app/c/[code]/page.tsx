import { notFound, redirect } from "next/navigation";

import { Notice } from "@/components/notice";
import { cardController } from "@/controllers/card.controller";

export default async function CardRedirectPage(props: PageProps<"/c/[code]">) {
  const { code } = await props.params;
  const result = await cardController.resolveRedirect(code);

  if (result.kind === "not_found") {
    notFound();
  }

  if (result.kind === "inactive") {
    return (
      <Notice eyebrow="Not set up" title="This card isn't active yet">
        Ask the business that gave you this card to finish setting it up.
      </Notice>
    );
  }

  if (result.kind === "disabled") {
    return (
      <Notice eyebrow="Turned off" title="This card is no longer in use">
        The business has switched this card off. Nothing to see here.
      </Notice>
    );
  }

  redirect(result.reviewUrl);
}
