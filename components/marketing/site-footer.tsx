import Image from "next/image";
import Link from "next/link";

import { footerNav, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="footer-purple mt-0">
      <div className="container-page py-[50px]" data-aos="fade-up">
        <div className="grid gap-10 lg:grid-cols-[440px_1fr] lg:gap-0">
          <div>
            <Image
              src="/brand/logo-white.png"
              alt={siteConfig.name}
              width={1012}
              height={246}
              className="h-10 w-auto"
              sizes="165px"
            />
            <p className="mt-5 mb-[30px] max-w-[416px] text-[16px] leading-[24px] text-white/80">
              The modern LMS platform for schools, universities, and training centers.
              Launch your branded learning experience in minutes.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:gap-0">
            {footerNav.map((column) => (
              <div key={column.title}>
                <h6 className="after:bg-brand-pink relative text-[16px] leading-[20.8px] font-semibold text-white after:absolute after:-bottom-3 after:left-0 after:h-[2px] after:w-9">
                  {column.title}
                </h6>
                <ul className="mt-6 space-y-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[15px] leading-[22.5px] text-white/80 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h6 className="after:bg-brand-pink relative text-[16px] leading-[20.8px] font-semibold text-white after:absolute after:-bottom-3 after:left-0 after:h-[2px] after:w-9">
                Contact
              </h6>
              <ul className="mt-6 space-y-3.5 text-[15px] text-white/80">
                <li>
                  <span className="block text-[12px] text-white/70">Email</span>
                  <a href={`mailto:${siteConfig.contact.email}`}>
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li>
                  <span className="block text-[12px] text-white/70">Phone</span>
                  <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phone}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-[25px] text-[14px] leading-[21px] text-white/80 sm:flex-row">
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
