import { Suspense, type ReactNode } from "react";
import { Footer } from "./Footer";
import { PublicHeader } from "./PublicHeader";
import { DonationAssistant } from "@/components/chat/DonationAssistant";

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Suspense fallback={<div aria-hidden="true" className="site-header" />}>
        <PublicHeader />
      </Suspense>
      <main id="main-content">{children}</main>
      <Footer />
      <DonationAssistant />
    </>
  );
}
