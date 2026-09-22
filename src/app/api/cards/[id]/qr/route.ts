import { type NextRequest, NextResponse } from "next/server";
import QRCode from "qrcode";

import { cardController } from "@/controllers/card.controller";
import { getAdminSession } from "@/lib/auth";

export async function GET(request: NextRequest, ctx: RouteContext<"/api/cards/[id]/qr">) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await ctx.params;
  const card = await cardController.getCardDetail(id);

  if (!card) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const baseUrl = (process.env.NEXT_PUBLIC_APP_URL ?? request.nextUrl.origin).replace(/\/$/, "");
  const target = `${baseUrl}/c/${card.code}`;

  const png = await QRCode.toBuffer(target, {
    type: "png",
    width: 1024,
    margin: 2,
    errorCorrectionLevel: "M",
  });

  return new NextResponse(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "no-store",
    },
  });
}
