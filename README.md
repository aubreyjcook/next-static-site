# ajc-dev_next-ssg

Static site template based on Next.js. Builds to plain HTML/CSS/JS and deploys to GitHub Pages.

The app is in [ajc-next-ssg](ajc-next-ssg). See that folder’s README for how to run it and how the frame is organized.

## GitHub Pages

1. Push this repo to GitHub.
2. In the repo settings, open **Pages** and set the source to **GitHub Actions**.
3. Push to `main` (or run the **Deploy Next.js site to GitHub Pages** workflow manually).

The workflow builds `ajc-next-ssg` and publishes the `out/` directory.

## Base path

For a project site (`https://<user>.github.io/<repo>/`), `next.config.ts` sets `basePath` / `assetPrefix` to `/ajc-dev_next-ssg` in production. Change that string when you rename or fork the repo. For a user/org site (`https://<user>.github.io/`), set it to `""`.
