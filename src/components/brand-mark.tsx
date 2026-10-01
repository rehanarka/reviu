import Link from "next/link";

export function BrandMark({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex items-baseline gap-1.5 font-display text-lg text-ink">
      Reviu
      <span aria-hidden className="inline-block size-2 translate-y-[-1px] rounded-full bg-secondary" />
    </Link>
  );
}
