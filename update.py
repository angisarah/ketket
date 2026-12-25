"""Run this after changing anything in site/:   python update.py

It checks the questions, then gives the app a new version number so that
phones which already saved the app fetch the new one. Needs only Python.
"""
import hashlib
import json
import re
import sys
from pathlib import Path

SITE = Path(__file__).parent / 'site'
APP = SITE / 'app'
TOPICS = {'signs', 'rules', 'driving', 'behaviour', 'mechanics', 'fire'}


def problems(bank):
    seen = set()
    for q in bank:
        name = f"Question {q.get('id')}"
        if q.get('id') in seen or not isinstance(q.get('id'), int):
            yield f'{name}: the id must be a number no other question uses'
        seen.add(q.get('id'))
        options = q.get('o', [])
        if not q.get('q'):
            yield f'{name}: has no question text'
        if not 2 <= len(options) <= 4 or not all(options):
            yield f'{name}: needs 2 to 4 options, none of them empty'
        if q.get('a') not in range(len(options)):
            yield f'{name}: "a" must point at an option (0 is the first)'
        if q.get('t') not in TOPICS:
            yield f'{name}: unknown topic {q.get("t")!r}'
        if 'g' not in q:
            yield f'{name}: has no "g" (use the same number as the id)'
        if (q.get('t') == 'signs') != ('img' in q) or not (APP / q.get('img', '')).exists():
            yield f'{name}: sign questions, and only those, need an existing picture'


def main():
    try:
        bank = json.loads((APP / 'bank.json').read_text(encoding='utf-8'))
    except json.JSONDecodeError as e:
        sys.exit(f'bank.json is broken near line {e.lineno}: {e.msg}')
    found = list(problems(bank))
    if found:
        sys.exit('Nothing was updated. Please fix:\n  ' + '\n  '.join(found))

    files = [f for f in sorted(APP.rglob('*')) if f.is_file()]
    digest = hashlib.sha256()
    for f in files:
        # Ignore Windows/Linux line endings, so the version is the same on both.
        digest.update(f.read_bytes().replace(b'\r\n', b'\n'))
    v = digest.hexdigest()[:10]

    page = (SITE / 'index.html').read_text(encoding='utf-8')
    page = re.sub(r'\?v=\w+', f'?v={v}', page)
    page = re.sub(r'data-v="\w+"', f'data-v="{v}"', page)
    write('index.html', page)

    # Files kept on the phone for offline use. The style sheet asks for fonts
    # without a version. Sounds are left to the browser's own cache.
    keep = ['./']
    for f in files:
        name = f.relative_to(SITE).as_posix()
        if f.parent.name != 'audio':
            keep.append(name if f.parent.name == 'fonts' else f'{name}?v={v}')
    worker = (SITE / 'sw.js').read_text(encoding='utf-8')
    worker = re.sub(r"CACHE = '.*?'", f"CACHE = 'fetena-{v}'", worker)
    worker = re.sub(r'FILES = \[.*?\];', lambda _: f'FILES = {json.dumps(keep)};', worker, flags=re.S)
    write('sw.js', worker)
    print(f'OK: {len(bank)} questions, version {v}')


def write(name, text):
    (SITE / name).write_text(text, encoding='utf-8', newline='\n')


if __name__ == '__main__':
    main()
