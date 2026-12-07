#!/bin/bash
# uso: bash _kit/shots.sh <slug>  -> _kit/chk/sheet_<slug>.jpg (celular | computador | cartão)
K=$(cd "$(dirname "$0")" && pwd); R=$(dirname "$K"); S=$1; O=$R/$S; C=$K/chk; mkdir -p $C
node $K/kshots.js $O/index.html $C/${S}i | tr '\n' ' '; echo
node $K/kshots.js $O/cartao/index.html $C/${S}c | tr '\n' ' '; echo
cd $C && python3 - $S <<'PY'
import sys
from PIL import Image
s=sys.argv[1]
m=Image.open(f'{s}i_m_full.png'); m=m.resize((390,int(m.height*390/m.width)))
d=Image.open(f'{s}i_d_full.png'); d=d.resize((720,int(d.height*720/d.width)))
c=Image.open(f'{s}c_m_full.png'); c=c.resize((390,int(c.height*390/c.width)))
H=min(max(m.height,d.height,c.height),4200)
im=Image.new('RGB',(390+720+390+40,H),'gray')
im.paste(m,(0,0)); im.paste(d,(410,0)); im.paste(c,(1150,0)); im.save(f'sheet_{s}.jpg',quality=80)
PY
