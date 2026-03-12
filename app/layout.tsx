import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KarmaDhara — Enterprise Portal",
  description: "KarmaDhara Enterprise Portal & Workflow Authorization Platform",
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
