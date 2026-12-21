UI/UX IMPLEMENTATION PROMPT

Public Complaint Management System — Homepage

Act as a Senior UI/UX Designer and Frontend Engineer with strong experience in designing modern civic technology platforms.

Your task is to design and implement a production-quality homepage for a Public Complaint Management System.

The interface must prioritize usability, accessibility, trust, and simplicity for citizens with different levels of digital literacy.

The result should feel like a professionally designed civic-tech product, not a generic government website or an AI-generated SaaS template.

---

1. DESIGN PHILOSOPHY

Use the following design direction:

Modern Swiss Design + Forest Green + Functional Minimalism.

Design characteristics:

- Strong typographic hierarchy.
- Structured grid-based layouts.
- Generous whitespace.
- Clear alignment and spacing.
- Minimal but purposeful visual elements.
- Strong contrast and readability.
- Functional and consistent components.
- Subtle micro-interactions.
- Clean editorial composition.

The interface should feel:

- Professional.
- Trustworthy.
- Calm.
- Human-centered.
- Modern.
- Accessible.

Avoid:

- Excessive gradients.
- Excessive glassmorphism.
- Excessive rounded cards.
- Unnecessary decorative illustrations.
- Generic dashboard-style layouts.
- Excessive shadows.
- Overly complicated navigation.
- Unnecessary animations.
- Random visual decorations.

Do not sacrifice usability for aesthetics.

2. COLOR DESIGN SYSTEM

Use this color palette consistently throughout the application.

Primary Colors

- Deep Forest: #163D2B
- Forest Green: #245C3D
- Sage Mist: #E5EDE3
- Warm Paper: #F7F8F3
- Ink: #202820
- Muted Gold: #D6A756

Semantic Colors

- Success: #15803D
- Warning: #D97706
- Error: #B91C1C

Color Distribution

- 70% neutral backgrounds and surfaces.
- 20% forest green variations.
- 10% accents and semantic colors.

Use Deep Forest for primary actions, important headings, and brand elements.

Use Warm Paper as the primary page background.

Use Sage Mist for secondary surfaces and subtle section differentiation.

Ensure sufficient color contrast for accessibility.

3. TYPOGRAPHY

Use no more than two font families.

Recommended:

- Plus Jakarta Sans: Headings and display typography.
- Inter: Body text, navigation, forms, and interface labels.

Typography direction:

- Bold and prominent headlines.
- Clear section headings.
- Comfortable body text.
- Consistent font weights.
- Readable line heights.
- Small uppercase metadata labels with subtle letter spacing.

Avoid excessively small text.

4. LAYOUT SYSTEM

Follow a consistent Swiss grid system.

Desktop

- Maximum content width: 1200px.
- 12-column grid.
- Column gap: 24px.
- Generous outer margins.
- Section spacing: 80–112px.

Tablet

- 8-column grid.
- Responsive margins and gaps.

Mobile

- 4-column grid.
- Horizontal padding: approximately 20px.
- Touch-friendly components.
- Form fields must remain easy to interact with.

Component Geometry

- Small radius: 6px.
- Medium radius: 10px.
- Large radius: 16px.
- Input height: 48–52px.
- Button height: 48–52px.
- Consistent 8px spacing scale.
- Subtle borders and minimal shadows.

5. HOMEPAGE STRUCTURE

Implement the following sections.

A. Navigation

Create a simple navigation bar containing:

- Brand logo and platform name.
- Beranda.
- Panduan Pengaduan.
- Cek Status.
- Login / Register.

Requirements:

- Clean and compact.
- Clear navigation hierarchy.
- Responsive mobile navigation.
- No unnecessary navigation items.

B. Hero Section

Use an editorial-style composition.

Main headline:

"Suara Anda, bagian dari perubahan."

Supporting description:

"Temukan cara yang lebih mudah untuk menyampaikan permasalahan dan aspirasi di lingkungan Anda."

Requirements:

- Strong typographic hierarchy.
- Avoid oversized decorative illustrations.
- Keep the section relatively compact.
- Include a subtle CTA or directional indicator leading to the complaint form.
- Maintain a strong visual connection between the hero and complaint form.

C. Main Complaint Form

This is the most important section of the homepage.

The complaint form must be immediately visible without requiring users to navigate to another page.

Use a desktop two-column layout:

LEFT COLUMN:

- Section label.
- Headline: "Apa yang ingin Anda laporkan?"
- Short explanation.
- Simple reporting guidance.
- Privacy reassurance.

RIGHT COLUMN:
The complaint form.

Form fields:

1. Complaint Category (required).
2. Incident Location (required).
3. Complaint Description (required).
4. Supporting Image Upload (optional).

UX requirements:

- Explicit field labels.
- Helpful placeholder text.
- Simple Indonesian language.
- Clear validation messages.
- Inline error handling.
- Accessible input states.
- Optional image preview.
- Clear required and optional indicators.
- No unnecessary form fields.

Use familiar form patterns rather than experimental interactions.

D. Authentication Behavior

The homepage must allow unauthenticated visitors to fill in the complaint form.

Authentication is required only when submitting the complaint.

Expected flow:

1. User opens the homepage.
2. User fills in the complaint form.
3. User clicks "Masuk untuk Mengirim Pengaduan".
4. System validates the form.
5. If the user is unauthenticated, redirect to the login/register page.
6. Preserve the complete form draft securely.
7. After successful authentication, return the user to the complaint confirmation stage.
8. Allow the user to review the complaint.
9. Submit the complaint after confirmation.

Important:

- Never silently discard user input.
- Never imply that a complaint has been submitted before successful submission.
- Provide clear authentication messaging.
- Handle expired sessions gracefully.
- Avoid exposing complaint drafts or personal information to other users.
- Do not use sensitive personal information as an unnecessary authentication requirement.

E. How It Works

Create a compact three-step explanation:

01 — Sampaikan
Fill in your complaint details.

02 — Kirim
Log in and confirm your complaint.

03 — Pantau
Track the progress of your complaint.

Use a simple typographic layout instead of oversized illustrations.

F. Complaint Tracking

Create a section that helps citizens check their complaint status.

Headline:

"Sudah membuat laporan?"

Supporting text:

"Pantau perkembangan pengaduan Anda secara transparan."

Include:

- Complaint reference number input.
- Search button.
- Clear validation and feedback.

Ensure complaint information is protected and cannot be accessed by unauthorized people.

G. Footer

Include:

- Platform identity.
- Official contact information.
- Privacy policy.
- Terms and conditions.
- Help information.

Keep the footer minimal and structured.

6. INTERACTION DESIGN

Implement subtle and meaningful interactions.

Examples:

- Button hover and active states.
- Input focus states.
- Inline form validation.
- Loading indicators.
- Image upload previews.
- Clear success and error feedback.
- Smooth but restrained transitions.

Animation duration: approximately 150–200ms.

Animations must never interfere with accessibility or usability.

7. RESPONSIVE DESIGN

Mobile-first implementation is mandatory.

On mobile:

- Navigation must be compact.
- Hero content must remain readable.
- Complaint form must occupy the available width.
- Input fields must be easy to tap.
- Buttons must have sufficient touch targets.
- No horizontal overflow.
- Avoid unnecessarily long scrolling before reaching the main form.

The complaint form must remain the central focus on every screen size.

8. ENGINEERING REQUIREMENTS

Before implementation:

1. Inspect the existing project structure.
2. Identify the current frontend stack and styling conventions.
3. Reuse existing components and dependencies when appropriate.
4. Do not introduce unnecessary libraries.
5. Do not modify unrelated application functionality.
6. Keep the implementation modular and maintainable.
7. Separate reusable UI components where appropriate.
8. Preserve existing backend contracts and authentication mechanisms.

Do not invent backend endpoints or database structures.

If an integration is not yet available, implement the UI with clearly isolated integration points rather than fabricating a working backend.

9. FINAL DESIGN EXPECTATION

The homepage should communicate one thing immediately:

Citizens can report problems without complicated procedures.

Prioritize:

1. Usability.
2. Clarity.
3. Trust.
4. Accessibility.
5. Visual consistency.
6. Aesthetic quality.

Do not turn this into a generic SaaS landing page.

Create a distinctive, modern, Swiss-inspired civic technology interface with Forest Green as its primary visual identity.

The final implementation must be responsive, consistent, accessible, and ready for integration with the existing application.