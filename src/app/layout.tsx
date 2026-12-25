import type { Metadata } from "next";
import Script from "next/script";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { AuthProvider } from "@/components/auth/AuthProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CrimsonCare | One Drop. One Hope. One Life.",
    template: "%s | CrimsonCare",
  },
  description:
    "Find blood donation support and connect willing donors with local community requests.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      data-scroll-behavior="smooth"
      data-theme="light"
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <Script id="theme-preference" strategy="beforeInteractive">
          {`try{var stored=localStorage.getItem("crimsoncare-theme");var preferred=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=stored==="dark"||stored==="light"?stored:preferred}catch{document.documentElement.dataset.theme="light"}`}
        </Script>
      </head>
      <body>
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
