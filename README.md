# Sixteen Places

A personality test that draws a landscape from your answers.

**Live:** https://wennyanto.github.io/sixteen-places/

Forty statements measure five scales. Each scale controls one feature of the scene, and the first four combine into one of sixteen places.

| Scale | One end | Other end |
| --- | --- | --- |
| Energy | Outward (E): day | Inward (I): night |
| Attention | Ideas (N): peaks | Details (S): low hills |
| Decisions | Logic (T): buildings | Feeling (F): trees |
| Pace | Planned (J): straight road | Open (P): winding river |
| Weather | Steady: clear | Changeable: cloudy |

## Run it

No build step and no dependencies.

```sh
npm start   # http://localhost:8016
npm test    # needs Node 20 or later
```

## Where things are

- `js/questions.js`: the statements and scales
- `js/places.js`: the sixteen descriptions
- `js/score.js`: scoring and result links
- `js/scene.js`, `js/landmarks.js`: the drawings
- `js/app.js`: pages and routing

GitHub Pages serves the `main` branch, so pushing to `main` publishes the site.

## Credits

Made for reflection and fun, and not scientifically validated. Inspired by the four-letter type tradition. Not affiliated with 16Personalities, NERIS Analytics or The Myers-Briggs Company. Statements, descriptions and drawings are original.

Fonts: National Park and Hanken Grotesk, under the SIL Open Font License (see `fonts/`).
