import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Baby Shower",
  description: "Invitacion a baby shower",
};

export default function RootLayout({children,}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="es">
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
