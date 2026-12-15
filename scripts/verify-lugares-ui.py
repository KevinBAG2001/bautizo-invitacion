from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8765"

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.goto(BASE, wait_until="networkidle")
    if page.locator("#btn-abrir-sobre").is_visible():
        page.click("#btn-abrir-sobre")
        page.wait_for_timeout(800)
    page.locator("#eventos").scroll_into_view_if_needed()
    misa_lugar = page.locator("#misa-lugar").inner_text()
    misa_dir = page.locator("#misa-dir").inner_text()
    rec_lugar = page.locator("#recepcion-lugar").inner_text()
    rec_dir = page.locator("#recepcion-dir").inner_text()
    browser.close()

assert "Divina Misericordia" in misa_lugar
assert "Cigüeñas 101" in misa_dir
assert "Ainhara" in rec_lugar
assert "Lindero Durazno 218" in rec_dir
print("UI OK:")
print("  misa:", misa_lugar)
print("  dir:", misa_dir)
print("  recepcion:", rec_lugar)
print("  dir:", rec_dir)