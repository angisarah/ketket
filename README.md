# ቅጥቅጥ (Kitkit)

Practice for the Ethiopian driving licence theory test. No login: progress is
kept in the visitor's browser.

    copy .env.example .env      (first time only, then fill it in)
    pip install -r requirements.txt
    python manage.py runserver

| What | Where |
| --- | --- |
| Exam length, time and pass mark | `EXAM` in `practice_exam/views.py` |
| Screens, wording (Amharic and English) | `static/app/app.js` |
| Look | `static/app/style.css` |
| Security headers for the web host | `practice_exam/management/commands/export_site.py` |
| Question cleaning and topics | `practice_exam/bank.py` |
| Questions left out, and why | `practice_exam/data/withheld.json` |
| Corrections to answers | `practice_exam/data/overrides.json` |

Secrets are read from `.env` (copy `.env.example`). Keep that file private.

After changing questions in the database or `overrides.json`, run:

    python manage.py build_bank

To publish, write the whole app as plain files and upload the `site/` folder to
any static host (no Python or database needed there):

    python manage.py export_site

Tests: `python manage.py test`
