# Nature Treat Resort

Build an Ultra-Premium, Visually Stunning Single-Page Website for Nature Treat Resort, Sadhupul, Chail, Himachal Pradesh

Create an exceptionally beautiful, premium, modern, fully responsive SINGLE-PAGE HOTEL AND RESORT WEBSITE for Nature Treat Resort, located at Village Dochi, Post Office Sadhupull, Tehsil Kandaghat, Chail, Himachal Pradesh.

The website must look like a professionally designed luxury Himalayan boutique resort website.

I want an outstanding visual experience. The design should feel expensive, elegant, immersive, welcoming, and memorable.

The final result should look like a premium hospitality brand website, not a basic hotel template.

Prioritize:

Stunning UI and UX.
Cinematic Himalayan photography.
Premium typography.
Beautiful layouts.
Elegant animations.
Luxury accommodation showcases.
Immersive resort storytelling.
A seamless booking enquiry experience.
Excellent mobile responsiveness.
1. CRITICAL IMAGE RULES – NO JSON IMAGES

This requirement is extremely important.

NEVER CONVERT IMAGES INTO JSON.

Do not create:

images.json
image.json
gallery.json
Any JSON image configuration.
Base64 image storage.
JSON image arrays or objects.
Dynamic JSON-based image mapping.

Do not use Unsplash, Pexels, random stock image URLs, or external image APIs.

Use original local photographs directly.

First inspect the entire src/assets/ directory and identify all available photographs.

Use the exact existing image filenames and extensions.

Import images directly into React components.

Example:

jsx
import resortExterior from "./assets/resort-exterior.jpg";
import woodenRoom from "./assets/wooden-room.png";
import swissTent from "./assets/swiss-tent.webp";
import pineForest from "./assets/pine-forest.jpg";

<img src={resortExterior} alt="Nature Treat Resort" />
<img src={woodenRoom} alt="Wooden accommodation" />


These are examples only. Use actual filenames available in the project.

Important:

Preserve original image formats.
Do not convert images to JSON.
Do not convert photographs to Base64.
Do not unnecessarily rename images.
Import images directly using ES module imports.
Use imported image variables directly in JSX.
Use CSS backgrounds only when appropriate.
Never use random external images.

If some sections do not have suitable photographs, create beautiful CSS-based designs instead of using unrelated stock images.

FINAL RULE: DIRECT LOCAL IMAGE IMPORTS ONLY. ZERO JSON IMAGE MANAGEMENT.

2. VERIFIED BUSINESS INFORMATION

Use this information throughout the website.

Business Name: Nature Treat Resort

Hindi Name: नेचर ट्रीट रिसॉर्ट

Category: 2-Star Hotel / Hillside Resort

Address: Village Dochi Post Office Sadhupull Tehsil Kandaghat, Chail, Himachal Pradesh 173215, India.

Phone: +91 91293 00073

Rating: 4.7/5

Google Reviews: 472 reviews

Website: http://www.naturetreatresort.com/

Google Maps: https://www.google.com/maps/search/?api=1&query=Nature+Treat+Resort+Sadhupul+Chail

Google Maps Embed:

HTML
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3420.4835793070906!2d77.15688451120997!3d30.984890574357266!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39057fdb549950e3%3A0x5228a3e730c9e0db!2sNature%20Treat%20Resort!5e0!3m2!1sen!2sin!4v1798518872101!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>

3. PREMIUM DESIGN DIRECTION

Create a luxury Himalayan resort visual identity.

Color Palette
Deep Forest Green: #183B2D
Dark Pine: #10271F
Warm Cream: #F7F3EA
Ivory: #FFFDF8
Natural Beige: #D9CBB5
Earthy Brown: #80634A
Muted Gold: #C5A46D
Typography

Use:

Elegant serif fonts for headings.
Modern sans-serif fonts for body content.
Large editorial typography.
Beautiful letter spacing.
Sophisticated heading hierarchy.

Suggested fonts:

Playfair Display.
Cormorant Garamond.
DM Sans.
Overall Aesthetic

Think of an international luxury mountain resort website.

The website should feature:

Cinematic photography.
Immersive full-screen sections.
Elegant white space.
Premium accommodation cards.
Sophisticated image galleries.
Soft shadows.
Refined borders.
Subtle animations.
Beautiful hover interactions.
Consistent spacing.

Avoid:

Generic hotel templates.
Excessive gradients.
Cluttered layouts.
Cheap-looking buttons.
Excessive animations.
Overloaded information.
4. WEBSITE STRUCTURE – SINGLE PAGE ONLY

Create one complete homepage with all sections.

Do not create additional routes or separate pages.

SECTION 1: Luxury Hero Section

Create an absolutely stunning full-screen hero section.

Use the best available original resort photograph as the hero background.

Requirements:

Full viewport cinematic photography.
Dark transparent overlay.
Large elegant heading.
Beautiful introductory text.
Premium call-to-action buttons.
Smooth entrance animation.
Subtle image zoom.
Responsive hero layout.
Elegant scroll-down indicator.

If multiple suitable photographs are available, implement an automatic 3–4 image slider with smooth transitions.

Hero Content

Small top label:

NATURE TREAT RESORT · SADHUPUL · CHAIL

Main heading:

Escape to the Beauty of the Mountains.

Supporting description:

"Discover a peaceful hillside retreat surrounded by beautiful pine forests, cozy wooden stays, scenic landscapes, and the warm hospitality of Himachal Pradesh."

Buttons:

Explore The Resort
Book Your Stay
Call Now

Add a small elegant rating indicator:

⭐ 4.7/5 · 472 Google Reviews

The hero must immediately create a premium first impression.

SECTION 2: Sticky Premium Navigation

Create a transparent navbar over the hero.

When scrolling:

Change background to forest green or warm ivory.
Add a subtle shadow.
Smooth transition.
Keep the navigation sticky.

Navigation items:

Home
About
Accommodation
Experiences
Gallery
Location
Contact

Add a highlighted Book Now button.

Mobile:

Elegant hamburger menu.
Smooth mobile navigation.
Easy-to-tap links.
Close menu after navigation.

All navigation links must scroll to their respective homepage sections.

SECTION 3: About Nature Treat Resort

Create a sophisticated two-column editorial section.

Left:

Large resort photograph.
Small overlapping secondary image if suitable.
Elegant rounded image corners.

Right: Heading:

A Little Escape. A Beautiful Experience.

Content:

"Nestled among the peaceful hills near Sadhupul on the way to Chail, Nature Treat Resort offers a refreshing escape from everyday life. Surrounded by pine forests and natural beauty, the resort brings together cozy accommodation, beautiful outdoor spaces, and memorable mountain experiences."

Highlight:

Peaceful hillside location.
Pine forest surroundings.
Wooden rooms and tents.
Family-friendly accommodation options.
Outdoor lawns and seating.
Convenient access to Sadhupul and Chail.

Include a beautiful Explore Accommodation CTA.

SECTION 4: Accommodation – Stay Your Way

This should be one of the most visually impressive sections.

Heading:

Find Your Perfect Mountain Hideaway.

Subtitle:

"From cozy wooden rooms to charming tent stays, discover accommodation designed for peaceful mountain moments."

Create beautiful premium accommodation cards for:

Classic Tents
Garden view options.
Sit-out options where available.
Unique outdoor-inspired accommodation.
Deluxe Rooms
Comfortable accommodation.
Relaxing interiors.
Super Deluxe Rooms
Enhanced accommodation experience.
Premium Rooms
Premium room option for a relaxing stay.
Family Suites
Accommodation option suitable for families.
Wooden Room Accommodation
Warm wooden interiors.
Mountain resort atmosphere.

For each card:

Original local photograph.
Elegant title.
Short description.
Subtle hover zoom.
Premium enquiry button.
Beautiful card shadows.

Do not invent room sizes, bed configurations, or unverified facilities.

Pricing Display

Use an elegant starting-price section:

"Stay options starting from approximately ₹1,516 per night."

Mention:

"Rates vary according to room category, dates, booking platform, and availability. Contact the resort for the latest direct booking tariff."

Do not present outdated rates as guaranteed live prices.

Do not invent discounts.

SECTION 5: Nature, Views & Outdoor Experience

Create a large cinematic visual section.

Heading:

Where Nature Becomes Your Nearest Neighbour.

Supporting text:

"Wake up to fresh mountain air, enjoy peaceful pine forest surroundings, and spend your evenings in the beauty of the outdoors."

Feature:

Pine forest atmosphere.
Beautiful outdoor spaces.
Garden and lawn seating.
Scenic surroundings.
Peaceful hillside environment.

Use original local photographs.

Create a visually immersive image layout with overlapping photographs and elegant typography.

Add subtle parallax movement where performance permits.

SECTION 6: Experiences & Activities

Create a premium experience showcase.

Include:

Bonfire Evenings

Enjoy outdoor evenings around a bonfire, subject to availability and applicable arrangements.

Camping Experience

Discover the charm of an outdoor-inspired hillside stay.

Outdoor Dining

Relax in beautiful outdoor seating spaces.

Family Gatherings

Outdoor lawn spaces for group gatherings and celebrations.

Adventure Activities

Adventure experiences where offered and available.

Pet-Friendly Stay

Pets are reported as allowed on the property. Guests should confirm the current pet policy before arrival.

Use beautiful cards, original photographs, and elegant icons.

Do not promise specific activities or availability without confirmation.

SECTION 7: Restaurant & Dining

Create an elegant restaurant showcase.

Heading:

Good Food. Beautiful Views. Memorable Moments.

Description:

"Enjoy a relaxing dining experience during your mountain getaway, with on-site restaurant facilities and room service."

Highlight:

On-site restaurant.
Room service.
Outdoor seating.
Dining experience in a peaceful hillside setting.

Use actual dining photographs if supplied.

If no dining photographs exist, use a beautiful CSS-based visual design rather than unrelated external images.

Do not invent a menu, food prices, or specific cuisines.

SECTION 8: Amenities & Facilities

Create an attractive icon-based premium grid.

Include the following reported features:

Comfortable Accommodation.
On-site Restaurant.
Room Service.
Free Wi-Fi.
Free On-site Parking.
Outdoor Lawns.
Outdoor Seating.
Bonfire Arrangements.
Camping Experiences.
Family Group Setups.
Pet-Friendly Property.

Use Lucide icons.

Important: Room heaters and mineral water may incur additional charges depending on the booking package.

Clearly mention that facilities and charges should be confirmed directly with the resort.

SECTION 9: Explore Nearby Destinations

Heading:

Discover the Beauty Beyond the Resort.

Create beautiful destination cards for:

Sadhupul

A scenic destination known for its river crossing and surrounding mountain atmosphere.

Chail Wildlife Sanctuary

Discover the natural beauty and wildlife surroundings of Chail.

Chail Palace

Explore the heritage and architecture of this famous hill destination.

Shimla

Discover the charm of Shimla, its shopping streets, and mountain atmosphere.

Use actual local images if available.

Display approximate reported travel information:

Sadhupul River crossing: approximately 1–2.9 km.
Chail Wildlife Sanctuary: approximately 12.4 km.
Chail Palace: approximately 15.4 km.
Shimla Mall Road: approximately 28–35 km.

Mention that distances and travel times are approximate and depend on the selected route and road conditions.

Do not invent travel times for destinations.

SECTION 10: Guest Reviews & Reputation

Create an elegant guest feedback section.

Large rating display:

4.7 / 5

472 Google Reviews

Add five visual stars.

Show elegant feedback highlights based on supplied business information and verified review themes only.

Do not fabricate:

Guest names.
Guest photographs.
Review quotations.
Individual review dates.
Additional ratings.

Use a premium editorial review layout.

Add a button:

Read Reviews on Google

Link it to the resort's Google Maps listing or verified review page.

SECTION 11: Photo Gallery

Create a stunning editorial-style image gallery.

Use every suitable original photograph from src/assets/.

Layout:

Asymmetric image grid.
Large feature photographs.
Smaller supporting photographs.
Beautiful rounded corners.
Smooth image hover zoom.
Click-to-open lightbox.
Previous and next navigation.
Close button.
Escape-key support.
Mobile-friendly gallery.

Directly import every image.

Example:

jsx
import imageOne from "./assets/image-one.jpg";
import imageTwo from "./assets/image-two.png";


Use these imports directly in JSX.

Never create JSON-based image arrays, mappings, or gallery configurations.

SECTION 12: Booking Enquiry Section

Create a beautiful premium booking section.

Use a dark forest-green background with elegant typography and subtle resort photography.

Heading:

Your Mountain Escape Starts Here.

Supporting text:

"Planning a relaxing getaway? Share your travel details with us and connect directly with Nature Treat Resort."

Booking Form

Fields:

Full Name.
Mobile Number.
Check-in Date.
Check-out Date.
Adults.
Children.
Accommodation Preference.
Additional Message.

Accommodation preference:

Classic Tent.
Deluxe Room.
Super Deluxe Room.
Premium Room.
Family Suite.
Wooden Room.
Not Sure Yet.

Button:

Send Booking Enquiry

Functional Requirements
Validate required fields.
Validate phone number.
Prevent past check-in dates.
Ensure check-out is after check-in.
Show success and error messages.
Make the form mobile-friendly.

Use WhatsApp enquiry integration as the fallback.

WhatsApp number:

919129300073

On submission:

Collect the entered details.
Format a professional WhatsApp enquiry message.
Open WhatsApp with the complete enquiry.
Never claim that the booking is confirmed.

Display:

"Your enquiry will be shared with the resort. Room availability and final pricing will be confirmed directly by the property."

Do not invent real-time availability.

SECTION 13: Check-in & Check-out

Create a small premium information section.

Display:

Check-in: 12:00 PM – 2:00 PM

Check-out: 11:00 AM

Add a subtle note:

"Please confirm your preferred arrival time and any special arrangements directly with the resort."

SECTION 14: Contact & Location

Heading:

Find Your Way to Nature.

Create a beautiful two-column layout.

Left column:

Nature Treat Resort

Village Dochi, Post Office Sadhupull, Tehsil Kandaghat, Chail, Himachal Pradesh 173215, India.

Phone: +91 91293 00073

Website: www.naturetreatresort.com

Add:

Call Now.
Get Directions.
Visit Website.

Phone link:

tel:+919129300073

Website:

http://www.naturetreatresort.com/

Google Maps:

https://www.google.com/maps/search/?api=1&query=Nature+Treat+Resort+Sadhupul+Chail

Right column:

Embed the exact supplied Google Maps iframe.

Make it responsive with beautiful rounded corners and a premium shadow.

SECTION 15: Premium Footer

Create a sophisticated dark forest-green footer.

Include:

Nature Treat Resort logo or elegant text branding.
Short resort description.
Quick navigation links.
Accommodation links.
Contact information.
Phone number.
Full address.
Website link.
Google Maps directions.
Social media icons only if actual links are available.

Copyright:

© 2026 Nature Treat Resort. All Rights Reserved.

5. PREMIUM UI/UX ANIMATIONS

Make the website feel alive and professionally crafted.

Implement:

Smooth scrolling.
Sticky navigation.
Transparent-to-solid navbar transition.
Hero image carousel.
Elegant fade-in animations.
Scroll-triggered reveal animations.
Subtle parallax.
Image hover zoom.
Card hover elevation.
Animated buttons.
Smooth lightbox transitions.
Mobile navigation animations.
Floating WhatsApp enquiry button.
Floating mobile call button.
Elegant section transitions.

Use lightweight animations with CSS and IntersectionObserver or an already-installed animation library.

Respect prefers-reduced-motion.

Avoid excessive motion that affects performance.

6. RESPONSIVE DESIGN

The entire website must be perfectly responsive.

Support:

Large desktop.
Standard desktop.
Laptop.
Tablet.
Mobile phones.

Mobile requirements:

Beautiful cropped hero imagery.
Easy navigation.
Readable headings.
Properly stacked accommodation cards.
Responsive gallery.
Full-width booking CTA.
Easy form input.
Floating call and WhatsApp buttons.
No horizontal scrolling.
No overlapping content.

Do not simply shrink the desktop design. Design the mobile experience properly.

7. TECHNICAL REQUIREMENTS
Inspect the existing project before editing.
Maintain existing framework and architecture.
Use React components.
Use clean reusable components.
Use Lucide icons if available.
Use semantic HTML.
Use proper image alt attributes.
Add SEO metadata.
Add Hotel and LocalBusiness structured data using verified business information.
Add Open Graph metadata.
Optimize image rendering.
Use lazy loading for below-the-fold images.
Avoid unnecessary dependencies.
Ensure all buttons and links work.
Use accessible color contrast.
Prevent console errors.
Keep the website fast and lightweight.

Suggested SEO title:

Nature Treat Resort Chail | Luxury Mountain Stay Near Sadhupul

Suggested meta description:

Experience Nature Treat Resort near Sadhupul, Chail, Himachal Pradesh. Discover cozy wooden rooms, Swiss tents, pine forest surroundings, outdoor dining, and a peaceful hillside getaway.

8. IMPORTANT DESIGN QUALITY REQUIREMENTS

This is the most important creative instruction.

I do not want an ordinary website.

I want a website that makes visitors say:

"Wow! This resort website looks absolutely beautiful!"

Pay special attention to:

The first-screen hero experience.
Premium typography.
Cinematic photographs.
Accommodation card design.
Consistent spacing.
Beautiful image compositions.
Elegant color combinations.
Booking enquiry experience.
Mobile responsiveness.
Overall visual consistency.

Make the website look like a professionally designed international boutique resort website.

Do not make every section look identical.

Use different visual compositions, alternating backgrounds, editorial image layouts, and beautiful content arrangements.

The website must feel unique to Nature Treat Resort.

9. FINAL PROJECT VERIFICATION

Before finishing:

Inspect all existing project files.
Inspect the complete src/assets/ directory.
Identify and use actual supplied photographs.
Import images directly into React.
Verify all image paths.
Ensure no JSON image configuration exists.
Search the project for Base64 image storage and JSON-based image handling.
Test the hero carousel.
Test sticky navigation.
Test mobile navigation.
Test booking form validation.
Test WhatsApp enquiry functionality.
Test phone and website links.
Test Google Maps embed.
Check desktop, tablet, and mobile layouts.
Fix all visual issues and console errors.
FINAL NON-NEGOTIABLE INSTRUCTIONS
Build ONE complete single-page website.
Do not create additional routes.
Do not use JSON for images.
Do not create images.json or gallery.json.
Do not convert photographs to Base64.
Do not use random stock photographs.
Use actual local photographs.
Import PNG, JPG, JPEG, and WEBP files directly.
Use premium UI/UX throughout.
Make every interactive element functional.
Do not invent facilities, room details, testimonials, or booking availability.

Create something visually exceptional, luxurious, modern, immersive, and memorable. Make Nature Treat Resort look like a premium Himalayan destination worth visiting.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1f5f2132-29d4-41c3-8ca6-9067f6a43d22).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
