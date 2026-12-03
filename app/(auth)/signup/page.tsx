import type { Metadata } from "next";

import { AuthSplitLayout } from "@/components/auth/auth-split-layout";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Create Your Platform",
  description:
    "Launch a fully branded TVET learning platform for your school, college or training center in minutes.",
  robots: { index: false, follow: false },
};

export default function SignupPage() {
  return (
    <AuthSplitLayout
      slides={[
        {
          title: (
            <>
              Launch Your
              <br />
              Learning<span className="text-brand-pink"> Platform</span>
            </>
          ),
          description:
            "Create a fully branded learning experience for your school, university, or training center.",
        },
        {
          title: (
            <>
              Your Brand
              <br />
              Your<span className="text-brand-pink"> Platform</span>
            </>
          ),
          description:
            "Custom logo, colors, and subdomain. Complete white-label solution for your organization.",
        },
        {
          title: (
            <>
              Ready In
              <br />
              <span className="text-brand-pink">Minutes</span>
            </>
          ),
          description:
            "No coding required. Set up your LMS instantly and start delivering courses today.",
        },
      ]}
    >
      <SignupForm />
    </AuthSplitLayout>
  );
}
