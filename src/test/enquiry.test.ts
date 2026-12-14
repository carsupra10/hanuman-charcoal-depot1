import { describe, expect, it } from "vitest";
import { business, contact } from "@/config/site";
import {
  createGeneralWhatsAppUrl,
  createProductWhatsAppUrl,
  createWhatsAppEnquiryUrl,
  emptyEnquiry,
  isValidEmail,
  isValidPhone,
  formatEnquiry,
  validateEnquiry,
} from "@/lib/enquiry";

const ok = {
  ...emptyEnquiry,
  name: "Ravi",
  phone: "+91 98765 43210",
  product: "BBQ Charcoal",
  city: "Chennai",
};

describe("enquiry validation", () => {
  it("requires name, phone, product and city", () => {
    expect(Object.keys(validateEnquiry(emptyEnquiry)).sort()).toEqual([
      "city",
      "name",
      "phone",
      "product",
    ]);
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
  it("rejects phone numbers containing letters or more than 15 digits", () => {
    expect(isValidPhone("call-me-1234567")).toBe(false);
    expect(isValidPhone("1234567890123456")).toBe(false);
  });
  it("accepts international phone formats", () => {
    expect(isValidPhone("+91 98765 43210")).toBe(true);
  });
  it("validates email addresses", () => {
    expect(isValidEmail("buyer@example.com")).toBe(true);
    expect(isValidEmail("buyer@invalid")).toBe(false);
  });
  it("uses the supplied landline number", () => {
    expect(contact.landline).toBe("044-25354243");
  });
  it("uses the supplied secondary mobile number", () => {
    expect(contact.alternatePhone).toBe("9444366806");
  });
  it("uses the supplied main mobile number", () => {
    expect(contact.phone).toBe("9840183050");
  });
  it("uses the main mobile as the WhatsApp destination", () => {
    expect(contact.whatsapp).toBe("919840183050");
  });
  it("uses the GSTIN shown in the supplied image", () => {
    expect(business.gstin).toBe("33AAMFH0755P1ZZ");
  });
  it("opens a prefilled WhatsApp enquiry for the main WhatsApp number", () => {
    const url = new URL(createWhatsAppEnquiryUrl(ok, contact.whatsapp));
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/919840183050");
    expect(url.searchParams.get("text")).toBe(formatEnquiry(ok));
  });
  it("routes general calls to action to the supplied WhatsApp number", () => {
    const url = new URL(createGeneralWhatsAppUrl(contact.whatsapp));
    expect(url.pathname).toBe("/919840183050");
    expect(url.searchParams.get("text")).toContain("bulk/wholesale supply");
  });
  it("prefills product-specific WhatsApp enquiries", () => {
    const url = new URL(createProductWhatsAppUrl("Industrial Charcoal", contact.whatsapp));
    expect(url.pathname).toBe("/919840183050");
    expect(url.searchParams.get("text")).toContain("Product: Industrial Charcoal");
  });
});
