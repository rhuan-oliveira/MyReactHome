from playwright.sync_api import Page, expect

def verify_app(page: Page):
    page.goto("http://localhost:3001")

    expect(page.locator(".container")).to_be_visible()

    expect(page.locator(".list")).to_be_visible()

    page.screenshot(path="jules-scratch/verification/verification.png")

from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    verify_app(page)
    browser.close()
