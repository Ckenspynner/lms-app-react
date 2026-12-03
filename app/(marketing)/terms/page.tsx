import type { Metadata } from "next";

import { LegalPage } from "@/components/marketing/legal-page";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "The terms governing access to the TvetSchooLms multi-tenant SaaS platform.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="June 14, 2026"
      intro='Welcome to TvetSchooLms. These Terms & Conditions ("Terms") govern your access to and use of the TvetSchooLms platform, including the SaaS subscription services, domain mapping, and associated software tools (collectively, the "System"). Please read them carefully.'
      sections={[
        {
          heading: "1. Contractual Relationship",
          paragraphs: [
            "By registering an account, creating an organization, or accessing the System, you agree to be bound by these Terms. If you are entering into these Terms on behalf of an institution, school, or organization, you represent that you have the authority to bind such entity to these Terms.",
          ],
        },
        {
          heading: "2. Multi-Tenant Subdomains and Hosting",
          paragraphs: [
            "TvetSchooLms operates as a multi-tenant cloud application. Upon successful signup and registration, organizations receive a dedicated schema and a branded subdomain (e.g., your-school.tvetschoolms.co.ke). You are solely responsible for:",
          ],
          bullets: [
            "Maintaining the confidentiality of your subdomains, passwords, and administrative access tokens.",
            "All content uploaded and actions performed under your organization's subdomain.",
            "Ensuring your subdomain does not infringe on third-party trademarks or proprietary rights.",
          ],
        },
        {
          heading: "3. Account Security and User Verification",
          paragraphs: [
            "To access the System, users must register an account. Each account is personal and secured by credentials. User verification is completed via email One-Time Passwords (OTPs) to guarantee authentic account creation. You agree to notify us immediately of any unauthorized use or security breach of your account.",
          ],
        },
        {
          heading: "4. Subscriptions, Trials, and Payments",
          paragraphs: [
            "Our SaaS plans include free trials, starter, professional, and enterprise plans. Specific terms include:",
          ],
          bullets: [
            "Free Trials: Free trials allow limited student and instructor registration for testing. Upon expiration, access is restricted until a subscription is activated.",
            "MPesa Payments: Payment portal integration allows automated and manual M-Pesa billing. Confirmed transactions automatically unlock subscription features, user limits, or document tools.",
            "Non-Payment Suspension: If a subscription expires or fails to renew, the tenant account will be automatically suspended. System views will redirect users to subscription expired warnings until resolved.",
          ],
        },
        {
          heading: "5. Intellectual Property & Content Ownership",
          paragraphs: ["Ownership of content within the system is divided as follows:"],
          bullets: [
            "The Platform: TvetSchooLms retains all ownership and intellectual property rights in the software architecture, design elements, portal views, and source code.",
            "User-Generated Content: Individual instructors and schools retain all intellectual property rights to the course outlines, syllabus elements, assessments, videos, and documents they upload or generate.",
          ],
        },
        {
          heading: "6. System Access Limits",
          paragraphs: [
            "Platform accounts are subject to tier-based registration limits (including student seats, instructor seats, courses, and media storage). Exceeding these limits requires upgrading your subscription or requesting an custom enterprise quota.",
          ],
        },
        {
          heading: "7. Limitation of Liability",
          paragraphs: [
            'TvetSchooLms provides the platform "as is" and "as available". We do not guarantee uninterrupted, secure, or error-free operations. We are not liable for any lost data, service interruptions, or financial losses caused by unauthorized tenant activity or backend infrastructure failures.',
          ],
        },
        {
          heading: "8. Amendments to Terms",
          paragraphs: [
            "We reserves the right to modify these Terms at any time. We will notify organization administrators of significant updates. Continued use of the System constitutes acceptance of the modified Terms.",
          ],
        },
      ]}
    />
  );
}
