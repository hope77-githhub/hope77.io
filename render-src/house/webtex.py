# The materials' pictures for the browser.
import os
from PIL import Image
OUT = os.path.join(HERE, '../../src/assets/house/tex'); total = 0
for n, size, q in (('brick', 1024, 74), ('paver', 1024, 76), ('slates', 768, 74), ('lawn', 1024, 74), ('oak', 1024, 78), ('veneer', 768, 78), ('stone', 1024, 76), ('concrete', 768, 72), ('plaster', 512, 74), ('carpet', 512, 76), ('moss', 512, 74), ('gravel', 768, 74), ('maple', 512, 80), ('broad', 768, 78), ('willow', 512, 80), ('blades', 512, 80), ('bark', 512, 74), ('beechbark', 512, 74)):
    for s in 'cn':
        p = f'tex/{n}_{s}.png'
        if not os.path.exists(p): continue
        im = Image.open(p); fine = s == 'c' or n not in ('moss', 'lawn', 'gravel'); w = min(size if s == 'c' else min(size, 1024) if fine else 512, im.width); im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS); f = f'{OUT}/{n}_{s}.webp'; im.save(f, quality=q if s == 'c' else 78 if fine else 62, method=6, exact=True); total += os.path.getsize(f); print(n, s, im.size, im.mode, os.path.getsize(f) // 1024, 'KB')
print(total // 1024, 'KB')
