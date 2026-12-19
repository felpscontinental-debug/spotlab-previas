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
 # lote 08/12/2026
 'amora': dict(nome='AMORA Pet Shop', fonts=['Montserrat', 'Lora'], theme='#e5197f', accent='#ff5fae', ink='#17131a', fav=('A', '#e5197f', '#ffffff'),
   R=lambda u: {'WA': 'https://wa.me/message/TTHL5NJ7U4L7M1', 'IG': 'https://www.instagram.com/amorabanhoetosa_/',
                'MAPS': maps('Rua João Conceição Gumy, 10, Curitiba - PR'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua João Conceição Gumy, 10, Curitiba - PR') + '&output=embed',
                'SITE': '../', 'VCF': vcf('AMORA Pet Shop', '', u, 'Banho & Tosa · especialistas em Spitz · Curitiba')}),
 'endi': dict(nome='Endi Tattoo', fonts=['Cardo', 'Inter'], theme='#0c0d10', accent='#9cc8ee', ink='#0c0d10', fav=('E', '#0c0d10', '#9cc8ee'),
   R=lambda u: {'WA': 'https://wa.me/5511999987867?text=' + U.quote('Olá, Endi! Vim pelo site e quero fazer um orçamento de tattoo.'), 'IG': 'https://www.instagram.com/endi_tattoo/',
                'MAPS': maps('Av. Araucária, Parque Oratório, Santo André - SP'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Av. Araucária, Parque Oratório, Santo André - SP') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Endi Tattoo', '5511999987867', u, 'Tatuagens autorais · Santo André')}),
 'lilian': dict(nome='Lilian Unhas', fonts=['Crimson Text', 'Montserrat'], theme='#7a1f2b', accent='#d98e98', ink='#2b1d1f', fav=('L', '#7a1f2b', '#f3e0da'),
   R=lambda u: {'WA': 'https://wa.me/5562994351551?text=' + U.quote('Olá, Lilian! Vim pelo site e quero agendar um horário.'), 'IG': 'https://www.instagram.com/studiolilianunhas_/',
                'SITE': '../', 'VCF': vcf('Lilian Unhas', '5562994351551', u, 'Nail designer · Goiânia - GO')}),
 'camila': dict(nome='Dra. Camila Castro', fonts=['Lora', 'DM Sans'], theme='#fbf8f5', accent='#c45c86', ink='#fff', fav=('CC', '#c45c86', '#ffffff'),
   R=lambda u: {'CT': 'https://tinyurl.com/contatodracamilacastro', 'IG': 'https://www.instagram.com/dracamila.castro/',
                'MAPS': maps('Rua Dr. Antônio Galízia, 181, Cambuí, Campinas - SP'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Dr. Antônio Galízia, 181, Cambuí, Campinas - SP') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Dra. Camila Castro', '', u, 'Dentista · Reabilitação e Estética Dental · CRO 115348 · Campinas')}),
 'lume': dict(nome='Lume Açaí', fonts=['Anton', 'DM Sans'], theme='#4b1466', accent='#ffd23f', ink='#2c0a3d', fav=('L', '#4b1466', '#ffd23f'),
   R=lambda u: {'WA': 'https://api.whatsapp.com/send?phone=5585998053790&text=' + U.quote('Olá! Vim pelo site da Lume e quero fazer um pedido.'), 'CARD': 'https://lumeacai.envoi.com.br', 'IG': 'https://www.instagram.com/lumeacai/',
                'MAPS': maps('Av. F, 205, Conjunto Esperança, Fortaleza - CE'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Av. F, 205, Conjunto Esperança, Fortaleza - CE') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Lume Açaí', '5585998053790', u, 'O sabor que ilumina · Seg a Dom 8h às 00h · Fortaleza')}),
 # lote 09/12/2026
 'aviz': dict(nome='Auto Mecânica Aviz', fonts=['Archivo Black', 'Inter'], theme='#07090f', accent='#e3262f', ink='#ffffff', fav=('A', '#07090f', '#ffffff'),
   R=lambda u: {'WA': 'https://wa.me/554734250571?text=' + U.quote('Olá! Vim pelo site da Aviz e quero agendar um serviço.'), 'IG': 'https://www.instagram.com/automecanicaaviz/',
                'MAPS': 'https://www.google.com/maps/place/Auto+Mec%C3%A2nica+Aviz/@-26.2390479,-48.8355838,15z/data=!4m2!3m1!1s0x0:0xcef98ca3aa915bf1', 'REV': 'https://www.google.com/maps/place/Auto+Mec%C3%A2nica+Aviz/@-26.2390479,-48.8355838,15z/data=!4m8!3m7!1s0x94deae55ee3f1907:0xcef98ca3aa915bf1!8m2!3d-26.2390479!4d-48.8355838!9m1!1b1',
                'EMBED': 'https://www.google.com/maps?q=-26.2390479,-48.8355838&z=16&output=embed',
                'SITE': '../', 'VCF': vcf('Auto Mecânica Aviz', '554734250571', u, 'Veículos premium alemães · Joinville/SC')}),
 'bm': dict(nome='Studio BM', fonts=['Montserrat', 'DM Sans'], theme='#1a0b3d', accent='#ec3f97', ink='#ffffff', fav=('BM', '#5b25d9', '#ffffff'),
   R=lambda u: {'WA': 'https://wa.me/message/MK3GNLXR2U7IN1', 'IG': 'https://www.instagram.com/studiobmdetreinamento/',
                'SITE': '../', 'VCF': vcf('Studio BM', '', u, 'Treino funcional · Ipiranga, São Paulo')}),
 'orion': dict(nome='Orion Club Barbearia', fonts=['Cardo', 'Montserrat'], theme='#0a0a0a', accent='#c9a46a', ink='#0a0a0a', fav=('R', '#0a0a0a', '#c9a46a'),
   R=lambda u: {'AG': 'https://cashbarber.com.br/orionclub', 'IG': 'https://www.instagram.com/orionclub.barbearia/',
                'MAPS': maps('Rua Antônio Curado, 597, Engenho do Meio, Recife - PE, 50730-180'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Antônio Curado, 597, Engenho do Meio, Recife - PE') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Orion Club Barbearia', '', u, 'Seg a sáb 8h às 19h · R. Antônio Curado, 597 · Engenho do Meio, Recife')}),
 'dalu': dict(nome='Pastelaria da Lu', fonts=['Gelasio', 'DM Sans'], theme='#7a1c2b', accent='#f2b632', ink='#5a1220', fav=('L', '#7a1c2b', '#f2b632'),
   R=lambda u: {'PEDIR': 'https://shre.ink/pastelariadalu-facaseupedido', 'WA': 'https://wa.me/5534991774490?text=' + U.quote('Olá! Vim pelo site da Pastelaria da Lu e quero fazer um pedido.'),
                'WAF': 'https://wa.me/5534991774490?text=' + U.quote('Olá! Quero encomendar salgadinhos para uma festa.'), 'IG': 'https://www.instagram.com/pastelariadaluofc/',
                'MAPS': maps('Rua Cassiano José de Oliveira, 413, Planalto, Uberlândia - MG'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Cassiano José de Oliveira, 413, Planalto, Uberlândia - MG') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Pastelaria da Lu', '5534991774490', u, 'Desde 2014 · R. Cassiano José de Oliveira, 413 · Planalto, Uberlândia')}),
 'tamile': dict(nome='Tamile Barbosa Estética', fonts=['Crimson Text', 'Inter'], theme='#3f1d3d', accent='#e2c99c', ink='#3f1d3d', fav=('TB', '#3f1d3d', '#e2c99c'),
   R=lambda u: {'WA': 'https://wa.me/message/NTUPWA72O6RMG1', 'IG': 'https://www.instagram.com/tamilebarbosaestetica/',
                'SITE': '../', 'VCF': vcf('Tamile Barbosa Estética', '', u, 'Estética corporal e facial · Salvador - BA')}),
 # lote 10/12/2026
 'pettosa': dict(nome='Pet Tosa Mauá', fonts=['Lora', 'Montserrat'], theme='#d8a9c8', accent='#d8a9c8', ink='#1d1720', fav=('P', '#d8a9c8', '#1d1720'),
   R=lambda u: {'WA': 'https://wa.me/message/PKGN3Z4TXHZKB1', 'IG': 'https://www.instagram.com/pet_tosa_maua/',
                'MAPS': maps('Rua Luiz Benedetti, 182, Mauá - SP'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Luiz Benedetti, 182, Mauá - SP') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Pet Tosa Mauá', '5511956281058', u, 'Banho e tosa · ter a sáb 9h às 17h · R. Luiz Benedetti, 182 · Mauá')}),
 'premium': dict(nome='Burger Premium', fonts=['Anton', 'Inter'], theme='#0e1830', accent='#e0ab45', ink='#0e1830', fav=('B', '#0e1830', '#e0ab45'),
   R=lambda u: {'PEDIR': 'https://pedido.anota.ai/loja/burger-premium-1?f=msa', 'WA': 'https://wa.me/5531999259112?text=' + U.quote('Olá! Vim pelo site da Burger Premium e quero fazer um pedido.'),
                'IG': 'https://www.instagram.com/premiumburger_bh/',
                'MAPS': maps('Rua Piuma, 405, Coqueiros, Belo Horizonte - MG, 30881-350'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Piuma, 405, Coqueiros, Belo Horizonte - MG') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Burger Premium', '5531999259112', u, 'Ter a dom 18h às 23h30 · R. Piuma, 405 · Coqueiros, BH')}),
 'duda': dict(nome='Duda Art Nails', fonts=['Gelasio', 'Inter'], theme='#f7efe9', accent='#d9a1a0', ink='#2a1c1c', fav=('D', '#7d1d2c', '#f7efe9'),
   R=lambda u: {'DM': 'https://ig.me/m/duda.artnails', 'IG': 'https://www.instagram.com/duda.artnails/',
                'MAPS': maps('CM Cabeleireiros, Rua Coronel Pedro Demoro, 1651, Estreito, Florianópolis - SC'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Coronel Pedro Demoro, 1651, Estreito, Florianópolis - SC') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Duda Art Nails', '', u, 'Nail designer · CM Cabeleireiros · Balneário do Estreito, Florianópolis')}),
 'agnes': dict(nome='Agnes Tattoo', fonts=['Bitter', 'DM Sans'], theme='#0d0c10', accent='#b49af0', ink='#0d0c10', fav=('A', '#0d0c10', '#b49af0'),
   R=lambda u: {'WA': 'https://wa.me/5551984178287?text=' + U.quote('Olá, Agnes! Vim pelo site e quero fazer um orçamento de tattoo.'), 'IG': 'https://www.instagram.com/agneststattoo/',
                'SITE': '../', 'VCF': vcf('Agnes Tattoo', '5551984178287', u, 'Tatuadora · Centro de Porto Alegre')}),
 'alessandra': dict(nome='Dra. Alessandra Alves', fonts=['Crimson Text', 'Montserrat'], theme='#141313', accent='#b89b72', ink='#141313', fav=('AA', '#141313', '#b89b72'),
   R=lambda u: {'WA': 'https://wa.me/5516997631150?text=' + U.quote('Olá, Dra. Alessandra! Vim pelo site e gostaria de agendar uma consulta.'), 'MENT': 'https://wa.me/message/RUPE36THV3K5C1',
                'IG': 'https://www.instagram.com/dra.alessandralves/',
                'SITE': '../', 'VCF': vcf('Dra. Alessandra Alves', '5516997631150', u, 'Cirurgiã-dentista · CROSP 159593 · Ribeirão Preto')}),
 # lote 11/12/2026
 'belfort': dict(nome='Barbearia Belfort', fonts=['Gelasio', 'Inter'], theme='#0d0b08', accent='#d6aa45', ink='#0d0b08', fav=('B', '#0d0b08', '#d6aa45'),
   R=lambda u: {'AG': 'https://linktr.ee/barbeariabelfort', 'WA': 'https://wa.me/5592991204747?text=' + U.quote('Olá! Vim pelo site da Belfort e quero agendar um horário.'),
                'IG': 'https://www.instagram.com/barbeariabelfort/',
                'MAPS': maps('Barbearia Belfort, Sumaúma Park Shopping, Manaus - AM'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Sumaúma Park Shopping, Manaus - AM') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Barbearia Belfort', '5592991204747', u, 'Beleza unissex · Seg a sáb 9h às 22h, dom 11h às 21h · Sumaúma Park Shopping, Manaus')}),
 # lote 12/12/2026
 'burgs365': dict(nome='365Burgs', fonts=['Archivo Black', 'DM Sans'], theme='#0c0b09', accent='#f7c331', ink='#0c0b09', fav=('365', '#0c0b09', '#f7c331'),
   R=lambda u: {'PEDIR': 'https://app.cardapioweb.com/365burgs', 'WA': 'https://wa.me/5584921831011?text=' + U.quote('Olá! Vim pelo site da 365Burgs e quero fazer um pedido.'),
                'IG': 'https://www.instagram.com/365burgs/',
                'MAPS': maps('Rua Horácio Rosa, 246A, Nossa Senhora da Apresentação, Natal - RN, 59114-080'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Horácio Rosa, 246A, Nossa Senhora da Apresentação, Natal - RN') + '&output=embed',
                'SITE': '../', 'VCF': vcf('365Burgs', '5584921831011', u, 'Hamburgueria · Ter a dom 17h30 às 23h30 · R. Horácio Rosa, 246A · Zona Norte de Natal')}),
 'fenix': dict(nome='Fênix Serviços Automotivos', fonts=['Anton', 'Inter'], theme='#09090b', accent='#e3241b', ink='#ffffff', fav=('F', '#09090b', '#e3241b'),
   R=lambda u: {'WA': 'https://wa.me/message/JMQ2AVVHLBURN1', 'IG': 'https://www.instagram.com/fenixservicosauto/',
                'MAPS': maps('Passagem São Jorge, 143, Marambaia, Belém - PA'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Passagem São Jorge, 143, Marambaia, Belém - PA') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Fênix Serviços Automotivos', '5591981230173', u, 'Oficina mecânica desde 2019 · Passagem São Jorge, 143 · Marambaia, Belém/PA')}),
 'foco': dict(nome='Foco Studio de Pilates', fonts=['Lora', 'Montserrat'], theme='#f7f5f1', accent='#5aaeb0', ink='#ffffff', fav=('F', '#3d8f92', '#ffffff'),
   R=lambda u: {'WA': 'https://wa.me/5511996652083?text=' + U.quote('Olá! Vim pelo site da Foco e gostaria de agendar uma aula.'), 'IG': 'https://www.instagram.com/focostudiopilates/',
                'MAPS': maps('Rua Vinte e Um de Abril, 59, Vila Pires, Santo André - SP'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Vinte e Um de Abril, 59, Vila Pires, Santo André - SP') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Foco Studio de Pilates', '5511996652083', u, 'Pilates e Fisioterapia · R. Vinte e Um de Abril, 59 · Vila Pires, Santo André')}),
 'thammy': dict(nome='Thammy Seoane Nails', fonts=['Gelasio', 'DM Sans'], theme='#f5efea', accent='#d9b3a0', ink='#2a201c', fav=('T', '#6b1f34', '#f5efea'),
   R=lambda u: {'WA': 'https://wa.me/5567984232442?text=' + U.quote('Olá, Thammy! Vim pelo site e quero agendar um horário.'), 'IG': 'https://www.instagram.com/thammyseoanenails/',
                'SITE': '../', 'VCF': vcf('Thammy Seoane Nails', '5567984232442', u, 'Nail designer · acrílico e soft gel · Campo Grande - MS')}),
 'gaabi': dict(nome='Gaabi Tattoo', fonts=['Cardo', 'Inter'], theme='#f4f3f0', accent='#7f95ff', ink='#15161c', fav=('G', '#2443c9', '#ffffff'),
   R=lambda u: {'AG': 'https://maapp.com.br/studioGaabitattoo', 'IG': 'https://www.instagram.com/gaabi_tattoo/', 'STUDIO': 'https://www.instagram.com/nyx_tattoostudio/',
                'SITE': '../', 'VCF': vcf('Gaabi Tattoo', '', u, 'Tatuadora · Nyx Tattoo Studio · Vitória - ES · orçamentos: maapp.com.br/studioGaabitattoo')}),
 'peralta': dict(nome='Bichinho Peralta Pet Shop', fonts=['Bitter', 'Inter'], theme='#fff8f1', accent='#e8793f', ink='#ffffff', fav=('BP', '#e8793f', '#ffffff'),
   R=lambda u: {'WA': 'https://wa.me/5579981296726?text=' + U.quote('Olá! Vim pelo site do Bichinho Peralta e quero agendar banho e tosa.'), 'IG': 'https://www.instagram.com/bichinhoperalta.petshop/',
                'MAPS': maps('Rua Ministro Nelson Hungria, 314, Luzia, Aracaju - SE'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Ministro Nelson Hungria, 314, Luzia, Aracaju - SE') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Bichinho Peralta Pet Shop', '5579981296726', u, 'Banho e tosa · Seg a sex 8h às 18h, sáb 8h às 14h · R. Ministro Nelson Hungria, 314 · Luzia, Aracaju/SE')}),
 # lote 14/12/2026
 'glaucia': dict(nome='Dra. Glaucia Corrêa', fonts=['Cardo', 'DM Sans'], theme='#f6f0e8', accent='#7a1f2e', ink='#ffffff', fav=('G', '#7a1f2e', '#f6f0e8'),
   R=lambda u: {'DM': 'https://ig.me/m/dra.glaucia.correa', 'IG': 'https://www.instagram.com/dra.glaucia.correa/',
                'MAPS': maps('Century Plaza Business, Santo André - SP'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Century Plaza Business, Santo André - SP') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Dra. Glaucia Corrêa', '', u, 'Dentista · Endodontista e clínica geral · CRO-SP 126.997 · Century Plaza Business, Santo André')}),
 'ze': dict(nome='Zé do Açaí Londrina', fonts=['Archivo Black', 'Inter'], theme='#4b2770', accent='#f6d23d', ink='#341a52', fav=('Zé', '#4b2770', '#f6d23d'),
   R=lambda u: {'PEDIR': 'https://pedido.brendi.com.br/ze-do-acai-londrina', 'LINKS': 'https://linktr.ee/zedoacailondrina', 'IG': 'https://www.instagram.com/zedoacai.londrina/',
                'MAPS': maps('Zé do Açaí, Rua Tomás Antônio Gonzaga, 27, Lago Parque, Londrina - PR'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Tomás Antônio Gonzaga, 27, Lago Parque, Londrina - PR') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Zé do Açaí Londrina', '', u, 'Açaí, sorvetes, milkshake · das 12h às 21h · R. Tomás Antônio Gonzaga, 27 · Lago Parque, Londrina/PR')}),
 # lote 15/12/2026
 'pimenta': dict(nome='Seu Pimenta Barbearia', fonts=['Montserrat', 'Lora'], theme='#141414', accent='#d6262e', ink='#ffffff', fav=('SP', '#141414', '#ffffff'),
   R=lambda u: {'WA': 'https://wa.me/5565996955094?text=' + U.quote('Olá! Vim pelo site da Seu Pimenta e quero agendar um horário.'), 'IG': 'https://www.instagram.com/seupimentabarbearia/',
                'MAPS': maps('Av. Barão de Melgaço, 1029, Porto, Cuiabá - MT, 78025-300'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Av. Barão de Melgaço, 1029, Porto, Cuiabá - MT') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Seu Pimenta Barbearia', '5565996955094', u, 'Corte, barba e estética masculina · Av. Barão de Melgaço, 1029 · Porto, Cuiabá/MT')}),
 'jorge': dict(nome='Seu Jorge Burger', fonts=['Bitter', 'Gelasio', 'DM Sans'], theme='#161210', accent='#f26a1b', ink='#ffffff', fav=('J', '#161210', '#f26a1b'),
   R=lambda u: {'PEDIR': 'https://app.anota.ai/hambrgueria-seu-jorge', 'WA': 'https://wa.me/message/CFNRWK7OBXXBK1', 'IG': 'https://www.instagram.com/hamburgueriaseujorge/',
                'SITE': '../', 'VCF': vcf('Seu Jorge Burger', '', u, 'Hamburgueria artesanal · Ter a dom 18h20 às 22h20 · Teresina/PI · pedidos: app.anota.ai/hambrgueria-seu-jorge')}),
 'essence': dict(nome='Beauty Essence Spa', fonts=['Cardo', 'DM Sans'], theme='#8a5a2e', accent='#d4ad62', ink='#2b1d12', fav=('BE', '#8a5a2e', '#d4ad62'),
   R=lambda u: {'WA': 'https://wa.me/5598983349879?text=' + U.quote('Olá! Vim pelo site da Beauty Essence e gostaria de agendar um horário.'), 'IG': 'https://www.instagram.com/beautyessence.spa/', 'LINKS': 'https://linktr.ee/beautyessence.spa',
                'MAPS': maps('Avenida Contorno Leste Oeste, 01, Cohatrac II, São Luís - MA'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Avenida Contorno Leste Oeste, Cohatrac, São Luís - MA') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Beauty Essence Spa', '5598983349879', u, 'Estética integrativa · Av. Contorno Leste Oeste, N.01 · Cohatrac II, São Luís/MA')}),
 # lote 16/12/2026
 'nycolly': dict(nome='Nicolly Santos Nail Designer', fonts=['Cardo', 'DM Sans'], theme='#f4f1ee', accent='#b8924a', ink='#ffffff', fav=('NS', '#3a383b', '#b8924a'),
   R=lambda u: {'WA': 'https://wa.me/5511951536643?text=' + U.quote('Olá, Nicolly! Vim pelo site e quero agendar um horário.'), 'IG': 'https://www.instagram.com/nycollysantosnails/',
                'MAPS': maps('Alves Dias, São Bernardo do Campo - SP'),
                'SITE': '../', 'VCF': vcf('Nicolly Santos Nail Designer', '5511951536643', u, 'Nail designer · alongamentos, molde russo, nail art · Alves Dias, São Bernardo do Campo')}),
 'bebel': dict(nome='Hamburgueria do Bebel', fonts=['Archivo Black', 'Inter', 'Gelasio'], theme='#121010', accent='#d3202a', ink='#ffffff', fav=('B', '#d3202a', '#ffffff'),
   R=lambda u: {'WA': 'https://wa.me/5511949435452?text=' + U.quote('Olá! Vim pelo site da Hamburgueria do Bebel e quero fazer um pedido.'), 'TEL': 'tel:+551142241166', 'IG': 'https://www.instagram.com/hamburgueriadobebel/',
                'MAPS': maps('Hamburgueria do Bebel, São Caetano do Sul - SP'),
                'SITE': '../', 'VCF': vcf('Hamburgueria do Bebel', '5511949435452', u, 'Burguer artesanal · aberto das 18h às 06h · São Caetano do Sul · tel (11) 4224-1166')}),
 'pets': dict(nome='Pets Clínica & Pet Shop', fonts=['Bitter', 'DM Sans'], theme='#1d47b5', accent='#ffc928', ink='#0f2466', fav=('P', '#1d47b5', '#ffc928'),
   R=lambda u: {'WALOJA': 'https://wa.me/5583986828382?text=' + U.quote('Olá! Vim pelo site da Pets e quero falar com a loja.'),
                'WACLIN': 'https://wa.me/5583994092510?text=' + U.quote('Olá! Vim pelo site da Pets e quero falar com a clínica.'),
                'WABT': 'https://wa.me/5583993990523?text=' + U.quote('Olá! Vim pelo site da Pets e quero agendar banho e tosa.'),
                'IG': 'https://www.instagram.com/pets.jp/', 'MAPS': 'https://goo.gl/maps/acCvbFSwZL5CoD5j6', 'REVIEW': 'https://g.page/r/CcYpO4tHP_HWEBI/review',
                'SITE': '../', 'VCF': vcf('Pets Clínica & Pet Shop', '5583986828382', u, 'Clínica veterinária, pet shop, banho e tosa · Seg a sáb 8h às 22h, dom 9h às 14h · Geisel, João Pessoa/PB')}),
 'kovil': dict(nome='Kovil Tattoo Studio', fonts=['Crimson Text', 'Montserrat'], theme='#0e0b09', accent='#c9a35a', ink='#0e0b09', fav=('K', '#0e0b09', '#c9a35a'),
   R=lambda u: {'DM': 'https://ig.me/m/koviltattoo', 'IG': 'https://www.instagram.com/koviltattoo/',
                'MAPS': maps('Rua Garibaldi, 603, Centro, Caxias do Sul - RS, 95080-190'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Garibaldi, 603, Centro, Caxias do Sul - RS') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Kovil Tattoo Studio', '', u, 'Estúdio de tatuagem · Rua Garibaldi, 603, sobreloja sala 21 · Centro, Caxias do Sul/RS')}),
 'alfa': dict(nome='Alfa Barbearia', fonts=['Anton', 'Inter'], theme='#0b1530', accent='#1e4fd8', ink='#ffffff', fav=('A', '#0b1530', '#ffffff'),
   R=lambda u: {'AG': 'https://agendamentos.bestbarbers.app/barbershop/alfaabarbearia10', 'IG': 'https://www.instagram.com/alfa_barbearia10/',
                'MAPS': maps('804 Sul, Alameda 14, Palmas - TO, 77023-044'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('804 Sul Alameda 14, Palmas - TO') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Alfa Barbearia', '', u, 'Barbearia · 804 Sul, NS-04, Alameda 14 · Palmas/TO · agendamentos.bestbarbers.app/barbershop/alfaabarbearia10')}),
 'cirola': dict(nome='Cirola Restaurante', fonts=['Gelasio', 'Inter'], theme='#1c4b86', accent='#d9822b', ink='#ffffff', fav=('C', '#1c4b86', '#f6f0e4'),
   R=lambda u: {'WA': 'https://wa.me/553239372632?text=' + U.quote('Olá! Vim pelo site do Cirola e gostaria de uma informação.'), 'IG': 'https://www.instagram.com/cirolarestaurantejf/',
                'MAPS': maps('Avenida Juscelino Kubitschek, 5431, Nova Era, Juiz de Fora - MG, 36087-000'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Avenida Juscelino Kubitschek, 5431, Nova Era, Juiz de Fora - MG') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Cirola Restaurante', '553239372632', u, 'A verdadeira traíra sem espinho · almoço de terça a domingo · Av. Juscelino Kubitschek, 5431 · Nova Era, Juiz de Fora/MG')}),
 # lote 18/12/2026
 'orquidea': dict(nome='Clínica Orquídea', fonts=['Montserrat', 'Lora'], theme='#6d1f4f', accent='#b89be6', ink='#2a0f22', fav=('O', '#6d1f4f', '#ffffff'),
   R=lambda u: {'DM': 'https://ig.me/m/clinica.orquidea', 'IG': 'https://www.instagram.com/clinica.orquidea/',
                'MAPS': maps('Av. Alda, 901, Diadema - SP, 09910-170'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Av. Alda, 901, Diadema - SP, 09910-170') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Clínica Orquídea', '', u, 'Odontologia · Av. Alda, 901 · Diadema - SP · Seg a qui 8h-18h, sex 8h-17h, sáb 8h-12h')}),
 'lane': dict(nome='Studio Lane Santana', fonts=['Cardo', 'DM Sans'], theme='#5e1424', accent='#d8b26a', ink='#3a0c16', fav=('LS', '#5e1424', '#d8b26a'),
   R=lambda u: {'WA': 'https://wa.me/5575991252718?text=' + U.quote('Olá, Lane! Vim pelo site e quero agendar um horário.'), 'IG': 'https://www.instagram.com/studiolanesantana/',
                'EBOOK': 'https://go.hotmart.com/A82548486J', 'MAPS': maps('Feira de Santana - BA'),
                'SITE': '../', 'VCF': vcf('Studio Lane Santana', '5575991252718', u, 'Estética, massoterapia e autocuidado · Feira de Santana - BA e região · atendimento também a domicílio')}),
 'vila': dict(nome='Vila Burguer', fonts=['Archivo Black', 'DM Sans'], theme='#c51d2c', accent='#ffd23f', ink='#2a0508', fav=('V', '#c51d2c', '#ffffff'),
   R=lambda u: {'PEDIR': 'https://vilaburguer.mistercheff.com.br/', 'WA': 'https://wa.me/5569981074268?text=' + U.quote('Olá! Vim pelo site da Vila Burguer.'), 'IG': 'https://www.instagram.com/vilaburg/',
                'MAPS': maps('Av. Rio Madeira, 4272, Porto Velho - RO'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Av. Rio Madeira, 4272, Porto Velho - RO') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Vila Burguer', '5569981074268', u, 'Hamburgueria · Ter a dom 18h30 às 23h · Av. Rio Madeira, 4272 · Porto Velho/RO')}),
 'brodinhos': dict(nome='Brodinhos Pet', fonts=['DM Sans'], theme='#0c2367', accent='#f9d43e', ink='#0c2367', fav=('B', '#0c2367', '#f9d43e'),
   R=lambda u: {'WA': 'https://wa.me/5583986784793?text=' + U.quote('Olá! Vim pelo site da Brodinhos Pet.'), 'IG': 'https://www.instagram.com/brodinhospet/',
                'MAPS': maps('Rua Severino Pimentel, 298D, Liberdade, Campina Grande - PB, 58415-280'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Severino Pimentel, 298, Liberdade, Campina Grande - PB') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Brodinhos Pet', '5583986784793', u, 'Pet shop e consultório veterinário · Seg a sex 8h-18h, sáb 8h-17h · R. Severino Pimentel, 298D · Liberdade, Campina Grande/PB')}),
 'jacke': dict(nome='Jacke Leitte Tattoo', fonts=['Crimson Text', 'Inter'], theme='#141613', accent='#a9b89a', ink='#141613', fav=('JL', '#141613', '#e9e5dc'),
   R=lambda u: {'WA': 'https://wa.me/5515997285528?text=' + U.quote('Oi, Jacke! Vim pelo site e quero fazer um orçamento de tatuagem.'), 'IG': 'https://www.instagram.com/jacke.leitte/',
                'MAPS': maps('Centro, Sorocaba - SP'),
                'SITE': '../', 'VCF': vcf('Jacke Leitte Tattoo', '5515997285528', u, 'Tatuadora · sala privada no Centro de Sorocaba - SP · agenda 2027 aberta')}),
 # lote 19/12/2026
 'doncarvalho': dict(nome='Barbearia Don Carvalho', fonts=['Bitter', 'Montserrat'], theme='#0e0d0c', accent='#c8915e', ink='#0e0d0c', fav=('DC', '#0e0d0c', '#c8915e'),
   R=lambda u: {'AG': 'https://linktr.ee/BarbeariaDonCarvalho', 'WA': 'https://wa.me/5511942271012?text=' + U.quote('Olá! Vim pelo site da Don Carvalho e quero agendar um horário.'), 'IG': 'https://www.instagram.com/barbeariadoncarvalho/',
                'M1': maps('Rua Alonso de Vasconcelos Pacheco, 331, Vila Bocaina, Mauá - SP'), 'M2': maps('Rua Santos Dumont, 747, Vila Guarani, Mauá - SP'),
                'SITE': '../', 'VCF': vcf('Barbearia Don Carvalho', '5511942271012', u, 'Barbearia em Mauá - SP · 2 unidades')}),
 'claudia': dict(nome='Nail by Claudia', fonts=['Lora', 'DM Sans'], theme='#fbf5f8', accent='#a77fc9', ink='#fff', fav=('C', '#a77fc9', '#ffffff'),
   R=lambda u: {'AG': 'https://maapp.com.br/byclaudiaaaa', 'DM': 'https://ig.me/m/nail.byclaudia', 'IG': 'https://www.instagram.com/nail.byclaudia/',
                'MAPS': maps('Samambaia Norte, Brasília - DF'),
                'SITE': '../', 'VCF': vcf('Nail by Claudia', '', u, 'Nail designer · alongamento e banho em gel · Samambaia Norte - DF')}),
 'norven': dict(nome='Norven Serviços Automotivos', fonts=['Archivo Black', 'Inter'], theme='#06122e', accent='#2f6bff', ink='#fff', fav=('N', '#06122e', '#ffffff'),
   R=lambda u: {'WA': 'https://w.app/norven', 'IG': 'https://www.instagram.com/norven_servicosautomotivos/',
                'MAPS': maps('Rua Arnold Hemmer, 687, Badenfurt, Blumenau - SC'), 'EMBED': 'https://www.google.com/maps?q=' + U.quote('Rua Arnold Hemmer, 687, Badenfurt, Blumenau - SC') + '&output=embed',
                'SITE': '../', 'VCF': vcf('Norven Serviços Automotivos', '', u, 'Oficina mecânica · Badenfurt, Blumenau - SC')}),
 'masterchef': dict(nome='Master Chef Hamburgueria', fonts=['Cardo', 'Montserrat'], theme='#0b0a08', accent='#f0c53d', ink='#0b0a08', fav=('MC', '#0b0a08', '#f0c53d'),
   R=lambda u: {'WA': 'https://wa.me/5596991063780?text=' + U.quote('Olá! Vim pelo site da Master Chef e quero fazer um pedido.'), 'IG': 'https://www.instagram.com/hamburgueriamasterchefmcp/',
                'M1': maps('Praça da Conceição, Trem, Macapá - AP'), 'M2': maps('Av. Santos Dumont, 2475, Buritizal, Macapá - AP'),
                'SITE': '../', 'VCF': vcf('Master Chef Hamburgueria', '5596991063780', u, 'Hamburgueria em Macapá - AP · qua. a seg. 19h-1h')}),
 'miranda': dict(nome='Matheus Miranda Personal', fonts=['Anton', 'DM Sans'], theme='#0b1838', accent='#ff8a1f', ink='#0b1838', fav=('MM', '#0b1838', '#ff8a1f'),
   R=lambda u: {'AG': 'https://linktr.ee/personal.matheusmiranda', 'IG': 'https://www.instagram.com/personal.matheusmiranda/',
                'SITE': '../', 'VCF': vcf('Matheus Miranda - Personal Trainer', '', u, 'Personal trainer em Niterói - RJ · consultoria on-line e presencial')}),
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
