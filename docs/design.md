# Design Specification — The Daily Brew

**Direction:** Warm editorial cafe / premium neighborhood coffee brand  
**Status:** Draft

## 1. Creative concept
Create a cafe website that feels tactile, expressive, and welcoming. Use the bold storytelling and oversized editorial composition of the visual reference as inspiration, translated into a warmer cafe palette.

The result should feel like a crafted hospitality brand—not a generic restaurant template and not a software product landing page.

## 2. Color system

| Token | Hex | Intended use |
|---|---|---|
| Espresso | `#4A2C20` | Main typography, dark sections, footer |
| Mocha | `#8B6248` | Secondary surfaces, labels, details |
| Latte | `#D8C3A5` | Soft panels, dividers, subtle accents |
| Warm cream | `#F5EFE5` | Main page canvas |
| White | `#FFFCF7` | Menu surfaces and image framing |
| Caramel | `#B87945` | Small accents, active states, decorative details |

Use cream as the dominant canvas, espresso for strong contrast, and caramel sparingly. Avoid using every color at equal intensity.

## 3. Typography
Use a bold, broad display face for large headlines and a clean, highly readable sans-serif for body copy and utility text.

Suggested pairings:
- Display: `Outfit` or `Manrope`, weight 700–800.
- Body / utility: `DM Sans` or `Inter`, weight 400–600.

Selected for this build: display is Outfit at 700–800, body is DM Sans at 400–600. Both load through `next/font`. Hex tokens from the table above are defined in `app/globals.css`.

Typography principles:
- Large uppercase headlines may overlap or sit close to photography when legibility remains clear.
- Use short, confident headline phrases.
- Keep body copy concise and readable.
- Use small uppercase annotations for metadata, category labels, and section markers.
- Do not reduce body text to tiny decorative sizes.

## 4. Imagery and art direction
Prioritize:
- Espresso being poured, crema, latte art, pastries, plated brunch.
- Warm natural light, wood, ceramic, linen, stone, and paper textures.
- Close-up compositions with rich but believable colors.
- Interior photographs that communicate atmosphere and scale.

Avoid:
- Generic office stock photography.
- Images with visible unrelated logos or watermarks.
- Inconsistent image treatments across sections.
- Overly orange color grading that makes food look unnatural.

Use licensed, original, or generated imagery. Do not imply that fictional imagery depicts a real cafe.

## 5. Layout and components

### Header
- Compact brand wordmark.
- Simple navigation: Menu, Our Story, Visit.
- One clear action such as “Find a table” or “Explore menu”.
- On mobile, use an accessible menu control with visible focus states.

### Hero
- Warm cream or espresso ground.
- Oversized headline, ideally two to four short words/lines.
- Large, art-directed coffee or pastry image as the focal point.
- Small supporting statement and one primary CTA.
- Avoid a conventional two-column SaaS hero if a more expressive composition works.

### Story section
- Editorial split or asymmetrical composition.
- One strong image paired with a short brand story.
- Use a contrasting espresso or latte panel to create rhythm.

### Signature menu
- Photo-led items with clear item name, short description, and price.
- Keep item layout visually expressive but scannable.
- Do not hide prices or essential information in hover-only interactions.

### Gallery / experience
- Staggered image composition or carefully balanced grid.
- Use images to communicate atmosphere and product quality.
- Keep captions short.

### Visit section
- Clearly show address, hours, and contact details.
- Use a map/directions link only after a real address is supplied.
- Make phone and email links actionable when valid details exist.

### Footer
- Deep espresso background.
- Large wordmark or brand name.
- Compact navigation and contact information.
- Clear contrast and enough spacing for mobile.

## 6. Interaction and motion
- Use restrained hover transitions on links, buttons, and menu items.
- Optional gentle image reveal or scroll-based movement.
- Respect `prefers-reduced-motion`.
- Never make essential information depend on animation.
- Avoid excessive parallax, constant spinning, or motion that delays access to content.

## 7. Responsive behavior
- Desktop: use large type, editorial image scale, and asymmetrical section layouts.
- Tablet: reduce headline scale and simplify overlapping elements.
- Mobile: stack content in a deliberate order; prioritize menu, location, hours, and contact.
- Ensure CTAs are easy to tap and navigation remains usable.
- Avoid horizontal overflow and clipped text.

## 8. Accessibility
- Semantic headings in a logical order.
- Sufficient contrast for text and controls.
- Visible keyboard focus.
- Descriptive alt text for meaningful images; empty alt for decorative imagery.
- Accessible names for icon-only controls.
- Menu categories and filters must be keyboard operable.
- Respect reduced-motion preferences.

## 9. Design guardrails
Do:
- Use warm, natural photography.
- Keep the composition bold but legible.
- Use texture as a subtle material detail.
- Make the menu and visit information practical.

Don't:
- Copy the reference brand's exact layout, text, artwork, or assets.
- Use a generic beige template with repetitive rounded cards.
- Overuse shadows, gradients, or decorative icons.
- Invent testimonials, awards, sourcing claims, or business details.
