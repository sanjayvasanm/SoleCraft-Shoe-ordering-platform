---
name: Solecraft Signature
colors:
  surface: '#121317'
  surface-dim: '#121317'
  surface-bright: '#38393d'
  surface-container-lowest: '#0d0e12'
  surface-container-low: '#1a1b1f'
  surface-container: '#1e1f23'
  surface-container-high: '#292a2e'
  surface-container-highest: '#343539'
  on-surface: '#e3e2e7'
  on-surface-variant: '#c5c5da'
  inverse-surface: '#e3e2e7'
  inverse-on-surface: '#2f3034'
  outline: '#8f8fa3'
  outline-variant: '#444657'
  surface-tint: '#bcc2ff'
  primary: '#bcc2ff'
  on-primary: '#00169c'
  primary-container: '#2e46ff'
  on-primary-container: '#dadcff'
  inverse-primary: '#2941fb'
  secondary: '#c6c6c6'
  on-secondary: '#303030'
  secondary-container: '#474747'
  on-secondary-container: '#b5b5b5'
  tertiary: '#c6c6c8'
  on-tertiary: '#2f3132'
  tertiary-container: '#616264'
  on-tertiary-container: '#dedee0'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dfe0ff'
  primary-fixed-dim: '#bcc2ff'
  on-primary-fixed: '#000a63'
  on-primary-fixed-variant: '#0023da'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c6'
  on-secondary-fixed: '#1b1b1b'
  on-secondary-fixed-variant: '#474747'
  tertiary-fixed: '#e2e2e4'
  tertiary-fixed-dim: '#c6c6c8'
  on-tertiary-fixed: '#1a1c1d'
  on-tertiary-fixed-variant: '#454749'
  background: '#121317'
  on-background: '#e3e2e7'
  surface-variant: '#343539'
typography:
  display:
    fontFamily: Lexend
    fontSize: 80px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  h1:
    fontFamily: Lexend
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Lexend
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  h3:
    fontFamily: Lexend
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Lexend
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Lexend
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-edge: 64px
  section-gap: 120px
---

## Brand & Style

This design system embodies the intersection of high-performance athletics and technical luxury. It is designed to resonate with enthusiasts who value precision, craftsmanship, and the "engineered" aesthetic of modern footwear.

The visual style is **High-Contrast / Modern**, leaning into heavy whitespace and a monochromatic foundation to allow product photography—vibrant sneakers and textured shoe care materials—to serve as the primary visual driver. The interface should feel like a premium digital gallery: quiet where it needs to be, but punctuated by aggressive, electric accents that signal energy and innovation.

Key design principles:
- **Precision:** Perfect alignment and consistent spacing to reflect shoe engineering.
- **Velocity:** Slanted accents or energetic blue pulses that suggest movement.
- **Clarity:** Uncluttered layouts that prioritize product specs and high-fidelity imagery.

## Colors

The palette is anchored by a deep, true black and a brilliant "Electric Indigo." This blue serves as the primary action color, used sparingly for maximum impact.

- **Primary (Electric Indigo):** Used for primary CTAs, active states, and technical highlights.
- **Surface (Deep Black/White):** In dark mode, use pure black (#000000) for backgrounds to make product colors pop. In light mode, use a cool white (#FFFFFF) with very light grey (#F5F5F7) sectioning.
- **Functional Accents:** Utilize high-vibrancy blues and purples for "tech" elements like sensor data or material performance charts.
- **Hierarchy:** Grayscale tones (from #1D1D1F to #86868B) are used to create subtle depth and secondary text contrast without introducing distracting hues.

## Typography

This design system utilizes **Lexend** for its exceptional readability and athletic, geometric character. Its wide apertures and uniform stroke weights feel modern and approachable yet undeniably high-tech.

**Space Grotesk** is introduced as a secondary label font to provide a "technical data" feel for specifications, measurements, and small UI metadata.

**Usage Notes:**
- **Display Type:** Use tight tracking on large headlines to create a "locked-in" professional look.
- **Information Density:** Use Lexend’s medium and semi-bold weights to differentiate between product titles and descriptions.
- **Labels:** Always use Space Grotesk for technical specs (e.g., "DROP: 10MM" or "WEIGHT: 240G") to evoke a laboratory or workshop vibe.

## Layout & Spacing

The layout philosophy is based on a **Fixed Grid** model within a generous container. To achieve a premium, spacious feel, the design system utilizes significant vertical breathing room between sections.

- **Grid:** A 12-column grid with a 24px gutter. Elements should often span 6 or 4 columns to create balanced, editorial-style compositions.
- **Asymmetry:** Occasionally break the grid with large product imagery that bleeds to the edge of the screen, creating a sense of scale.
- **Padding:** Use "oversized" internal padding (minimum 40px) for cards and containers to maintain the "premium" feeling of a high-end boutique.

## Elevation & Depth

This design system avoids traditional shadows in favor of **Tonal Layers** and **Low-Contrast Outlines**. 

- **Depth through Contrast:** In dark mode, elevation is achieved by moving from pure black (#000000) surfaces to "surface-light" (#1C1C1E) containers.
- **Ghost Borders:** Use 1px solid borders in a slightly lighter or darker shade of the background (e.g., 10% white on black) to define areas without adding visual "weight."
- **Focus States:** When an element is focused or active, use a glowing outer stroke of the Primary Electric Indigo. This should feel like a neon light or a digital "on" state rather than a soft shadow.

## Shapes

The shape language is primarily **Soft (0.25rem)**. This subtle rounding prevents the UI from feeling "sharp" or "hostile" while maintaining the structural integrity and precision of a performance-driven brand.

- **Standard Elements:** Buttons and input fields use a consistent 4px (0.25rem) radius.
- **Cards & Imagery:** Use a slightly more pronounced 8px (0.5rem) radius to soften the presentation of product photography.
- **Interactive Pill:** Use full-rounded pill shapes exclusively for "tags" (e.g., "New Arrival" or "Limited Edition") to distinguish them from functional buttons.

## Components

### Buttons
- **Primary:** Solid Electric Indigo with white Lexend Bold text. Square corners or minimal 4px radius.
- **Secondary:** Transparent background with a 1px white or black border (Ghost style).
- **Hover States:** Primary buttons should increase in vibrance; secondary buttons should fill with a solid color.

### Cards
- **Product Card:** Edge-to-edge photography on the top 70% of the card. Text details should be set in a clean, high-contrast area below. No shadows—use a subtle background tint change on hover.

### Inputs
- **Technical Input:** Dark backgrounds with light grey borders. On focus, the border turns Electric Indigo with a 2px stroke. Labeling should use Space Grotesk above the field.

### Data Visualizers
- **Performance Charts:** Use the Electric Indigo for line graphs and bar charts. Add a subtle "glow" to data points to emphasize the tech-forward nature of the brand.

### Navigation
- **Top Bar:** Minimalist and fixed. Use high-transparency blur effects (backdrop-filter) when scrolling over content to maintain the glassmorphic luxury feel.