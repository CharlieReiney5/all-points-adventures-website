# 🏔️ All Point Adventures — Website Guide for Beginners

> **You don't need to be a web developer to maintain this site.**
> This guide explains everything in plain English with exact file paths.

---

## Table of Contents

1. [How to Run the Site Locally](#1-how-to-run-the-site-locally)
2. [Project File Map](#2-project-file-map)
3. [Adding / Editing / Deleting Trips](#3-adding--editing--deleting-trips)
4. [Changing Images](#4-changing-images)
5. [Editing Page Content](#5-editing-page-content)
6. [Adding or Removing Pages](#6-adding-or-removing-pages)
7. [Editing the Navigation & Footer](#7-editing-the-navigation--footer)
8. [Changing Colors & Fonts](#8-changing-colors--fonts)
9. [Deploying Changes](#9-deploying-changes)
10. [Common Pitfalls & Troubleshooting](#10-common-pitfalls--troubleshooting)

---

## 1. How to Run the Site Locally

Open a terminal in the project folder and run:

```bash
pnpm dev
```

This starts a local server at **http://localhost:4321/**. Open that URL in your browser.

The server **live-reloads** — meaning when you save a file, the browser updates automatically. No need to restart anything.

To stop the server, press `Ctrl + C` in the terminal.

### Other useful commands

| Command | What it does |
|---|---|
| `pnpm dev` | Run the site locally (development mode) |
| `pnpm build` | Build the production-ready site into `dist/` folder |
| `pnpm preview` | Preview the production build locally |
| `pnpm install` | Install dependencies (run after cloning or after changes to `package.json`) |

---

## 2. Project File Map

Here's where everything lives. **Bolded items** are the ones you'll touch most often.

```
all-point-adventures-website/
│
├── public/                        ← Static files (favicon, etc.)
│   └── favicon.svg
│
├── src/                           ← ALL YOUR WEBSITE CODE LIVES HERE
│   │
│   ├── assets/                    ← 🖼️ ALL IMAGES GO HERE
│   │   ├── hero/                  ← Hero section background images
│   │   │   ├── kilimanjaro-sunrise.png
│   │   │   └── team-guides.png
│   │   ├── trips/                 ← Trip card & detail images
│   │   │   ├── kilimanjaro-summit.png
│   │   │   ├── safari-serengeti.png
│   │   │   └── hiking-nc.png
│   │   ├── gallery/               ← Gallery page images
│   │   │   ├── campsite-twilight.png
│   │   │   ├── lion-serengeti.png
│   │   │   ├── summit-celebration.png
│   │   │   └── waterfall-nc.png
│   │   └── logo.png               ← The main logo image
│   │
│   ├── ✨ content/                ← 📝 TRIP DESCRIPTIONS (MARKDOWN)
│   │   └── trips/
│   │       ├── kilimanjaro-machame.md   ← One file = one trip
│   │       ├── serengeti-safari.md
│   │       └── blue-ridge-weekend.md
│   │
│   ├── components/                ← Reusable building blocks
│   │   └── TripCard.astro         ← The trip card design
│   │
│   ├── layouts/                   ← Page templates
│   │   └── BaseLayout.astro       ← Header + footer + <head> tag
│   │
│   ├── pages/                     ← 📄 ACTUAL PAGES OF THE SITE
│   │   ├── index.astro            ← Homepage (/)
│   │   ├── about.astro            ← About page (/about)
│   │   ├── gallery.astro          ← Gallery page (/gallery)
│   │   ├── contact.astro          ← Contact page (/contact)
│   │   └── trips/
│   │       ├── index.astro        ← Trip listing page (/trips)
│   │       └── [slug].astro       ← Trip detail template (/trips/your-trip-name)
│   │
│   └── styles/
│       └── global.css             ← 🎨 Colors, fonts, spacing
│
├── src/content.config.ts          ← Defines the structure of trip data
├── astro.config.mjs               ← Astro settings (rarely needs changes)
├── package.json                   ← Project dependencies
├── pnpm-lock.yaml                 ← Dependency lock file (don't edit)
└── tsconfig.json                  ← TypeScript config (don't edit)
```

---

## 3. Adding / Editing / Deleting Trips

Trips are the easiest thing to change. They're simple Markdown files (`.md`) — basically plain text with some structure at the top.

### 📍 Where trip files live
```
src/content/trips/
```

### ➕ Adding a New Trip

1. **Create a new `.md` file** in `src/content/trips/`. Name it with dashes (no spaces):
   ```
   src/content/trips/my-new-trip.md
   ```

2. **Copy this template** and fill in your details:

   ```markdown
   ---
   title: "Your Trip Title"
   category: kilimanjaro          # Options: kilimanjaro | safari | local
   destination: "Tanzania"
   duration: "7 days"
   difficulty: "Challenging"      # Options: Easy | Moderate | Challenging
   price: "From $3,200"
   groupSize: "4–12"
   heroImage: "../../assets/trips/your-image.png"
   featured: true                 # Show on homepage? true or false
   summary: "One-sentence description shown on trip cards."
   highlights:
     - "Highlight 1"
     - "Highlight 2"
     - "Highlight 3"
   includes:
     - "What's included item 1"
     - "What's included item 2"
   excludes:
     - "Not included item 1"
     - "Not included item 2"
   ---

   ## Overview

   Write your trip description here in plain text.
   You can use **bold**, *italic*, and other Markdown formatting.

   ## Day-by-Day Itinerary

   ### Day 1: Description
   Details about day one...

   ### Day 2: Description
   Details about day two...
   ```

3. **Add the trip image** to `src/assets/trips/` (see [Changing Images](#4-changing-images))

4. **Save.** The site auto-updates. Your new trip appears on `/trips` automatically!

### ✏️ Editing an Existing Trip

Open the `.md` file in `src/content/trips/` and change whatever you want. Save. Done.

- To change the **price**: edit the `price:` line in the header section (between the `---` markers)
- To change the **description**: edit the text below the second `---`
- To change the **image**: swap the file in `src/assets/trips/` and update the `heroImage:` path

### 🗑️ Deleting a Trip

Delete the `.md` file from `src/content/trips/`. The trip disappears from the site automatically.

---

## 4. Changing Images

### 📍 Where images live
```
src/assets/
├── hero/       ← Background images for page heroes
├── trips/      ← Trip card and detail images
├── gallery/    ← Gallery page photos
└── logo.png    ← The badge logo
```

### How to replace an image

1. Put your new image file in the correct folder (e.g., `src/assets/trips/`)
2. **Name it the same as the old file** to swap it instantly, OR give it a new name and update the reference:
   - For trips: update the `heroImage:` line in the trip's `.md` file
   - For other pages: update the `import` line at the top of the `.astro` file

### Image tips

- **Use `.png` or `.jpg`** — Astro will automatically optimize them
- **Larger is better** — Astro will resize and compress for you. Aim for at least 1200px wide.
- Images in `src/assets/` get automatically optimized (compressed, converted to WebP)
- Images in `public/` do NOT get optimized — avoid putting photos there

### Changing the logo

Replace this file with your new logo:
```
src/assets/logo.png
```
The header and footer will update automatically. Keep it roughly square (the site displays it as a 48×48 circle).

---

## 5. Editing Page Content

Each page is a `.astro` file that looks like a mix of HTML and some JavaScript at the top.

### Page locations

| Page | File | URL |
|---|---|---|
| Homepage | `src/pages/index.astro` | `/` |
| About | `src/pages/about.astro` | `/about` |
| Gallery | `src/pages/gallery.astro` | `/gallery` |
| Contact | `src/pages/contact.astro` | `/contact` |
| Trip Listing | `src/pages/trips/index.astro` | `/trips` |
| Trip Detail | `src/pages/trips/[slug].astro` | `/trips/trip-name` |

### How `.astro` files work (the basics)

```astro
---
// This top section (between the ---) is JavaScript.
// It runs at BUILD TIME, not in the browser.
// This is where you import images and define data.
---

<!-- Everything below is HTML — this is what the user sees -->
<h1>Hello World</h1>
<p>You can edit this text directly.</p>
```

### Editing text on any page

1. Open the `.astro` file
2. Find the text you want to change (use Ctrl+F to search)
3. Edit the text between the HTML tags
4. Save

### Example: Changing the homepage hero tagline

Open `src/pages/index.astro` and find:
```html
<h1 class="hero__title">Explore the<br/>World's Greatest<br/>Peaks & Plains</h1>
```
Change the text inside the `<h1>` tags to whatever you want.

### Example: Changing testimonials

In `src/pages/index.astro`, find the `testimonials` array near the top of the file:
```javascript
const testimonials = [
  {
    quote: "Standing on the summit...",
    name: "Sarah M.",
    trip: "Kilimanjaro Summit, 2025",
    avatar: "SM"
  },
  // ... more testimonials
];
```
Edit the `quote`, `name`, `trip`, and `avatar` (initials) values.

---

## 6. Adding or Removing Pages

### ➕ Adding a new page

Creating a new page is as simple as creating a new `.astro` file in `src/pages/`.

1. Create a new file, e.g., `src/pages/faq.astro`
2. Use this starter template:

   ```astro
   ---
   import BaseLayout from '../layouts/BaseLayout.astro';
   ---

   <BaseLayout title="FAQ" description="Frequently asked questions about All Point Adventures.">
     <section class="section" style="padding-top: calc(var(--header-height) + var(--space-3xl));">
       <div class="container">
         <h1>Frequently Asked Questions</h1>
         <p>Your content here...</p>
       </div>
     </section>
   </BaseLayout>
   ```

3. The page is now live at `/faq`

4. **Add it to the navigation** (see [Editing the Navigation](#7-editing-the-navigation--footer))

### 🗑️ Removing a page

1. Delete the `.astro` file from `src/pages/`
2. Remove the link from the navigation in `src/layouts/BaseLayout.astro`

---

## 7. Editing the Navigation & Footer

Both live in a single file:
```
src/layouts/BaseLayout.astro
```

### Changing navigation links

Find this section (around line 33):
```html
<nav class="main-nav" id="main-nav">
  <a href="/" class="nav-link">Home</a>
  <a href="/trips" class="nav-link">Trips</a>
  <a href="/about" class="nav-link">About</a>
  <a href="/gallery" class="nav-link">Gallery</a>
  <a href="/contact" class="nav-link btn btn--primary btn--sm nav-cta">Get in Touch</a>
</nav>
```

- **Add a link**: add a new `<a href="/your-page" class="nav-link">Label</a>` line
- **Remove a link**: delete the line
- **Rename a link**: change the text between the `<a>` tags
- **Change the CTA button**: edit the last link (the one with `nav-cta` class)

### Changing footer content

The footer is in the same file, look for `<footer class="site-footer">` (around line 53). Edit the links, contact info, and social links as needed.

---

## 8. Changing Colors & Fonts

Everything visual is controlled by CSS variables in:
```
src/styles/global.css
```

### Colors

Find the `:root` section at the top. Here are the main ones to change:

```css
--color-primary: #1B7340;        /* Main green (buttons, links, accents) */
--color-secondary: #0F5FA3;     /* Blue accent */
--color-accent: #D4A843;        /* Gold/amber (CTA buttons, highlights) */
--color-charcoal: #1A1D23;      /* Dark text color */
--color-bg: #FAFAF7;            /* Page background */
```

Change the hex color codes (`#XXXXXX`) to any color you want. Use a tool like [coolors.co](https://coolors.co) to find colors.

### Fonts

The site uses two Google Fonts:
- **Outfit** — for headings
- **Inter** — for body text

To change them, update the `@import url(...)` line at the top of `global.css` and the font variables:
```css
--font-heading: 'Outfit', system-ui, sans-serif;
--font-body: 'Inter', system-ui, sans-serif;
```

---

## 9. Publishing Your Website (Step-by-Step)

This section walks you through putting your website on the internet so anyone can visit it. **You don't need to know how servers work** — modern hosting platforms handle everything for you.

### What You'll Need

- A **GitHub account** (free) — [github.com](https://github.com)
- Your project code pushed to a GitHub repository
- A hosting account (free tier is fine)

### Step 1: Push Your Code to GitHub

If you haven't already connected your project to GitHub:

1. Go to [github.com](https://github.com) and sign in (or create a free account)
2. Click the **+** button in the top right → **New repository**
3. Name it `all-point-adventures-website`
4. Leave it as **Public** or **Private** (either works)
5. Click **Create repository**
6. GitHub will show you commands — run these in your terminal:

```bash
git remote add origin https://github.com/YOUR-USERNAME/all-point-adventures-website.git
git branch -M main
git push -u origin main
```

> **Already have a repo?** Just push your latest changes:
> ```bash
> git add .
> git commit -m "describe your change"
> git push
> ```

---

### Step 2: Deploy with Netlify (Recommended — Easiest Option)

Netlify is free, fast, and the easiest way to publish a static website. Here's how:

1. Go to [netlify.com](https://www.netlify.com) and click **Sign up** → **Sign up with GitHub**
2. Authorize Netlify to access your GitHub account
3. Click **Add new site** → **Import an existing project**
4. Select **GitHub** and find your `all-point-adventures-website` repository
5. Netlify will auto-detect the settings, but double-check:

   | Setting | Value |
   |---|---|
   | Build command | `pnpm build` |
   | Publish directory | `dist` |

6. Click **Deploy site**
7. Wait 1–2 minutes. Your site is now live! 🎉

Netlify will give you a random URL like `random-name-123.netlify.app`. You can:
- **Rename it** in Site settings → Domain management → Change site name to something like `allpointadventures.netlify.app`
- **Add a custom domain** (like `allpointadventures.com`) — see Step 3 below

#### How Updates Work with Netlify

Once set up, publishing changes is automatic:

```bash
# Make your edits to any file, then:
git add .
git commit -m "updated trip pricing"
git push
```

That's it. Netlify detects the push, rebuilds the site, and your changes are live in ~1 minute. No FTP, no uploading files, no server management.

---

### Alternative: Deploy with Vercel

Vercel is another free option, very similar to Netlify:

1. Go to [vercel.com](https://vercel.com) and click **Sign Up** → **Continue with GitHub**
2. Click **Add New Project** → Import your repository
3. Vercel auto-detects Astro — just click **Deploy**
4. Your site is live in about 1 minute

Same automatic deployment — push to GitHub, site updates automatically.

---

### Step 3: Adding a Custom Domain (Optional)

Want your site at `allpointadventures.com` instead of `something.netlify.app`?

1. **Buy a domain** from a registrar — recommended options:
   - [Namecheap](https://www.namecheap.com) (~$10–15/year)
   - [Google Domains](https://domains.google) (~$12/year)
   - [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/) (at cost, cheapest)

2. **Connect it to your hosting:**
   - **Netlify:** Go to Site settings → Domain management → Add custom domain → Follow the instructions to update your DNS records
   - **Vercel:** Go to Project settings → Domains → Add → Follow the DNS instructions

3. **SSL (HTTPS) is automatic** — both Netlify and Vercel give you a free SSL certificate so your site shows the 🔒 padlock in the browser

> **Don't have a domain yet?** No rush — the `.netlify.app` or `.vercel.app` URL works perfectly fine for sharing and testing. You can add a custom domain anytime.

---

### Step 4: Setting Up the Contact Form

The contact page has a form that needs a backend service to actually receive submissions. Here's the easiest way:

#### Option A: Netlify Forms (if you're using Netlify)

1. Open `src/pages/contact.astro`
2. Find the `<form>` tag and change it to:
   ```html
   <form class="contact-form" id="contact-form" name="contact" method="POST" data-netlify="true">
   ```
3. Remove the `action="https://formspree.io/f/placeholder"` part
4. Push to GitHub. Netlify automatically detects the form and starts collecting submissions
5. View submissions in your Netlify dashboard under **Forms**

#### Option B: Formspree (works with any host)

1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form — you'll get an endpoint like `https://formspree.io/f/xrgvalke`
3. Open `src/pages/contact.astro` and replace `placeholder` in the form action:
   ```html
   <form ... action="https://formspree.io/f/YOUR-FORM-ID" method="POST">
   ```
4. Push to GitHub. Form submissions will go to your Formspree dashboard and email

---

### Publishing Checklist

Before going live, do a quick review:

- [ ] **Contact info** — Update email and phone in `src/pages/contact.astro` and `src/layouts/BaseLayout.astro` (footer)
- [ ] **Contact form** — Connect to Netlify Forms or Formspree (see above)
- [ ] **Social links** — Update Instagram/Facebook links in the footer (`src/layouts/BaseLayout.astro`)
- [ ] **Images** — Replace any placeholder images with your real photos
- [ ] **Trip content** — Review all trip descriptions, pricing, and details for accuracy
- [ ] **Test** — Run `pnpm build` locally to make sure there are no errors
- [ ] **Mobile** — Check the site on your phone to make sure everything looks good

---

## 10. Common Pitfalls & Troubleshooting

### "The dev server isn't starting"
- Make sure you have Node.js installed (`node --version` should show v22+)
- Run `pnpm install` first to install dependencies
- Make sure you're in the project folder

### "My new trip isn't showing up"
- Check that the `.md` file is in `src/content/trips/` (not somewhere else)
- Make sure the frontmatter (the part between `---`) has no typos
- The `category` must be exactly one of: `kilimanjaro`, `safari`, `local`
- The `difficulty` must be exactly one of: `Easy`, `Moderate`, `Challenging`
- The `heroImage` path must point to a real image file

### "My image isn't showing"
- Make sure the image is in `src/assets/` (NOT in `public/`)
- Check the file path is exactly correct (case-sensitive!)
- Use relative paths starting with `../../assets/` in trip Markdown files

### "I broke something!"
Don't panic. If you're using Git:
```bash
git checkout .          # Undo all unsaved changes
git stash               # Temporarily save changes and revert
```

### "I need to install a new dependency"
```bash
pnpm add package-name
```

---

## Quick Reference Cheatsheet

| I want to... | Do this |
|---|---|
| Add a new trip | Create a `.md` file in `src/content/trips/` |
| Change a trip's price | Edit the `price:` line in its `.md` file |
| Add a photo to the gallery | Add image to `src/assets/gallery/`, then add it to `src/pages/gallery.astro` |
| Change the hero image | Replace the image in `src/assets/hero/` |
| Edit homepage text | Edit `src/pages/index.astro` |
| Change the logo | Replace `src/assets/logo.png` |
| Change colors | Edit `src/styles/global.css` |
| Add a nav link | Edit `src/layouts/BaseLayout.astro` |
| Add a new page | Create a `.astro` file in `src/pages/` |
| Deploy changes | `git add . && git commit -m "msg" && git push` |
| Publish for the first time | See [Section 9](#9-publishing-your-website-step-by-step) |
