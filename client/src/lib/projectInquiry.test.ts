import { describe, expect, it } from "vitest";
import { buildInquiryMailto, INQUIRY_EMAIL } from "./projectInquiry";

describe("buildInquiryMailto", () => {
  it("uses the owner's professional email and a fixed subject", () => {
    const result = buildInquiryMailto({ project: "Landing page", website: "", brief: "Build a landing page" });
    expect(result.startsWith("mailto:" + INQUIRY_EMAIL + "?")).toBe(true);
    const params = new URL(result).searchParams;
    expect(params.get("subject")).toBe("Website project enquiry");
    expect(params.get("body")).toContain("Website/design link: Not provided");
  });

  it("keeps special characters and line breaks safely in the email body", () => {
    const brief = "Build a page for R&D\nBudget: $100 + VAT? #1";
    const params = new URL(buildInquiryMailto({ project: "React / Next.js frontend fixes", website: "https://example.test?a=1&b=2", brief })).searchParams;
    expect(params.get("body")).toContain(brief);
    expect(params.get("body")).toContain("https://example.test?a=1&b=2");
    expect([...params.keys()]).toEqual(["subject", "body"]);
  });
});
