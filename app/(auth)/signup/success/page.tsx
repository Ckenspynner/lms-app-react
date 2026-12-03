import { Clock3, Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { AuthSplitLayout } from "@/components/auth/auth-split-layout";

export const metadata: Metadata = {
  title: "Platform Created Successfully",
  robots: { index: false, follow: false },
};

export default async function SignupSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ org?: string; email?: string; subdomain?: string }>;
}) {
  const { org, email, subdomain } = await searchParams;
  const organization = org || "Your Platform";

  return (
    <AuthSplitLayout
      slides={[
        {
          title: (
            <>
              Your LMS
              <br />
              is <span className="text-brand-pink">Ready!</span>
            </>
          ),
          description:
            "Congratulations! Your organization has been created successfully and is ready to use.",
        },
        {
          title: (
            <>
              Start
              <br />
              <span className="text-brand-pink">Teaching</span> Today
            </>
          ),
          description:
            "Create courses, invite students, and begin your e-learning journey with TvetSchooLms.",
        },
        {
          title: (
            <>
              Your
              <br />
              <span className="text-brand-pink">Brand</span> Your Platform
            </>
          ),
          description:
            "Customize your LMS with your own logo, colors, and domain for a fully branded experience.",
        },
      ]}
    >
      <div className="mt-8 text-center">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[linear-gradient(135deg,#F59E0B_0%,#FBBF24_100%)] text-white">
          <Clock3 className="h-9 w-9" />
        </span>

        <h1 className="text-brand-ink mt-5 text-[30px] leading-tight font-bold">
          Platform Created Successfully!
        </h1>
        <p className="mt-3 text-[15px] text-[#6b7280]">
          Your platform <strong className="text-brand-ink">{organization}</strong> has
          been registered.
        </p>
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-lg border border-[#ffecb5] bg-[#fff3cd] px-4 py-3 text-[#664d03]">
        <Info className="mt-0.5 h-5 w-5 shrink-0" />
        <div>
          <h2 className="text-[16px] font-bold">Approval Required</h2>
          <p className="mt-1 text-[14px] leading-[1.6]">
            To ensure quality and security, all new platforms require administrator
            approval. We have notified our team, and you will receive an email at{" "}
            <strong>{email || "your admin email"}</strong> once your platform is active
            (usually within 24 hours).
          </p>
        </div>
      </div>

      {subdomain ? (
        <p className="mt-5 rounded-lg bg-[#f8f9fa] px-4 py-3 text-center text-[14px] text-[#6b7280]">
          Your reserved address:{" "}
          <span className="text-brand-ink font-semibold">
            {subdomain}.tvetschoolms.co.ke
          </span>
        </p>
      ) : null}

      <p className="mt-5 text-center text-[14px] text-[#6b7280]">
        While you wait, you can verify your email address or prepare your course
        materials.
      </p>

      <p className="mt-6 text-center text-[14px]">
        <Link
          href="/"
          className="hover:text-brand-purple font-medium text-[#6b7280] transition-colors"
        >
          ← Back to TvetSchooLms Home
        </Link>
      </p>
    </AuthSplitLayout>
  );
}
