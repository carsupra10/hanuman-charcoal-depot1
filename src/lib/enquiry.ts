export type Enquiry = {
  name: string;
  business: string;
  phone: string;
  email: string;
  product: string;
  quantity: string;
  city: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string | undefined>>;

export const emptyEnquiry: Enquiry = {
  name: "",
  business: "",
  phone: "",
  email: "",
  product: "",
  quantity: "",
  city: "",
  message: "",
};

export function isValidPhone(v: string) {
  const t = v.trim();
  if (!/^\+?[\d\s\-().]+$/.test(t)) return false;
  const digits = t.replace(/\D/g, "").length;
  return digits >= 7 && digits <= 15;
}

export function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}

export function validateEnquiry(e: Enquiry): EnquiryErrors {
  const err: EnquiryErrors = {};
  if (!e.name.trim()) err.name = "Please enter your full name.";
  if (!e.phone.trim()) err.phone = "Please enter a phone number.";
  else if (!isValidPhone(e.phone)) err.phone = "Enter a valid phone number, e.g. +91 98765 43210.";
  if (e.email.trim() && !isValidEmail(e.email)) err.email = "Enter a valid email address.";
  if (!e.product) err.product = "Please choose a product.";
  if (!e.city.trim()) err.city = "Please enter your delivery city.";
  return err;
}

export function formatEnquiry(e: Enquiry) {
  const line = (k: string, v: string) => (v.trim() ? `${k}: ${v.trim()}\n` : "");
  return (
    "Enquiry for Hanuman Charcoal Depot\n\n" +
    line("Name", e.name) +
    line("Business", e.business) +
    line("Phone", e.phone) +
    line("Email", e.email) +
    line("Product", e.product) +
    line("Quantity", e.quantity) +
    line("Delivery city", e.city) +
    line("Message", e.message)
  ).trim();
}

export function createWhatsAppUrl(message: string, phone: string) {
  const recipient = phone.replace(/\D/g, "");
  return `https://wa.me/${recipient}?text=${encodeURIComponent(message)}`;
}

export function createWhatsAppEnquiryUrl(e: Enquiry, phone: string) {
  return createWhatsAppUrl(formatEnquiry(e), phone);
}

export function createProductWhatsAppUrl(product: string, phone: string) {
  const message = [
    "Hello Hanuman Charcoal Depot,",
    "I would like to enquire about the following product:",
    `Product: ${product}`,
    "Please share the available grades, pricing, minimum order quantity and delivery options.",
  ].join("\n");
  return createWhatsAppUrl(message, phone);
}

export function createGeneralWhatsAppUrl(phone: string) {
  return createWhatsAppUrl(
    "Hello Hanuman Charcoal Depot, I would like to enquire about your products and bulk/wholesale supply. Please share more details.",
    phone,
  );
}
