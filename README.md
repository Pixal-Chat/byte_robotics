# Byte Robotics website

An early landing-page prototype for Byte Robotics, made with Astro, React and Tailwind CSS. The page includes Byte Robotics branding, navigation and a project introduction.

This is a website prototype. The marketing copy describes the idea behind Byte Robotics; it is not evidence of deployed robots or a finished robotics business.

## Run locally

```sh
npm install
npm run dev
```

`npm run build` builds the site, and `npm run preview` previews the build. These commands use the existing Astro 2 dependencies; a fresh build has not been verified.

## Where to look

- `src/pages/index.astro`: landing page
- `src/components/presentation/header.tsx`: Byte Robotics introduction
- `src/components/navbar.tsx`: navigation
- `src/layouts/Layout.astro`: page layout

## Template and libraries

The repository contains Astro Launch UI template components and Material Tailwind components. Several presentation sections still contain template/demo content. This is a customization and learning project; the underlying template and library code are not original work. Existing third-party notices and assets are retained.
