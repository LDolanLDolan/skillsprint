# SkillSprint

Find the skills in what you already do.

**Try it:** https://ldolanldolan.github.io/skillsprint/

SkillSprint asks seven quick questions about your everyday life: sport, making things, caring, hobbies, tech and any work you've done. It turns your answers into:

- your likely career types, from John Holland's RIASEC model
- skills to look for in yourself
- starter lines for a CV, to rewrite with your own true details
- five job ideas, with links to real adverts on Reed
- a six-week plan, with one small step a week

It's for recent graduates, people going back to work after a break, and anyone who thinks they've got nothing to put on a CV.

It's a starting point for ideas, not a test. It looks for words in what you type, so the more you put in, the better it does. On the page above, what you type stays on your device.

## For developers

```
npm install
npm start
npm test
```

The matching is in `src/engine.js`. It runs in the browser, so the page works without a server.

`api/generate.js` is optional. If you host the app somewhere that runs it (Vercel, for example) and set `REED_API_KEY`, live Reed adverts are added to the results.

The web page is served from the `gh-pages` branch, which holds the output of `npm run build`.

Made by Lita Doolan, with help from an AI assistant.
