# Fonts

We use [Font optimization](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts) from Next.js to import fonts, because it is performant and simple. Fonts are imported in `styles/font/` (one file per font, and one master file) and exposed using a CSS variable, which is then used inside the `tailwind.config.ts` theme.

## Google fonts

In general, if a font is available on Google fonts, you should use Next.js font optimization directly as noted in their docs. Don't worry about performance - Next.js locally downloads the Google font and serves it from the same domain, which is the best practice for performance.

## Local fonts

If the font is not available on Google fonts, you can use the local font Next.js feature. In this repo, there is an example of such a local font imported for demonstration purposes - Poppins. Note that Poppins is available on Google fonts, so in a production project you should use the Google font version.

When using local fonts, it is recommended to use woff2 format, as it is the most performant. You can convert your font to woff2 using [Font Squirrel](https://www.fontsquirrel.com/tools/webfont-generator) or a similar tool.

## Template instructions

- Add the fonts you want to use in `styles/font/` and cross-check that variable names are the same as in `tailwind.config.ts`. If using the theme generator, you should do this after generating the theme.
- Remove the Poppins local font example.
