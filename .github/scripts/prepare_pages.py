#!/usr/bin/env python3
"""Build the GitHub Pages artifact from the website source stored in site/."""
from __future__ import annotations

import shutil
import sys
from pathlib import Path

from render_agreement import render_markdown, verify_rendered_content

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "site"
OUTPUT = (ROOT / sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT / ".pages-build"


def main() -> None:
    if not SOURCE.is_dir():
        raise SystemExit("Direktori sumber website site/ tidak ditemukan.")
    if OUTPUT == SOURCE or SOURCE in OUTPUT.parents or OUTPUT == ROOT:
        raise SystemExit("Direktori output tidak boleh menimpa sumber atau root repository.")
    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    shutil.copytree(SOURCE, OUTPUT)

    agreement_markdown = (SOURCE / "syarat-dan-ketentuan" / "keterangan S&K" / "persetujuan.md").read_text(encoding="utf-8")
    agreement_template = (SOURCE / "syarat-dan-ketentuan" / "index.html").read_text(encoding="utf-8")
    marker = "<!-- AGREEMENT_CONTENT -->"
    if agreement_template.count(marker) != 1:
        raise SystemExit("Template site/syarat-dan-ketentuan/index.html harus memiliki tepat satu marker AGREEMENT_CONTENT.")

    agreement_html = agreement_template.replace(marker, render_markdown(agreement_markdown))
    legal_dir = OUTPUT / "syarat-dan-ketentuan"
    (legal_dir / "index.html").write_text(agreement_html, encoding="utf-8")
    (legal_dir / "persetujuan.html").write_text(agreement_html, encoding="utf-8")
    (OUTPUT / "persetujuan.html").write_text(agreement_html, encoding="utf-8")
    (OUTPUT / "persetujuan.md").write_text(agreement_markdown, encoding="utf-8")

    for rendered in (
        OUTPUT / "persetujuan.html",
        legal_dir / "index.html",
        legal_dir / "persetujuan.html",
    ):
        verify_rendered_content(agreement_markdown, rendered.read_text(encoding="utf-8"))

    (OUTPUT / ".nojekyll").write_text("", encoding="utf-8")
    print("Sumber website:", SOURCE.relative_to(ROOT))
    print("Paket GitHub Pages siap:", OUTPUT.relative_to(ROOT))


if __name__ == "__main__":
    main()
