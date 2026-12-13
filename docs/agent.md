# Agent Guide — The Daily Brew

## Project identity
The Daily Brew is a fictional, premium cafe brand used as a portfolio/demo project and as a reference implementation for freelance cafe websites.

The visual direction is warm, editorial, tactile, and photography-led. It borrows the *design language* of bold product-editorial websites—oversized typography, dramatic imagery, strong section transitions, and carefully composed layouts—without copying another brand's name, artwork, copy, or proprietary assets.

## Product goals
- Make the cafe feel memorable and worth visiting.
- Let visitors discover signature drinks and food quickly.
- Make practical information (location, hours, contact) easy to find.
- Provide a mobile-friendly digital menu that can be opened from a QR code.
- Demonstrate polished frontend implementation suitable for a real small-business client.

## Audience
- Local customers deciding where to meet, work, or have coffee.
- First-time visitors looking for the menu, location, and opening hours.
- Returning customers who scan a table or counter QR code to view the menu.

## Brand and visual rules
- Primary canvas: warm cream / beige (`#F5EFE5`).
- Primary text and dark surfaces: espresso brown (`#4A2C20`).
- Supporting brown: mocha (`#8B6248`).
- Soft accent: latte beige (`#D8C3A5`).
- Use caramel tones sparingly for small accents and interaction states.
- Prefer rich, natural-light cafe photography and close-up food/drink imagery.
- Use oversized, confident display typography with a restrained supporting typeface.
- Use subtle paper grain or coffee-inspired texture only when it improves the composition.
- Avoid generic SaaS layouts, excessive cards, neon colors, heavy shadows, and over-decoration.
- Maintain strong contrast and readable type at every viewport size.

## Technical direction
- Next.js with TypeScript.
- Tailwind CSS for styling.
- Use semantic HTML and reusable React components.
- Keep the first release frontend-focused. Do not add a database, authentication, or payment system unless the scope changes.
- Store menu content in a typed local data file so it can be updated without editing layout components.
- Use environment variables only for genuine secrets or external service configuration. Never commit secrets.

## Working agreements
1. Read `prd.md`, `design.md`, `architecture.md`, and `phases.md` before making significant changes.
2. Build the smallest complete version of the current phase; do not implement future-phase features early.
3. Reuse components where patterns repeat, but do not abstract one-off sections unnecessarily.
4. Keep content and presentation separate where practical.
5. Prefer accessible, responsive behavior over visual tricks.
6. Do not invent real-world cafe details. This is a fictional concept; use clearly fictional copy, menu items, prices, and contact details, or mark replaceable fields as placeholders.
7. Do not use copyrighted third-party brand assets. Use licensed, generated, or original imagery.
8. Check mobile, tablet, and desktop layouts before calling a phase complete.

## Definition of done
A task is complete when:
- It matches the agreed requirements and visual direction.
- It works at mobile and desktop widths.
- Navigation and calls to action work.
- Interactive elements have keyboard-accessible states.
- There are no obvious console errors or broken assets.
- Relevant documentation is updated.
