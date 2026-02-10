# Design Tool (in-page editor)

Use this tool to edit the **entire design** of the website (colors, typography, spacing, border radius) from inside the browser.

## How to open the tool

1. Add **`?design=1`** to the URL of any page.
   - Example: `index.html?design=1` or `https://yoursite.com/?design=1`
2. The design panel opens on the right. Click the **"Design"** tab on the edge to collapse or expand it.

## What you can edit

| Section | Controls |
|--------|----------|
| **Presets** | One-click themes: Default, Dark accent, Warm, Ocean |
| **Colors** | Navy, Navy light, Primary, Primary hover, Accent (plus auto accent-soft/accent-glow), Text, Text muted, Surface, Surface muted, Border. Color picker + hex input. |
| **Typography** | Body font, Heading font (Plus Jakarta Sans, Outfit, Inter, etc.), Font sizes (SM, Base, LG, XL, 2XL, 3XL) in rem |
| **Spacing** | Space XS → 3XL and Section padding in rem |
| **Border radius** | Radius SM, MD, LG in px |
| **Export / Import** | Copy theme as JSON, paste to import on another device or save as a file |

## Save and reset

- **Save** – Saves the current theme to your browser (localStorage). It will load automatically next time you open any page with `?design=1`.
- **Reset** – Restores the default theme and clears the saved theme, then reloads the page.

## Tips

- Changes apply **live** to the page as you edit.
- Use **Export JSON** to copy the theme, then **Import JSON** elsewhere (or save the JSON file and paste it later).
- The tool only runs when `?design=1` is in the URL, so normal visitors never see it.
- For new fonts (e.g. Inter, Space Grotesk), add their Google Fonts link in your HTML `<head>` so they load.

## Files

- **design-tool.js** – Script that draws the panel and wires all controls to your CSS variables (`:root` in `styles.css`).
- The tool is included on every page (index, it-services, privacy, terms, disclosure) but only activates when the URL contains `?design=1`.
