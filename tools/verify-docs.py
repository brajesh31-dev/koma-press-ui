#!/usr/bin/env python3
"""Check repository-maintained documentation references against the actual tree."""
import json, pathlib, re, sys
from urllib.parse import unquote
root=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.').resolve()
manifest=json.loads((root/'package.json').read_text())
dirs=[d for d in manifest['files'] if (root/d/'package.json').is_file()]
assert len(dirs)==len(set(dirs))==180
documents=[root/'README.md',root/'SECURITY.md',root/'CONTRIBUTING.md',root/'CODE_OF_CONDUCT.md',root/'SUPPORT.md',root/'CHANGELOG.md',root/'.github/pull_request_template.md']
documents+=sorted((root/'docs').glob('*.md'))+[root/d/'README.md' for d in dirs]
links=0
for p in documents:
    assert p.is_file(),p
    s=p.read_text(encoding='utf-8')
    assert s.startswith('#') or p.name=='pull_request_template.md',p
    s=re.sub(r'(?ms)^\s*```.*?^\s*```\s*$', '', s)
    for target in re.findall(r'\]\(([^)\s]+)\)',s):
        if re.match(r'^(https?://|mailto:|#)',target):continue
        ref=unquote(target.split('#',1)[0])
        if not ref:continue
        q=(p.parent/ref).resolve()
        assert q==root or root in q.parents, f'Escapes checkout: {p} {target}'
        assert q.exists(), f'Broken relative link: {p} {target}'
        links+=1
print(f'Verified {len(documents)} maintained docs, {links} relative links and all 180 component guides.')
