#!/usr/bin/env python3
"""Build the public GitHub Pages package from organized source pages."""
from __future__ import annotations
import posixpath, re, shutil, sys
from pathlib import Path
from render_agreement import render_markdown, verify_rendered_content

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = (ROOT / sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT / "site"
PUBLIC_DIRECTORIES = ("assets", "css", "data", "js", "portofolio")
ROOT_STATIC_FILES = ("CNAME", "robots.txt", "sitemap.xml", "llms.txt", "sitemap.txt", "favicon.ico", "manifest.webmanifest", "site.webmanifest", "browserconfig.xml")
ROUTES = {
    "brief.html": "brief", "faq.html": "faq", "feedback.html": "feedback",
    "persetujuan.html": "syarat-dan-ketentuan", "daftar-perubahan-S&K.html": "informasi-terbaru",
    "paket.html": "paket", "langganan.html": "langganan", "ui-preview.html": "ui-preview",
    
}
PAGE_SOURCES = {
    "brief.html": "brief/index.html", "faq.html": "faq/index.html",
    "feedback.html": "feedback/index.html", "persetujuan.html": "syarat-dan-ketentuan/index.html",
    "daftar-perubahan-S&K.html": "informasi-terbaru/index.html",
    "paket.html": "paket/index.html", "langganan.html": "langganan/index.html",
}

def clean_reference(value: str, current_route: str, root_page: bool) -> str:
    if not value or value.startswith(("http://", "https://", "mailto:", "tel:", "data:", "javascript:", "//")):
        return value
    if value.startswith("#"):
        return current_route + value
    match = re.match(r"^([^?#]*)([?#].*)?$", value)
    path, suffix = match.group(1), match.group(2) or ""
    if path in ("/studio", "/studio/", "studio", "studio/"):
        return "/" + suffix
    if path in ("", "."):
        return current_route + suffix
    if path == "index.html":
        return ("/" if root_page else current_route) + suffix
    if path in ROUTES:
        return "/" + ROUTES[path] + "/" + suffix
    if path.endswith(".html"):
        normalized = path if path.startswith("/") else posixpath.normpath(posixpath.join(current_route, path))
        if normalized == "/index.html":
            return "/" + suffix
        if normalized.endswith("/index.html"):
            return normalized[:-len("index.html")] + suffix
        filename = posixpath.basename(normalized)
        if filename in ROUTES:
            return "/" + ROUTES[filename] + "/" + suffix
    return value

def process_html(path: Path, route: str, root_page: bool) -> None:
    document = path.read_text(encoding="utf-8")
    if root_page:
        base_tag = '<base href="/">'
        if re.search(r"<base\b[^>]*>", document, flags=re.I):
            document = re.sub(r"<base\b[^>]*>", base_tag, document, count=1, flags=re.I)
        else:
            document = re.sub(r"<head([^>]*)>", lambda match: match.group(0) + "\n    " + base_tag, document, count=1, flags=re.I)
    document = document.replace("css/effects/error-animation.css", "css/error/index.css").replace("js/error.js", "js/error/index.js")
    pattern = re.compile(r'\b(href|src|action|poster)=(["\'])(.*?)\2', re.I)
    document = pattern.sub(lambda m: f'{m.group(1)}={m.group(2)}{clean_reference(m.group(3), route, root_page)}{m.group(2)}', document)
    canonical = f'<link rel="canonical" href="https://nfshark.web.id{route}">'
    if 'rel="canonical"' not in document:
        document = re.sub(r"</head>", f"    {canonical}\n  </head>", document, count=1, flags=re.I)
    path.write_text(document, encoding="utf-8")

def main() -> None:
    if OUTPUT == ROOT or ROOT in OUTPUT.parents:
        if OUTPUT.exists(): shutil.rmtree(OUTPUT)
    else:
        raise SystemExit("Output deployment harus berada di dalam repository.")
    OUTPUT.mkdir(parents=True, exist_ok=True)
    agreement_markdown = (ROOT / "syarat-dan-ketentuan" / "persetujuan.md").read_text(encoding="utf-8")
    agreement_template = (ROOT / "syarat-dan-ketentuan" / "index.html").read_text(encoding="utf-8")
    marker = "<!-- AGREEMENT_CONTENT -->"
    if agreement_template.count(marker) != 1:
        raise SystemExit("Template persetujuan/index.html harus memiliki tepat satu marker AGREEMENT_CONTENT.")
    agreement_html = agreement_template.replace(marker, render_markdown(agreement_markdown))

    # Keep root entry point and GitHub Pages error documents.
    for page in ROOT.glob("*.html"):
        if page.name in PAGE_SOURCES or page.name == "persetujuan.html": continue
        shutil.copy2(page, OUTPUT / page.name)

    # Publish organized feature pages at their established clean routes.
    for filename, source_relative in PAGE_SOURCES.items():
        source = ROOT / source_relative
        if not source.is_file(): raise SystemExit(f"Halaman sumber tidak ditemukan: {source_relative}")
        route_dir = OUTPUT / ROUTES[filename]
        route_dir.mkdir(parents=True, exist_ok=True)
        content = agreement_html if filename == "persetujuan.html" else None
        if content is None: shutil.copy2(source, route_dir / "index.html")
        else: (route_dir / "index.html").write_text(content, encoding="utf-8")

    # Copy page-specific assets beside each organized page. Shared CSS/JS stay global.
    for filename, source_relative in PAGE_SOURCES.items():
        source_dir = (ROOT / source_relative).parent
        route_dir = OUTPUT / ROUTES[filename]
        for asset_dir in ("css", "js"):
            source_assets = source_dir / asset_dir
            if source_assets.is_dir():
                shutil.copytree(source_assets, route_dir / asset_dir)

    for legacy, canonical in {"persetujuan": "syarat-dan-ketentuan", "daftar-perubahan-s-k": "informasi-terbaru"}.items():
        shutil.copytree(OUTPUT / canonical, OUTPUT / legacy)
    (OUTPUT / "persetujuan.html").write_text(agreement_html, encoding="utf-8")
    (OUTPUT / "persetujuan.md").write_text(agreement_markdown, encoding="utf-8")
    (OUTPUT / "syarat-dan-ketentuan" / "persetujuan.md").write_text(agreement_markdown, encoding="utf-8")

    for name in ROOT_STATIC_FILES:
        source = ROOT / name
        if source.is_file(): shutil.copy2(source, OUTPUT / name)
    for name in PUBLIC_DIRECTORIES:
        source = ROOT / name
        if source.is_dir(): shutil.copytree(source, OUTPUT / name)

    for page in OUTPUT.rglob("*.html"):
        rel = page.relative_to(OUTPUT)
        if rel.name == "index.html" and rel.parent != Path("."):
            legacy_routes = {"persetujuan": "/syarat-dan-ketentuan/", "daftar-perubahan-s-k": "/informasi-terbaru/"}
            route = legacy_routes.get(rel.parent.as_posix(), "/" + rel.parent.as_posix().strip("/") + "/")
        elif rel.name in ROUTES: route = "/" + ROUTES[rel.name] + "/"
        else: route = "/" if rel.name == "index.html" else "/" + rel.stem + "/"
        root_page = rel.parent == Path(".") or (rel.parent.as_posix() in (*ROUTES.values(), "persetujuan", "daftar-perubahan-s-k") and rel.name == "index.html")
        process_html(page, route, root_page)

    for filename, slug in ROUTES.items():
        if filename in ("404.html", "persetujuan.html"): continue
        redirect = f'''<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="https://nfshark.web.id/{slug}/"><meta http-equiv="refresh" content="0;url=/{slug}/"><title>Mengalihkan — NFShark</title></head><body><p>Halaman dipindahkan. <a href="/{slug}/">Lanjutkan ke halaman NFShark</a>.</p><script>location.replace("/{slug}/");</script></body></html>'''
        (OUTPUT / filename).write_text(redirect, encoding="utf-8")

    copy = OUTPUT / "persetujuan.md"
    if not copy.is_file() or copy.read_text(encoding="utf-8") != agreement_markdown:
        raise SystemExit("persetujuan.md tidak tersalin identik ke paket publik.")
    for rendered in (OUTPUT / "persetujuan.html", OUTPUT / "syarat-dan-ketentuan" / "index.html", OUTPUT / "persetujuan" / "index.html"):
        if not rendered.is_file(): raise SystemExit(f"Halaman hasil render tidak ditemukan: {rendered}")
        verify_rendered_content(agreement_markdown, rendered.read_text(encoding="utf-8"))
    (OUTPUT / ".nojekyll").write_text("", encoding="utf-8")
    print("Direktori publik siap dibuat:", OUTPUT.relative_to(ROOT))
    print("Rute bersih:", ", ".join("/" + slug + "/" for slug in ROUTES.values()))

if __name__ == "__main__": main()
