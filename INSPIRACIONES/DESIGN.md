---
name: Epicurean Modern
colors:
  surface: '#fcf9f2'
  surface-dim: '#dcdad3'
  surface-bright: '#fcf9f2'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ec'
  surface-container: '#f0eee7'
  surface-container-high: '#ebe8e1'
  surface-container-highest: '#e5e2db'
  on-surface: '#1c1c18'
  on-surface-variant: '#444748'
  inverse-surface: '#31312c'
  inverse-on-surface: '#f3f0ea'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fed488'
  on-secondary-container: '#785a1a'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#271900'
  on-tertiary-container: '#9a8051'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#fedea7'
  tertiary-fixed-dim: '#e1c28e'
  on-tertiary-fixed: '#271900'
  on-tertiary-fixed-variant: '#58431a'
  background: '#fcf9f2'
  on-background: '#1c1c18'
  surface-variant: '#e5e2db'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-md:
    fontFamily: Manrope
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
  unit: 8px
  margin-mobile: 24px
  gutter-mobile: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-gap: 48px
---

## Brand & Style
This design system is built upon a foundation of "Quiet Luxury." It targets a discerning clientele that values quality, precision, and a warm, human touch. The aesthetic leans into **Minimalism** with a **Tactile** edge—utilizing generous whitespace to let high-resolution food photography breathe, while employing soft shadows to create a sense of physical layering. 

The emotional response should be one of "anticipatory delight." It is professional and trustworthy enough for high-stakes business reservations, yet welcoming and warm enough for intimate dinners. Every element is designed to feel intentional, avoiding unnecessary ornamentation in favor of balanced proportions and a focus on essential information.

## Colors
The palette is rooted in a "Clean Cream" background, which provides a softer, more organic feel than a sterile white. "Deep Charcoal" serves as the primary anchor for typography and structural elements, ensuring high legibility and a grounded, premium feel. 

"Refined Gold" is used strictly as a functional accent—guiding the eye toward primary actions like booking a table or viewing the menu. A darker "Tertiary Gold" is reserved for hover states or subtle borders. Tonal variations of the cream background are used to create surface-on-surface depth without relying solely on heavy shadows.

## Typography
The typography strategy employs a sophisticated hierarchy between the editorial and the functional. **Playfair Display** (Serif) is the voice of the restaurant—used for names of dishes, section headers, and promotional callouts to evoke a timeless, high-end culinary experience.

**Manrope** (Sans-serif) handles all operational tasks. Its modern, geometric construction ensures that prices, ingredients, and form inputs remain perfectly legible at any scale. Uppercase labels with increased letter spacing are used for metadata and small utility text to maintain an organized, systematic appearance.

## Layout & Spacing
The layout follows a fluid 4-column grid for mobile devices with generous 24px side margins to emphasize the premium nature of the brand. Rather than packing content tightly, the design system utilizes a "breathable" rhythm based on an 8px baseline grid.

Vertical spacing (stacking) is categorized into small (8px for related labels/text), medium (16px for card internals), and large (32px for separating distinct content blocks). Section gaps are significant (48px+) to prevent the mobile experience from feeling cluttered.

## Elevation & Depth
In this design system, depth is communicated through a combination of **Tonal Layers** and **Ambient Shadows**. The base canvas is the clean cream. Secondary surfaces, such as cards or navigation bars, sit on a slightly lighter or darker cream tint with a "Soft Ambient Shadow."

Shadows are never pure black; they are tinted with a hint of charcoal and gold to keep the warmth of the palette. They have a large blur radius (16px–24px) and very low opacity (5–8%) to mimic natural, soft lighting found in high-end dining environments. Interactive elements like "Book Now" buttons use a slightly sharper shadow when pressed to provide tactile feedback.

## Shapes
A **Soft** shape language is utilized to maintain a balance between modern architectural precision and organic comfort. 

Standard components like input fields and buttons use a 4px (0.25rem) corner radius. Cards and larger containers use an 8px (0.5rem) radius. These subtle curves prevent the UI from feeling "sharp" or aggressive while avoiding the overly casual or "bubbly" look of fully rounded pill shapes. This restraint reinforces the sophisticated, high-quality positioning of the restaurant.

## Components
- **Buttons:** Primary buttons use a Gold background with Deep Charcoal text, featuring a subtle 1px inner border for definition. Secondary buttons are "Ghost" style with a Charcoal border and serif text.
- **Input Fields:** Use a "Minimal Box" style—a cream background slightly darker than the page, with a 1px Charcoal bottom border that thickens when focused.
- **Cards:** Food items and event cards use a flat cream surface with a 1px border in `#EAE3D5` and a soft ambient shadow. Typography within cards should maintain strict hierarchy: Playfair Display for titles and Manrope for descriptions.
- **Chips/Tags:** Used for dietary requirements (e.g., "Vegan," "Gluten-Free"). These should be Charcoal with Gold text or vice versa, with minimal 4px rounding.
- **Lists:** Menu listings should use dot-leaders (e.g., Dish Name .......... $24) in a subtle grey to create a classic, formal menu feel while remaining mobile-responsive.
- **Reservations Bar:** A persistent, bottom-docked element with a primary Gold action button and a blurred cream background to ensure it stays accessible without obscuring content.