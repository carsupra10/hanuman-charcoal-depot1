import { describe, expect, it } from "vitest";
import { emptyEnquiry, validateEnquiry } from "@/lib/enquiry";

const ok = { ...emptyEnquiry, name: "Ravi", phone: "+91 98765 43210", product: "BBQ Charcoal", city: "Chennai" };

describe("enquiry validation", () => {
  it("requires name, phone, product and city", () => {
    expect(Object.keys(validateEnquiry(emptyEnquiry)).sort()).toEqual(["city", "name", "phone", "product"]);
  });
  it("accepts a complete enquiry with no email", () => {
    expect(validateEnquiry(ok)).toEqual({});
  });
  it("validates email only when provided", () => {
    expect(validateEnquiry({ ...ok, email: "bad" }).email).toBeDefined();
  });
  it("rejects too-short phone numbers", () => {
    expect(validateEnquiry({ ...ok, phone: "123" }).phone).toBeDefined();
  });
});
