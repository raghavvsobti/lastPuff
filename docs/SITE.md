# The website

The website is in `site/`. It is one static page. There is no build step.

- `index.html`: all words and styles.
- `site.js`: scrolling, craving lies, films, app looks, the money sum.
- `scene.js`: the 3D paper theatre. Seven sheets of haze, one lifts each day.
- `breath.js`: the breathing flower. Skia loads only when a visitor gets near it.

## The download button

`download.js` turns it on. When the repo has a `v*` release with an APK, the "Get LastPuff" buttons download the newest one. Until then the page says the app is almost ready. To use a store link instead, set `url` in that file.

## Host it on Vercel

1. Add a new project and import `raghavvsobti/lastPuff`.
2. Set Root Directory to `site`. If the picker does not list it, type it in the project settings.
3. Set Framework to Other. Leave the build command empty.

Add the full site address in front of `img/share.jpg` in `index.html` once you have a domain. Some apps need the full address to show the picture.

## Rules for the words

- The same rules as the app: true facts, a named source, no shame, no fear without a source.
- No cigarettes and no smoke in pictures. They set off cravings.
- App pictures come from the real app. Take new ones when the screens change.

## Libraries, all served from `site/`

Three.js (MIT), CanvasKit from Skia (BSD), Jost and Instrument Sans (SIL Open Font License).
