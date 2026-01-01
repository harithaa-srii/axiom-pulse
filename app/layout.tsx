import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Axiom Pulse",
  description: "Token discovery table",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        {children}
      </body>
    </html>
  );
}
