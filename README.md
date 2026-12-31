# 16 Animals

A cute personality test in English and Bahasa Indonesia. Answer forty statements and meet one of sixteen little animals.

**Live:** https://wennyanto.github.io/16-animals/

Forty statements give five scores. The first four choose the animal, and the last one adds -A or -T to the type.

Each score uses eight statements, four in each direction. Answers run from -3 to 3, reversed statements are flipped, and the sum is stretched to 0 to 100. Exact ties go to I, N, F and P.

| Score | One side | Other side |
| --- | --- | --- |
| Energy | Social (E) | Quiet (I) |
| Focus | Ideas (N) | Facts (S) |
| Choices | Head (T) | Heart (F) |
| Plans | Planned (J) | Free (P) |
| Confidence | Confident (-A) | Sensitive (-T) |

## Run it

No build step and no dependencies.

```sh
npm start   # http://localhost:8016
npm test    # needs Node 20 or later
```

## Where things are

- `js/lang/en.js`, `js/lang/id.js`: all the words, in English and Indonesian
- `js/questions.js`: which score each statement changes, in the same order as the words
- `js/teams.js`: the four teams
- `js/score.js`: scoring and result links
- `js/animals.js`, `js/face.js`: the drawings
- `js/app.js`: pages and routing

The site follows the visitor's browser language until they pick one. `npm test` fails if a translation is missing.

GitHub Pages serves the `main` branch, so pushing to `main` publishes the site.

## Credits

Made for fun, and not scientifically validated. Inspired by the four-letter type tradition. Not affiliated with 16Personalities, NERIS Analytics or The Myers-Briggs Company. 

All animals, statements and descriptions are original.

Fonts: Fredoka and Nunito, under the SIL Open Font License (see `fonts/`).
