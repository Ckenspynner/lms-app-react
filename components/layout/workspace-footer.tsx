import Image from "next/image";
import Link from "next/link";

export function WorkspaceFooter({
  variant = "planner",
}: {
  variant?: "planner" | "portfolio";
}) {
  const isPlanner = variant === "planner";

  return (
    <footer className="bg-[#f8f9fa]">
      <div className="container-page grid gap-10 py-[50px] lg:grid-cols-[1.1fr_1.9fr]">
        <div>
          <Image
            src="/brand/logo.png"
            alt="TvetSchooLms"
            width={1000}
            height={249}
            className="h-[50px] w-auto"
            sizes="201px"
          />
          <p className="mt-4 max-w-[416px] text-[15px] leading-[24px] text-[#6b7280]">
            Platform designed to help organizations, educators, and learners manage,
            deliver, and track learning and training activities.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <h6 className="text-brand-ink text-[18px] font-bold">Quick Links</h6>
            <ul className="mt-4 space-y-3 text-[15px] text-[#6b7280]">
              <li>
                <Link href="/" className="hover:text-brand-pink">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/try-planner" className="hover:text-brand-pink">
                  Plan Generator
                </Link>
              </li>
              <li>
                <Link
                  href={isPlanner ? "/planner/myplans" : "/portfolio"}
                  className="hover:text-brand-pink"
                >
                  {isPlanner ? "My Plans" : "ePortfolios"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h6 className="text-brand-ink text-[18px] font-bold">Account</h6>
            <ul className="mt-4 space-y-3 text-[15px] text-[#6b7280]">
              <li>
                <Link
                  href={isPlanner ? "/planner/myplans" : "/portfolio"}
                  className="hover:text-brand-pink"
                >
                  {isPlanner ? "My Plans" : "My Portfolio"}
                </Link>
              </li>
              <li>
                <a
                  href={
                    isPlanner
                      ? "https://tvetschoolms.co.ke/try-planner/logout/"
                      : "https://tvetschoolms.co.ke/portfolio/logout/"
                  }
                  className="hover:text-brand-pink"
                >
                  Logout
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h6 className="text-brand-ink text-[18px] font-bold">Contact</h6>
            <ul className="mt-4 space-y-3 text-[15px] text-[#6b7280]">
              <li>info@tvetschoolms.co.ke</li>
              <li>+254702407935</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-brand-purple">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-[14px] text-white/80 sm:flex-row">
          <p>Copyright © {new Date().getFullYear()} TvetSchooLms. All rights reserved.</p>
          <div className="flex gap-4">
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
