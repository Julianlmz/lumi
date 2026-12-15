# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People in Colombia who reach Lumi mostly from a shared link (WhatsApp, Instagram, Facebook), usually on a phone. Three confirmed jobs:

- **Gift buyers:** looking for a handmade present (birthdays, babies, Christmas, couples).
- **Custom orders:** want a piece made to their idea: their pet, a character, specific colors.
- **Small details:** keychains, keepsakes, or favors for events, often in quantity.

## Product Purpose

A one-page catalog for Lumi, a handmade crochet business in Colombia. It shows what Lumi can make and turns interest into a WhatsApp conversation. Success means a visitor finds a piece (or an idea) they like and opens WhatsApp to order it.

## Positioning

- **Everything is made to order.** Nothing sits in stock; each piece is knitted when someone asks for it.
- **Personalization.** Colors, sizes, and details can change per order.
- **Direct contact.** The buyer talks straight to the person who knits, over WhatsApp, not through a checkout.

## Operating Context

- Ordering happens entirely in WhatsApp. Each product card opens a prefilled message naming the product, sent to the number in `js/productos.js` (`WHATSAPP`).
- No cart, checkout, payment, or accounts on the site.
- The catalog is maintained by hand by a non-technical owner: one line per product in `js/productos.js`; photos in `img/<categoría>/` (`img/amigurumis/`, `img/accesorios/`, `img/hogar-y-vida/`). That editing flow (described in README.md) must stay simple.
- Category filters, their counts, the "Ver todos" button and the total in the hero are generated from `js/productos.js`: a new category needs no HTML or CSS change.
- Published on Cloudflare Workers (auto-deploys from `main`) at https://lumi.lumicrochet.workers.dev/ (the `og:url`, `og:image` and canonical in `index.html` point there).

## Capabilities and Constraints

- Static HTML, CSS, and vanilla JavaScript with no build step or dependencies; opens directly from `index.html`. Fonts load from Google Fonts (Fraunces for headings, Nunito for text).
- Layout, motion and components come from the taste-skill kit in `assets/` (one section per screen on desktop, pinned "Cómo pedir" chapters). Page-specific rules and fixes live in `css/styles.css`, which loads last.
- Spanish (Colombia) only; prices in COP via `toLocaleString("es-CO")`.
- A product with `precio: null` shows "Precio a consultar". Today every product is priced this way.
- Three categories today: Amigurumis (20), Accesorios (9) and Hogar y vida (13: posavasos, tapetes, canastas, flores).
- Contact: WhatsApp +57 324 345 0851 (in `js/productos.js` as `WHATSAPP`). No social accounts yet.
- **Not yet provided:** the maker's name, city, shipping and delivery areas, production times, payment methods, social handles and prices. Do not invent any of these.

## Brand Commitments

- Name: **Lumi**. Tagline in use: "Crochet hecho a mano con amor".
- Voice: warm, simple, plain Spanish, speaking directly to the buyer.
- Palette "Blush + Beige", chosen by the owner: variables in `:root` of `css/styles.css` (`--rosa`, `--blush`, `--beige`, `--arena`, `--taupe`, plus `--crema`, `--cafe`, `--rosa-oscuro`). Keep it.
- Logo (chosen by the owner): the word "Lumi" with two cats playing with a strand of yarn, a yarn ball and a crochet hook: `img/logo-lumi.webp` (and `img/logo-lumi-claro.webp`, cream, for dark grounds). Icon: one of the two cats, `img/favicon-32.png`, `img/apple-touch-icon.png`, `img/icono-lumi-96.png`. Do not replace or redraw it.
- Other assets: `img/share.jpg` (1200×630 link preview), the yarn-ball-and-hook SVG and the chain-stitch (cadeneta) divider.

## Story

Told by the owner, used as-is in "Sobre Lumi": Lumi was born at a time when she needed calm and hope in small things; knitting became her refuge. **The name is inspired by her two cats.** Lumi is "un pedacito de mi historia convertido en amor hecho a mano". Cat details (e.g. the cat-shaped coaster first in Hogar y vida) are a welcome, honest nod to this.

## Evidence on Hand

- 42 product photos in `img/` (20 amigurumis, 9 accesorios, 13 hogar y vida). **All are reference photos of other people's work, not pieces knitted by Lumi** (one possible exception, `matera-girasoles.jpg`, is unconfirmed). About ten carry a social-video play icon and are ordered last. They will be replaced with Lumi's own photos later. The site already says "Las fotos son de referencia"; that disclaimer must stay as long as reference photos are used, and no copy may imply these specific pieces were made by Lumi.
- No testimonials, reviews, order counts, press, or real prices exist. Do not fabricate them.

## Product Principles

1. **WhatsApp is the finish line.** Every path should lead to an easy, prefilled message to Lumi.
2. **Made to order, said honestly.** Be clear that pieces are knitted on request and that current photos are references.
3. **Invite custom ideas.** Customization is a core reason to buy; the site should make asking for one feel welcome, not only ordering catalog items.
4. **Easy for the owner to update.** Adding a product or swapping a photo must stay a one-line edit.
