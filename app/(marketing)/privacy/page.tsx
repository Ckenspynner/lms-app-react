import type { Metadata } from "next";

import { LegalPage } from "@/components/marketing/legal-page";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How TvetSchooLms collects, uses, stores and safeguards data in its multi-tenant platform.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="June 14, 2026"
      intro="At TvetSchooLms, we are committed to protecting your privacy. This Privacy Policy outlines how we collect, use, store, and safeguard data in our multi-tenant SaaS platform."
      sections={[
        {
          heading: "1. Information We Collect",
          paragraphs: [
            "We collect information necessary to deliver educational and tenant management services, including:",
          ],
          bullets: [
            "Organization & Tenant Details: Branded subdomain names, organization names, and system configurations.",
            "User Profiles & Credentials: Names, emails, passwords (stored as secure hashes), role designations (Student, Instructor, Admin, or Sub-admin), and verification details.",
            "Billing Data: M-Pesa phone numbers, transaction reference codes, and billing emails parsed or submitted during transaction processing.",
            "Educational Records: Quiz grades, course enrollments, cohort logs, document templates, and lessons generated inside the system.",
          ],
        },
        {
          heading: "2. Multi-Tenant Data Segregation",
          paragraphs: [
            "TvetSchooLms uses tenant-level schema-based database separation. All data associated with your school is stored under a distinct database schema. Access to your tenant schema is restricted to authenticated users assigned to your subdomain, preventing unauthorized cross-tenant data access.",
          ],
        },
        {
          heading: "3. How We Use Your Information",
          paragraphs: [
            "Collected information is utilized strictly to run and support the platform:",
          ],
          bullets: [
            "To provision and configure organization subdomains.",
            "To manage user authentication, session state, and email OTP verification.",
            "To process subscription payments and unlock platform limits.",
            "To facilitate student grading, progress tracking, and cohort management.",
            "To support communication (sending announcements, password resets, and support replies).",
          ],
        },
        {
          heading: "4. Cookies & Web Technologies",
          paragraphs: [
            "The System uses cookies and local browser storage to manage authentication sessions, remember UI preferences, and prevent cross-site request forgery (CSRF). Blocking these cookies will break basic system features and authentication.",
          ],
        },
        {
          heading: "5. Data Security",
          paragraphs: [
            "We employ administrative, technical, and physical security measures to protect your database contents, including:",
          ],
          bullets: [
            "Industry-standard password hashing using Django's security defaults.",
            "Enforcement of SSL/TLS encryption for all domains and subdomains.",
            "Secure media serve views requiring user authentication for private course contents.",
          ],
        },
        {
          heading: "6. Sharing of Information",
          paragraphs: [
            "We do not sell or lease organization or user data. Data is shared with third parties only when necessary, including:",
          ],
          bullets: [
            "M-Pesa Gateway: To complete automated billing pushes and transaction reconciliations.",
            "Legal Compliance: If required by law, subpoena, or government authority.",
          ],
        },
        {
          heading: "7. Data Retention & Deletion",
          paragraphs: [
            "Tenants may cancel subscriptions or delete accounts at any time. When an organization tenant is deleted, all user records, courses, and educational assets associated with that tenant's schema will be permanently purged from our active systems.",
          ],
        },
        {
          heading: "8. Privacy Policy Updates",
          paragraphs: [
            'We may update this Privacy Policy from time to time. The latest policy will always be published on this page with an updated "Last Updated" timestamp.',
          ],
        },
      ]}
    />
  );
}
