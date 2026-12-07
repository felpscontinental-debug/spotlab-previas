import sys
from PIL import Image, ImageChops
def trim(src, dst, pad=14):
    im = Image.open(src).convert('RGB')
    bg = Image.new('RGB', im.size, (0, 0, 0))
    diff = ImageChops.difference(im, bg).convert('L').point(lambda p: 255 if p > 18 else 0)
    bb = diff.getbbox()
    if bb:
        x0, y0, x1, y1 = bb; im = im.crop((x0 + pad, y0 + pad, x1 - pad, y1 - pad))
    im.save(dst, quality=92); print(dst, im.size)
for a in sys.argv[2:]:
    s, n = a.split('=')
    trim(s, sys.argv[1] + '/' + n + '.jpg')
