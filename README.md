# ቅጥቅጥ (Kitkit)

Practice for the Ethiopian driving licence theory test. A plain website: no
login, no server code, no database. Progress is kept in the visitor's browser.

| What | Where |
| --- | --- |
| Questions, one per line | `site/app/bank.json` |
| Road sign pictures | `site/app/signs/` |
| Exam length, time and pass mark | the `id="exam"` line in `site/index.html` |
| Screens, wording (Amharic and English) | `site/app/app.js` |
| Look | `site/app/style.css` |
| Security headers | `site/_headers` |
| Questions left out, and why | `left-out-questions.json` |

A question looks like this. `a` is the right option, counted from 0. `t` is the
topic. Questions with the same `g` never appear in the same quiz.

    {"id":3,"q":"...","o":["...","..."],"a":0,"t":"rules","g":3}

To use a left-out question, correct it, remove `why`, and move its line into
`bank.json`. If it has several copies, move only one.

## See it on your computer

    python -m http.server 8000 -d site

Then open http://localhost:8000

## Publish a change

    python update.py
    git add -A
    git commit -m "Update questions"
    git push

Cloudflare publishes the `site/` folder by itself (see `wrangler.jsonc`).
