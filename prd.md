````md id="prolotus-single-page-whatsapp"
# PROLOTUS — Premium Single Landing Page (Frontend Only)

## PROJECT GOAL

Build a **luxury, modern, cinematic single-page website** for **Prolotus Salon**.

This project is **frontend only**.

No backend.  
No booking page.  
No database.  
No multi-page website.

All CTA buttons should redirect to:

```txt
WhatsApp Chat
````

Use this format:

```txt
https://wa.me/91XXXXXXXXXX
```

---

# WEBSITE FEEL

The website must feel:

* Premium
* Elegant
* Masculine luxury
* Stylish
* Smooth
* Cinematic
* Editorial
* Interactive
* Expensive
* Minimal

Inspired by:

* Truus website motion style
* Luxury fashion websites
* Premium salon brands
* Apple smoothness

---

# TECH STACK

Use:

```txt
React + Vite
Tailwind CSS
Framer Motion
GSAP
Lenis Smooth Scroll
shadcn/ui
Lucide React
Zustand
LocalStorage
```

---

# COLOR PALETTE

## Light Theme

```txt
Background: #E8E8E8
Primary Text: #121212
Cards: #F4F4F4
Gold Accent: #C5A059
Muted Text: #666666
Border: #D7D7D7
```

## Dark Theme

```txt
Background: #121212
Primary Text: #FFFFFF
Cards: #1E1E1E
Gold Accent: #C5A059
Muted Text: #BBBBBB
Border: #2A2A2A
```

---

# TYPOGRAPHY

```txt
Headline Font: Noto Serif
Body Font: Manrope
```

---

# FILE STRUCTURE

```txt
src/
components/
sections/
hooks/
store/
data/
animations/

public/
images/
hero/
gallery/
services/
logo/
```

---

# WEBSITE STRUCTURE (ONE PAGE)

```txt
1. Intro Loader
2. Sticky Navbar
3. Hero Section
4. About Section
5. Services Section
6. Gallery Section
7. Why Choose Us
8. Testimonials
9. WhatsApp CTA Section
10. Footer
```

---

# 1. INTRO LOADER (TRUUS STYLE INSPIRED)

Fullscreen premium intro animation.

## Sequence

1. Black screen
2. Gold paint swipe enters diagonally
3. Handwritten "Prolotus" appears center
4. Slight wobble animation
5. Paint wipes away
6. Homepage reveals

Use:

```txt
GSAP timeline
```

Duration:

```txt
2.5 seconds max
```

Use sessionStorage so it shows once per session.

---

# 2. CUSTOM CURSOR

Desktop only.

## Cursor Style

* Small premium center dot
* Gold outlined ring
* Soft blur trail

## Bonus Effect

Scissor icon follows cursor with lag.

## Hover States

Buttons:

* scissor closes

Images:

* scissor rotates

Links:

* ring expands

Disable on mobile/tablet.

---

# 3. NAVBAR

Sticky premium glass navbar.

## Left

Logo

## Right

* Home
* Services
* Gallery
* Contact
* Theme Toggle
* Book Now

## Scroll Effect

* Navbar shrinks
* Blur increases
* Shadow appears

## Mobile

Luxury hamburger menu drawer.

All links smooth scroll to sections.

---

# 4. HERO SECTION

Fullscreen.

## Left Side

Headline:

```txt
Precision. Style. Confidence.
```

Subtext:

```txt
Premium grooming experience for modern men.
```

Buttons:

* Book Appointment
* View Services

Both buttons open WhatsApp.

## Right Side

Luxury image collage or hero image from:

```txt
/public/images/hero/
```

## Motion

* Text reveals word-by-word
* Image parallax on mouse move
* Buttons fade in after text

---

# 5. ABOUT SECTION

Two-column layout.

## Left

Premium salon image.

## Right

Headline:

```txt
Crafting Looks That Define Presence.
```

Text about quality, styling, confidence, hygiene.

## Animated Counters

* 1500+ Clients
* 5 Star Rated
* Premium Experience

Count up on scroll.

---

# 6. SERVICES SECTION

Premium grid cards.

Use local data file:

```txt
src/data/servicesData.js
```

## Example Services

* Haircut
* Beard Trim
* Hair Spa
* Hair Color
* Fade Styling
* Grooming Package

## Card Hover

* Lift upward
* Gold border glow
* Image zoom
* Arrow reveal

Each card has WhatsApp CTA.

---

# 7. GALLERY SECTION

Luxury masonry gallery.

Images from:

```txt
/public/images/gallery/
```

## Hover Effects

* Grayscale to color
* Zoom in
* Shine sweep

## Click

Open fullscreen lightbox slider.

## Categories (optional)

* Haircuts
* Fades
* Beards
* Interior

---

# 8. WHY CHOOSE US

Horizontal scroll cards.

## Cards

* Skilled Stylists
* Premium Products
* Hygienic Setup
* Latest Trends
* Relaxed Experience

Use GSAP ScrollTrigger.

---

# 9. TESTIMONIALS

Auto-sliding premium cards.

Use:

```txt
src/data/testimonialsData.js
```

Each card:

* Customer name
* Rating
* Review text

Pause on hover.

---

# 10. WHATSAPP CTA SECTION

Large luxury banner.

Headline:

```txt
Ready for your next look?
```

Subtext:

```txt
Book instantly on WhatsApp.
```

Button:

```txt
Book Now
```

Redirect to WhatsApp.

---

# 11. FOOTER

Include:

* Logo
* Phone
* Address
* Instagram
* Hours
* Copyright

---

# THEME TOGGLE

Dark / Light mode.

Animated switch.

Save preference in:

```txt
localStorage
```

---

# ADMIN PANEL (FRONTEND ONLY)

## Purpose

Simple content management page.

Route:

```txt
/admin
```

Password protected using frontend password.

Use:

```txt
VITE_ADMIN_PASSWORD=prolotus123
```

Store auth in sessionStorage.

---

# ADMIN FEATURES

## Hero Manager

Change:

* headline
* subtext
* hero images

## Services Manager

Edit:

* title
* description
* price
* image path

## Gallery Manager

Manage image paths from public folder.

Example:

```txt
/gallery/fade1.jpg
/gallery/interior2.jpg
```

## Testimonials Manager

Edit reviews.

## Contact Manager

Edit:

* phone
* WhatsApp number
* address
* Instagram URL

## Theme Manager

Edit colors / logo text.

Save all edits in localStorage.

---

# IMAGE SYSTEM

All images manually stored in:

```txt
public/images/
```

Recommended folders:

```txt
public/images/hero/
public/images/gallery/
public/images/services/
public/images/logo/
```

Admin only references filenames.

No uploads required.

---

# REQUIRED ANIMATIONS

## Global

* Lenis smooth scroll
* Fade up reveals
* Text stagger reveals
* Section mask reveals
* Magnetic buttons
* Parallax hero image

## Buttons

* Lift on hover
* Gold glow
* Spring click

## Cards

* Tilt effect
* Shadow depth

## Inputs

* Animated borders

---

# RESPONSIVE DESIGN

Must look premium on:

* Mobile
* Tablet
* Desktop

## Mobile Rules

* Disable custom cursor
* Optimized spacing
* Smooth menu drawer
* Fast loading

---

# PERFORMANCE

Use:

* Lazy load images
* Optimized assets
* Code splitting
* Use transform animations only
* Keep smooth FPS

---

# SEO

Add:

* Meta title
* Meta description
* Open Graph tags
* Favicon
* Schema markup (local business)

---

# ACCESSIBILITY

Include:

* Focus states
* Keyboard nav
* Contrast safe colors
* Reduced motion mode

---

# IMPORTANT COMPONENTS

```txt
LoaderIntro
Navbar
ThemeToggle
CustomCursor
HeroSection
AboutSection
ServicesSection
GallerySection
WhyChooseUs
TestimonialsSection
WhatsAppCTA
Footer
AdminPanel
LightboxModal
PremiumButton
SectionHeading
```

---

# WHATSAPP BUTTON LINKING

Use one constant file:

```txt
src/data/config.js
```

```js
export const whatsappLink = "https://wa.me/91XXXXXXXXXX";
```

Use on every CTA button.

---

# FINAL DESIGN RULES

Rounded Corners:

```txt
2xl
```

Spacing:

```txt
Luxury airy spacing
```

Shadows:

```txt
Soft premium shadows
```

Animations:

```txt
Elegant subtle never flashy
```

---

````md id="prolotus-single-page-whatsapp-continued"
# CONTINUED — ADVANCED EXECUTION DETAILS

---

# HERO SECTION (ADVANCED)

## Layout

Desktop:

```txt
Left: 45%
Right: 55%
````

Mobile:

```txt
Stacked layout
Text first
Image second
```

## Hero Image Ideas

Use layered collage:

```txt
1 large portrait
2 stacked smaller cards
1 floating badge
```

## Floating Badge Example

```txt
Premium Grooming Since 20XX
```

## Entrance Animation

* Headline reveals line by line
* Subtext fades upward
* Buttons stagger in
* Images scale from 1.1 to 1

---

# NAVBAR MICRO INTERACTIONS

## Logo Hover

* slight rotate
* glow accent

## Link Hover

Underline slides in from left.

## CTA Button

Gold shimmer passes on hover.

---

# ABOUT SECTION DETAILS

## Layout

Use overlapping image block with frame border.

## Text Motion

Each paragraph fades upward on scroll.

## Counters Style

Large serif numbers.

Example:

```txt
1500+
5★
Elite Care
```

---

# SERVICES SECTION ADVANCED

## Card Layout

Top:

Image

Middle:

Title + Description

Bottom:

Price + WhatsApp button

## Hover Motion

* Card raises
* Shadow deepens
* Image zooms
* Gold line expands

## Recommended Grid

Desktop:

```txt
3 columns
```

Tablet:

```txt
2 columns
```

Mobile:

```txt
1 column
```

---

# GALLERY SECTION ADVANCED

## Masonry Heights

Use mixed card heights:

```txt
short
medium
tall
wide
```

## Lightbox Features

* next / previous arrows
* close button
* ESC support
* swipe mobile
* image preload next item

## Premium Hover

Add text overlay:

```txt
Prolotus Studio
```

---

# WHY CHOOSE US SECTION

## Horizontal Cards

Cards slide while scrolling vertically.

Each card includes:

* icon
* heading
* short line

Example:

```txt
Precision Cuts
Luxury Products
Clean Standards
Modern Trends
Relaxed Experience
```

---

# TESTIMONIALS SECTION ADVANCED

## Layout Options

Use continuous marquee or slider.

## Card Design

* rounded corners
* glass background
* subtle border
* gold stars

## Motion

Auto play slow.
Pause on hover.

---

# WHATSAPP CTA SECTION ADVANCED

## Background

Use dark premium texture / gradient.

## Center Content

Headline:

```txt
Your Next Look Starts Here
```

Subtext:

```txt
Message us directly for instant booking.
```

Button:

```txt
Chat on WhatsApp
```

## Add Pulse Ring

Very subtle around button.

---

# FOOTER ADVANCED

## Columns

```txt
Brand
Contact
Hours
Social
Quick Links
```

## Bottom Strip

```txt
© Prolotus. All rights reserved.
Designed with premium intent.
```

---

# ADMIN PANEL ADVANCED

## Route

```txt
/admin
```

## Auth Logic

Password prompt screen.

If correct:

```txt
sessionStorage.setItem("admin_auth","true")
```

Logout clears it.

---

# ADMIN UI LAYOUT

Desktop:

```txt
Sidebar + Main Content
```

Mobile:

```txt
Drawer Sidebar
```

## Sidebar Items

```txt
Dashboard
Hero
Services
Gallery
Testimonials
Contact
Theme
Logout
```

---

# ADMIN HERO SETTINGS

Fields:

* Headline
* Subheadline
* CTA Text
* Hero image list

Preview updates instantly.

---

# ADMIN SERVICES SETTINGS

For each service:

* Title
* Description
* Price
* Image path
* Sort order
* Show / Hide

Buttons:

```txt
Add New
Delete
Duplicate
```

---

# ADMIN GALLERY SETTINGS

Manage paths only.

Example:

```txt
/images/gallery/fade1.webp
/images/gallery/interior3.jpg
```

Controls:

* add item
* remove item
* reorder
* category select

---

# ADMIN TESTIMONIAL SETTINGS

Fields:

* Name
* Review
* Rating
* Show / Hide

---

# ADMIN CONTACT SETTINGS

Fields:

* Phone
* WhatsApp number
* Address
* Instagram
* Opening Hours

---

# ADMIN THEME SETTINGS

Editable values:

```txt
Primary Background
Card Background
Text Color
Gold Accent
Logo Text
```

Save to localStorage.

---

# DATA PERSISTENCE

Use helper:

```txt
useLocalStorage(key, defaultValue)
```

## Keys Example

```txt
prolotus_site_config
prolotus_services
prolotus_gallery
prolotus_reviews
prolotus_theme
```

---

# RECOMMENDED DATA FILES

```txt
src/data/defaultConfig.js
src/data/defaultServices.js
src/data/defaultGallery.js
src/data/defaultTestimonials.js
```

Use as fallback when localStorage empty.

---

# ANIMATION SYSTEM

## GSAP Use For

* Loader intro
* ScrollTrigger horizontal sections
* Image reveal masks
* Navbar shrink

## Framer Motion Use For

* Buttons
* Route/admin transitions
* Cards
* Modal animations

## Lenis Use For

* Smooth scrolling globally

---

# PERFORMANCE RULES

## Images

Use:

```txt
.webp preferred
```

Compress before upload.

## Lazy Load

All below-fold images.

## Avoid

* giant videos
* too many shadows
* too many simultaneous animations

---

# MOBILE EXPERIENCE DETAILS

## Hero

Center align text.

## Buttons

Full width stacked.

## Gallery

2 columns or stacked cards.

## Navbar

Slide-in drawer with blur backdrop.

---

# SEO DETAILS

## Title

```txt
Prolotus Salon | Premium Grooming Experience
```

## Description

```txt
Luxury salon experience with expert cuts, styling, beard care and premium grooming.
```

## Schema

LocalBusiness / HairSalon.

---

# CLEAN CODE RULES

* Reusable components
* Props driven sections
* Constants for text
* Avoid hardcoding repeated values
* Split animation logic into hooks

---

# FINAL VISUAL RULES

## Do NOT Use

* random neon colors
* cheap gradients
* cluttered layouts
* bouncy childish motion
* stock template look

## MUST Use

* whitespace
* strong typography
* subtle motion
* gold accent restraint
* premium photography focus

---
````md id="prolotus-single-page-whatsapp-final-continuation"
# FINAL CONTINUATION — IMPLEMENTATION BLUEPRINT

---

# EXACT SECTION ORDER (HIGH CONVERSION)

```txt
1. Loader Intro
2. Navbar
3. Hero
4. Social Proof Strip
5. About
6. Services
7. Why Choose Us
8. Gallery
9. Testimonials
10. WhatsApp CTA
11. Footer
````

Reason:

* Hero captures attention
* Social proof builds trust early
* Services shows value
* Gallery proves quality
* Testimonials remove doubt
* CTA converts

---

# SOCIAL PROOF STRIP

Thin elegant strip below hero.

Auto-scrolling text:

```txt id="b2gjr6"
1500+ Happy Clients • Premium Styling • 5 Star Rated • Hygienic Setup • Modern Trends
```

Use subtle marquee animation.

---

# HERO CONVERSION DETAILS

## CTA Buttons

Primary:

```txt id="06l8rb"
Book on WhatsApp
```

Secondary:

```txt id="lb0jif"
See Services
```

## Trust Microcopy Under CTA

```txt id="p8jzqv"
Fast replies • Easy booking • Friendly service
```

---

# PREMIUM VISUAL EFFECTS

## Gold Accent Rule

Use gold only for:

* buttons
* dividers
* icons
* highlights
* hover states

Do NOT overuse.

## Glass Effect Use

Only navbar / testimonials / floating cards.

## Shadow Rule

Soft and diffused.

---

# SCROLL REVEAL TIMING

## Each Section

```txt id="n9dr3w"
opacity: 0 → 1
y: 40 → 0
duration: 0.8
ease: power3.out
```

Stagger children by:

```txt id="0e5h9f"
0.08s
```

---

# HERO IMAGE RECOMMENDATION

Use strongest salon image first.

If multiple images:

```txt id="d5a2r0"
main hero image
beard trim closeup
interior premium chair
finished haircut portrait
```

---

# IMAGE NAMING SYSTEM

Use consistent names:

```txt id="f20v1t"
hero-1.webp
hero-2.webp
service-haircut.webp
service-beard.webp
gallery-01.webp
gallery-02.webp
logo-white.png
logo-dark.png
```

---

# ADMIN CONTENT STRATEGY

Client can update content by changing values in admin panel.

## Most Useful Editable Fields

```txt id="vw7l0t"
Headline
Subheadline
Phone
WhatsApp
Address
Hours
Instagram
Services
Prices
Gallery paths
Testimonials
```

---

# WHATSAPP LINK GENERATOR

Use helper function:

```js id="6zv5ra"
const getWhatsAppLink = (number, text) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
```

## Example Message

```txt id="o4y9x6"
Hi Prolotus, I'd like to book an appointment.
```

Use different prefilled messages:

### Hero Button

```txt id="vly1lm"
Hi Prolotus, I'd like to book a haircut.
```

### Services Card

```txt id="r2k0fr"
Hi Prolotus, I'm interested in Beard Trim service.
```

---

# SERVICES DATA FORMAT

```js id="hbdjv9"
[
 {
   id: 1,
   title: "Haircut",
   price: "₹299",
   desc: "Precision cut with styling finish",
   image: "/images/services/service-haircut.webp"
 }
]
```

---

# TESTIMONIAL DATA FORMAT

```js id="wkg8wa"
[
 {
   id: 1,
   name: "Rahul",
   rating: 5,
   text: "Best fade in town. Clean setup and premium service."
 }
]
```

---

# GALLERY DATA FORMAT

```js id="p2vwbm"
[
 {
   id: 1,
   category: "Haircuts",
   image: "/images/gallery/gallery-01.webp"
 }
]
```

---

# UX DETAILS THAT FEEL PREMIUM

## Buttons

Add tiny arrow icon sliding right on hover.

## Cards

Use border line that animates in.

## Images

Rounded corners + subtle zoom.

## Headlines

Use serif font for luxury feel.

## Body Text

Keep max width readable.

---

# MOBILE CONVERSION OPTIMIZATION

## Sticky Bottom CTA

On mobile only:

Fixed bottom bar:

```txt id="tt4rkc"
Book on WhatsApp
```

Always visible after hero.

## Thumb Friendly

Minimum button height:

```txt id="75g4lx"
48px
```

---

# LOADER FALLBACK RULE

If device is low power / reduced motion:

Skip complex loader and show simple fade logo.

---

# ACCESSIBILITY DETAILS

## Buttons

Must include labels:

```txt id="u9m1wl"
aria-label="Book appointment on WhatsApp"
```

## Images

Meaningful alt text:

```txt id="gk3giy"
Client fresh fade haircut by Prolotus stylist
```

---

# SPEED TARGETS

Aim for:

```txt id="b77dbm"
Lighthouse 90+
```

Especially:

* Performance
* Accessibility
* Best Practices
* SEO

---

# HOSTING

Deploy on:

```txt id="96wn2x"
Vercel
```

Use custom domain:

```txt id="l95aeh"
prolotus.in
```

(if available)

---

# FINAL PRE-LAUNCH CHECKLIST

```txt id="j4d8n5"
✔ All buttons open WhatsApp
✔ Mobile responsive
✔ Images compressed
✔ Admin content saves
✔ Loader smooth
✔ Cursor desktop only
✔ Theme toggle works
✔ SEO meta added
✔ No broken links
✔ Fast load speed
```

---

# FINAL AI CODER MESSAGE

Do not build a generic barber template.

Build a **brand experience**.

When someone opens the site they should instantly think:

```txt id="2cfpcq"
This salon is premium.
```

The website must sell confidence, cleanliness, precision and style.

Every animation should feel intentional.
Every section should increase trust.
Every CTA should push WhatsApp conversion.

```
```

