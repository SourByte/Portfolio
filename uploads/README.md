# Uploads folder

Place your **profile photo** and **CV** here so they work on Netlify (and any host) without relying on browser storage.

- **Profile.png** – Your profile photo (PNG or JPG). Name it exactly `Profile.png` (or use the name you set in Admin).
- **RESUME.pdf** – Your CV/resume PDF. Name it exactly `RESUME.pdf` (or use the name you set in Admin).

## How to use

1. In **Admin** → Profile & CV, upload your photo and CV as usual.
2. Click **"Save to uploads folder"** (or "Download for uploads folder"). Your browser will download `Profile.png` and `RESUME.pdf`.
3. Move those files into this `uploads/` folder (same folder as this README).
4. Commit and push so Netlify (or your host) serves them. The portfolio will load the image and CV from this folder.

If these files exist here, the site uses them. Otherwise it falls back to the uploads saved in the browser (if any).
