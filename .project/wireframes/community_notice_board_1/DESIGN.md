---
name: Community Notice Board
colors:
  surface: '#fef9ef'
  surface-dim: '#dedad0'
  surface-bright: '#fef9ef'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f3e9'
  surface-container: '#f2ede3'
  surface-container-high: '#ece8de'
  surface-container-highest: '#e7e2d8'
  on-surface: '#1d1c16'
  on-surface-variant: '#58423d'
  inverse-surface: '#32302a'
  inverse-on-surface: '#f5f0e6'
  outline: '#8b716b'
  outline-variant: '#dfc0b9'
  surface-tint: '#a73920'
  primary: '#972d16'
  on-primary: '#ffffff'
  primary-container: '#b8452b'
  on-primary-container: '#ffe8e2'
  inverse-primary: '#ffb4a3'
  secondary: '#396759'
  on-secondary: '#ffffff'
  secondary-container: '#b9ead9'
  on-secondary-container: '#3d6b5e'
  tertiary: '#714c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#906200'
  on-tertiary-container: '#ffeacf'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad2'
  primary-fixed-dim: '#ffb4a3'
  on-primary-fixed: '#3d0600'
  on-primary-fixed-variant: '#86220a'
  secondary-fixed: '#bceddc'
  secondary-fixed-dim: '#a0d1c0'
  on-secondary-fixed: '#002019'
  on-secondary-fixed-variant: '#204f42'
  tertiary-fixed: '#ffddaf'
  tertiary-fixed-dim: '#fbbb50'
  on-tertiary-fixed: '#281800'
  on-tertiary-fixed-variant: '#614000'
  background: '#fef9ef'
  on-background: '#1d1c16'
  surface-variant: '#e7e2d8'
typography:
  display-lg:
    fontFamily: Fraunces
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Fraunces
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Fraunces
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Fraunces
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 30px
  headline-sm:
    fontFamily: Fraunces
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  stat-numeral:
    fontFamily: Fraunces
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  stat-numeral-mobile:
    fontFamily: Fraunces
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Public Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: Public Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Public Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.25rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system supports a donation needs board in Pakistan where local organizations post specific, actionable requests and households pledge items directly. The target audience spans community organizers, NGO coordinators, and everyday households looking for a straightforward, trustworthy way to contribute.

The emotional tone is plain, warm, and specific—resembling a well-kept physical notice board at a neighborhood community center. It avoids corporate polish, urgency-driven marketing, or sterile minimalism in favor of grounded utility and human warmth.

The visual style blends **Minimalism** with **Tactile** flat-surface clarity: generous breathing room, crisp `1.5px` structural borders, warm paper-and-wool surfaces, and zero decorative effects (no drop shadows, gradients, glassmorphism, blur, glow, or pill shapes).

## Colors

The palette is anchored in warm, tactile neutrals and earthy status tones on a light-mode canvas:

- **Paper (`#F7F2E8`):** Default page background, evoking warm uncoated paper.
- **Wool (`#E4D9C3`):** Surface fill for cards, notice panels, and the left navigation rail.
- **Ink (`#1E2420`):** Primary text color for headings, body copy, and high-contrast labels.
- **Slate (`#5B6670`):** Secondary text color for metadata, timestamps, and helper copy.
- **Kiln (`#B8452B`):** Primary action color for buttons and active pledge CTAs, paired with `#FFFFFF` text.
- **Pine (`#2F5D50`):** Semantic status color indicating **Received** items.
- **Saffron (`#E0A33A`):** Semantic status color indicating **Promised** items.
- **Border (`#CDBF9F`):** Dedicated `1.5px solid` border color separating surfaces, cards, and form controls.

Maintain strict WCAG AA contrast between Ink/Slate text and Paper/Wool surfaces, and use status colors (Pine and Saffron) exclusively for state indicators and progress tracking.

## Typography

The typographic pairing contrasts **Fraunces**—a soft, approachable serif—for headings and large numeric counts with **Public Sans** for all body copy, UI controls, and metadata.

- **Minimum Body Size:** All body copy must be at least `16px` (`body-md`) to ensure comfortable readability across desktop and mobile screens.
- **Numeric Emphasis:** Use `stat-numeral` (Fraunces) for pledged counts, remaining quantities, and summary totals so numbers read clearly at a glance.
- **Responsive Scaling:** `display-lg` (`40px`) and `stat-numeral` (`36px`) scale down to `display-lg-mobile` (`32px`) and `stat-numeral-mobile` (`28px`) on viewports below `768px`.

## Layout & Spacing

The design system uses a **12-column fluid grid** anchored inside a `1280px` maximum desktop frame.

- **Desktop (`>= 1024px`):** A fixed-width left navigation rail (`240px`) houses the three primary destinations (**Donate**, **Status**, **Profile**). The remaining canvas (`1040px` max) hosts the 12-column fluid grid with `20px` (`1.25rem`) gutters and `24px` (`1.5rem`) outer margins.
- **Tablet (`768px – 1023px`):** The left rail collapses into a compact top bar or icon-plus-label rail, and need cards reflow from 3 columns to 2 columns.
- **Mobile (`< 768px`):** Single-column layout with `16px` (`1rem`) outer margins and a persistent bottom navigation bar for **Donate**, **Status**, and **Profile**.
- **Touch Targets:** All interactive elements (buttons, navigation links, checkboxes, filter tags) must maintain a minimum `44px × 44px` hit area.

## Elevation & Depth

This design system follows a **flat notice-board aesthetic** with zero elevation effects:

- **No Shadows, Blurs, or Gradients:** Drop shadows, ambient shadows, backdrop blurs, glassmorphism, glows, and color gradients are strictly prohibited.
- **Surface & Border Hierarchy:** Depth and grouping are communicated solely through tonal contrast between **Paper (`#F7F2E8`)** and **Wool (`#E4D9C3`)** surfaces, framed by crisp `1.5px solid #CDBF9F` borders.

## Shapes

Geometry is restrained and utilitarian, avoiding pill shapes or overly sharp corners:

- **Standard UI Elements:** Cards, buttons, input fields, and navigation items use a **`6px` border radius**.
- **Tags & Status Badges:** Compact tags and status indicators use a **`2px` border radius**.
- **No Pill Shapes:** Full-round (`9999px`) radii are not permitted anywhere in the interface.

## Components

- **Buttons:** Primary actions use **Kiln (`#B8452B`)** fill with `#FFFFFF` text, `6px` radius, and a minimum height of `44px`. Secondary actions use **Paper (`#F7F2E8`)** or **Wool (`#E4D9C3`)** fill with `1.5px solid #CDBF9F` border and **Ink (`#1E2420`)** text.
- **Chips & Status Tags:** Use `2px` border radius and `1.5px` borders. Status tags pair **Pine (`#2F5D50`)** for *Received* and **Saffron (`#E0A33A`)** for *Promised* with high-contrast text.
- **Cards (Need Notices):** **Wool (`#E4D9C3`)** background, `1.5px solid #CDBF9F` border, `6px` radius, and `20px` (`space-lg` / `gutter`) internal padding. Display the item title in `headline-sm` (Fraunces), organization and location in `label-md` (Slate), and quantity progress in `stat-numeral` (Fraunces).
- **Input Fields:** `44px` minimum height, **Paper (`#F7F2E8`)** background, `1.5px solid #CDBF9F` border, `6px` radius, and `16px` (`body-md`) text. Focus states darken the border to **Ink (`#1E2420`)** without adding glow.
- **Checkboxes & Radio Buttons:** Minimum `44px × 44px` touch target wrapping a `20px × 20px` control with `1.5px solid #CDBF9F` border (`2px` radius for checkboxes). Checked states fill with **Kiln (`#B8452B`)**.
- **Lists:** Separated by `1.5px solid #CDBF9F` horizontal dividers with `16px` (`space-md`) vertical padding per row.
- **Left Rail Navigation:** `240px` wide on desktop with **Wool (`#E4D9C3`)** background and a `1.5px solid #CDBF9F` right border. Navigation items (**Donate**, **Status**, **Profile**) have `44px` minimum height, `6px` radius, and clear active-state framing.