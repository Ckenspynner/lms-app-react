import { describe, expect, it } from "vitest";

import {
  contactSchema,
  quoteRequestSchema,
  signupSchema,
} from "@/lib/validation/public-forms";

const validSignup = {
  organization_name: "Rift Valley Polytechnic",
  subdomain: "riftvalley",
  first_name: "Amina",
  last_name: "Otieno",
  email: "admin@riftvalley.ac.ke",
  password: "StrongPass123",
  password_confirm: "StrongPass123",
  agree_terms: true,
};

describe("signupSchema", () => {
  it("accepts a valid organisation signup", () => {
    expect(signupSchema.safeParse(validSignup).success).toBe(true);
  });

  it("normalises subdomains to lowercase", () => {
    const result = signupSchema.safeParse({
      ...validSignup,
      subdomain: "RiftValley",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.subdomain).toBe("riftvalley");
    }
  });

  it("rejects an invalid subdomain", () => {
    const result = signupSchema.safeParse({
      ...validSignup,
      subdomain: "-bad name",
    });

    expect(result.success).toBe(false);
  });

  it("rejects mismatched passwords", () => {
    const result = signupSchema.safeParse({
      ...validSignup,
      password_confirm: "DifferentPass123",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.path).toEqual(["password_confirm"]);
    }
  });

  it("requires acceptance of the terms", () => {
    const result = signupSchema.safeParse({
      ...validSignup,
      agree_terms: false,
    });

    expect(result.success).toBe(false);
  });
});

describe("quoteRequestSchema", () => {
  const validQuote = {
    institution_name: "Coast Technical College",
    contact_name: "Brian Mwangi",
    email: "brian@coasttech.ac.ke",
    phone: "+254712345678",
    students_needed: "250",
    instructors_needed: "50",
    courses_needed: "100",
    message: "We need a portal for three campuses.",
  };

  it("accepts a valid quote request", () => {
    expect(quoteRequestSchema.safeParse(validQuote).success).toBe(true);
  });

  it("rejects an invalid email address", () => {
    const result = quoteRequestSchema.safeParse({
      ...validQuote,
      email: "not-an-email",
    });

    expect(result.success).toBe(false);
  });

  it("rejects an unknown resource limit", () => {
    const result = quoteRequestSchema.safeParse({
      ...validQuote,
      students_needed: "ten-thousand",
    });

    expect(result.success).toBe(false);
  });
});

describe("contactSchema", () => {
  it("requires a meaningful message", () => {
    const result = contactSchema.safeParse({
      name: "Jane Doe",
      email: "jane@example.com",
      subject: "Demo request",
      message: "Hi",
    });

    expect(result.success).toBe(false);
  });
});
