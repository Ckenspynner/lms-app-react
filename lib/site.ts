export const siteConfig = {
  name: "TvetSchooLms",
  legalName: "TvetSchooLms",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tvetschoolms.co.ke",
  demoUrl: "https://demo.tvetschoolms.co.ke/",
  description:
    "Cloud-based TVET Learning Management System (LMS) and Digital Portfolio of Evidence (ePOE) for technical colleges in Kenya. Streamline CBET assessments, AI learning plans, online exams and TVET CDACC compliance.",
  contact: {
    email: "info@tvetschoolms.co.ke",
    phone: "+254702407935",
    phoneHref: "tel:+254702407935",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/tvetschoolms",
  },
} as const;

export const marketingNav = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "Portfolio", href: "/try-portfolio" },
  { label: "Planner", href: "/try-planner" },
  { label: "Marketplace", href: "/marketplace" },
  { label: "Pricing", href: "/#pricing" },
] as const;

export const footerNav = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Sign Up", href: "/signup" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Documentation", href: "#" },
      { label: "Contact", href: "/contact" },
    ],
  },
] as const;
