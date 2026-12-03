import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SiteFooter } from "@/components/marketing/site-footer";

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <ScrollReveal />
    </div>
  );
}
