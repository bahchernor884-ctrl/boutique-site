# VELORA Boutique

**Wear Your Confidence.**

A luxury minimalist fashion and lifestyle e-commerce website for a boutique in Sierra Leone, with nationwide delivery. Customers browse the collection, build a cart, and send their order straight to the shop on WhatsApp.

**Live demo:** https://bahchernor884-ctrl.github.io/boutique-site/

> Product photos, names and prices are sample content for demonstration.

## Screenshot

| Home | Collection | Cart |
|------|------------|------|
| ![Home on desktop](screenshot/home-01.png) | ![Collection](screenshot/collection.png) | ![Cart](screenshot/cart.png) | ![cart](screenshot/cart-02.png)

## Features

- Responsive design that works on phones, tablets and desktops, with a mobile hamburger menu
- Men's and Women's collection pages with filters for Clothing, Shoes and Bags
- New Arrivals section on the homepage
- One product details page that fills itself from the product list (`products.html?id=...`)
- Shopping cart saved in the browser (localStorage), with sizes, quantities and totals in Leones
- WhatsApp ordering: the cart and customer details become a ready-to-send message
- Contact form that sends a message via WhatsApp
- Smooth scroll-reveal animations that respect reduced-motion settings
- All products managed from one file, so a catalogue update is a simple edit

## How the ordering works

There is no payment system or server. When a customer taps **Order on WhatsApp**, JavaScript checks the form, writes the order (items, sizes, quantities, total and delivery details) as a message, and opens WhatsApp with that message ready to send. The shop owner receives the order directly on their phone and confirms the delivery fee.

## Built with

- HTML5 (semantic structure)
- CSS3 (custom properties, Flexbox, Grid, media queries, animations)
- Vanilla JavaScript (localStorage, IntersectionObserver, URLSearchParams)
- Google Fonts: Cormorant Garamond and DM Sans
- Built with the help of AI tools (GitHub Copilot), with all code reviewed and tested by me

## Design

| Role | Colour |
|------|--------|
| Onyx black | `#171717` |
| Soft ivory | `#F7F3EB` |
| Champagne gold | `#C6A56B` |
| Warm taupe | `#B7A99A` |

## Project structure

```
boutique-site/
├── index.html
├── men.html
├── women.html
├── products.html
├── cart.html
├── about.html
├── contact.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── products.js
│   ├── cart.js
│   └── script.js
└── images/
```

## Run it locally

1. Download or clone this repository.
2. Open the folder in VS Code and install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

## Customise it for a new shop

1. **Products:** edit the list in `js/products.js` (name, price, category, type, image, sizes).
2. **WhatsApp number:** change `WHATSAPP_NUMBER` at the top of `js/cart.js` (country code plus number, no `+` and no leading 0).
3. **Photos:** replace the files in `images/` using the same file names.
4. **Brand colours and fonts:** change the variables at the top of `css/style.css`.

## What I learned

- Planning a multi-page site and structuring a project
- Building a data-driven catalogue with one source of truth
- Managing cart state with localStorage
- Responsive, mobile-first layouts and accessible forms
- Deploying a static site with GitHub Pages

## Author

**Chernor Bah**, web developer, Freetown, Sierra Leone

- GitHub: [bahchernor884-ctrl](https://github.com/bahchernor884-ctrl)
- LinkedIn: [https://www.linkedin.com/in/chernor-bah-ab9014407]
- WhatsApp or email: [bahchernor884@gmail.com]