# Genera assets/img/og.jpg (1200×630, JPG < 200 KB) y assets/img/apple-touch-icon.png (180×180)
# a partir de tools/og.html y favicon.svg.
# Requiere: pip install playwright && playwright install chromium
# Uso (desde la carpeta del proyecto):  python3 tools/capturas.py
import asyncio, pathlib
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1200, "height": 630})
        await pg.goto((ROOT / "tools/og.html").as_uri()); await pg.wait_for_timeout(600)
        await pg.screenshot(path=str(ROOT / "assets/img/og.jpg"), type="jpeg", quality=90)
        pg = await b.new_page(viewport={"width": 180, "height": 180})
        svg = (ROOT / "favicon.svg").read_text()
        await pg.set_content(f'<html><body style="margin:0">{svg.replace("<svg ", "<svg width=180 height=180 ", 1).replace('rx="12"', '')}</body></html>')
        await pg.screenshot(path=str(ROOT / "assets/img/apple-touch-icon.png"))
        await b.close()
    print("✔ og.jpg y apple-touch-icon.png generados")
asyncio.run(main())
