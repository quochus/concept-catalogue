# usage: python3 mkpage.py "Page name" body.md short related_json [aliases_json] [status]
import sys,json
name,bodyf,short,rel=sys.argv[1:5]
al=json.loads(sys.argv[5]) if len(sys.argv)>5 and sys.argv[5] else None
p=f"{name}.md"; s=open(p,encoding="utf-8").read()
head=s[:s.index("## Definitions")]
import re
head=re.sub(r'^short: ".*"$','short: "'+short.replace('"',"'")+'"',head,flags=re.M)
head=re.sub(r'^related: \[.*\]$',"related: ["+", ".join(f'"[[{r}]]"' for r in json.loads(rel))+"]",head,flags=re.M)
if al is not None: head=re.sub(r'^aliases: \[.*\]$',"aliases: ["+", ".join(al)+"]",head,flags=re.M)
head=head.replace("status: first take","status: draft")
open(p,"w",encoding="utf-8").write(head+open(bodyf,encoding="utf-8").read())
