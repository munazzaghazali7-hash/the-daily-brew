# Implementation Phases — The Daily Brew

**Approach:** Build a polished, deployable demo in small milestones. Complete and verify each phase before moving on.

## Phase 0 — Project setup and decisions
**Goal:** Establish the working project and remove avoidable ambiguity.

Tasks:
- Create the Next.js App Router project with TypeScript and Tailwind CSS.
- Initialize Git and the GitHub repository.
- Confirm folder structure and code conventions.
- Add the five project documents under `docs/`.
- Select fonts and establish color tokens.
- Create a content checklist for menu, story, location, hours, and contact.

Acceptance criteria:
- Project runs locally.
- TypeScript and Tailwind work.
- Repository has a clean initial commit.
- Brand tokens and fonts are documented.

## Phase 1 — Visual foundation and shared layout
**Goal:** Build the design system and site frame.

Tasks:
- Add global colors, typography, spacing, and responsive utilities.
- Build the header and footer.
- Establish button, link, label, and image treatments.
- Create responsive navigation.
- Add page metadata and favicon/wordmark placeholder.

Acceptance criteria:
- Shared layout works on mobile and desktop.
- Navigation links resolve.
- Keyboard focus is visible.
- Visual foundation matches `design.md`.

## Phase 2 — Homepage experience
**Goal:** Deliver the core brand story.

Tasks:
- Build the hero with oversized editorial typography and a focal image.
- Add the story section.
- Add featured menu items.
- Add gallery / cafe experience section.
- Add visit preview and primary CTAs.
- Refine section transitions and image composition.

Acceptance criteria:
- Homepage communicates the cafe identity immediately.
- All major sections are present.
- CTA destinations work.
- No horizontal overflow at mobile widths.

## Phase 3 — Digital menu and QR route
**Goal:** Make the menu practical and easy to scan on a phone.

Tasks:
- Define typed menu data.
- Build the menu page.
- Add category navigation or filtering.
- Display item name, description, and price clearly.
- Add dietary notes only when supplied and verified.
- Generate a QR code that points to the deployed `/menu` route after deployment.

Acceptance criteria:
- Menu is readable on small screens.
- Category interaction works by mouse and keyboard.
- QR code resolves to the production menu URL.
- No demo item is presented as real client inventory.

## Phase 4 — Visit information and polish
**Goal:** Complete the customer journey and improve quality.

Tasks:
- Add address, hours, and contact placeholders or approved details.
- Add directions link only when the address is real.
- Add reservation inquiry action only with a valid destination.
- Add SEO and social metadata.
- Optimize images and loading behavior.
- Check contrast, alt text, focus states, and reduced motion.

Acceptance criteria:
- A visitor can find essential visit information.
- All contact actions use valid destinations.
- Accessibility and performance checks are completed.
- No fabricated claims or testimonials appear.

## Phase 5 — QA, deployment, and portfolio presentation
**Goal:** Publish a reliable demo and make it useful for freelance outreach.

Tasks:
- Test at mobile, tablet, laptop, and wide desktop sizes.
- Check every route, navigation item, image, and CTA.
- Test the menu QR code from a separate device.
- Fix console errors and broken assets.
- Deploy the site.
- Add screenshots and a concise case study to the developer portfolio.
- Clearly label The Daily Brew as a fictional concept project.

Acceptance criteria:
- Production deployment is accessible.
- Core customer journeys work.
- Portfolio entry explains the problem, solution, features, and tech stack.
- Demo content is not mistaken for a real cafe.

## Phase 6 — Optional client-ready extensions
Only begin this phase if a real prospect requires the capability and scope/pricing are agreed.

Possible tasks:
- CMS or menu management.
- Real reservation form and backend.
- WhatsApp integration.
- Analytics.
- Online ordering.
- Domain setup and ongoing maintenance.

Acceptance criteria:
- Requirements are confirmed with the client.
- Data handling and operational ownership are documented.
- Additional cost and delivery timeline are agreed before implementation.

## Working rule
Do not build Phase 6 features to make the demo look more complex. The priority is a beautiful, functional website and digital menu that can be shown to prospective cafe clients.
