#!/usr/bin/env python3
"""Build a static GitHub Pages package from the website source in site/."""
from __future__ import annotations

from html.parser import HTMLParser
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "site"
OUTPUT = (ROOT / sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT / ".pages-build"

AGREEMENT_HTML = SOURCE / "syarat-dan-ketentuan" / "index.html"
AGREEMENT_MARKDOWN = (
    SOURCE / "syarat-dan-ketentuan" / "keterangan S&K" / "persetujuan.md"
)
AGREEMENT_TITLE = "SYARAT DAN KETENTUAN LAYANAN NFShark"
ROOT_PUBLIC_FILES = ("403.html", "404.html", "500.html", "error.html", "CNAME", "llms.txt", "robots.txt", "sitemap.txt")


class AgreementStructureParser(HTMLParser):
    """Read the customer-facing agreement structure without rewriting it."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.h1_depth = 0
        self.h1_parts: list[str] = []
        self.details_count = 0
        self.summary_count = 0
        self.open_details_count = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        tag = tag.lower()
        attributes = dict(attrs)
        if tag == "h1":
            self.h1_depth += 1
        elif tag == "details":
            self.details_count += 1
            if "open" in attributes:
                self.open_details_count += 1
        elif tag == "summary":
            self.summary_count += 1

    def handle_endtag(self, tag: str) -> None:
        if tag.lower() == "h1" and self.h1_depth:
            self.h1_depth -= 1

    def handle_data(self, data: str) -> None:
        if self.h1_depth:
            self.h1_parts.append(data)


def validate_agreement_sources() -> tuple[str, str, int]:
    if not AGREEMENT_HTML.is_file():
        raise SystemExit("Halaman pelanggan site/syarat-dan-ketentuan/index.html tidak ditemukan.")
    if not AGREEMENT_MARKDOWN.is_file():
        raise SystemExit("Dokumen sumber keterangan S&K/persetujuan.md tidak ditemukan.")

    html_document = AGREEMENT_HTML.read_text(encoding="utf-8")
    markdown_document = AGREEMENT_MARKDOWN.read_text(encoding="utf-8")
    if not markdown_document.strip():
        raise SystemExit("Dokumen Markdown S&K kosong.")

    parser = AgreementStructureParser()
    parser.feed(html_document)
    parser.close()

    heading = " ".join("".join(parser.h1_parts).split())
    if heading != AGREEMENT_TITLE:
        raise SystemExit("Judul halaman S&K pelanggan tidak sesuai.")
    if parser.details_count == 0 or parser.details_count != parser.summary_count:
        raise SystemExit("Setiap bagian S&K harus memiliki satu elemen details dan summary.")
    if parser.open_details_count:
        raise SystemExit("Semua bagian S&K harus tertutup secara default.")
    if 'href="css/index.css"' not in html_document:
        raise SystemExit("Halaman S&K harus memuat stylesheet lokal css/index.css.")
    if "AGREEMENT_CONTENT" in html_document:
        raise SystemExit("Marker template lama AGREEMENT_CONTENT tidak boleh digunakan lagi.")

    return html_document, markdown_document, parser.details_count


def main() -> None:
    if not SOURCE.is_dir():
        raise SystemExit("Direktori sumber website site/ tidak ditemukan.")
    if OUTPUT == SOURCE or SOURCE in OUTPUT.parents or OUTPUT == ROOT:
        raise SystemExit("Direktori output tidak boleh menimpa sumber atau root repository.")

    agreement_html, agreement_markdown, section_count = validate_agreement_sources()

    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    shutil.copytree(SOURCE, OUTPUT)

    # Publish selected repository-root files at the website root.
    for filename in ROOT_PUBLIC_FILES:
        source_file = ROOT / filename
        if not source_file.is_file():
            raise SystemExit(f"File publik root tidak ditemukan: {filename}")
        shutil.copy2(source_file, OUTPUT / filename)

    legal_dir = OUTPUT / "syarat-dan-ketentuan"

    # Keep the hand-authored customer HTML intact in the canonical and alias paths.
    (legal_dir / "persetujuan.html").write_text(agreement_html, encoding="utf-8")
    root_agreement_html = agreement_html.replace(
        'href="css/index.css"',
        'href="syarat-dan-ketentuan/css/index.css"',
        1,
    )
    (OUTPUT / "persetujuan.html").write_text(root_agreement_html, encoding="utf-8")

    # Publish the AI/documentation Markdown separately; never render it over the HTML page.
    (OUTPUT / "persetujuan.md").write_text(agreement_markdown, encoding="utf-8")

    (OUTPUT / ".nojekyll").write_text("", encoding="utf-8")
    print("Sumber website:", SOURCE.relative_to(ROOT))
    print("Paket GitHub Pages siap:", OUTPUT.relative_to(ROOT))
    print(f"Dokumen S&K dipertahankan: {section_count} bagian, tertutup secara default.")
    print("Halaman HTML pelanggan dan dokumen Markdown dipublikasikan secara terpisah.")


if __name__ == "__main__":
    main()
