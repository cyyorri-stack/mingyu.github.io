# Mingyu Cai Portfolio

A responsive, editorial single-page portfolio for a 3D animation artist and
digital media designer. The site uses plain HTML, CSS, and JavaScript with no
runtime dependencies, so it can be hosted on any static host.

## Preview locally

From this folder, run:

```powershell
node server.mjs
```

Open `http://127.0.0.1:4173`.

## Edit site content

All editable text, contact links, CV information, and project content are in
[`content.js`](./content.js).

Only contact links with a value will appear on the Contact page. Leave a value
as an empty string (`""`) to hide it.

The opening artwork is set in `site.cover`. Its image lives at
`assets/cover/mingyu-cai-portfolio-cover.png`; replace that file or update the
four `site.cover` fields to use a different image.

## Add project images and videos

1. Put your files in `assets/projects/` for project covers and
   `assets/detail/` for process images and stills.
2. Use web-friendly file names without spaces, for example
   `solace-cover.webp` or `miao-process-01.webp`.
3. In `content.js`, update the matching project's `cover` path.
4. Add gallery images to that project's `gallery` array:

```js
{
  type: "image",
  src: "./assets/detail/my-new-image.webp",
  alt: "Describe what is visible in this image",
  caption: "Process study / 2026",
}
```

5. Add a video to the project's `videos` array:

```js
{
  src: "./assets/videos/final-film.mp4",
  poster: "./assets/detail/film-poster.webp",
  mimeType: "video/mp4",
  caption: "Final film / 00:00",
}
```

For best performance, export stills as WebP or AVIF at an appropriate display
size, and compress final videos before publishing.

## Add a new project

Copy one project object in the `projects` array in [`content.js`](./content.js),
give it a unique URL-safe `id`, and replace its title, category, visual assets,
and content. It will automatically appear in the works grid and in the
previous/next project navigation.

## Deploy

This folder is a complete static site. It can be published without a build step:

- Netlify: drag the folder into Netlify Drop, or set the publish directory to
  this folder.
- Vercel: import the folder as a project and choose "Other"; no framework
  preset or build command is required. Set the output directory to `.`.
- Any static host: upload all files while preserving the `assets/` directory.

Routes use URL fragments (for example `#/project/solace`), so project pages work
without server-side rewrite rules.

## Replace the placeholders

The supplied LIMINAL artwork is used for the opening cover. The project visuals
remain original, neutral placeholders and can be replaced as final project
material becomes available.
