const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

/** Formats whole rupiah, e.g. `150000` → `Rp 150.000`. */
export function formatRupiah(amount: number): string {
  return rupiah.format(amount);
}
