#!/bin/bash
# usage: qa_all.sh "Page" ...   (run from 3. Concepts)
S="$HOME/mnt/concept-catalogue/Claude setup/scripts"
for f in "$@"; do
 echo "=== $f"
 python3 "$S/qa.py" "$f.md" 2>&1 | grep -v "cited surnames\|^links:\|BODY-QUOTE-NOT-IN-EVIDENCE: In my words" 
 python3 "$S/zcat.py" check "$f.md" 2>&1 | grep -E "MISSING|WRONG|WARN"
 python3 - "$f" <<'PY'
import re,sys,os
f=sys.argv[1]; s=open(f+".md",encoding="utf-8").read()
long=[q for q in re.findall(r'\*"([^"]+)"\*',s) if len(q.split())>=15]
if long: print("LONG",long)
b=s[s.index("## Definitions"):s.index("## Own works")]; b=re.sub(r"\]\([^)]*\)","]",b)
print("words",len(re.findall(r"[A-Za-zÀ-ỹ0-9’'-]+",b)))
bl=open("0. Backlog.md",encoding="utf-8").read()
for l in sorted(set(re.findall(r"\[\[([^\]|#]+)",s))):
    if not os.path.exists(l+".md") and l not in bl: print("UNRESOLVED",l)
PY
done
