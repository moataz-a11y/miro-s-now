import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Miro License Portal",
  description: "Request and manage Miro license approvals",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
