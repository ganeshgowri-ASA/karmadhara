import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KarmaDhara Enterprise Portal",
  description: "KarmaDhara SAP NetWeaver Portal - Reliance Industries",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
