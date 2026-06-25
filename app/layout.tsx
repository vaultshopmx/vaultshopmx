import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "VAULTSHOP — Streetwear de lujo & Joyería fina",
  description:
    "Catálogo premium de reventa: Fear of God Essentials, On Running, Van Cleef & Arpels y más. Autenticidad garantizada.",
  openGraph: {
    title: "VAULTSHOP",
    description: "Streetwear de lujo · Joyería fina · Reventa premium en México",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
