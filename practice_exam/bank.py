"""Turns the raw exam rows into a clean question bank for the front end.

Pure functions only: no database or file access, so the rules are easy to test.
"""
import re
from collections import defaultdict
from difflib import SequenceMatcher

SIGN_MARK = 'የሚታየው የመንገድ ዳር ምልክት'
ASKS = r'(ምንድን|ምንድ|የቱ|የትኛው|ስንት|ለምንድን|የትኞቹ) (ነው|ናቸው)$'
TRUE, FALSE = 'እውነት', 'ሀሰት'

# First match wins, so the order matters.
TOPIC_RULES = [
    ('mechanics', r'እሳት አቀጣጣይ|ከተሽከርካሪ የእን'),
    ('fire', r'ተቀጣጣይ|የሚቀጣጠሉ|የተቀጣጠለ|እሳትን ለ|ኦክስጅን|ፎም|ፓውደር|በጋዝና በብረት|የእንጨቶች|በሙቀት መፈጠር'),
    ('behaviour', r'ባህሪ|ስሜት|ሞገደኛ|ስነ-ምግባር|መግባባ|አልኮል|መጠጥ|እንቅልፍ|መድሃኒት|መድኃኒት|ጤንነ|ብቃት'
                  r'|ትዕግሥት|ትእግስት|ብስለት|እራስን|ስድብ|ክብር|ትኩረት ለመሳብ|ልበ ሙሉ|መረጃን ከአካባቢ|ሙያ'),
    ('driving', r'ምሽት|ዝናብ|ጭጋግ|ጨቀዩ|አቧራ|ዳገት|ቁልቁለት|ጠመዝማዛ|ኩርባ'),
    ('mechanics', r'ሞተር|ባትሪ|ራዲያተር|ራዲተር|ካርቡሬተር|ፍሪሲዮን|ክላች|ካምቢ|ካንቢ|ዘይት|ነዳጅ|ናፍጣ|ቤንዚን|ጎማ|ጐማ|ኔሬተር'
                  r'|ዲናሞ|ሲሊንደር|ቫል|ፍሬን|ብሬክ|ፔዳል|ሲስተም|ሲሰተም|ሌክትሪክ|ሌትሪክ|ዲፈረን|ችንጋ|ቺንጋ|ማጣሪያ|ፖምፕ'
                  r'|መሳሪያ|ክፍሎች|ክፍል |ኢንጂን|ኤንጂን|ፕሮፔለር|ሻፍት|ኮይል|ዲስትሪ|ቬንትሌተር|ፊንሶች|መሪ|አውቶማቲክ|አየር'),
    ('rules', r'መቅደም|ሚያዚያ|መስቀለኛ|ትራፊክ|ሐዲድ|ዜብራ|እግረኞች|ማቆም|ማቆሚያ|ፌርማታ|ረድፍ|ቅድሚያ|ፍሬቻ|ኪሜትር|ከከተማ'
              r'|በከተማ|መሥመር|መስመር|መጋቢ|ህግ|ሕግ|ደንብ|የአደጋ አገልግሎት|ፍጥነት|ሜትር'),
]


def clean(text):
    """Fix whitespace and the import damage found in the original rows."""
    s = re.sub(r'\s+', ' ', text or '').strip()
    s = re.sub(r'(?<=\d)ዐ+', lambda m: '0' * len(m[0]), s)   # "3ዐ" typed for "30"
    s = s.replace('ዎይም', 'ወይም').replace('ኪ ወይም ሜትር', 'ኪ/ሜትር').replace('ኪ ሜትር', 'ኪ/ሜትር')
    s = re.sub(r'(?<!ተ)ራራ', 'ራ', s.replace('ራራራ', 'ራራ')).replace('ርርካ', 'ርካ')     # doubled letters
    s = re.sub(r'\s+([፣፤።?,])', r'\1', s)
    return re.sub(r'[\s:፡።]+$', '', s)


# Amharic letters that sound alike and are used interchangeably in spelling.
_SAME = {ord('ሃ'): 'ሀ', ord('ኃ'): 'ሀ', ord('ሓ'): 'ሀ', ord('ዓ'): 'አ', ord('ኣ'): 'አ'}
for _a, _b in (('ሐ', 'ሀ'), ('ኀ', 'ሀ'), ('ሠ', 'ሰ'), ('ዐ', 'አ'), ('ፀ', 'ጸ')):
    for _i in range(7):
        _SAME.setdefault(ord(_a) + _i, chr(ord(_b) + _i))


def key(text):
    """Comparison key that ignores punctuation, spaces and spelling variants."""
    return re.sub(r'[\W_]+', '', clean(text)).translate(_SAME)


def topic_of(question):
    if SIGN_MARK in question:
        return 'signs'
    for topic, pattern in TOPIC_RULES:
        if re.search(pattern, question):
            return topic
    return 'driving'


def parse(row):
    """row: dict(id, question, options[4], answer) -> cleaned question."""
    raw = [clean(o) for o in row['options']]
    answer_text = raw[row['answer'] - 1]
    # "0" marks an unused slot. Repeated options are dropped too, unless
    # another option points at them by number ("1 and 3 are right").
    numbered = any(re.search(r'\d\s*እና\s*\d', o) for o in raw)
    options = []
    for o in raw:
        if o in ('', '0') or (o in options and not numbered):
            continue
        options.append(o)
    answer = options.index(answer_text)
    question = clean(row['question'])
    is_tf = len(options) == 2
    if is_tf:
        options = [TRUE, FALSE]
        if not question.endswith('?'):
            question += '።'
    else:
        asks = question.endswith('?') or re.search(ASKS, question)
        question = question.rstrip('? ') + ('?' if asks else '')
    topic = topic_of(question)
    if topic == 'signs':
        question = question.replace('በቀኝ በኩል ', '')     # the picture is above now
    return {'id': row['id'], 'q': question, 'o': options, 'a': answer, 't': topic}


def build(rows, overrides=None):
    """Returns (questions, withheld). Never guesses at a contradiction."""
    overrides = overrides or {}
    exclude = {int(k): v for k, v in overrides.get('exclude', {}).items()}
    answers = {int(k): v for k, v in overrides.get('answers', {}).items()}
    withheld, same = [], defaultdict(list)

    for row in rows:
        if row['id'] in exclude:
            withheld.append({'ids': [row['id']], 'q': clean(row['question']), 'reason': exclude[row['id']]})
            continue
        fixed = row['id'] in answers
        q = parse({**row, 'answer': answers.get(row['id'], row['answer'])})
        q['_fixed'] = fixed
        # Every sign question has the same wording, so those are told apart by id.
        sign = q['id'] if q['t'] == 'signs' else None
        same[(key(q['q']), tuple(sorted(key(o) for o in q['o'])), sign)].append(q)

    bank = []
    for copies in same.values():
        settled = [c for c in copies if c['_fixed']]
        voters = settled or copies
        if len({key(c['o'][c['a']]) for c in voters}) > 1:
            withheld.append({
                'ids': [c['id'] for c in copies], 'q': copies[0]['q'],
                'reason': 'Copies disagree: ' + '; '.join(f"#{c['id']} = {c['o'][c['a']]}" for c in copies),
            })
            continue
        bank.append(voters[0])

    _group(bank)
    for q in bank:
        del q['_fixed']
    return sorted(bank, key=lambda q: q['id']), sorted(withheld, key=lambda w: w['ids'][0])


def _group(bank):
    """Give reworded versions of one question the same group ('g') so that a
    single quiz never asks both."""
    keys = [key(q['q']) for q in bank]
    for i, q in enumerate(bank):
        q['g'] = q['id']
        if q['t'] == 'signs':
            continue
        for j in range(i):
            if bank[j]['t'] == 'signs' or abs(len(keys[i]) - len(keys[j])) > 10:
                continue
            m = SequenceMatcher(None, keys[i], keys[j], autojunk=False)
            if m.real_quick_ratio() > .88 and m.quick_ratio() > .88 and m.ratio() > .88:
                q['g'] = bank[j]['g']
                break
