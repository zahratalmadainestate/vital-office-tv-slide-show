# Real Estate TV Photo Slideshow

A lightweight static slideshow for GitHub Pages. It supports numbered `.jpg` and `.jpeg` images, numeric ordering, continuous horizontal movement, optional MP3 music, and a service worker.

## Add photographs
Put photos in `images/` using names such as `1.jpg`, `2.jpg`, `3.jpeg`. Missing numbers are skipped. Commit and push to `main`. GitHub Actions generates `images.json` automatically and deploys the site.

## Settings
Edit `config.js`:
- `imageOrder`: `"ascending"` or `"descending"`
- `scrollDurationSeconds`: duration of one complete loop
- `imageGapPx`: gap between photos
- `musicVolume`: 0.0 to 1.0

## Optional music
Put an MP3 file at `music/background.mp3`. Sound may require a first interaction because TV browsers often block autoplay.

## Publish
In GitHub repository Settings → Pages, choose **GitHub Actions** as the build and deployment source. The included workflow deploys after each push to `main`.

## Offline note
The service worker caches the app shell and images as they are viewed. It cannot guarantee that every photograph is available offline before it has been visited and cached. GitHub Pages updates require internet access. Browser/TV storage policies can also clear cached files.

## TV use
Open the published URL in the TV browser. If supported, add it to browser favourites. For full-screen display use the browser's full-screen option. Some TV browsers do not support service workers, PWA features, or autoplay audio.
