#!/usr/bin/env python3
"""Validate tracked HTML references against the organized static-site source tree."""
from __future__ import annotations
import subprocess, sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]
CLEAN_ROUTES = {
    "/": "index.html",
    "/brief/": "brief/index.html", "/faq/": "faq/index.html",
    "/feedback/": "feedback/index.html", "/syarat-dan-ketentuan/": "syarat-dan-ketentuan/index.html", "/informasi-terbaru/": "informasi-terbaru/index.html", "/persetujuan/": "syarat-dan-ketentuan/index.html",
    "/daftar-perubahan-s-k/": "informasi-terbaru/index.html",
    "/paket/": "paket/index.html", "/langganan/": "langganan/index.html",
    
}
LEGACY_HTML = {
    "brief.html": "brief/index.html", "faq.html": "faq/index.html",
    "feedback.html": "feedback/index.html", "persetujuan.html": "syarat-dan-ketentuan/index.html",
    "daftar-perubahan-S&K.html": "informasi-terbaru/index.html",
    "paket.html": "paket/index.html", "langganan.html": "langganan/index.html",
}
MANAGED_PAGE_DIRS = {"brief", "faq", "feedback", "syarat-dan-ketentuan", "informasi-terbaru", "persetujuan", "daftar-perubahan-s-k", "paket", "langganan"}
REQUIRED_FILES = (
    "index.html", "brief/index.html", "faq/index.html", "feedback/index.html",
    "brief/css/index.css", "brief/js/index.js",
    "faq/css/index.css", "faq/js/index.js",
    "feedback/css/index.css", "feedback/js/index.js", "feedback/js/google-form-choice.js",
    "langganan/css/index.css",
    "paket/index.html", "langganan/index.html", "syarat-dan-ketentuan/index.html", "syarat-dan-ketentuan/persetujuan.md", "informasi-terbaru/index.html",
    "daftar-perubahan-s-k/index.html", "403.html", "404.html", "500.html", "error.html",
    "CNAME", "css/base.css", "css/studio.css", "css/effects.css", "css/effects/transitions.css", "css/effects/error-animation.css", "css/templates/page-template.css", "css/studio/package-page.css", "syarat-dan-ketentuan/css/index.css", "css/error/index.css", "js/common.js", "js/navigation.js", "js/studio.js", "js/error/index.js",
    "data/packages.json", "assets/fonts/fonts.css", "data/nfshark-ai/manifest.json",
    "data/nfshark-ai/informasi/faq.json", "data/nfshark-ai/layanan/paket-website.json",
)

def tracked_html_files() -> list[Path]:
    result = subprocess.run(["git", "ls-files", "-z", "--", "*.html"], cwd=ROOT, check=True, stdout=subprocess.PIPE)
    return [ROOT / item.decode("utf-8") for item in result.stdout.split(b"\0") if item and not item.decode("utf-8").startswith("history/")]

class ReferenceParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.references: list[str] = []
    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        for attribute in ("href", "src", "poster", "data"):
            value = values.get(attribute)
            if value: self.references.append(value.strip())

def resolve_local_reference(source: Path, reference: str) -> Path | None:
    parsed = urlsplit(reference)
    if parsed.scheme or parsed.netloc or not parsed.path: return None
    raw = unquote(parsed.path)
    raw = {"css/effects/error-animation.css": "/css/error/index.css", "js/error.js": "/js/error/index.js"}.get(raw.lstrip("/"), raw)
    if raw in ("/studio", "/studio/"): return ROOT / "index.html"
    if raw in CLEAN_ROUTES: return ROOT / CLEAN_ROUTES[raw]
    normalized_raw = raw.lstrip("/")
    if normalized_raw in LEGACY_HTML: return ROOT / LEGACY_HTML[normalized_raw]
    if raw.startswith("/"): candidate = ROOT / normalized_raw
    else: candidate = source.parent / raw
    candidate = candidate.resolve()
    try: candidate.relative_to(ROOT.resolve())
    except ValueError: return candidate
    if raw.endswith("/"): return candidate / "index.html"
    if candidate.is_dir(): return candidate / "index.html"
    return candidate

def main() -> int:
    failures: list[str] = []
    for item in REQUIRED_FILES:
        if not (ROOT / item).is_file(): failures.append(f"File wajib tidak ditemukan: {item}")
    html_files = tracked_html_files()
    if not html_files: failures.append("Tidak ada file HTML terlacak yang ditemukan.")
    for source in html_files:
        parser = ReferenceParser()
        try:
            parser.feed(source.read_text(encoding="utf-8")); parser.close()
        except (OSError, UnicodeError) as error:
            failures.append(f"Tidak dapat membaca {source.relative_to(ROOT)}: {error}")
            continue
        for reference in parser.references:
            target = resolve_local_reference(source, reference)
            if target is None: continue
            try: target.relative_to(ROOT.resolve())
            except ValueError:
                failures.append(f"{source.relative_to(ROOT)}: referensi keluar dari repository: {reference}")
                continue
            if not target.is_file():
                failures.append(f"{source.relative_to(ROOT)}: target lokal tidak ditemukan: {reference}")
    if failures:
        print("Pemeriksaan integritas website gagal:")
        for failure in failures: print(f"- {failure}")
        return 1
    print(f"Pemeriksaan integritas lulus: {len(html_files)} file HTML dan semua referensi lokal yang diperiksa tersedia.")
    return 0

if __name__ == "__main__": sys.exit(main())
