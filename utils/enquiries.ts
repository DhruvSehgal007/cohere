import { normalizeNewsletterEmail } from "./newsletter";

export const enquiryOptions = [
  { value: "posh-compliance", label: "PoSH Compliance" },
  { value: "internal-committee", label: "Internal Committee Advisory" },
  { value: "workplace-investigations", label: "Workplace Investigations" },
  { value: "training", label: "Training Programmes" },
  { value: "annual-reporting", label: "Annual Reporting" },
  { value: "workplace-resources", label: "Workplace Resources" },
  { value: "other", label: "Other" },
] as const;

export const enquiryFields = {
  firstName: { label: "First name", max: 80 },
  lastName: { label: "Last name", max: 80 },
  companyName: { label: "Company name", max: 150 },
  email: { label: "Email address", max: 254 },
  phone: { label: "Phone number", max: 10 },
  city: { label: "City", max: 100 },
  enquiryType: { label: "Enquiry type", max: 50 },
  message: { label: "Message", max: 3000 },
} as const;

type EnquiryField = keyof typeof enquiryFields;
export type EnquiryInput = Record<EnquiryField, string>;
export const enquiryFieldNames = Object.keys(enquiryFields) as EnquiryField[];
export const enquiryMessageMinWords = 20;

export function validateEnquiry(input: Record<string, unknown>) {
  const data = {} as EnquiryInput;
  const errors: Partial<EnquiryInput> = {};

  for (const field of enquiryFieldNames) {
    const raw = input[field];
    const value = typeof raw === "string" ? raw.trim() : "";
    const { label, max } = enquiryFields[field];
    data[field] = value;

    if (!value) errors[field] = `${label} is required.`;
    else if (field !== "phone" && value.length > max) errors[field] = `${label} must be ${max} characters or fewer.`;
    else if (field !== "message" && /[\r\n]/.test(value)) errors[field] = `${label} must be on a single line.`;
  }

  const email = normalizeNewsletterEmail(data.email);
  if (!errors.email && (!email || !/^[a-z0-9.]+(?:\+[^@]+)?@gmail\.com$/.test(email))) {
    errors.email = "Enter a valid email address ending in @gmail.com.";
  }
  if (!errors.phone && (input.phone !== data.phone || !/^[0-9]{10}$/.test(data.phone))) {
    errors.phone = "Enter exactly 10 digits.";
  }
  if (!errors.enquiryType && !enquiryOptions.some((option) => option.value === data.enquiryType)) {
    errors.enquiryType = "Choose an enquiry type from the list.";
  }
  if (!errors.message) {
    const words = data.message.split(/\s+/).filter((word) => /\p{L}/u.test(word)).length;
    if (words < enquiryMessageMinWords) {
      errors.message = `Enter a message with at least ${enquiryMessageMinWords} words (${words} entered).`;
    }
  }

  return { data, errors, valid: Object.keys(errors).length === 0 };
}
