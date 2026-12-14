from playwright.sync_api import sync_playwright
from pathlib import Path
import wave, numpy as np
with sync_playwright() as pw:
 browser=pw.chromium.launch()
 page=browser.new_page(viewport={'width':1280,'height':850})
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda m:print(m.text) if m.type=='error' else None)
 page.goto(Path('tension.html').resolve().as_uri())
 page.click('#power')
 page.wait_for_selector('#power.on',timeout=3000)
 page.click('#rec')
 page.keyboard.down('1')
 page.wait_for_timeout(420)
 page.screenshot(path='/tmp/ui.png')
 page.keyboard.down('l')
 page.wait_for_timeout(1300)
 page.keyboard.up('l')
 page.keyboard.up('1')
 page.keyboard.press('Escape')
 page.wait_for_timeout(250)
 page.click('#rec')
 with page.expect_download() as download:page.click('#take')
 with wave.open(str(download.value.path())) as wav:
  sr=wav.getframerate()
  x=np.frombuffer(wav.readframes(wav.getnframes()),dtype='<i2').reshape(-1,2)/32768
  rms=lambda a:np.round(np.mean(a*a,axis=0)**.5,5)
  print(sr,len(x),rms(x),abs(x).max(),rms(x[-2000:]))
  assert np.all(rms(x)>.0001) and abs(x).max()<.85 and not x[-2000:].any()
  n=round(.36*sr)
  start=int(.74*sr)
  assert np.any(x[start:start+n]) and np.max(abs(x[start:start+n]-x[start+n:start+2*n]))<.0001
 for i in range(4):
  page.select_option('#body',str(i))
  page.keyboard.down('j')
  for k in '12345678k':page.keyboard.down(k)
  page.wait_for_timeout(200)
  assert page.locator('#keys .on').count()==8
  print(i,page.inner_text('#meter'))
  for k in '12345678kj':page.keyboard.up(k)
 page.set_viewport_size({'width':375,'height':780})
 print('width',page.evaluate('document.body.scrollWidth'))
 box=page.locator('#bed').bounding_box()
 page.mouse.move(box['x']+10,box['y']+40)
 page.mouse.down()
 page.mouse.move(box['x']+box['width']-10,box['y']+35)
 assert page.locator('#keys span:last-child.on').count()==1
 page.mouse.up()
 assert not page.locator('.on:is(#keys span,#fx button)').count()
 print(errors,page.inner_text('#status'))
 assert not errors and 'ERROR' not in page.inner_text('#status')
 browser.close()
