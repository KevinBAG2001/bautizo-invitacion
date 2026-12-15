"""Capturas móviles del rediseño emotivo."""
from playwright.sync_api import sync_playwright
import os

ART = "/opt/cursor/artifacts"
os.makedirs(ART, exist_ok=True)
BASE = "http://127.0.0.1:8765"

shots = []


def open_fresh(page):
    page.goto(BASE, wait_until="networkidle")


with sync_playwright() as p:
    browser = p.chromium.launch()
    context = browser.new_context(
        viewport={"width": 390, "height": 844},
        device_scale_factor=2,
        locale="es-MX",
    )

    # Sobre cerrado
    page = context.new_page()
    open_fresh(page)
    page.screenshot(path=f"{ART}/redesign-envelope-closed.png", full_page=False)
    shots.append("closed")

    # Sobre abriendo (mid animation)
    page2 = context.new_page()
    open_fresh(page2)
    page2.click("#sobre-sello")
    page2.wait_for_timeout(700)
    page2.screenshot(path=f"{ART}/redesign-envelope-opening.png", full_page=False)

    # Abierto (tras animación)
    page3 = context.new_page()
    open_fresh(page3)
    page3.click("#btn-abrir-sobre")
    page3.wait_for_timeout(2400)
    page3.locator("#hero").scroll_into_view_if_needed()
    page3.wait_for_timeout(400)
    page3.screenshot(path=f"{ART}/redesign-hero-letter.png", full_page=False)

    # Reusar page3 para secciones
    for name, sel in [
        ("redesign-timeline", "#linea-tiempo"),
        ("redesign-events", "#eventos"),
        ("redesign-rsvp", "#rsvp"),
    ]:
        page3.locator(sel).scroll_into_view_if_needed()
        page3.wait_for_timeout(500)
        page3.locator(sel).screenshot(path=f"{ART}/{name}.png")

    browser.close()

print("Saved to", ART)