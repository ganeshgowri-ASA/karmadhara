import type { Metadata } from "next";
import "./globals.css";
import { portalName, portalSubtitle, companyName } from "@/config/portal-config";

export const metadata: Metadata = {
  title: `${portalName} ${portalSubtitle}`,
  description: `${portalName} SAP NetWeaver Portal - ${companyName}`,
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
