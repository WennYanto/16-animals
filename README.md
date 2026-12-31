# Sixteen Avengers

An unofficial fan quiz in English and Bahasa Indonesia. Answer forty statements and find out which Avenger is most like you.

**Live:** https://wennyanto.github.io/sixteen-avengers/

Forty statements give five scores. The first four choose the Avenger, and the last one shows the mood.

| Score | One side | Other side |
| --- | --- | --- |
| Energy | Social (E) | Quiet (I) |
| Focus | Ideas (N) | Facts (S) |
| Choices | Head (T) | Heart (F) |
| Plans | Planned (J) | Free (P) |
| Mood | Calm | Changing |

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
- `js/heroes.js`, `js/face.js`: the stickers and backgrounds
- `js/app.js`: pages and routing

The site follows the visitor's browser language until they pick one. `npm test` fails if a translation is missing.

GitHub Pages serves the `main` branch, so pushing to `main` publishes the site.

## Credits

Made for fun, and not scientifically validated. Inspired by the four-letter type tradition. Not affiliated with 16Personalities, NERIS Analytics or The Myers-Briggs Company. 

Character names belong to Marvel. This project is not connected to, made by or approved by Marvel or Disney, and it does not use their artwork. The statements, descriptions and stickers are original.

Fonts: Fredoka and Nunito, under the SIL Open Font License (see `fonts/`).
