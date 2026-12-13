# Technical Architecture — The Daily Brew

**Status:** Draft  
**Initial architecture:** Static-first Next.js application

## 1. Architecture overview
The first release is a frontend-focused website. Content is stored locally in typed data modules. Next.js renders the marketing pages and digital menu; no database or authentication is required for the demo.

## 2. Proposed stack
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Next.js Image component for optimized local/remote images
- Vercel or another compatible platform for deployment
- Git and GitHub for source control

Exact framework and dependency versions should be selected at project initialization and committed in the lockfile.

## 3. High-level structure

```text
daily-brew/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── menu/
│   │   └── page.tsx
│   ├── our-story/
│   │   └── page.tsx
│   └── visit/
│       └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── StorySection.tsx
│   │   ├── SignatureMenu.tsx
│   │   ├── Gallery.tsx
│   │   └── VisitSection.tsx
│   └── menu/
│       ├── MenuCategoryNav.tsx
│       └── MenuItem.tsx
├── data/
│   └── menu.ts
├── public/
│   ├── images/
│   └── icons/
├── styles/
├── types/
│   └── menu.ts
├── docs/
│   ├── agent.md
│   ├── prd.md
│   ├── design.md
│   ├── architecture.md
│   └── phases.md
└── README.md
```

This is a suggested structure, not a requirement to create every folder immediately. Keep the project simpler if the implementation does not need a separate file.

## 4. Routing
- `/` — homepage and primary brand story.
- `/menu` — full digital menu; canonical QR destination.
- `/our-story` — optional dedicated story page if content warrants it.
- `/visit` — location, opening hours, and contact details.

For a smaller first iteration, story and visit content may remain sections on the home page with anchor links. The menu should have a stable, shareable route.

## 5. Content model

Example TypeScript shape:

```ts
export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "coffee" | "tea" | "cold-drinks" | "food";
  image?: string;
  dietaryNotes?: string[];
  featured?: boolean;
};
```

Store menu items in `data/menu.ts`. Keep prices numeric and format them for display in one reusable helper. All demo data must be clearly fictional until replaced with client-approved content.

## 6. Component responsibilities
- `Header`: brand identity and primary navigation.
- `Footer`: secondary navigation and contact details.
- `Hero`: opening promise, image, and primary CTA.
- `StorySection`: cafe introduction.
- `SignatureMenu`: selected featured menu items.
- `Gallery`: visual atmosphere and food photography.
- `VisitSection`: location, hours, and contact.
- `MenuCategoryNav`: menu category navigation/filtering.
- `MenuItem`: consistent accessible presentation of an individual menu item.

Components should receive content through props or typed data rather than duplicating hard-coded content.

## 7. State and interactions
- Use local React state only for simple client-side menu filtering or mobile navigation.
- Prefer anchor navigation for static sections.
- Use standard `mailto:` and `tel:` links only with valid supplied details.
- Use an external directions URL only after a real address is known.
- Do not create a fake reservation success flow. For the demo, a reservation CTA may open an email draft or point to a clearly identified external booking service.

## 8. Data and backend
No backend is required for the initial demo:
- No database.
- No authentication.
- No payment handling.
- No admin dashboard.

If a real client later needs self-service menu editing, evaluate a CMS or lightweight backend as a separate scope decision.

## 9. SEO and performance
- Set page title, description, and social metadata.
- Use descriptive image filenames and alt text.
- Optimize image dimensions and formats.
- Lazy-load below-the-fold imagery where appropriate.
- Avoid unnecessary client components.
- Use server components by default; add client components only where interaction requires them.

## 10. Security and privacy
- Do not collect personal information in the static demo.
- Do not commit API keys or secrets.
- If a real inquiry form is added later, define data handling, spam protection, and privacy messaging before launch.
- Do not expose private customer or business information in source control.

## 11. Deployment
- Push source to a GitHub repository.
- Deploy to Vercel or a compatible host.
- Configure the production domain when available.
- Test production routes, image loading, QR destination, and mobile behavior after deployment.

## 12. Future extension points
Potential additions, subject to a separate requirement:
- CMS-backed menu.
- Reservation inquiry backend.
- Analytics.
- Online ordering.
- Multi-location support.
