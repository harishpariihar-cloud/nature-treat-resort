# Project memory

## Product intent & audience

- Single-page marketing website for **Nature Treat Resort**, a Himalayan boutique resort in Village Dochi, near Sadhupul, Chail, Himachal Pradesh (173215). Framework: Vite + React; single page, no additional routes.
- Audience: travelers seeking a premium mountain/forest getaway; goal is a "wow" boutique-resort site that drives direct enquiries (WhatsApp/phone) rather than online booking.
- Key conversions: booking enquiry form (WhatsApp handoff), Call Now (`tel:+919129300073`), Get Directions (Google Maps), Visit Website (`www.naturetreatresort.com`).

## Brand personality & voice

- Premium, editorial, cinematic; international boutique-resort feel — never generic or templated.
- Warm and nature-anchored ("Your Mountain Escape Starts Here", "Find Your Way to Nature").
- Honest tone: never claim confirmed bookings, real-time availability, or invented facilities/testimonials; enquiry wording states the resort confirms availability and pricing directly.

## Visual design & UX direction

- Palette: dark forest-green sections (booking, footer) alternating with light editorial sections; different visual composition per section, not identical layouts.
- Typography: serif display (Playfair Display) + sans body (DM Sans); both loaded and wired into the visual system.
- Sections built: sticky transparent→solid navbar, hero carousel, narrative, accommodations (Classic Tent, Deluxe Room, Super Deluxe, Premium Room, Family Suite, Wooden Room), experiences/amenities, reviews with individual dates, extra ratings, "Read Reviews on Google" button (links to Google Maps listing), asymmetric editorial photo gallery with lightbox (prev/next, close, Escape key, hover zoom, rounded corners), booking form, check-in/out info (12–2 PM / 11 AM), contact with responsive Google Maps embed, premium dark footer with © 2026.
- Animations: smooth scroll, IntersectionObserver reveals, parallax, hover zoom, card elevation, floating WhatsApp + mobile call buttons; respect `prefers-reduced-motion`; keep motion lightweight.
- Fully responsive: mobile-first stacking, cropped hero imagery, full-width CTAs, no horizontal scroll or overlap.

## Decisions, constraints & rationale

- All photos are local `src/assets/` files imported directly into JSX — **no JSON image arrays/config files, no Base64 images, no stock photos** (non-negotiable).
- Booking form validates required fields, phone format, past check-in dates, and check-out after check-in; submission formats a professional message and opens WhatsApp (number 919129300073 via wa.me); displays disclaimer that the resort confirms availability/pricing directly.
- Contact data (verified): phone `+91 91293 00073`, address Village Dochi / PO Sadhupull, Tehsil Kandaghat, Chail, HP 173215; Google Maps search link used for directions and reviews.
- SEO: Hotel + LocalBusiness structured data, Open Graph meta, suggested title "Nature Treat Resort Chail | Luxury Mountain Stay Near Sadhupul".
- Social icons only if real links exist; no invented content anywhere.
- Verification checklist: image paths, hero carousel, sticky/mobile nav, form validation, WhatsApp handoff, links, map embed, responsive layouts, no console errors.
- Final status: type check, production build, and existing tests pass; remaining npm/tooling performance warnings are pre-existing, not app errors. Final visual check in browser preview was pending (interactive preview unavailable in workspace).

## Open questions & assumptions

- WhatsApp enquiry is a fallback/no backend — assume direct WhatsApp handoff remains acceptable.
- Verified review page URL for "Read Reviews on Google" assumed to be the Google Maps listing; confirm if a dedicated review link exists.
- Social media links: none confirmed; icons omitted until real URLs are provided.
- Visual/UX verification across devices pending user confirmation in a live preview.