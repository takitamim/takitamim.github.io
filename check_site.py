"""Validate deployable local assets and anchor targets using Python's standard library."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import unquote,urlsplit
import re,json,struct
from xml.etree import ElementTree

root=Path(__file__).resolve().parent
class Check(HTMLParser):
    def __init__(self):super().__init__();self.ids=set();self.references=[]
    def handle_starttag(self,tag,attrs):
        attrs=dict(attrs)
        if 'id' in attrs:
            assert attrs['id'] not in self.ids,'Duplicate id: '+attrs['id']
            self.ids.add(attrs['id'])
        for key in ('src','href'):
            if key in attrs:self.references.append(attrs[key])

check=Check();check.feed((root/'index.html').read_text(encoding='utf8'))
errors=[]
for ref in check.references:
    url=urlsplit(ref)
    if url.scheme or url.netloc:continue
    if url.path and not (root/unquote(url.path)).is_file():errors.append('Missing asset: '+ref)
    if not url.path and url.fragment and url.fragment not in check.ids:errors.append('Missing anchor: '+ref)
for name in ['index.html','styles.css','refinements.css','app.js','projects.js','certificates.js']:
    content=(root/name).read_text(encoding='utf8')
    if '\ufffd' in content:errors.append('Invalid replacement character: '+name)
for filename in re.findall(r'assets/[\w.\-]+',(root/'app.js').read_text(encoding='utf8')):
    if not (root/filename).is_file():errors.append('Missing dynamic asset: '+filename)
assert (root/'assets/Taki_Tamim_Resume.pdf').read_bytes().startswith(b'%PDF-'),'Invalid resume PDF'
assert (root/'assets/Taki_Tamim_Academic_Resume.pdf').read_bytes()==(root/'assets/Taki_Tamim_Resume.pdf').read_bytes(),'Current and legacy resume downloads differ'
banner=(root/'assets/social-preview.png').read_bytes()
assert banner[:8]==b'\x89PNG\r\n\x1a\n' and struct.unpack('>II',banner[16:24])==(1200,630),'Invalid social preview dimensions'
sitemap=ElementTree.parse(root/'sitemap.xml')
assert [e.text for e in sitemap.findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]==['https://takitamim.github.io/'],'Invalid sitemap canonical URL'
assert 'Sitemap: https://takitamim.github.io/sitemap.xml' in (root/'robots.txt').read_text(),'Missing sitemap discovery'
assert (root/'googlea0dad0ba2ca1fd4a.html').read_text().strip()=='google-site-verification: googlea0dad0ba2ca1fd4a.html','Missing Google verification file'
credentials=json.loads((root/'certificates.js').read_text(encoding='utf8').split('=',1)[1].strip().removesuffix(';'))
for credential in credentials:
    for key in ['pdf','image']:
        if not (root/credential[key]).is_file():errors.append('Missing credential asset: '+credential[key])
    if not (root/credential['pdf']).read_bytes().startswith(b'%PDF-'):errors.append('Invalid certificate PDF: '+credential['id'])
if errors:raise SystemExit('\n'.join(errors))
print('PASS: static assets, anchors, encoding, resume PDF, social preview, sitemap and Google verification file.')
