import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ACD — Accurate Code & Design",
  description: "Accurate code. Thoughtful design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#070b14] text-white antialiased">{children}</body>
    </html>
  );
}
