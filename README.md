# Wade Enterprise Global

A modern, professional enterprise website built with **HTML, CSS, and JavaScript** (no framework).

## Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Single Header**: Logo, nav links, and actions in one bar; hamburger menu on small screens
- **Mission-Focused**: Who we serve (young adults, veterans), what we do (job training, housing & pods)
- **Consultation Form**: One form with reason dropdown (General, IT Services, Tuning kit pre-order); mailto submission
- **Smooth Scrolling**: In-page nav and scroll reveal for sections and cards

## Files Structure

- `index.html` - Home (hero, who we serve, what we do, get in touch)
- `it-services.html` - IT Services page
- `privacy.html`, `terms.html`, `disclosure.html` - Legal pages
- `styles.css` - Design system and all styling
- `script.js` - Nav, modal, dropdowns, scroll reveal
- `logo.png` - Logo asset

## Getting Started

1. Open `index.html` in your browser (double-click the file or drag it into a browser window).
2. No build step or installation required.

## Customization

### Colors
Edit the CSS variables in `styles.css` to change the color scheme:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --accent-color: #ec4899;
}
```

### Content
- Update text content directly in `index.html`
- Replace the image placeholder in the About section with your own image
- Modify the services section to match your offerings

### Adding Your Own Image
Replace the `.image-placeholder` div in the About section with:
```html
<img src="your-image.jpg" alt="About Me" class="about-image">
```

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Next Steps

- Add your own images and content
- Customize colors and fonts in `styles.css` (design tokens in `:root`)
- Deploy to GitHub Pages, Netlify, or Vercel (see `DEPLOYMENT_GUIDE.md`)

---

**Note:** If you see a `next-app` folder in this project, it is a separate Next.js starter and is not used by this site. You can ignore it or delete the `next-app` folder manually (close any terminals or processes using it first) to keep the project HTML-only.