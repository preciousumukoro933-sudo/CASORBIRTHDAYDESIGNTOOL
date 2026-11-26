# CASOR UNIZIK Birthday Flyer Maker

A static web tool: upload a photo, type a name, pick the date, download the flyer.
No backend. Everything runs in the browser.

## Deploy on Vercel
1. Go to vercel.com and choose Add New > Project.
2. Drag this folder in (or push it to GitHub and import the repo).
3. Framework preset: Other. No build command. Output directory: leave empty.
4. Click Deploy.

## Files
- index.html: the whole app
- assets/template.jpg: the cleaned flyer template (old name/date removed, background smoothed)
- assets/photo-mask.png: cuts the frame opening where the photo shows
- assets/tint-mask.png: marks the pale background for the colour options
- assets/fonts: Poppins (name, UI) and Anton, narrowed to match the reference (date)
