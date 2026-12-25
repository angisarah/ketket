import hashlib

from django.conf import settings
from django.shortcuts import render

# Practice exam settings. Change them here to match the real test.
EXAM = {'questions': 50, 'minutes': 60, 'passPercent': 74}

APP = settings.BASE_DIR / 'static' / 'app'


def version():
    """Changes whenever any app file does, so browsers never keep a stale one."""
    digest = hashlib.sha256()
    for f in sorted(APP.rglob('*')):
        if f.is_file():
            digest.update(f.read_bytes())
    return digest.hexdigest()[:10]


def app(request):
    """The whole app is one page. Everything after this runs in the browser."""
    return render(request, 'practice_exam/app.html', {'exam': EXAM, 'v': version()})
