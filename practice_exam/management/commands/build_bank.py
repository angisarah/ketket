"""python manage.py build_bank

Reads the questions from the database (it never writes to it) and creates the
cleaned bank and road sign pictures that the app uses.
"""
import io
import json
from collections import Counter

from django.conf import settings
from django.core.management.base import BaseCommand
from PIL import Image, ImageChops, ImageFilter

from practice_exam import bank
from practice_exam.models import Exam

DATA = settings.BASE_DIR / 'practice_exam' / 'data'
APP = settings.BASE_DIR / 'static' / 'app'


def sign_image(blob, size=480):
    """Trim the white border, then centre the sign on a square."""
    im = Image.open(io.BytesIO(bytes(blob))).convert('RGB')
    diff = ImageChops.difference(im, Image.new('RGB', im.size, 'white')).convert('L')
    box = diff.filter(ImageFilter.MedianFilter(7)).point(lambda v: 255 if v > 60 else 0).getbbox()
    im = im.crop(box)
    im.thumbnail((size, size), Image.LANCZOS)
    side = max(im.size) + 16
    out = Image.new('RGB', (side, side), 'white')
    out.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
    return out


class Command(BaseCommand):
    help = 'Build the cleaned question bank from the database (read-only).'

    def handle(self, *args, **options):
        overrides = json.loads((DATA / 'overrides.json').read_text(encoding='utf-8'))
        rows = [
            {'id': e.id, 'question': e.question, 'answer': e.correct_answer,
             'options': [e.answer1, e.answer2, e.answer3, e.answer4]}
            for e in Exam.objects.defer('photo').order_by('id')
        ]
        questions, withheld = bank.build(rows, overrides)

        # Only road sign questions use their picture. The rest are adverts.
        signs = [q['id'] for q in questions if q['t'] == 'signs']
        (APP / 'signs').mkdir(parents=True, exist_ok=True)
        photos = dict(Exam.objects.filter(id__in=signs).values_list('id', 'photo'))
        for q in questions:
            if q['t'] == 'signs':
                sign_image(photos[q['id']]).save(APP / 'signs' / f"{q['id']}.webp", quality=90)
                q['img'] = f"signs/{q['id']}.webp"

        (APP / 'bank.json').write_text(
            json.dumps(questions, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        (DATA / 'withheld.json').write_text(
            json.dumps(withheld, ensure_ascii=False, indent=2), encoding='utf-8')

        self.stdout.write(f'{len(rows)} rows -> {len(questions)} questions, {len(withheld)} withheld')
        for topic, n in Counter(q['t'] for q in questions).most_common():
            self.stdout.write(f'  {topic}: {n}')
