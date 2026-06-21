// Pulni formatlash: 49000 -> "49 000 so'm"
export function formatMoney(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

// Sanani formatlash: "2026-06-21T14:30:00Z" -> "21.06.2026, 14:30"
export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("uz-UZ", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
