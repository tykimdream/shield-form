export const en = {
  // Navigation
  nav: {
    howItWorks: "How it works",
    features: "Features",
    compare: "Compare",
    pricing: "Pricing",
    signIn: "Sign in",
    getStarted: "Get Started Free",
  },

  // Landing - Hero
  hero: {
    badge: "The world's first Zero-Knowledge form builder",
    title1: "Collect data.",
    title2: "Not compromises.",
    desc: "VaultForm encrypts every response in your respondent's browser. The server stores only ciphertext. Even we can't read your data.",
    descHighlight: " True zero-knowledge privacy.",
    startBuilding: "Start Building Free",
    seeHow: "See how it works",
    noCreditCard: "No credit card. No tracking. Free forever for up to 3 forms.",
  },

  // Landing - Encryption Diagram
  encryption: {
    browser: "Respondent's Browser",
    browserDesc: "Data encrypted here",
    transit: "Encrypted in transit",
    server: "VaultForm Server",
    serverDesc: "Sees only ciphertext",
    zeroKnowledge: "Zero Knowledge",
  },

  // Landing - How It Works
  howItWorks: {
    label: "How it works",
    title: "Privacy in three steps",
    desc: "No complex setup. No server-side key management. Just build, share, and stay private.",
    step1Title: "Design your form",
    step1Desc: "Use our drag-and-drop builder to create beautiful forms. Choose from templates or start from scratch. Each form gets a unique RSA key pair.",
    step2Title: "Responses are encrypted",
    step2Desc: "When someone submits your form, their answers are encrypted with AES-256-GCM in their browser. Only ciphertext reaches our servers.",
    step3Title: "Analyze with full control",
    step3Desc: "Decrypt responses in your browser, view analytics dashboards, export to CSV. The server never sees plaintext — decryption is 100% client-side.",
  },

  // Landing - Features
  features: {
    label: "Features",
    title: "Everything you need. Nothing you don't.",
    e2e: "E2E Encryption",
    e2eDesc: "AES-256-GCM + RSA-2048 OAEP. Military-grade encryption happens in the browser.",
    analytics: "Analytics Dashboard",
    analyticsDesc: "Response trends, completion rates, device breakdown, field analysis — all after client-side decryption.",
    formBuilder: "Form Builder",
    formBuilderDesc: "8 field types, drag-and-drop reordering, live preview, conditional logic, custom themes.",
    qrCode: "QR Code Sharing",
    qrCodeDesc: "Generate QR codes for your forms. Perfect for events, print materials, and physical locations.",
    embed: "Embed Anywhere",
    embedDesc: "Drop your form into any website with a single embed code. Full encryption still applies.",
    csvExport: "CSV Export",
    csvExportDesc: "Export decrypted responses to CSV with one click. Your data, your format, your control.",
    teamCollab: "Team Collaboration",
    teamCollabDesc: "Share forms with team members. Role-based access control with per-user encryption keys.",
    realtime: "Real-time Stats",
    realtimeDesc: "Track response counts, completion rates, and trends without ever decrypting data.",
    globalCdn: "Global CDN",
    globalCdnDesc: "Forms served from edge locations worldwide. Sub-100ms load times everywhere.",
  },

  // Landing - Comparison
  comparison: {
    label: "Compare",
    title: "Why VaultForm?",
    desc: "See how we stack up against the alternatives.",
    feature: "Feature",
    googleForms: "Google Forms",
    typeform: "Typeform",
    e2eEncryption: "E2E Encryption",
    zeroKnowledge: "Zero-Knowledge Architecture",
    gdprHipaa: "GDPR / HIPAA Ready",
    serverCantRead: "Server can't read data",
    analyticsDashboard: "Analytics Dashboard",
    customBranding: "Custom Branding",
    freeTier: "Free Tier",
    qrSharing: "QR Code Sharing",
    csvExport: "CSV Export",
    openPricing: "Open Pricing",
    partial: "Partial",
    basic: "Basic",
    limited: "Limited",
    free: "Free",
  },

  // Landing - Pricing
  pricing: {
    label: "Pricing",
    title: "Simple pricing. No surprises.",
    desc: "Start free. Scale when you're ready. Cancel anytime.",
    month: "/month",
    free: "Free",
    freeDesc: "For individuals getting started",
    freeItems: ["3 forms", "100 responses/month", "E2E encryption", "CSV export", "Basic analytics"],
    getStarted: "Get Started",
    pro: "Pro",
    proDesc: "For growing teams and businesses",
    mostPopular: "MOST POPULAR",
    proItems: ["Unlimited forms", "10,000 responses/month", "E2E encryption", "Custom branding", "Webhooks & integrations", "Advanced analytics", "QR code sharing", "Priority support"],
    startTrial: "Start Free Trial",
    business: "Business",
    businessDesc: "For enterprises and compliance",
    businessItems: ["Everything in Pro", "Unlimited responses", "Team collaboration", "API access", "Audit logs", "Custom data retention", "SLA guarantee", "Dedicated support"],
    contactSales: "Contact Sales",
  },

  // Landing - CTA
  cta: {
    title: "Your data deserves a vault.",
    desc: "Join thousands of teams who trust VaultForm to protect their most sensitive data. Start building for free today.",
    button: "Get Started for Free",
  },

  // Landing - Footer
  footer: {
    desc: "The privacy-first form builder with zero-knowledge end-to-end encryption. Your data, your vault. Built for a world that values privacy.",
    product: "Product",
    contact: "Contact",
    copyright: "VaultForm. All rights reserved. Zero-Knowledge Form Security.",
  },

  // Auth
  auth: {
    welcomeBack: "Welcome back",
    signInDesc: "Sign in to your VaultForm account",
    email: "Email",
    password: "Password",
    signIn: "Sign in",
    signingIn: "Signing in...",
    noAccount: "Don't have an account?",
    createOne: "Create one",
    invalidCredentials: "Invalid email or password",
    somethingWrong: "Something went wrong. Please try again.",
    createAccount: "Create your account",
    signUpDesc: "Start building privacy-first forms with VaultForm",
    name: "Name",
    confirmPassword: "Confirm password",
    createAccountBtn: "Create account",
    creatingAccount: "Creating account...",
    haveAccount: "Already have an account?",
    passwordsNoMatch: "Passwords do not match",
    passwordMinLength: "Password must be at least 8 characters",
  },

  // Dashboard
  dashboard: {
    myForms: "My Forms",
    manageDesc: "Create and manage your encrypted forms",
    newForm: "New Form",
    totalForms: "Total Forms",
    totalResponses: "Total Responses",
    published: "Published",
    draft: "Draft",
    noForms: "No forms yet",
    noFormsDesc: "Create your first privacy-first form to get started.",
    createFirst: "Create your first form",
    edit: "Edit",
    responses: "Responses",
    deleteConfirm: "Are you sure you want to delete this form and all its responses?",
    response: "response",
    responseMany: "responses",
  },

  // Analytics
  analyticsPage: {
    title: "Analytics",
    desc: "Overview of all your forms and encrypted responses",
    totalForms: "Total Forms",
    totalResponses: "Total Responses",
    last7Days: "Last 7 Days",
    encryptionLabel: "Encryption",
    publishedCount: "published",
    allEncrypted: "All E2E encrypted",
    vsLastWeek: "vs last week",
    zeroKnowledge: "Zero-knowledge verified",
    responseTrend: "Response Trend (30 days)",
    topForms: "Top Forms",
    noFormsYet: "No forms created yet",
    createFirst: "Create your first form",
    noData: "No response data yet",
    failedLoad: "Failed to load analytics",
    metadataTitle: "All analytics are metadata-only",
    metadataDesc: "The statistics shown here are derived from response timestamps and counts only. Response content remains encrypted and is never processed server-side. To view actual response data, visit a form's Responses page and decrypt in your browser.",
  },

  // Sidebar
  sidebar: {
    dashboard: "Dashboard",
    analytics: "Analytics",
    templates: "Templates",
    signOut: "Sign out",
  },

  // Templates
  templates: {
    title: "Templates",
    desc: "Start with a pre-built template. All responses are E2E encrypted.",
    fields: "fields",
    useTemplate: "Use Template",
    encryptionNotice: "All templates include full E2E encryption. Response data is encrypted in the respondent's browser before submission.",
    // Template names & descriptions
    contact: "Contact Form",
    contactDesc: "Simple contact form with name, email, and message fields.",
    feedback: "Customer Feedback",
    feedbackDesc: "Collect product or service feedback from customers.",
    survey: "Employee Survey",
    surveyDesc: "Anonymous employee satisfaction survey with E2E encryption.",
    patientIntake: "Patient Intake (HIPAA)",
    patientIntakeDesc: "Secure medical intake form. All data E2E encrypted for HIPAA compliance.",
    jobApplication: "Job Application",
    jobApplicationDesc: "Collect job applications with personal details securely encrypted.",
    eventRsvp: "Event RSVP",
    eventRsvpDesc: "Collect event registrations with dietary preferences and special needs.",
    // Categories
    catGeneral: "General",
    catBusiness: "Business",
    catHR: "HR",
    catHealthcare: "Healthcare",
    catEvents: "Events",
  },

  // Responses
  responsesPage: {
    decryptAll: "Decrypt All",
    decrypting: "Decrypting...",
    exportCSV: "Export CSV",
    encrypted: "Encrypted",
    decrypted: "Decrypted",
    encryptionNotice: 'Responses are stored encrypted. Click "Decrypt All" to view them. Decryption happens in your browser — the server never sees plaintext data.',
    noResponses: "No responses yet",
    noResponsesDesc: "Share your form link to start collecting encrypted responses.",
    responseLabel: "Response",
  },

  // Builder
  builder: {
    title: "Form Builder",
    lastSaved: "Last saved",
    publish: "Publish",
    unpublish: "Unpublish",
    preview: "Preview",
    share: "Share",
    save: "Save",
    formTitle: "Form title",
    formDesc: "Add a description (optional)",
  },

  // Field Palette
  fields: {
    addField: "Add Field",
    text: "Text",
    email: "Email",
    longText: "Long Text",
    number: "Number",
    dropdown: "Dropdown",
    checkbox: "Checkbox",
    date: "Date",
    fileUpload: "File Upload",
    label: "Label",
    fieldLabel: "Field label",
    placeholder: "Placeholder",
    placeholderText: "Placeholder text",
    options: "Options",
    required: "Required",
    addOption: "Add option",
  },

  // Form Canvas
  canvas: {
    noFields: "No fields yet",
    noFieldsDesc: "Click a field type from the left panel to add it to your form. All responses will be E2E encrypted.",
  },

  // Share Dialog
  shareDialog: {
    title: "Share Form",
    link: "Link",
    qrCode: "QR Code",
    embed: "Embed",
    linkDesc: "Share this link with anyone to collect encrypted responses.",
    qrDesc: "Scan this QR code to open the form. Great for events and print.",
    embedDesc: "Paste this code into your website. E2E encryption still applies.",
    copied: "Copied",
    copy: "Copy",
    e2eNotice: "End-to-end encrypted — responses are protected",
  },

  // Public Form
  publicForm: {
    e2eBadge: "End-to-end encrypted — your data is protected",
    submitSecurely: "Submit securely",
    encrypting: "Encrypting & submitting...",
    submitted: "Response submitted",
    submittedDesc: "Your response has been encrypted and securely submitted. Only the form owner can decrypt and read your data.",
    selectOption: "Select an option",
    poweredBy: "Powered by VaultForm — Zero-Knowledge Form Security",
    formNotFound: "Form not found",
    notAccepting: "This form is not accepting responses",
    loadFailed: "Failed to load form",
    isRequired: "is required",
    failedSubmit: "Failed to submit response",
    untitledField: "Untitled field",
  },

  // Common
  common: {
    loading: "Loading...",
    menu: "Menu",
    close: "Close",
  },
};

// Deep string-only type for translation files
type DeepStringify<T> = {
  [K in keyof T]: T[K] extends string
    ? string
    : T[K] extends readonly string[]
      ? string[]
      : T[K] extends object
        ? DeepStringify<T[K]>
        : T[K];
};

export type TranslationKeys = DeepStringify<typeof en>;
