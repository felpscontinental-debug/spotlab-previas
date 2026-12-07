"""Monta a prévia de cada empresa em out/<slug>/ (site + cartão), pronta para subir.
Uso: python3 _kit/build.py <slug> [...]  (fotos em _kit/src/<slug>/a/, que NÃO vão para o git)"""
import os, sys, shutil, json, urllib.parse as U
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); import kitlib as K
ROOT = os.path.dirname(HERE)  # raiz do repositório spotlab-previas
from PIL import Image, ImageDraw, ImageFont

import datetime as _dt
_d = _dt.date.today() + _dt.timedelta(days=14)
EXP = (_d.isoformat() + 'T23:59:00-03:00', _d.strftime('%d/%m'))  # prévia expira 14 dias após o build
_OLD_EXP = ('2026-12-21T23:59:00-03:00', '21/12')
BASE = 'https://spotlab-previas.netlify.app/'

def maps(q): return 'https://www.google.com/maps/search/?api=1&query=' + U.quote(q)
def vcf(nome, tel='', url='', note=''):
    L = ['BEGIN:VCARD', 'VERSION:3.0', f'N:;{nome};;;', f'FN:{nome}', f'ORG:{nome}']
    if tel: L.append('TEL;TYPE=CELL:+' + tel)
    if url: L.append('URL:' + url)
    if note: L.append('NOTE:' + note)
    L.append('END:VCARD'); return 'data:text/vcard;charset=utf-8,' + U.quote('\r\n'.join(L))

CFG = {
 'espacow': dict(nome='Espaço W Barbearia', fonts=['Cardo', 'Inter'], theme='#0b0c0b', accent='#7ddc3a', ink='#0b0c0b', fav=('EW', '#0b0c0b', '#f2f3ef'),
   R=lambda u: {'AG': 'https://trakto.link/espacowfigueiras', 'IG': 'https://www.instagram.com/espacowbarbearia/',
                'M1': maps('Rua das Figueiras, 2131, Santo André - SP'), 'M2': maps('Av. Itamarati, 1175, Santo André - SP'), 'M3': maps('Av. Higienópolis, 458, Santo André - SP'),
                'SITE': '../', 'VCF': vcf('Espaço W Barbearia', '', u, 'A experiência que você merece · @espacowbarbearia')}),
 'oldways': dict(nome='Old Ways Barbershop', fonts=['Cardo', 'Bitter', 'Inter'], theme='#18233d', accent='#d4b06a', ink='#18233d', fav=('OW', '#18233d', '#d4b06a'),
   R=lambda u: {'WA': 'https://wa.me/message/WV32CRSO65IVC1', 'WA2': 'https://wa.me/5511910043031', 'IG': 'https://www.instagram.com/oldwaysbarbershop/',
                'MAPS': maps('Rua Bela Vista, 208, Centro, São Bernardo do Campo - SP'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Bela Vista, 208, Centro, São Bernardo do Campo - SP') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Old Ways Barbershop', '5511910043031', u, 'Barbearia desde 2016 · São Bernardo do Campo')}),
 'encant': dict(nome='Encant Estética', fonts=['Crimson Text', 'DM Sans'], theme='#ffffff', accent='#2aa7b8', ink='#fff', fav=('E', '#2aa7b8', '#ffffff'),
   R=lambda u: {'WA': 'https://wa.me/5511950714424?text=' + U.quote('Olá! Vim pelo site da Encant e gostaria de agendar uma avaliação.'), 'IG': 'https://www.instagram.com/encantestetica/',
                'MAPS': maps('Rua das Paineiras, 28, Bairro Jardim, Santo André - SP'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua das Paineiras, 28, Bairro Jardim, Santo André - SP') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Encant Estética', '5511950714424', u, 'Estética personalizada · Santo André')}),
 'bolzanni': dict(nome='Estética Jéssica Bolzanni', fonts=['Cardo', 'Montserrat'], theme='#2a1d16', accent='#c9a26b', ink='#2a1d16', fav=('JB', '#2a1d16', '#c9a26b'),
   R=lambda u: {'WA': 'https://wa.me/message/KD242CMJHG5HF1', 'IG': 'https://www.instagram.com/esteticajessicabolzanni/', 'SITE': '../',
                'VCF': vcf('Estética Jéssica Bolzanni', '', u, 'Realce sua melhor versão · Santo André')}),
 'bunny': dict(nome='Bunny Burger', fonts=['Archivo Black', 'DM Sans'], theme='#c8372d', accent='#ffd24a', ink='#1b1b1b', fav=('B', '#c8372d', '#fff6e6'),
   R=lambda u: {'PEDIR': 'https://linktr.ee/bunnyburgeer', 'IG': 'https://www.instagram.com/bunnyburgerbr/',
                'MAPS': maps('Rua Adriático, 116, Jardim do Estádio, Santo André - SP'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Adriático, 116, Jardim do Estádio, Santo André - SP') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Bunny Burger', '', u, 'Hambúrguer raiz de verdade · Santo André')}),
}

def favicon(txt, bg, fg, out):
    im = Image.new('RGB', (180, 180), bg); d = ImageDraw.Draw(im)
    f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf', 76 if len(txt) > 1 else 104)
    w = d.textbbox((0, 0), txt, font=f); d.text(((180 - (w[2] - w[0])) / 2 - w[0], (180 - (w[3] - w[1])) / 2 - w[1]), txt, font=f, fill=fg)
    im.save(out)

def build(slug):
    c = CFG[slug]; src = os.path.join(HERE, 'src', slug); OUT = os.path.join(ROOT, slug)
    shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT + '/img'); os.makedirs(OUT + '/cartao')
    for f in sorted(os.listdir(src + '/a')):
        if f.lower().endswith(('.jpg','.jpeg','.png')): K.img(f'{src}/a/{f}', f'{OUT}/img/{os.path.splitext(f)[0]}.webp', 1400, 84)
    favicon(*c['fav'], OUT + '/img/favicon.png')
    url = BASE + slug + '/'
    fc = K.font_css(c['fonts'], OUT, ''); fcs = fc.replace("url('f/", "url('../f/")
    G = K.guard(EXP[0], EXP[1], c['nome'], c['accent'], c['ink'])
    R = {k: (v.replace('&', '&amp;') if v.startswith('https://') else v) for k, v in c['R'](url).items()}
    R['URL'] = url
    open(f'{OUT}/index.html', 'w').write(K.page(open(src + '/site.html').read(), R, fc, G, c['theme']))
    open(f'{OUT}/cartao/index.html', 'w').write(K.page(open(src + '/cartao.html').read(), R, fcs, G, c['theme']))
    print('ok', slug, url)

if __name__ == '__main__':
    for s in sys.argv[1:]: build(s)
