# Nellore Cabs Website

Nellore Cabs is a production-ready cab service website built for a local taxi/cab operator in Nellore. The site presents the business as a premium, trustworthy cab service for local rides, airport transfers, outstation trips, family tours, event transport, and business travel across India.

The website is live-ready as a static frontend application. It does not need a backend because booking and contact actions are handled through phone calls and WhatsApp links.

## What We Built

We created a complete responsive cab booking website with:

- Premium home hero banner for Nellore Cabs
- Sticky navbar with mobile hamburger menu
- Call and WhatsApp action buttons
- Service sections for city, airport, intercity, business, event, and holiday travel
- Local hourly sedan rental package poster
- Full fare packages section with hourly sedan pricing
- Outstation special offers
- Innova Crysta local packages
- About section
- Why choose us section
- Travel gallery
- Customer testimonials
- Contact section with phone, WhatsApp, email, location, and map
- Footer with quick links, services, contact information, and route keywords
- Floating Call and WhatsApp buttons
- SEO meta tags
- Netlify deployment-ready `dist` folder

## Tech Stack

The website uses:

- React
- Vite
- JavaScript
- JSX
- CSS3
- HTML5
- Node.js and npm

No backend, database, or server API is required.

## Tools Used

We used the following tools during development:

- Visual Studio Code: code editing
- React: UI component structure
- Vite: local development server and production build
- npm: package installation and scripts
- Node.js: running Vite and small utility checks
- PowerShell: terminal commands on Windows
- Netlify: static website hosting
- GoDaddy: domain purchase and DNS management
- Browser preview: testing the website locally and after deployment
- Image processing with Python/Pillow: cleaning and preparing image assets such as logo and poster images
- Lucide React icons: clean modern icons for buttons, cards, contact details, and feature labels

## Languages Used

The project includes:

- JavaScript: React logic, data arrays, booking links, WhatsApp message generation
- JSX: React component markup
- CSS: layout, responsive design, cards, animations, posters, hero styling, buttons
- HTML: base document in `index.html`
- JSON: package configuration in `package.json` and `package-lock.json`

## Project Structure

```txt
Nellore Cabs/
  index.html
  package.json
  package-lock.json
  vite.config.js
  README.md
  public/
    images/
      hero/
      promo/
      nellore-cabs-logo.png
      nellore-cabs-logo-original.jpeg
  src/
    App.jsx
    main.jsx
    styles.css
    data/
      siteData.js
    components/
      About.jsx
      Contact.jsx
      FloatingButtons.jsx
      Footer.jsx
      Gallery.jsx
      Hero.jsx
      Navbar.jsx
      Pricing.jsx
      PromoPoster.jsx
      Services.jsx
      Testimonials.jsx
      WhyChoose.jsx
  dist/
    production build files for Netlify upload
```

## Main Components

The website is split into reusable React components:

- `Navbar.jsx`: sticky header, logo, navigation links, mobile menu, call button
- `Hero.jsx`: main landing banner with Nellore Cabs headline, call number, CTAs, badges, rotating hero content
- `PromoPoster.jsx`: compact offer poster showing 24/7 service, ₹300 local starting fare, ₹30 extra kilometre charge
- `Pricing.jsx`: sedan package table, outstation offers, and Innova Crysta package section
- `About.jsx`: business story and trust points
- `Services.jsx`: service cards with images and call buttons
- `WhyChoose.jsx`: trust/benefit cards
- `Gallery.jsx`: car and cab image gallery
- `Testimonials.jsx`: customer review cards
- `Contact.jsx`: contact details and embedded map
- `Footer.jsx`: company info, links, services, contact info, route keywords
- `FloatingButtons.jsx`: always-visible call and WhatsApp buttons

## Design Approach

The design was made to feel like a premium local cab operator website, not a generic template.

Main design decisions:

- Brand colors:
  - Taxi yellow / gold for CTAs and highlights
  - Deep navy / black for premium contrast
  - White and light gray sections for readability
- Large hero section with strong brand presence
- Bold headings and clean spacing
- Rounded cards with subtle shadows
- Professional cab/car images instead of unrelated stock images
- Mobile-first responsive layout
- Clear pricing sections so customers can quickly understand fares
- Repeated call and WhatsApp buttons to reduce friction
- Trust-focused copy: clean cars, safe drivers, 24/7 availability, transparent pricing

## Booking and Contact Flow

There is no backend. The site uses direct actions:

- Call buttons use:

```txt
tel:+918686093803
```

- WhatsApp buttons use:

```txt
https://wa.me/918686093803
```

Some WhatsApp links include pre-filled messages so customers can quickly ask about bookings or packages.

## Pricing Added

### Local Hourly Sedan Rental Packages

| Package | Distance | Fare | Extra KM |
|---|---:|---:|---:|
| 1 Hour | 15 KM | ₹600/- | ₹30 per extra KM |
| 2 Hours | 30 KM | ₹1200/- | ₹30 per extra KM |
| 3 Hours | 50 KM | ₹1500/- | ₹30 per extra KM |
| 6 Hours | 100 KM | ₹2500/- | ₹20 per extra KM |
| 8 Hours | 120 KM | ₹3000/- | ₹20 per extra KM |
| 9 Hours | 150 KM | ₹3300/- | ₹20 per extra KM |
| 12 Hours | 200 KM | ₹4000/- | ₹20 per extra KM |

### Outstation Special Offers

| Route | Old Price | Offer Price |
|---|---:|---:|
| Tirupati Airport Drop | ₹4500/- | ₹4000/- |
| Chennai City & Airport Drop | ₹6000/- | ₹5000/- |
| Tirumala 12 Hours Package | ₹7000/- | ₹6000/- |
| Bangalore Drop - 400 KM | ₹15000/- | ₹13000/- |
| Hyderabad Drop - 500 KM | ₹16000/- | ₹14000/- |

### Innova Crysta Local Packages

| Package | Distance | Fare | Extra KM |
|---|---:|---:|---:|
| 6 Hours | 100 KM | ₹4000/- | ₹25 per extra KM |
| 8 Hours | 150 KM | ₹5000/- | ₹25 per extra KM |
| 12 Hours | 200 KM | ₹6000/- | ₹25 per extra KM |

## Images and Branding

We updated the branding several times based on visual feedback:

- Started with a simple generated `N` logo
- Replaced it with a premium uploaded Nellore Cabs logo
- Cropped the logo to remove unwanted white borders
- Used the cleaned logo in the navbar and footer
- Updated hero and gallery images to focus on cars/cabs
- Removed unrelated images such as planes, buses, gym-style images, and dull location-only visuals
- Added a custom poster-style section for the ₹300 / ₹30 / 24-7 offer

## SEO Work

SEO and sharing metadata were added in `index.html`, including:

- Page title
- Meta description
- Open Graph title
- Open Graph description
- Open Graph type
- Theme color

This helps the website look better when shared and gives search engines clearer information.

## How To Run Locally

Open PowerShell in the project folder:

```powershell
cd "C:\Users\vivek_ezflpin\Downloads\Nellore Cabs"
```

Install dependencies if needed:

```powershell
npm install
```

Start the local development server:

```powershell
npm run dev
```

Open the local URL shown by Vite, usually:

```txt
http://127.0.0.1:5173/
```

## How To Build For Production

Run:

```powershell
npm run build
```

This creates the production-ready folder:

```txt
C:\Users\vivek_ezflpin\Downloads\Nellore Cabs\dist
```

Upload this `dist` folder to Netlify whenever changes are made.

## Deployment

The website was deployed using Netlify.

Deployment method:

1. Run `npm run build`
2. Open Netlify project dashboard
3. Drag and drop the `dist` folder
4. Netlify publishes the latest version

## Android App

The website has also been wrapped as an Android app using Capacitor.

Android app details:

```txt
App name: Nellore Cabs
Package ID: in.nellorecabs.app
Android project folder: android/
```

To update the Android app after website changes:

```powershell
npm run android:sync
```

To open the Android project:

```powershell
npm run android:open
```

For Play Store publishing, open the `android` project in Android Studio and generate a signed Android App Bundle:

```txt
Build > Generate Signed App Bundle / APK > Android App Bundle
```

The Play Store requires a signed `.aab` file, app icon, screenshots, privacy policy, store listing details, and a Google Play Console developer account.

## Domain Setup

The domain used:

```txt
nellorecabs.in
```

The DNS records required for GoDaddy/Netlify connection:

```txt
Type: A
Name: @
Value: 75.2.60.5
```

```txt
Type: CNAME
Name: www
Value: sparkling-kleicha-d4615a.netlify.app
```

After DNS setup, Netlify enabled HTTPS automatically.

## Current Business Details

```txt
Business Name: Nellore Cabs
Phone: 8686093803
WhatsApp: 8686093803
Email: sudheerkumar.n888@gmail.com
Service area: Based in Nellore, serving local and outstation routes across India
Service Area: Nellore and across India
```

## Update Workflow

Whenever a change is needed:

1. Edit the relevant React component or data file
2. Check locally with `npm run dev`
3. Build with `npm run build`
4. Upload the new `dist` folder to Netlify
5. Refresh the live website

## Notes

- The website is static and lightweight.
- No customer data is stored.
- Bookings happen through WhatsApp or phone.
- The `dist` folder is generated output. Do not manually edit files inside `dist`; edit `src` files and rebuild.
- If images or logo look cached after deployment, hard refresh the browser or wait a few minutes.
