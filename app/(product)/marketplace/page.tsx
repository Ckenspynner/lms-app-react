import type { Metadata } from "next";

import { ProductHeader } from "@/components/layout/product-header";
import { MarketplaceBrowser } from "@/components/marketplace/marketplace-browser";
import { TypedMarketplaceHeading } from "@/components/marketplace/typed-heading";
import { SiteFooter } from "@/components/marketing/site-footer";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Learning Plan Marketplace",
  description:
    "Discover and clone high-quality pre-designed TVET learning plans directly into your dashboard.",
  path: "/marketplace",
});

const plannerLogin = "https://tvetschoolms.co.ke/planner/login/";
const plannerSignup = "https://tvetschoolms.co.ke/planner/signup/";

export default function MarketplacePage() {
  return (
    <>
      <ProductHeader
        transparent
        nav={[
          { label: "Home", href: "/" },
          { label: "Marketplace", href: "/marketplace", active: true },
        ]}
        actions={[
          { label: "Log In", href: plannerLogin, variant: "outline", external: true },
          { label: "Sign Up", href: plannerSignup, variant: "purple", external: true },
        ]}
      />

      <section className="min-h-[calc(100vh-40px)] bg-[linear-gradient(90deg,#FEE0DE_0%,#E4F5FD_51.39%,#DDEDFF_100%)] pt-[155px] pb-20">
        <div className="container-page">
          <TypedMarketplaceHeading />
          <p className="mt-2 text-center text-[20px] leading-[30px] text-[#677788]">
            Browse expert-curated TVET syllabi templates. Clone for free and pay only for
            downloads.
          </p>

          <MarketplaceBrowser />
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
