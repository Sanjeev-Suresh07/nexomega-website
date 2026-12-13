import type { Field } from "@/components/forms/PreviewForm";

const name: Field = { name: "name", label: "Name", type: "text", autoComplete: "name" };
const email: Field = { name: "email", label: "Email", type: "email", autoComplete: "email" };
const phone: Field = { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" };

export const deskFields: Field[] = [
  name,
  email,
  phone,
  { name: "startDate", label: "Start date", type: "date" },
];

export const propertyFields: Field[] = [
  name,
  email,
  phone,
  { name: "area", label: "Area", type: "text" },
  { name: "propertyType", label: "Property type", type: "select", options: ["1BHK", "Studio", "2BHK or larger"], wide: true },
];

export const enquiryFields: Field[] = [
  name,
  email,
  phone,
  { name: "interest", label: "I am interested in", type: "select", options: ["Co-living", "Co-working", "Listing my property", "Something else"] },
  { name: "message", label: "Message", type: "textarea", wide: true },
];
