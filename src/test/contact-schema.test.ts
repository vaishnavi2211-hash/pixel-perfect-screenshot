import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const valid = {
  name: "Asha Rao",
  email: "asha@example.com",
  subject: "Entry-level opening",
  message: "We would like to talk about a role.",
};

describe("contact form validation", () => {
  it("accepts a complete message with name, email, subject and message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "asha@" }).success).toBe(false);
  });

  it.each(["name", "email", "subject", "message"] as const)("rejects an empty %s", (field) => {
    expect(contactSchema.safeParse({ ...valid, [field]: "   " }).success).toBe(false);
  });
});
