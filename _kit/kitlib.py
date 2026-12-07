"""Base comum dos kits Spotlab: fontes, imagens, proteção de prévia e montagem da pasta Netlify."""
import os, shutil, json, subprocess, urllib.parse as U
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = {
    'Cardo': [('/usr/share/fonts/truetype/google-fonts/ofl/cardo/Cardo-Regular.ttf', '400', 'normal'), ('/usr/share/fonts/truetype/google-fonts/ofl/cardo/Cardo-Italic.ttf', '400', 'italic'), ('/usr/share/fonts/truetype/google-fonts/ofl/cardo/Cardo-Bold.ttf', '700', 'normal')],
    'Montserrat': [('/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf', '100 900', 'normal')],
    'Lora': [('/usr/share/fonts/truetype/google-fonts/Lora-Variable.ttf', '400 700', 'normal'), ('/usr/share/fonts/truetype/google-fonts/Lora-Italic-Variable.ttf', '400 700', 'italic')],
    'DM Sans': [('/usr/share/fonts/truetype/google-fonts/ofl/dmsans/DMSans[opsz,wght].ttf', '100 1000', 'normal'), ('/usr/share/fonts/truetype/google-fonts/ofl/dmsans/DMSans-Italic[opsz,wght].ttf', '100 1000', 'italic')],
    'Gelasio': [('/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio[wght].ttf', '400 700', 'normal'), ('/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio-Italic[wght].ttf', '400 700', 'italic')],
    'Crimson Text': [('/usr/share/fonts/truetype/google-fonts/ofl/crimsontext/CrimsonText-Regular.ttf', '400', 'normal'), ('/usr/share/fonts/truetype/google-fonts/ofl/crimsontext/CrimsonText-Italic.ttf', '400', 'italic'), ('/usr/share/fonts/truetype/google-fonts/ofl/crimsontext/CrimsonText-SemiBold.ttf', '600', 'normal')],
    'Anton': [('/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf', '400', 'normal')],
    'Bitter': [('/usr/share/fonts/truetype/google-fonts/ofl/bitter/Bitter[wght].ttf', '100 900', 'normal'), ('/usr/share/fonts/truetype/google-fonts/ofl/bitter/Bitter-Italic[wght].ttf', '100 900', 'italic')],
    'Archivo Black': [('/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf', '400', 'normal')],
    'Inter': [('/usr/share/fonts/opentype/inter/Inter-Regular.otf', '400', 'normal'), ('/usr/share/fonts/opentype/inter/Inter-Medium.otf', '500', 'normal'), ('/usr/share/fonts/opentype/inter/Inter-SemiBold.otf', '600', 'normal'), ('/usr/share/fonts/opentype/inter/Inter-Bold.otf', '700', 'normal')],
}

def woff2(src, dst):
    from fontTools import subset
    o = subset.Options(); o.flavor = 'woff'; o.layout_features = ['*']; o.name_IDs = ['*']; o.notdef_outline = True
    f = subset.load_font(src, o); s = subset.Subsetter(o)
    s.populate(unicodes=list(range(0x20, 0x7F)) + list(range(0xA0, 0x180)) + [0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x20AC, 0x2192, 0x2197, 0x2193, 0x2122, 0x00B7])
    s.subset(f); subset.save_font(f, dst, o)

def font_css(families, out_dir, rel):
    """Converte as fontes para woff2 dentro de out_dir/f e devolve o @font-face (rel = caminho relativo até f/)."""
    os.makedirs(os.path.join(out_dir, 'f'), exist_ok=True); css = []
    for fam in families:
        for src, w, st in FONTS[fam]:
            name = os.path.basename(src).rsplit('.', 1)[0].replace('[', '').replace(']', '').replace(',', '') + '.woff'
            dst = os.path.join(out_dir, 'f', name)
            if not os.path.exists(dst): woff2(src, dst)
            css.append(f"@font-face{{font-family:'{fam}';src:url('{rel}f/{name}') format('woff');font-weight:{w};font-style:{st};font-display:swap}}")
    return '\n'.join(css)

def img(src, dst, maxw=1400, q=84):
    im = Image.open(src).convert('RGB'); im.thumbnail((maxw, maxw * 2), Image.LANCZOS)
    os.makedirs(os.path.dirname(dst), exist_ok=True); im.save(dst, 'WEBP', quality=q, method=6)

def wa(num, msg): return f'https://wa.me/{num}?text=' + U.quote(msg)
def maps(q): return 'https://www.google.com/maps/search/?api=1&query=' + U.quote(q)
def embed(q): return 'https://www.google.com/maps?q=' + U.quote(q) + '&output=embed'

def guard(exp_iso, exp_tx, nome, accent='#fff', ink='#111'):
    head = f'''<meta name="robots" content="noindex, nofollow">
<style>.pv{{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:60;background:rgba(10,10,10,.88);color:#eee;font:600 12px/1 system-ui,sans-serif;padding:8px 14px;border-radius:999px;white-space:nowrap;backdrop-filter:blur(6px);box-shadow:0 8px 24px rgba(0,0,0,.3)}}.pv b{{color:{accent}}}#expirou{{position:fixed;inset:0;z-index:99;background:rgba(12,12,12,.95);backdrop-filter:blur(10px);display:grid;place-items:center;padding:24px;color:#fff;text-align:center;font-family:system-ui,sans-serif}}#expirou div{{max-width:420px}}#expirou h2{{font-size:38px;margin:0 0 14px;color:{accent}}}#expirou p{{color:#ccc;margin:0 0 24px;line-height:1.55}}#expirou a{{display:inline-block;background:{accent};color:{ink};font-weight:800;padding:15px 26px;border-radius:999px;text-decoration:none}}body.trava{{user-select:none;-webkit-user-select:none}}</style>'''
    msg = U.quote(f'Olá! Quero liberar o site de {nome}.')
    script = f'''<div class="pv">Prévia exclusiva Spotlab · válida até <b>{exp_tx}</b></div>
<script>(function(){{var fim=new Date('{exp_iso}').getTime();document.body.classList.add('trava');document.addEventListener('contextmenu',function(e){{e.preventDefault()}});if(Date.now()>fim){{document.body.insertAdjacentHTML('beforeend','<div id="expirou"><div><h2>Esta prévia expirou</h2><p>Esta prévia foi criada pela Spotlab e ficou disponível por tempo limitado. Fale com a gente para liberar a versão final.</p><a href="https://wa.me/5511943055459?text={msg}">Falar com a Spotlab</a></div></div>');document.documentElement.style.overflow='hidden'}}}})();</script>'''
    return head, script

def page(src_html, repl, fonts_css, guard_pair, theme='#000', lang='pt-BR'):
    s = src_html
    for k, v in repl.items(): s = s.replace('{{' + k + '}}', v)
    assert '{{' not in s, s[s.index('{{'):s.index('{{') + 40]
    j = s.index('</style>') + 8; head, body = s[:j], s[j:]
    head = head.replace('<style>', '<style>\n' + fonts_css + '\n', 1)
    return (f'<!doctype html>\n<html lang="{lang}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<meta name="theme-color" content="{theme}">\n'
            + head + '\n' + guard_pair[0] + '\n</head>\n<body>\n' + body.strip() + '\n' + guard_pair[1] + '\n</body>\n</html>\n')

def render(jobs, cwd):
    p = os.path.join(cwd, '_jobs.json'); json.dump(jobs, open(p, 'w'))
    r = subprocess.run(['node', os.path.join(HERE, 'render.js'), p], cwd=cwd, capture_output=True, text=True)
    print(r.stdout.strip());
    if r.returncode: print(r.stderr[-2000:])
