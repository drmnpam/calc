import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MarginGuard — Калькулятор упущенной прибыли",
  description: "Посчитайте за 30 секунд, сколько теряете на скидках и сравните с рекламой.",
  openGraph: {
    title: "MarginGuard — Калькулятор упущенной прибыли",
    description: "Скидка 20% при марже 40% требует роста продаж на 100%. Проверьте свои цифры.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@400;500;700&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
