"""Capturas móviles para el reporte (Playwright)."""
from playwright.sync_api import sync_playwright
import os

ART = "/opt/cursor/artifacts"
os.makedirs(ART, exist_ok=True)
BASE = "http://127.0.0.1:8765"

views = [
    ("mobile-hero", f"{BASE}/", "#hero"),
    ("mobile-eventos", f"{BASE}/", "#eventos"),
    ("mobile-rsvp", f"{BASE}/", "#rsvp"),
    ("mobile-personalized", f"{BASE}/?invitado=Mar%C3%ADa&pases=3", "#hero"),
]

with sync_playwright() as p:
    browser = p.chromium.launch()
    context = browser.new_context(
        viewport={"width": 390, "height": 844},
        device_scale_factor=2,
        locale="es-MX",
    )
    page = context.new_page()

    # Abrir invitación (sobre)
    page.goto(views[0][1], wait_until="networkidle")
    page.click("#btn-abrir-sobre")
    page.wait_for_timeout(900)

    for name, url, selector in views:
        if url != page.url.split("#")[0] and "?" in url:
            page.goto(url, wait_until="networkidle")
            if page.locator("#btn-abrir-sobre").is_visible():
                page.click("#btn-abrir-sobre")
                page.wait_for_timeout(900)
        el = page.locator(selector)
        el.scroll_into_view_if_needed()
        page.wait_for_timeout(300)
        el.screenshot(path=f"{ART}/{name}.png")

    browser.close()
print("Screenshots saved to", ART)