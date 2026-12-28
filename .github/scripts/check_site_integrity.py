#!/usr/bin/env python3
"""Validate HTML references in the website source directory."""
from __future__ import annotations

import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "site"
ROOT_REQUIRED_FILES = ("403.html", "404.html", "500.html", "error.html", "CNAME", "llms.txt", "robots.txt", "sitemap.txt")

REQUIRED_FILES = (
    "index.html",
    "brief/index.html", "brief/css/index.css", "brief/js/index.js",
    "faq/index.html", "faq/css/index.css", "faq/js/index.js",
    "feedback/index.html", "feedback/css/index.css", "feedback/js/index.js",
    "paket/index.html", "paket/css/index.css", "paket/js/index.js",
    "langganan/index.html", "langganan/css/index.css",
    "syarat-dan-ketentuan/index.html", "syarat-dan-ketentuan/css/index.css",
    "syarat-dan-ketentuan/js/index.js", "syarat-dan-ketentuan/keterangan S&K/persetujuan.md",
    "informasi-terbaru/index.html", "informasi-terbaru/css/index.css",
    "informasi-terbaru/js/index.js", "informasi-terbaru/data/posts.json",
    "informasi-terbaru/assets/.gitkeep",
    "css/index.css", "css/templates/color.css", "css/templates/ui-elements.css",
    "css/templates/transitions.css", "css/templates/animations.css", "css/error/index.css",
    "js/common.js", "js/navigation.js", "js/studio.js", "js/error/index.js",
    "data/packages.json", "data/nfshark-ai/manifest.json",
    "data/nfshark-ai/informasi/faq.json", "data/nfshark-ai/layanan/paket-website.json",
    "assets/Logo/Logo.webp", "assets/Logo/LogoFull.webp",
)

class ReferenceParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.references: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        for attribute in ("href", "src", "poster", "data"):
            value = values.get(attribute)
            if value:
                self.references.append(value.strip())


def resolve_reference(source: Path, reference: str) -> Path | None:
    parsed = urlsplit(reference)
    if parsed.scheme or parsed.netloc or not parsed.path:
        return None
    raw = unquote(parsed.path)
    if raw.startswith("/"):
        candidate = SOURCE / raw.lstrip("/")
    else:
        candidate = source.parent / raw
    candidate = candidate.resolve()
    try:
        candidate.relative_to(SOURCE.resolve())
    except ValueError:
        return candidate
    if raw.endswith("/"):
        return candidate / "index.html"
    if candidate.is_dir():
        return candidate / "index.html"
    return candidate


def main() -> int:
    failures: list[str] = []
    if not SOURCE.is_dir():
        print("Direktori sumber site/ tidak ditemukan.")
        return 1

    for item in ROOT_REQUIRED_FILES:
        if not (ROOT / item).is_file():
            failures.append(f"File wajib tidak ditemukan di root repository: {item}")

    for item in REQUIRED_FILES:
        if not (SOURCE / item).is_file():
            failures.append(f"File wajib tidak ditemukan: site/{item}")

    html_files = sorted(SOURCE.rglob("*.html"))
    if not html_files:
        failures.append("Tidak ada file HTML di site/.")

    for source in html_files:
        parser = ReferenceParser()
        try:
            parser.feed(source.read_text(encoding="utf-8"))
            parser.close()
        except (OSError, UnicodeError) as error:
            failures.append(f"{source.relative_to(ROOT)}: gagal dibaca: {error}")
            continue
        for reference in parser.references:
            target = resolve_reference(source, reference)
            if target is None:
                continue
            try:
                target.relative_to(SOURCE.resolve())
            except ValueError:
                failures.append(f"{source.relative_to(ROOT)}: referensi keluar dari site/: {reference}")
                continue
            if not target.is_file():
                failures.append(f"{source.relative_to(ROOT)}: target lokal tidak ditemukan: {reference}")

    if failures:
        print("Pemeriksaan integritas website gagal:")
        for failure in failures:
            print(f"- {failure}")
        return 1
    print(f"Pemeriksaan integritas lulus: {len(html_files)} file HTML dan semua referensi lokal tersedia.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
