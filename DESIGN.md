---
version: alpha
name: Portable Quiet Editorial
description: A reusable dark editorial interface language for content-led product pages across niches, derived from this site's shared CSS tokens and repeated components.
omitted:
  - section: spacing
    reason: "The repository uses local layout measurements but no named shared spacing token scale."
  - section: rounded
    reason: "Corner radii are implemented as local component values, not a named shared radius scale."
colors:
  bg: "#0a0a0a"
  text: "#e0e0e0"
  muted: "#777"
  link: "#c8c8c8"
  link-hover: "#fff"
  border: "#222"
typography:
  heading:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontWeight: 400
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"
    lineHeight: 1.7
  display:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: 2rem
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.02em
  section-heading:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: 1.3rem
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: 0.01em
  body-copy:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"
    fontSize: 0.95rem
    fontWeight: 400
    lineHeight: 1.7
  caption:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"
    fontSize: 0.8rem
    fontWeight: 400
    lineHeight: 1.2
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"
    fontSize: 0.75rem
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0.1em
---

## Overview

This repository defines a static, content-led interface with a reusable dark editorial shell. Apply the system to products that need to make written context, evidence, and product imagery feel calm, deliberate, and premium without relying on niche-specific branding.

The visual direction should remain product-agnostic: replace the subject matter, imagery, icons, and copy, but keep the quiet neutral canvas, restrained type scale, narrow reading rhythm, and low-chrome interactions.

## Colors

Use `{colors.bg}` as the default application canvas and reserve `{colors.text}` for primary content that must carry the page. Use `{colors.muted}` for metadata, secondary actions, timeline details, tags, and inactive controls.

Use `{colors.link}` for navigational text and raise interactive emphasis to `{colors.link-hover}` on hover, focus, active, selected, or copied states. Use `{colors.border}` for dividers and hairline separation rather than filled panels.

## Typography

Use `{typography.heading}` for editorial headings and product names, then use `{typography.body}` for interface copy and dense product information. Keep the serif voice on structural titles so the system can move between finance, health, culture, SaaS, or personal products without inheriting the niche's visual clichés.

Use `{typography.display}` only for the first-level page identity. Use `{typography.section-heading}` for section titles and featured-card titles, and use `{typography.body-copy}` for paragraphs, list content, timeline copy, and case-study explanations.

Use `{typography.caption}` for tags, metadata, compact actions, and small supporting labels. Use `{typography.label}` for uppercase content categories where scanning matters more than sentence reading.

## Layout

Compose pages as a centered single-column reading surface with generous vertical pauses between sections. Let product screenshots, media, or icons become the main source of specificity, while the surrounding layout stays quiet and repeatable.

For reusable product pages, prefer stacked sections, simple lists, timelines, and media-led case cards over dense dashboards or broad multi-column marketing grids. On small screens, preserve the same hierarchy by reducing margins before changing the content order.

## Elevation & Depth

Create depth with contrast, borders, image overlays, and restrained blur treatments instead of heavy shadows. When a surface floats above the page, pair a dark elevated surface with a subtle outline so it remains part of the same neutral system.

Use modal or sheet depth only for focused inspection flows, such as opening a product case, image set, or detail record. Keep the underlying canvas subdued while the elevated panel carries the active content.

## Components

Links should feel quiet by default and become bright only when the user shows intent. Keep this same behavior for text links, icon links, and compact utility controls so the interface does not compete with the product content.

Use quiet buttons for secondary actions such as copying, downloading, changing language, closing, or opening supporting material. These controls should read as part of the text system first and as chrome second.

Use media cards when the product needs proof through screenshots or imagery. Use icon-row cards when the content is scannable and the user is choosing among several products, cases, records, or examples.

Use bottom sheets or modal panels for drill-down detail on compact pages. The panel should preserve the page's type system, neutral palette, and low-chrome controls rather than introducing a separate app-like theme.
