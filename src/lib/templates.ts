import type { FormField } from "./types";

export interface FormTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  fields: FormField[];
}

export const formTemplates: FormTemplate[] = [
  {
    id: "contact",
    name: "Contact Form",
    description: "Simple contact form with name, email, and message fields.",
    category: "General",
    icon: "mail",
    fields: [
      { id: "name", type: "text", label: "Full Name", placeholder: "John Doe", required: true },
      { id: "email", type: "email", label: "Email Address", placeholder: "john@example.com", required: true },
      { id: "subject", type: "text", label: "Subject", placeholder: "How can we help?", required: false },
      { id: "message", type: "textarea", label: "Message", placeholder: "Tell us more...", required: true },
    ],
  },
  {
    id: "feedback",
    name: "Customer Feedback",
    description: "Collect product or service feedback from customers.",
    category: "Business",
    icon: "star",
    fields: [
      { id: "name", type: "text", label: "Your Name", placeholder: "Jane Smith", required: false },
      { id: "email", type: "email", label: "Email", placeholder: "jane@example.com", required: false },
      { id: "rating", type: "select", label: "Overall Rating", required: true, options: [
        { label: "Excellent", value: "excellent" },
        { label: "Good", value: "good" },
        { label: "Average", value: "average" },
        { label: "Poor", value: "poor" },
      ]},
      { id: "liked", type: "textarea", label: "What did you like?", placeholder: "Tell us what went well...", required: false },
      { id: "improve", type: "textarea", label: "What could we improve?", placeholder: "How can we do better?", required: false },
      { id: "recommend", type: "checkbox", label: "Would you recommend us?", placeholder: "Yes, I would recommend", required: false },
    ],
  },
  {
    id: "survey",
    name: "Employee Survey",
    description: "Anonymous employee satisfaction survey with E2E encryption.",
    category: "HR",
    icon: "clipboard",
    fields: [
      { id: "department", type: "select", label: "Department", required: true, options: [
        { label: "Engineering", value: "engineering" },
        { label: "Design", value: "design" },
        { label: "Marketing", value: "marketing" },
        { label: "Sales", value: "sales" },
        { label: "Operations", value: "operations" },
        { label: "Other", value: "other" },
      ]},
      { id: "satisfaction", type: "select", label: "Job Satisfaction", required: true, options: [
        { label: "Very Satisfied", value: "very-satisfied" },
        { label: "Satisfied", value: "satisfied" },
        { label: "Neutral", value: "neutral" },
        { label: "Dissatisfied", value: "dissatisfied" },
      ]},
      { id: "culture", type: "textarea", label: "How would you describe our company culture?", placeholder: "Be honest — this is encrypted and anonymous.", required: false },
      { id: "improvements", type: "textarea", label: "What changes would improve your work experience?", placeholder: "Your response is E2E encrypted.", required: false },
      { id: "stayYears", type: "select", label: "How long do you plan to stay?", required: false, options: [
        { label: "Less than 1 year", value: "less-1" },
        { label: "1-2 years", value: "1-2" },
        { label: "3-5 years", value: "3-5" },
        { label: "5+ years", value: "5+" },
      ]},
    ],
  },
  {
    id: "patient-intake",
    name: "Patient Intake (HIPAA)",
    description: "Secure medical intake form. All data E2E encrypted for HIPAA compliance.",
    category: "Healthcare",
    icon: "heart-pulse",
    fields: [
      { id: "fullName", type: "text", label: "Full Legal Name", placeholder: "As it appears on your ID", required: true },
      { id: "dob", type: "date", label: "Date of Birth", required: true },
      { id: "email", type: "email", label: "Email Address", placeholder: "patient@example.com", required: true },
      { id: "phone", type: "text", label: "Phone Number", placeholder: "+1 (555) 000-0000", required: true },
      { id: "conditions", type: "textarea", label: "Current Medical Conditions", placeholder: "List any current conditions or diagnoses (encrypted)", required: false },
      { id: "medications", type: "textarea", label: "Current Medications", placeholder: "List all medications you are currently taking (encrypted)", required: false },
      { id: "allergies", type: "textarea", label: "Allergies", placeholder: "List any known allergies (encrypted)", required: false },
      { id: "consent", type: "checkbox", label: "I consent to share this information with my healthcare provider", placeholder: "I agree", required: true },
    ],
  },
  {
    id: "job-application",
    name: "Job Application",
    description: "Collect job applications with personal details securely encrypted.",
    category: "HR",
    icon: "briefcase",
    fields: [
      { id: "name", type: "text", label: "Full Name", placeholder: "Your full name", required: true },
      { id: "email", type: "email", label: "Email", placeholder: "you@example.com", required: true },
      { id: "phone", type: "text", label: "Phone Number", placeholder: "+1 (555) 000-0000", required: true },
      { id: "position", type: "text", label: "Position Applied For", placeholder: "e.g. Senior Developer", required: true },
      { id: "experience", type: "select", label: "Years of Experience", required: true, options: [
        { label: "0-1 years", value: "0-1" },
        { label: "2-4 years", value: "2-4" },
        { label: "5-9 years", value: "5-9" },
        { label: "10+ years", value: "10+" },
      ]},
      { id: "about", type: "textarea", label: "Tell us about yourself", placeholder: "Why are you a good fit? (encrypted)", required: true },
      { id: "salary", type: "text", label: "Expected Salary", placeholder: "e.g. $80,000 - $100,000", required: false },
    ],
  },
  {
    id: "event-rsvp",
    name: "Event RSVP",
    description: "Collect event registrations with dietary preferences and special needs.",
    category: "Events",
    icon: "calendar",
    fields: [
      { id: "name", type: "text", label: "Full Name", placeholder: "Your name", required: true },
      { id: "email", type: "email", label: "Email", placeholder: "you@example.com", required: true },
      { id: "attending", type: "select", label: "Will you attend?", required: true, options: [
        { label: "Yes, I will attend", value: "yes" },
        { label: "Maybe", value: "maybe" },
        { label: "No, I can't make it", value: "no" },
      ]},
      { id: "guests", type: "number", label: "Number of Guests", placeholder: "0", required: false },
      { id: "dietary", type: "select", label: "Dietary Requirements", required: false, options: [
        { label: "No restrictions", value: "none" },
        { label: "Vegetarian", value: "vegetarian" },
        { label: "Vegan", value: "vegan" },
        { label: "Gluten-free", value: "gluten-free" },
        { label: "Other", value: "other" },
      ]},
      { id: "notes", type: "textarea", label: "Special Requirements", placeholder: "Any accessibility or other needs? (encrypted)", required: false },
    ],
  },
];
