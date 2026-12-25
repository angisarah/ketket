"""Write the app as plain files in site/, ready for any static web host."""
import json
import shutil

from django.conf import settings
from django.core.management.base import BaseCommand
from django.template.loader import render_to_string

from practice_exam import views

SITE = settings.BASE_DIR / 'site'

# Read by Cloudflare Pages and Netlify. The content policy itself is in app.html.
HEADERS = """/*
  Content-Security-Policy: frame-ancestors 'none'
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Strict-Transport-Security: max-age=31536000

/app/*
  Cache-Control: public, max-age=31536000, immutable
"""


class Command(BaseCommand):
    help = __doc__
    requires_system_checks = []

    def handle(self, *args, **options):
        v = views.version()
        # Only app/ is replaced, so anything else you add to site/ is kept.
        shutil.rmtree(SITE / 'app', ignore_errors=True)
        shutil.copytree(views.APP, SITE / 'app')

        html = render_to_string('practice_exam/app.html', {'exam': views.EXAM, 'v': v, 'offline': True})
        # Relative addresses, so the site also works inside a sub-folder.
        self.write('index.html', html.replace('"/static/app/', '"app/'))
        self.write('404.html', render_to_string('practice_exam/404.html'))
        self.write('_headers', HEADERS)

        # Kept on the phone for offline use. The style sheet asks for fonts
        # without a version. Sounds are left to the browser's own cache.
        keep = ['./']
        for f in sorted((SITE / 'app').rglob('*')):
            name = f.relative_to(SITE).as_posix()
            if f.is_file() and f.parent.name != 'audio':
                keep.append(name if f.parent.name == 'fonts' else f'{name}?v={v}')
        self.write('sw.js', render_to_string('practice_exam/sw.js', {'v': v, 'files': json.dumps(keep)}))

        files = [f for f in SITE.rglob('*') if f.is_file()]
        size = sum(f.stat().st_size for f in files) / 1024
        self.stdout.write(self.style.SUCCESS(f'{len(files)} files, {size:.0f} KB, in {SITE}'))

    def write(self, name, text):
        (SITE / name).write_text(text, encoding='utf-8', newline='\n')
