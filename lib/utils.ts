export function formatCurrency(amount: string, currency: string): string {
  const symbols: Record<string, string> = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    CAD: "CA$",
    AUD: "A$",
    JPY: "¥",
  };
  const symbol = symbols[currency] || currency + " ";
  return `${symbol}${amount}`;
}

export const CURRENCIES = [
  { code: "USD", label: "USD — US Dollar ($)" },
  { code: "EUR", label: "EUR — Euro (€)" },
  { code: "GBP", label: "GBP — British Pound (£)" },
  { code: "CAD", label: "CAD — Canadian Dollar (CA$)" },
  { code: "AUD", label: "AUD — Australian Dollar (A$)" },
];

export const AVAILABILITY_OPTIONS = [
  { value: "Available", label: "✅ Available", color: "text-green-400", bg: "bg-green-950 border-green-800" },
  { value: "Limited", label: "🟡 Limited Availability", color: "text-yellow-400", bg: "bg-yellow-950 border-yellow-800" },
  { value: "Booked", label: "🔴 Fully Booked", color: "text-red-400", bg: "bg-red-950 border-red-800" },
];

export const AVATAR_COLORS = [
  "#6366f1", "#8b5cf6", "#ec4899", "#ef4444",
  "#f97316", "#eab308", "#22c55e", "#14b8a6",
  "#3b82f6", "#06b6d4",
];

export const UNIT_OPTIONS = [
  "per hour", "per day", "per week", "per month", "per project", "per word",
  "per page", "per design", "per video", "flat rate", "starting at", "on request",
];
