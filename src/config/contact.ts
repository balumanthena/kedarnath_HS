export const BUSINESS_CONTACT = {
  brandName: "Kedarnath HS",
  location: "Karimnagar, Telangana, India",
  /**
   * Verified WhatsApp business number in international format without '+'
   * e.g. "919876543210". Leave empty until verified number is supplied.
   */
  whatsappNumber: "",
  phoneDisplay: "",
  email: "",
} as const;

export function getWhatsAppEnquiryUrl(
  productName: string,
  customerName?: string,
  notes?: string
): string | null {
  const digits = BUSINESS_CONTACT.whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;

  const lines = [
    `Hello Kedarnath HS, I would like to enquire about: ${productName}.`,
    customerName?.trim() ? `Name: ${customerName.trim()}` : "",
    notes?.trim() ? `Details: ${notes.trim()}` : "",
  ].filter(Boolean);

  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join("\n"))}`;
}
