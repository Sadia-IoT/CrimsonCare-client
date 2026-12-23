import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CrimsonCare",
  description: "Connect blood donors with people who need life-saving donations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
