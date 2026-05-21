# Grecia Joyería — DESIGN.md

## Brand Identity
- **Nombre:** Grecia Joyería
- **Eslogan:** "Joyas que cuentan tu historia"
- **Vibe:** Elegante, premium, accesible, femenino
- **Target:** Mujeres 25-55, regalarmos, ocasiones especiales

## Design Tokens
- **Primary:** #C9A84C (Gold)
- **Primary Light:** #E8D48B
- **Primary Dark:** #A07C2A  
- **Accent:** #B76E79 (Rose)
- **Background:** #0A0A0A (Near black — luxury)
- **Surface:** #161616 (Card bg)
- **Surface Hover:** #1E1E1E
- **Text Primary:** #FAFAFA
- **Text Secondary:** #9A9A9A
- **Border:** rgba(201,168,76,0.12)

## Typography
- **Headings:** Playfair Display (serif) — elegance, luxury
- **Body:** Inter (sans-serif) — modern, readable
- **Sizes:** Fluid with clamp()

## Layout Principles
- Full-width hero with image overlay + gradient
- 4-col product grid on desktop, 2-col mobile
- Generous whitespace (sections: 8rem padding)
- Sticky navigation with blur backdrop
- Cards with subtle gold border on hover
- Product cards: image → name → price → Buy button

## Design Patterns (from Open Design UX skill)
- **Progressive disclosure:** Show essentials first, details on hover/click
- **Social proof:** Testimonials, trust badges
- **Clear CTA hierarchy:** Primary (gold filled) → Secondary (outline)
- **Mobile-first responsive:** Single col mobile → multi-col desktop
- **Micro-interactions:** Hover lift, border color transition, scale on press

## Components
1. **Navbar:** Sticky, blur, gold logo, minimal links, mobile hamburger
2. **Hero:** Full-viewport, image bg, centered text, gradient overlay, CTA
3. **Category Grid:** 4 cards, image fill, hover scale, text overlay bottom
4. **Product Grid:** Cards with image, name, price, "Comprar" button (Stripe)
5. **About:** Split layout (image | text), gold accent
6. **Testimonials:** 3 cards, italic quotes, gold name
7. **WhatsApp CTA:** Green button, full width, center
8. **Footer:** Logo, copyright, links

## Stripe Integration
- Checkout API route → Stripe hosted checkout
- Success page: /gracias
- Cancel: back to home with query param
- Products defined in lib/stripe.ts