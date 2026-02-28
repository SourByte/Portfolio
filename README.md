# Portfolio

A responsive, animated portfolio site with an admin panel. Ready to host on **GitHub Pages**.

## Features

- **Animated & responsive** – Smooth scroll animations, hover effects, mobile-friendly layout
- **One-click CV download** – Prominent download button in nav and hero
- **Admin page** (`admin.html`) – View contact form responses, update profile, set CV URL, one-click CV download
- **Contact form** – Submissions stored in the browser (admin can view them); optional: connect [Formspree](https://formspree.io) for email delivery

## Quick start

1. Clone or download this repo.
2. Open `index.html` in a browser or use a local server (e.g. `npx serve .`).
3. Open **Admin** (`admin.html`). First-time password: **`admin123`**. After logging in, go to **Settings** to set your own password (saved in the browser).

## Host on Netlify

1. Push this repo to GitHub and connect it to Netlify.
2. Your site will deploy. No environment variables or config files needed.
3. Open `https://yoursite.netlify.app/admin.html` and log in with **`admin123`**.
4. Go to **Settings** and set a new password. It is saved in that browser so use it next time you log in from the same device.

## Host on GitHub Pages

1. Create a new repository on GitHub (e.g. `username.github.io` for a user site, or any repo name for project pages).
2. Push this project to the repo.
3. **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` (or `master`) → folder: **/ (root)** → Save.
4. Your site will be at `https://<username>.github.io/<repo>/` (or `https://<username>.github.io/` if the repo is `username.github.io`).

## Add your CV

1. Add your PDF to the `assets/cv/` folder (e.g. `assets/cv/my-cv.pdf`).
2. In **Admin → CV & Download**, set **CV file URL** to `assets/cv/my-cv.pdf`.
3. The “Download CV” button on the main site will use this file.

## Admin

- **URL:** `admin.html` (e.g. `https://yoursite.netlify.app/admin.html`).
- **Default password:** `admin123`. Change it in **Settings** after you log in (saved in the browser).
- **Contact responses:** Stored in the browser where the form was submitted. For production, consider Formspree or another form backend.

## Tech

- Vanilla HTML, CSS, JavaScript (no build step).
- Profile and contact data in `localStorage` for admin-editable content and form submissions.

## Structure

```
├── index.html       # Main portfolio
├── admin.html       # Admin panel
├── css/
│   ├── style.css    # Main styles
│   └── admin.css    # Admin styles
├── js/
│   ├── config.js    # Default profile (overridable by admin)
│   ├── main.js      # Portfolio logic
│   └── admin.js     # Admin logic
├── assets/
│   └── cv/          # Put your CV PDF here
└── README.md
```
