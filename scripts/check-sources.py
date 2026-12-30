"""Run locally with Python 3 and python-docx. Never upload the original document."""
from docx import Document
from zipfile import ZipFile
from xml.etree import ElementTree as ET
from pathlib import Path
import sys,json
p=sys.argv[1]
paragraphs=Document(p).paragraphs
def load(k):
    return json.loads(Path('content/'+k+'.yaml').read_text(encoding='utf8'))
for row in load('claims')+load('sources'):
    s=row['sourceSpan']
    if row.get('status')=='placeholder':continue
    assert paragraphs[s['paragraph']].text[s['start']:s['end']]==row.get('quote',row.get('sourceQuote')),s
ns='{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
notes={n.get(ns+'id'):''.join(t.text or '' for t in n.iter(ns+'t')).strip() for n in ET.fromstring(ZipFile(p).read('word/footnotes.xml'))}
for item in load('citations')+load('cases'):
    assert item['body'] in [notes[f.get(ns+'id')] for f in paragraphs[item['para']]._p.iter(ns+'footnoteReference')],item['id']
print('All excerpts and footnotes match the supplied Word file.')
