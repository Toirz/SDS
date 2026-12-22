# Datathon promo video (Remotion)

A 43-second, 60 fps 16:9 promo for the competition site. There are no cuts: the same
147 dots (`src/formations.ts`) flow from noise to a fuel price, the logo, Category A's vessels,
Category B's evidence, the key dates, a team, the prizes and back, so the loop is seamless.
Scene start times are in `T` in `src/theme.ts`.

Every fact comes from `../src/features/event/config.ts`. Where the video rephrases the website,
`src/facts.ts` checks the original wording and stops the render if it changed. The fuel price
line and the chat answers are illustrations, not competition data.

```bash
cd video
npm ci
npm run studio      # preview and scrub in the browser
npm run render      # out/datathon-promo-16x9.mp4
npm run render:webm # out/datathon-promo-16x9.webm
npm run poster      # out/datathon-promo-poster.jpg
npm run publish     # render both and copy them to ../public/videos for the hero
```
