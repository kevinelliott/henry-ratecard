import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RateCard — Free Freelance Rate Cards",
  description:
    "Create a beautiful, shareable rate card in 2 minutes. Show clients your services, rates, and availability. Free forever.",
  openGraph: {
    title: "RateCard — Free Freelance Rate Cards",
    description: "Create a beautiful, shareable rate card in 2 minutes.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif" }}>{children}</body>
    </html>
  );
}
