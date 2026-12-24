"""Run python3 scripts/check-internal-links.py after npm run build.

Check static HTML against the generated sitemap. Count distinct referring
pages inside main, excluding self-links. Client-only results need separate QA.
"""
from collections import deque
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
from xml.etree import ElementTree

root = Path(".next/server/app")
site = "https://www.b2bseokit.com"
urls = [el.text for el in ElementTree.parse(root / "sitemap.xml.body").iterfind(".//{*}loc")]
pages = {urlsplit(url).path for url in urls}
errors = []
ids = {p: set() for p in pages}
edges = {p: set() for p in pages}
fragments = set()


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.main = False
        self.canonicals = []

    def handle_endtag(self, tag):
        if tag == "main":
            self.main = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "main":
            self.main = True
        if a.get("id"):
            ids[self.path].add(a["id"])
        if tag == "link" and a.get("rel") == "canonical":
            self.canonicals.append(a.get("href", ""))
        if tag != "a" or "href" not in a:
            return
        href = a["href"]
        url = urlsplit(urljoin(site + self.path, href))
        if url.hostname not in ("www.b2bseokit.com", "b2bseokit.com"):
            return
        target = url.path or "/"
        if not href or target not in pages:
            errors.append(f"{self.path}: check destination {href!r}")
        elif self.main and target != self.path:
            edges[self.path].add(target)
        if url.fragment:
            fragments.add((self.path, target, unquote(url.fragment)))


for path in sorted(pages):
    file = root / ((path.strip("/") or "index") + ".html")
    parser = Page(path)
    parser.feed(file.read_text(encoding="utf-8"))
    parser.close()
    valid = [[site + path], [site]] if path == "/" else [[site + path]]
    if parser.canonicals not in valid:
        errors.append(f"{path}: unexpected canonical {parser.canonicals}")

for source, target, anchor in sorted(fragments):
    if anchor not in ids.get(target, set()):
        errors.append(f"{source}: missing {target}#{anchor}")

depth = {"/": 0}
queue = deque(["/"])
while queue:
    source = queue.popleft()
    for target in edges[source]:
        if target not in depth:
            depth[target] = depth[source] + 1
            queue.append(target)

print("Sources  Depth  Page")
for path in sorted(pages):
    count = sum(path in links for links in edges.values())
    print(f"{count:7}  {depth.get(path, '-'):>5}  {path}")
    if path not in depth:
        errors.append(f"{path}: no path from home through main content")
print(f"{len(pages)} pages, {sum(map(len, edges.values()))} distinct content links")
if errors:
    raise SystemExit("\n".join(errors))
