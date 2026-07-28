import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { SettingsProvider } from "@/lib/settings-context";
import PixelScripts from "@/components/PixelScripts";

export const metadata: Metadata = {
  title: "Dar Al Halwa - حلويات مغربية أصيلة",
  description: "متجر الحلويات المغربية الأصيلة - اكتشف أجود الحلويات التقليدية المغربية",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-slate-50 text-slate-900 antialiased">
        <SettingsProvider>
          <CartProvider>
            <PixelScripts />
            {children}
          </CartProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
