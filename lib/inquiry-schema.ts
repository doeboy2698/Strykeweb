export const timelines = [
  "As soon as possible",
  "Within 2–4 weeks",
  "In 1–2 months",
  "Just exploring",
] as const;

export type Timeline = (typeof timelines)[number];

export type InquiryInput = {
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  currentWebsite: string;
  needs: string;
  timeline: string;
  company?: string;
};

export type InquiryRecord = InquiryInput & {
  id: string;
  createdAt: string;
};

export type FieldErrors = Partial<Record<keyof InquiryInput, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+]?[\d\s().-]{10,20}$/;

function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

export function validateInquiry(input: InquiryInput): FieldErrors {
  const errors: FieldErrors = {};

  if (input.businessName.trim().length < 2) {
    errors.businessName = "Enter the business name.";
  }
  if (input.ownerName.trim().length < 2) {
    errors.ownerName = "Enter the owner or contact name.";
  }
  if (!emailPattern.test(input.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  const phoneDigits = digitsOnly(input.phone);
  if (!phonePattern.test(input.phone.trim()) || phoneDigits.length < 10) {
    errors.phone = "Enter a phone number with at least 10 digits.";
  }

  const website = input.currentWebsite.trim();
  if (website && website.length > 200) {
    errors.currentWebsite = "Keep the website address under 200 characters.";
  }

  if (input.needs.trim().length < 12) {
    errors.needs = "Tell us a little more about what you need (at least a sentence).";
  }
  if (input.needs.trim().length > 2000) {
    errors.needs = "Please keep this under 2,000 characters.";
  }

  if (!timelines.includes(input.timeline as Timeline)) {
    errors.timeline = "Choose a timeline.";
  }

  return errors;
}

export function normalizeInquiry(raw: Record<string, unknown>): InquiryInput {
  const read = (key: string) =>
    typeof raw[key] === "string" ? raw[key].trim() : "";

  return {
    businessName: read("businessName"),
    ownerName: read("ownerName"),
    email: read("email").toLowerCase(),
    phone: read("phone"),
    currentWebsite: read("currentWebsite"),
    needs: read("needs"),
    timeline: read("timeline"),
    company: read("company"),
  };
}
