# Sixteen Places

A cute personality test that draws a little world from your answers, in English and Bahasa Indonesia.

**Live:** https://wennyanto.github.io/sixteen-places/

Forty statements give five scores. Each score changes one thing in the picture, and the first four combine into one of sixteen places.

| Score | One side | Other side |
| --- | --- | --- |
| Energy | Social (E): day | Quiet (I): night |
| Focus | Ideas (N): mountains | Facts (S): low hills |
| Choices | Head (T): houses | Heart (F): trees |
| Plans | Planned (J): straight road | Free (P): winding river |
| Mood | Calm: clear sky | Changing: cloudy sky |

## Run it

No build step and no dependencies.

```sh
npm start   # http://localhost:8016
npm test    # needs Node 20 or later
```

## Where things are

- `js/lang/en.js`, `js/lang/id.js`: all the words, in English and Indonesian
- `js/questions.js`: which score each statement changes, in the same order as the words
- `js/places.js`: the four lands
- `js/score.js`: scoring and result links
- `js/scene.js`, `js/landmarks.js`, `js/face.js`: the drawings
- `js/app.js`: pages and routing

The site follows the visitor's browser language until they pick one. `npm test` fails if a translation is missing.

GitHub Pages serves the `main` branch, so pushing to `main` publishes the site.

## Credits

Made for reflection and fun, and not scientifically validated. Inspired by the four-letter type tradition. Not affiliated with 16Personalities, NERIS Analytics or The Myers-Briggs Company. Statements, descriptions and drawings are original.

Fonts: Fredoka and Nunito, under the SIL Open Font License (see `fonts/`).
