# Sticky Idea — cinematic portfolio

A static, single-page site built from the Claude Design file `Sticky Idea Cinematic.dc.html`.
It has no build step: serve the folder from any static host.

```
python3 -m http.server 8000   # then open http://localhost:8000
```

## Layout

- `index.html`: the page markup. Layout and colour values sit inline, exactly as authored in the design.
- `css/styles.css`: page-level rules, responsive switches (menu at 900px, stat grid at 700px, case-study layout at 900px), and the design-system Button.
- `css/hover.css`: hover and focus states.
- `css/tokens/`: Sticky Idea design-system tokens. Fonts load from Google Fonts.
- `js/main.js`: the menu, the contact form, and the scroll choreography (GSAP + ScrollTrigger + Lenis smooth scrolling). Under `prefers-reduced-motion`, smooth scrolling is off.
- `js/vendor/`: GSAP 3.12.5, ScrollTrigger and Lenis 1.1.13, served locally (no CDN).
- `assets/`: logo, case-study images, client logos.

Pinned scroll scenes switch to simpler scroll-in reveals below 900px wide or 560px tall.

## Still to fill in

- Contact details in the contact section: phone, email and Instagram are `[ add … ]` placeholders, plus an Instagram QR placeholder note.
- The contact form only shows the "Pinned to the board." confirmation; it doesn't send anything yet. See the `TODO` in `js/main.js`.
