"""Smoke test both published pages in Chromium. Requires playwright and Chromium."""
import functools
import http.server
import os
import tempfile
import threading
import zipfile
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]


def verify(browser, url, offline):
    context = browser.new_context(offline=offline, viewport=dict(width=1080, height=720),
                                  reduced_motion='reduce')
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text[:300]) if m.type == 'error' else None)
    page.on('request', lambda r: errors.append(r.url[:100]) if
            r.url.startswith(('https:', 'http:')) and (offline or not r.url.startswith(url)) else None)
    page.goto(url, wait_until='domcontentloaded')
    page.locator('canvas[data-mode="walk"]').wait_for(state='attached', timeout=90000)
    view = page.locator('#view')

    def pose():
        return view.evaluate('c=>({...c.dataset})')

    def wait_frame():
        page.evaluate('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true))))')

    start = pose()
    assert abs(float(start['x'])-120.88)<.1 and abs(float(start['z'])-393.1)<.1, start
    assert page.locator('#stops button').count() == page.locator('.mapPin').count() == 14
    page.keyboard.down('Shift')
    page.keyboard.down('w')
    for i in range(120):
        if float(pose()['z']) < 392.15:
            break
        page.wait_for_timeout(50)
    assert float(pose()['z']) < 392.15
    page.keyboard.up('w')
    page.keyboard.up('Shift')
    page.keyboard.press('m')
    page.locator('#stops button').nth(3).click()
    wait_frame()
    pond = pose()
    assert abs(float(pond['x'])-83.3)<.1 and pond['surface']=='water', pond
    page.keyboard.press('f')
    wait_frame()
    assert pose()['mode']=='orbit'
    page.keyboard.press('f')
    wait_frame()
    assert pose()['mode']=='walk' and pose()['x']==pond['x']
    page.keyboard.press('l')
    wait_frame()
    assert page.locator('#light').get_attribute('aria-pressed')=='true'
    page.keyboard.press('Home')
    wait_frame()
    assert pose()['z']==start['z']
    assert not errors, errors
    context.close()
    print('OK', 'offline' if offline else 'HTTP', start['shading'], '14 locations')


if __name__ == '__main__':
    with tempfile.TemporaryDirectory() as tmp, sync_playwright() as p:
        with zipfile.ZipFile(ROOT/'Danyang-offline.zip') as z:
            assert len(z.namelist()) == 1
            offline = Path(tmp)/'campus.html'
            offline.write_bytes(z.read(z.namelist()[0]))
        handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
        with http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
            threading.Thread(target=server.serve_forever,daemon=True).start()
            args = ['--enable-unsafe-swiftshader', '--disable-background-networking']
            if os.name=='nt':
                args.append('--use-angle=d3d11')
            with p.chromium.launch(executable_path=os.getenv('SDZ_CHROME'), headless=True,args=args) as browser:
                verify(browser, 'http://127.0.0.1:%s/' % server.server_port, False)
                verify(browser, offline.as_uri(), True)
            server.shutdown()
