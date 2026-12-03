import Image from "next/image";
import Link from "next/link";

import { footerNav, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="footer-purple mt-0">
      <div className="container-page py-[60px]" data-aos="fade-up">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1.9fr]">
          <div>
            <Image
              src="/brand/logo-white.png"
              alt={siteConfig.name}
              width={1012}
              height={246}
              className="h-[37px] w-auto"
              sizes="150px"
            />
            <p className="mt-5 max-w-[320px] text-[15px] leading-[1.7] text-white/80">
              The modern LMS platform for schools, universities, and training centers.
              Launch your branded learning experience in minutes.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerNav.map((column) => (
              <div key={column.title}>
                <h6 className="text-[16px] font-bold text-white">{column.title}</h6>
                <span className="bg-brand-pink mt-3 block h-[2px] w-9" />
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[14px] text-white/80 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h6 className="text-[16px] font-bold text-white">Contact</h6>
              <span className="bg-brand-pink mt-3 block h-[2px] w-9" />
              <ul className="mt-4 space-y-3 text-[14px] text-white/80">
                <li>
                  <span className="block text-[12px] text-white/60">Email</span>
                  <a href={`mailto:${siteConfig.contact.email}`}>
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li>
                  <span className="block text-[12px] text-white/60">Phone</span>
                  <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phone}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-[14px] text-white/80 sm:flex-row">
          <p>
            Copyright © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
