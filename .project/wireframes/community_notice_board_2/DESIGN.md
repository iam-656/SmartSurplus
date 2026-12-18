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
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Fraunces
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Fraunces
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Fraunces
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  headline-sm:
    fontFamily: Fraunces
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  stat-number:
    fontFamily: Fraunces
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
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
    lineHeight: 18px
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
  gutter: 1rem
  margin: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system supports a plain, warm, and specific community notice board web app for coordinating donation needs in Pakistan. The target audience includes local organizers, neighborhood donors, and community volunteers who need to scan urgent needs, track fulfillment progress, and pledge or deliver items without friction.

The UI should evoke trust, clarity, and grounded utility—like a well-kept physical bulletin board made of heavy paper and ink. It uses a **Minimalist** and **Editorial** approach stripped of decorative excess: no drop shadows, no gradients, no glassmorphism, no blur, and no glow effects. Hierarchy relies on warm, tactile color contrast, crisp 1.5px borders, and clear typographic scale.

## Colors

The palette is anchored in warm, tactile tones inspired by paper, clay, and natural pigments, operating strictly in **light mode**:

- **Page Background (Paper):** `#F7F2E8` — Warm off-white canvas that reduces glare and feels approachable.
- **Surfaces & Remaining Segments (Wool):** `#E4D9C3` — Used for card surfaces, input backgrounds, and unfilled progress segments.
- **Primary Text (Ink):** `#1E2420` — Deep, slightly warm charcoal for high-contrast reading.
- **Secondary Text (Slate):** `#5B6670` — Muted cool-neutral for metadata, timestamps, and helper text.
- **Primary Action (Kiln):** `#B8452B` — Terracotta red for primary buttons and urgent calls to action, paired with pure white (`#FFFFFF`) text.
- **Received Status (Pine):** `#2F5D50` — Deep forest green indicating fulfilled or received donations.
- **Promised Status (Saffron):** `#E0A33A` — Warmochre/amber indicating pledged or in-transit donations.
- **Borders:** `1.5px solid #CDBF9F` — Warm sand-toned structural borders used across cards, inputs, and dividers.

## Typography

Typography pairs the soft, expressive serif **Fraunces** (weights 600–700) for headings and large metric numbers with **Public Sans** for all body copy, UI controls, and labels.

- **Minimum Body Size:** All body copy must be at least `16px` (`body-md`) to ensure effortless readability across devices.
- **Headings & Big Numbers:** Use `Fraunces` at weight `600` or `700` for page titles, card headings, and donation count figures (`stat-number`).
- **Mobile Scaling:** `display-lg` (`40px`) scales down to `display-lg-mobile` (`32px`) on viewports under `640px` to prevent awkward wrapping on narrow screens.

## Layout & Spacing

The layout uses a **Fluid Grid** bounded by a comfortable maximum reading width (`1120px` on desktop) so notice cards remain scannable and never stretch into overly wide lines.

- **Mobile (`< 640px`):** Single-column stack with `1rem` (`16px`) outer margins and `1rem` (`16px`) vertical gaps between cards.
- **Tablet (`640px – 1024px`):** 2-column grid with `1rem` (`16px`) gutters and `1.5rem` (`24px`) outer margins.
- **Desktop (`> 1024px`):** 3-column grid for notice cards with `1.5rem` (`24px`) gutters and `2rem` (`32px`) outer margins.
- **Touch Targets:** Every interactive element (buttons, checkboxes, filter chips, links) must have a minimum tap target of `44px × 44px`, achieved through padding or explicit minimum dimensions.

## Elevation & Depth

This design system uses **flat, border-driven separation** with zero elevation effects:

- **No Drop Shadows:** Never apply `box-shadow` to cards, modals, buttons, or dropdowns.
- **No Gradients, Glass, or Blur:** Surfaces are strictly solid, opaque colors (`#F7F2E8` Paper and `#E4D9C3` Wool).
- **Crisp Borders:** Hierarchy and containment are communicated exclusively through `1.5px solid #CDBF9F` borders and surface color contrast between Paper and Wool.

## Shapes

The shape language is **Soft** and restrained, avoiding both harsh 0px corners and pill-shaped capsules:

- **Standard Radius (`6px`):** Applied to all cards, buttons, input fields, and modal containers.
- **Tag & Badge Radius (`2px`):** Applied to status tags, category chips, and progress bar segments.
- **No Pill Shapes:** Never use `9999px` or `50%` border-radius on buttons, chips, or badges.

## Components

- **Buttons:**
  - *Primary (Kiln):* Background `#B8452B`, text `#FFFFFF`, `6px` border radius, minimum `44px` height, `Public Sans` `16px` weight `600`.
  - *Secondary:* Background `#F7F2E8` (Paper), `1.5px solid #CDBF9F` border, text `#1E2420` (Ink), `6px` border radius, minimum `44px` height.
- **Need Cards:**
  - Background `#E4D9C3` (Wool) or `#F7F2E8` (Paper) with `1.5px solid #CDBF9F` border and `6px` radius.
  - Internal padding of `1.5rem` (`space-lg`).
  - Features a `Fraunces` title, location/urgency metadata in `Slate` (`#5B6670`), and a segmented progress bar.
- **Progress Bars (Segmented):**
  - `2px` border radius, `12px` height.
  - *Received* segment in Pine (`#2F5D50`), *Promised* segment in Saffron (`#E0A33A`), and *Remaining* segment in Wool (`#E4D9C3`) with a `1.5px solid #CDBF9F` outer border.
- **Tags & Chips:**
  - `2px` border radius, `1.5px solid #CDBF9F` border. Interactive filter chips must maintain a `44px` minimum tap target height.
- **Input Fields:**
  - Background `#F7F2E8` (Paper), `1.5px solid #CDBF9F` border, `6px` radius, minimum `44px` height, `16px` `Public Sans` text to prevent iOS auto-zoom. Focus state uses a `2px solid #1E2420` (Ink) outline—no glow.
- **Checkboxes & Radio Buttons:**
  - `2px` radius for checkboxes, `1.5px solid #CDBF9F` border, wrapped in a `44px × 44px` clickable hit area.