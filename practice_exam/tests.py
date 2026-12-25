import io
import json
import re
import tempfile
from pathlib import Path
from unittest import mock

from django.conf import settings
from django.core.management import call_command
from django.test import SimpleTestCase

from practice_exam import bank
from practice_exam.management.commands import export_site

APP = settings.BASE_DIR / 'static' / 'app'


def row(id, question, options, answer):
    return {'id': id, 'question': question, 'options': options + ['0'] * (4 - len(options)), 'answer': answer}


class CleaningTests(SimpleTestCase):
    def test_letter_used_as_zero_becomes_a_digit(self):
        self.assertEqual(bank.clean('በ1ዐዐ  ሜትር\r\n'), 'በ100 ሜትር')

    def test_doubled_letter_is_fixed_but_mountain_is_kept(self):
        self.assertEqual(bank.clean('የትራራፊክ'), 'የትራፊክ')
        self.assertEqual(bank.clean('ተራራማ'), 'ተራራማ')

    def test_repeated_option_removed_and_answer_follows(self):
        q = bank.parse(row(1, 'ጥያቄ', ['ሀ', 'ለ', 'ሀ', 'መ'], 4))
        self.assertEqual((q['o'], q['o'][q['a']]), (['ሀ', 'ለ', 'መ'], 'መ'))

    def test_numbered_options_keep_their_positions(self):
        q = bank.parse(row(1, 'ጥያቄ', ['ሀ', 'ሀ', 'ለ', '1 እና 3 መልስ ናቸው'], 4))
        self.assertEqual((len(q['o']), q['a']), (4, 3))


class BuildTests(SimpleTestCase):
    TF = ['እውነት', 'ሀሰት']

    def test_copies_that_agree_become_one(self):
        kept, held = bank.build([row(1, 'ጸሐይ', self.TF, 1), row(2, 'ፀሀይ፡፡', self.TF, 1)])
        self.assertEqual(([q['id'] for q in kept], held), ([1], []))

    def test_copies_that_disagree_are_withheld(self):
        kept, held = bank.build([row(1, 'ጥያቄ', self.TF, 1), row(2, 'ጥያቄ', self.TF, 2)])
        self.assertEqual((kept, held[0]['ids']), ([], [1, 2]))

    def test_override_settles_a_disagreement(self):
        rows = [row(1, 'ጥያቄ', self.TF, 1), row(2, 'ጥያቄ', self.TF, 2)]
        kept, held = bank.build(rows, {'answers': {'2': 2}})
        self.assertEqual((kept[0]['a'], held), (1, []))


class PublishedBankTests(SimpleTestCase):
    """Checks the real bank.json that the app serves."""

    def setUp(self):
        self.bank = json.loads((APP / 'bank.json').read_text(encoding='utf-8'))

    def test_every_question_is_answerable(self):
        self.assertGreater(len(self.bank), 500)
        for q in self.bank:
            with self.subTest(id=q['id']):
                self.assertTrue(q['q'])
                self.assertIn(len(q['o']), (2, 3, 4))
                self.assertIn(q['a'], range(len(q['o'])))
                self.assertFalse({'', '0'} & set(q['o']))

    def test_only_signs_have_pictures_and_all_exist(self):
        for q in self.bank:
            self.assertEqual('img' in q, q['t'] == 'signs')
            if 'img' in q:
                self.assertTrue((APP / q['img']).exists())


class PageTests(SimpleTestCase):
    def test_page_loads_without_a_database(self):
        self.assertContains(self.client.get('/'), 'id="view"')

    def test_policy_allows_no_inline_script(self):
        html = self.client.get('/').content.decode()
        self.assertIn("script-src 'self';", html)
        for tag in re.findall(r'<script[^>]*>', html):
            self.assertTrue(' src=' in tag or 'application/json' in tag, tag)


class ExportTests(SimpleTestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.site = Path(folder.name)
        with mock.patch.object(export_site, 'SITE', self.site):
            call_command('export_site', stdout=io.StringIO())

    def test_every_offline_file_exists(self):
        files = json.loads(re.search(r'FILES = (.*);', (self.site / 'sw.js').read_text(encoding='utf-8'))[1])
        self.assertGreater(len(files), 25)
        for name in files:
            self.assertTrue((self.site / name.split('?')[0]).exists(), name)

    def test_nothing_private_is_published(self):
        kinds = {f.suffix for f in self.site.rglob('*') if f.is_file()}
        self.assertLessEqual(kinds, {'', '.html', '.js', '.css', '.json', '.webmanifest', '.webp', '.png', '.svg', '.woff2', '.mp3'})
        secrets = [s.encode() for s in (settings.SECRET_KEY, settings.DATABASES['default']['PASSWORD']) if s]
        for f in self.site.rglob('*'):
            if f.is_file():
                self.assertFalse([s for s in secrets if s in f.read_bytes()], f.name)
