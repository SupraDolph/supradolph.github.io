"""Check the published URLs and resource policy on the generated static site."""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path(sys.argv[1]).resolve()
ORIGIN = "https://preview.invalid"
PLUGINS = ("harmanKardonRC", "miwifiRouter", "openWrt", "thermoAlternateView")
LANGUAGES = ("fr_FR", "en_US")
REDIRECTS = {
    "/tabs/about_en_US": "/tabs/about/",
    "/tabs/archives_fr_FR": "/tabs/archives/",
    "/_fr_FR": "/",
    "/index_fr_FR": "/",
    "/categories/jeedom-doc": "/",
    "/_en_US": "/index_en_US/",
}
PAGE_LANGUAGES = {
    "/": "fr",
    "/index_en_US/": "en",
    "/tabs/about/": "fr",
    "/tabs/archives/": "fr",
    "/tabs/archives_en_US/": "en",
    **{f"/posts/{plugin}_{lang}/": lang[:2] for plugin in PLUGINS for lang in LANGUAGES},
}
ASSET_LINKS = {"stylesheet", "icon", "apple-touch-icon", "manifest", "preload"}
REQUIRED_DIRECTIVES = {"style-src 'self'", "script-src 'self'", "font-src 'self'"}


def public_file(path):
    item = ROOT / unquote(path).lstrip("/")
    if path.endswith("/") or item.is_dir():
        return item / "index.html"
    if not item.is_file() and not item.suffix:
        return item.with_suffix(".html")
    return item


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.lang = ""
        self.csp = ""
        self.preview = False
        self.assets = []
        self.links = []
        self.unsafe = []

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "html":
            self.lang = attrs.get("lang")
        if tag == "meta":
            if attrs.get("http-equiv", "").lower() == "content-security-policy":
                self.csp = attrs.get("content", "")
            if attrs.get("name") == "robots" and "noindex" in attrs.get("content", ""):
                self.preview = True
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag in {"img", "script", "iframe", "embed", "source"} and attrs.get("src"):
            self.assets.append(attrs["src"])
        if tag == "link" and set(attrs.get("rel", "").split()) & ASSET_LINKS:
            self.assets.append(attrs["href"])
        if tag in {"style", "iframe", "embed", "object"} or any(
            key.startswith("on") or key == "style" for key in attrs
        ):
            self.unsafe.append(tag)
        if tag == "script" and not attrs.get("src") and attrs.get("type") != "application/ld+json":
            self.unsafe.append("inline script")


def parse_page(path):
    page = Page()
    page.feed(path.read_text(encoding="utf-8"))
    return page


errors = []
for route, language in PAGE_LANGUAGES.items():
    html = public_file(route)
    if not html.is_file():
        errors.append(f"{route}: page manquante")
        continue
    page = parse_page(html)
    if page.lang != language:
        errors.append(f"{route}: langue {page.lang!r}, attendu {language!r}")
    if not REQUIRED_DIRECTIVES <= {rule.strip() for rule in page.csp.split(";")}:
        errors.append(f"{route}: politique de contenu manquante ou trop permissive")
    if page.unsafe:
        errors.append(f"{route}: contenu incorporé interdit {page.unsafe}")
    if page.preview and "/app.js" in page.assets:
        errors.append(f"{route}: service worker actif en prévisualisation")
    if route.startswith("/posts/"):
        alt = route.replace("_fr_FR/", "_en_US/") if language == "fr" else route.replace("_en_US/", "_fr_FR/")
        if alt not in page.links:
            errors.append(f"{route}: lien de traduction manquant vers {alt}")
    if route == "/tabs/about/" and "https://ko-fi.com/supradolph" not in page.links:
        errors.append(f"{route}: lien Ko-fi manquant")
    if route in {"/", "/index_en_US/"}:
        locale = "fr_FR" if language == "fr" else "en_US"
        expected = {f"/posts/{plugin}_{locale}/" for plugin in PLUGINS}
        if not expected <= set(page.links):
            errors.append(f"{route}: documentation manquante sur l’accueil")
    for value in page.assets:
        target = urlsplit(urljoin(ORIGIN + route, value))
        if target.scheme == "data":
            continue
        if target.netloc != "preview.invalid" or not public_file(target.path).is_file():
            errors.append(f"{route}: ressource externe ou introuvable {value}")
    for value in page.links:
        target = urlsplit(urljoin(ORIGIN + route, value))
        if target.scheme == "javascript":
            errors.append(f"{route}: lien JavaScript interdit")
        if target.netloc == "preview.invalid" and not public_file(target.path).is_file():
            errors.append(f"{route}: lien interne introuvable {value}")

redirects = json.loads((ROOT / "redirects.json").read_text(encoding="utf-8"))
for old, expected in REDIRECTS.items():
    for alias in (old, old + "/"):
        if urlsplit(redirects.get(alias, "")).path != expected or not public_file(alias).is_file():
            errors.append(f"{alias}: redirection attendue vers {expected}")

for css in (ROOT / "assets/css").glob("*.css"):
    for url in re.findall(r'url\(\s*["\']?([^)"\']+)', css.read_text(encoding="utf-8")):
        target = urlsplit(urljoin(f"{ORIGIN}/assets/css/{css.name}", url.strip()))
        if target.scheme != "data" and (
            target.netloc != "preview.invalid" or not public_file(target.path).is_file()
        ):
            errors.append(f"{css.name}: ressource CSS externe ou introuvable {url}")

index = json.loads((ROOT / "assets/js/data/search.json").read_text(encoding="utf-8"))
expected_entries = {route for route in PAGE_LANGUAGES if route.startswith("/posts/")}
if {item["url"] for item in index if item["text"]} != expected_entries:
    errors.append("Index de recherche incomplet")

if errors:
    sys.exit("\n".join(sorted(set(errors))))
print(f"{len(PAGE_LANGUAGES)} pages, {2 * len(REDIRECTS)} redirections et {len(index)} entrées de recherche vérifiées.")
