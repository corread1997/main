# Context: In-Page Design Tool

This project includes an **in-browser design tool** that lets you edit the entire site design (colors, typography, spacing, border radius) from within the website.

## How to open

- Add **`?design=1`** to any page URL (e.g. `index.html?design=1`).
- A "Design" tab appears on the right edge; click it to open/close the panel.

## What it edits

- **Presets**: Default, Dark accent, Warm, Ocean (one-click themes).
- **Colors**: Navy, navy light, primary, primary hover, accent (with auto accent-soft/accent-glow), text, text muted, surface, surface muted, border (color picker + hex).
- **Typography**: Body font, heading font (Plus Jakarta Sans, Outfit, Inter, etc.), font sizes (SM, Base, LG, XL, 2XL, 3XL).
- **Spacing**: Space XS–3XL, section padding (rem).
- **Border radius**: SM, MD, LG (px).
- **Export / Import**: Copy theme as JSON; paste to import or save for later.

## Save & reset

- **Save** stores the current theme in the browser (localStorage); it auto-loads when you use `?design=1` again.
- **Reset** restores defaults and reloads the page.

## Files

| File | Purpose |
|------|--------|
| `design-tool.js` | Design panel logic; only runs when URL has `?design=1`. |
| `DESIGN_TOOL_README.md` | Full usage and tips. |
| `styles.css` | Site styles; `:root` variables are updated live by the tool. |

The script is included on: `index.html`, `it-services.html`, `privacy.html`, `terms.html`, `disclosure.html` (after `script.js`). Normal visitors never see the tool because it only activates with `?design=1`.
