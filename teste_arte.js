window.__T=(function(){const WHATS='(11) 99936-6147',SITE='continentallocadora.netlify.app';
const ARTE={nome1:'CONTINENTAL',nome2:'LOCAÇÃO',fonteTit:'"Space Grotesk", sans-serif',pesoTit:700,fonteTxt:'Inter, sans-serif',marcaFonte:'700 {S}px "Space Grotesk", sans-serif',chamada:'Reserve pelo WhatsApp',
  escuro:{fundo:'#0F2A4C',fundo2:'#0A1E38',destaque:'#2D6CDF',cta:'#2D6CDF',ctaTexto:'#FFFFFF',texto:'#FFFFFF',suave:'#C9D7EC'},
  claro:{fundo:'#F4F7FC',fundo2:'#E6EEF9',destaque:'#2D6CDF',cta:'#2D6CDF',ctaTexto:'#FFFFFF',texto:'#0F2A4C',suave:'#5A7089'}};
/* ---------- artes automáticas: vários layouts, temas, cores e decorações ---------- */
function quebrar(ctx, txt, larg){ const ps=String(txt||'').split(/\s+/); const ls=[]; let l=''; ps.forEach(p=>{ const t=l?l+' '+p:p; if(ctx.measureText(t).width>larg && l){ ls.push(l); l=p; } else l=t; }); if(l) ls.push(l); return ls; }
function rr(ctx,x,y,w,h,r){ r=Math.min(r,w/2,h/2); ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
const hexOk=c=>/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(c||''));
function rgba(hex,a){ let h=String(hex).replace('#',''); if(h.length===3) h=h.split('').map(c=>c+c).join(''); const n=parseInt(h,16); return 'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+a+')'; }
function luz(hex){ let h=String(hex).replace('#',''); if(h.length===3) h=h.split('').map(c=>c+c).join(''); const n=parseInt(h,16); return ((n>>16&255)*299+(n>>8&255)*587+(n&255)*114)/1000; }
const TEMAS={
  marca:{}, // usa a paleta da empresa
  claro:{claro:true},
  natal:{fundo:'#0F3D2E',fundo2:'#082219',destaque:'#C8102E',cta:'#D4AF37',ctaTexto:'#1A1200',texto:'#FFFFFF',suave:'#EAD9B0',decoracao:'neve',etiqueta:'Feliz Natal'},
  ano_novo:{fundo:'#0B0B16',fundo2:'#1C1630',destaque:'#D4AF37',cta:'#D4AF37',ctaTexto:'#1A1200',texto:'#FFFFFF',suave:'#E9DDB8',decoracao:'confete',etiqueta:'Feliz '+(new Date().getMonth()===11?new Date().getFullYear()+1:new Date().getFullYear())},
  black_friday:{fundo:'#000000',fundo2:'#141414',destaque:'#FFD400',cta:'#FFD400',ctaTexto:'#000000',texto:'#FFFFFF',suave:'#BDBDBD',fonte:'forte',etiqueta:'Black Friday'},
  verao:{fundo:'#FFF3DC',fundo2:'#FFD9A0',destaque:'#FF6B35',cta:'#FF6B35',ctaTexto:'#FFFFFF',texto:'#1D3557',suave:'#5B6B7F',claroForcado:true,decoracao:'brilhos'},
  elegante:{fundo:'#121212',fundo2:'#1F1B16',destaque:'#C9A45C',cta:'#C9A45C',ctaTexto:'#1A1200',texto:'#F5EFE6',suave:'#CFC3AE',fonte:'elegante'},
  vibrante:{fundo:'#4B1FFF',fundo2:'#FF2E7E',destaque:'#FFE14D',cta:'#FFE14D',ctaTexto:'#1B0B3A',texto:'#FFFFFF',suave:'#F3E8FF',decoracao:'brilhos'},
  rosa:{fundo:'#FBE4EA',fundo2:'#F6C9D6',destaque:'#C2185B',cta:'#C2185B',ctaTexto:'#FFFFFF',texto:'#4A1028',suave:'#7D4A5C',claroForcado:true},
  dia_das_maes:{fundo:'#FDE8EE',fundo2:'#F9CFDC',destaque:'#B83B5E',cta:'#B83B5E',ctaTexto:'#FFFFFF',texto:'#4A1028',suave:'#7D4A5C',claroForcado:true,decoracao:'coracoes',etiqueta:'Dia das Mães'},
  dia_dos_namorados:{fundo:'#3B0A14',fundo2:'#6E0F24',destaque:'#FF4D6D',cta:'#FF4D6D',ctaTexto:'#FFFFFF',texto:'#FFFFFF',suave:'#F7C6D0',decoracao:'coracoes'},
  carnaval:{fundo:'#2B0A57',fundo2:'#0A6B5C',destaque:'#FFD23F',cta:'#FF3E9A',ctaTexto:'#FFFFFF',texto:'#FFFFFF',suave:'#F1E7FF',decoracao:'confete'},
};
function fontes(estilo){
  if(estilo==='forte') return {tit:'900 {S}px "Arial Black", Impact, sans-serif', txt:'600 {S}px '+ARTE.fonteTxt, upper:true};
  if(estilo==='elegante') return {tit:'italic 600 {S}px Lora, Georgia, "Times New Roman", serif', txt:'400 {S}px '+ARTE.fonteTxt, upper:false};
  if(estilo==='moderna') return {tit:'800 {S}px '+ARTE.fonteTxt, txt:'400 {S}px '+ARTE.fonteTxt, upper:false};
  return {tit:ARTE.pesoTit+' {S}px '+ARTE.fonteTit, txt:'400 {S}px '+ARTE.fonteTxt, upper:false};
}
const F=(f,s)=>f.replace('{S}',Math.round(s));
function decorar(x,W,H,tipo,cor,area){
  const R=()=>Math.random();
  if(!tipo||tipo==='nenhuma') return;
  x.save();
  if(tipo==='neve'){ for(let i=0;i<140;i++){ const r=2+R()*7; x.fillStyle='rgba(255,255,255,'+(.35+R()*.55)+')'; x.beginPath(); x.arc(R()*W,R()*(area||H),r,0,7); x.fill(); } }
  if(tipo==='estrelas'||tipo==='brilhos'){ for(let i=0;i<(tipo==='estrelas'?36:22);i++){ const cx=R()*W, cy=R()*(area||H), s=8+R()*(tipo==='estrelas'?22:40); x.fillStyle=tipo==='estrelas'?rgba(cor,.9):'rgba(255,255,255,'+(.25+R()*.5)+')'; x.beginPath(); x.moveTo(cx,cy-s); x.quadraticCurveTo(cx,cy,cx+s,cy); x.quadraticCurveTo(cx,cy,cx,cy+s); x.quadraticCurveTo(cx,cy,cx-s,cy); x.quadraticCurveTo(cx,cy,cx,cy-s); x.fill(); } }
  if(tipo==='confete'){ const cs=[cor,'#FFFFFF','#FF4D8D','#3DD6FF','#7CFF6B','#FFD23F']; for(let i=0;i<120;i++){ x.save(); x.translate(R()*W,R()*(area||H)); x.rotate(R()*3.14); x.fillStyle=cs[i%cs.length]; x.globalAlpha=.55+R()*.45; x.fillRect(-7,-3,14+R()*10,6); x.restore(); } }
  if(tipo==='luzes'){ const cs=['#FF3B3B','#FFD23F','#3DFF7A','#3DB8FF']; x.strokeStyle='rgba(30,30,30,.7)'; x.lineWidth=3; x.beginPath(); for(let i=0;i<=W;i+=20){ const y=40+Math.sin(i/90)*22; i?x.lineTo(i,y):x.moveTo(i,y); } x.stroke(); for(let i=30,k=0;i<W;i+=70,k++){ const y=40+Math.sin(i/90)*22+16; const g=x.createRadialGradient(i,y,2,i,y,26); g.addColorStop(0,cs[k%4]); g.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=g; x.beginPath(); x.arc(i,y,26,0,7); x.fill(); x.fillStyle=cs[k%4]; x.beginPath(); x.ellipse(i,y,8,12,0,0,7); x.fill(); } }
  if(tipo==='coracoes'){ for(let i=0;i<26;i++){ const cx=R()*W, cy=R()*(area||H), s=12+R()*26; x.fillStyle=rgba(cor,.25+R()*.5); x.beginPath(); x.moveTo(cx,cy+s*.3); x.bezierCurveTo(cx,cy,cx-s,cy,cx-s,cy+s*.3); x.bezierCurveTo(cx-s,cy+s*.7,cx,cy+s,cx,cy+s*1.2); x.bezierCurveTo(cx,cy+s,cx+s,cy+s*.7,cx+s,cy+s*.3); x.bezierCurveTo(cx+s,cy,cx,cy,cx,cy+s*.3); x.fill(); } }
  x.restore();
}
function cobrir(x,img,X,Y,W,H,foco){
  const iw=img.naturalWidth||img.width, ih=img.naturalHeight||img.height, k=Math.max(W/iw,H/ih);
  const fy=foco==='topo'?0:foco==='base'?1:.5;
  x.drawImage(img,X+(W-iw*k)/2,Y+(H-ih*k)*fy,iw*k,ih*k);
}
async function desenharArte(o){
  const formato=o.formato==='story'?'story':'feed';
  const W=1080, H=formato==='story'?1920:1350, ST=formato==='story';
  const tema=Object.assign({}, TEMAS[o.tema]||{});
  const claro=(o.estilo==='claro'||o.tema==='claro'||tema.claroForcado) && !(o.estilo==='escuro');
  const base=claro?ARTE.claro:ARTE.escuro;
  const P={ fundo:tema.fundo||base.fundo, fundo2:tema.fundo2||base.fundo2||tema.fundo||base.fundo, destaque:tema.destaque||base.destaque, cta:tema.cta||base.cta, ctaTexto:tema.ctaTexto||base.ctaTexto||'#fff', texto:tema.texto||base.texto, suave:tema.suave||base.suave };
  const c=o.cores||{}; ['fundo','fundo2','destaque','cta','ctaTexto','texto','suave'].forEach(k=>{ if(hexOk(c[k])) P[k]=c[k]; });
  if(hexOk(c.fundo)&&!hexOk(c.fundo2)) P.fundo2=c.fundo;
  if(hexOk(c.fundo)&&!hexOk(c.texto)) P.texto=luz(c.fundo)>150?'#141414':'#FFFFFF';
  if(hexOk(c.fundo)&&!hexOk(c.suave)) P.suave=luz(c.fundo)>150?'#555555':'#DDDDDD';
  const fo=fontes(o.fonte||tema.fonte||'marca');
  const layout=o.layout||'classico';
  const deco=o.decoracao||tema.decoracao||'nenhuma';
  const etiqueta=o.etiqueta!=null?o.etiqueta:(tema.etiqueta||'');
  const titulo=fo.upper?String(o.titulo||'').toUpperCase():String(o.titulo||'');
  try{ await Promise.all([document.fonts.load(F(fo.tit,80)),document.fonts.load(F(fo.txt,40))]); }catch(e){}
  const cv=document.createElement('canvas'); cv.width=W; cv.height=H; const x=cv.getContext('2d');
  // fundo
  const g=x.createLinearGradient(0,0,W*.4,H); g.addColorStop(0,P.fundo); g.addColorStop(1,P.fundo2); x.fillStyle=g; x.fillRect(0,0,W,H);
  const foto=o.foto;
  let textoTopo, alinhar='left', sombra=false;
  if(layout==='foto_inteira' && foto){
    cobrir(x,foto,0,0,W,H,o.foco);
    const gr=x.createLinearGradient(0,H*.35,0,H); gr.addColorStop(0,rgba(P.fundo,0)); gr.addColorStop(.55,rgba(P.fundo,.78)); gr.addColorStop(1,rgba(P.fundo,.96)); x.fillStyle=gr; x.fillRect(0,0,W,H);
    decorar(x,W,H,deco,P.destaque,H*.55); textoTopo=ST?H*.56:H*.47; sombra=true;
  }else if(layout==='moldura' && foto){
    decorar(x,W,H,deco,P.destaque);
    const fw=W-200, fh=ST?860:560, fx=100, fy=ST?230:180;
    x.save(); x.translate(W/2,fy+fh/2); x.rotate(-.025); x.shadowColor='rgba(0,0,0,.35)'; x.shadowBlur=40; x.shadowOffsetY=18; x.fillStyle='#fff'; rr(x,-fw/2-18,-fh/2-18,fw+36,fh+36,28); x.fill(); x.shadowColor='transparent'; rr(x,-fw/2,-fh/2,fw,fh,18); x.clip(); cobrir(x,foto,-fw/2,-fh/2,fw,fh,o.foco); x.restore();
    textoTopo=fy+fh+(ST?90:60); alinhar='center';
  }else if(layout==='dividido' && foto){
    const fw=ST?W:Math.round(W*.5), fh=ST?Math.round(H*.5):H-250;
    x.save(); x.beginPath(); if(ST){ x.moveTo(0,0); x.lineTo(W,0); x.lineTo(W,fh-90); x.lineTo(0,fh+40); } else { x.moveTo(0,0); x.lineTo(fw+60,0); x.lineTo(fw-40,fh); x.lineTo(0,fh); } x.closePath(); x.clip(); cobrir(x,foto,0,0,ST?W:fw+60,fh+40,o.foco); x.restore();
    x.strokeStyle=P.destaque; x.lineWidth=14; x.beginPath(); if(ST){ x.moveTo(0,fh+40); x.lineTo(W,fh-90); } else { x.moveTo(fw+60,0); x.lineTo(fw-40,fh); } x.stroke();
    decorar(x,W,H,deco,P.destaque); textoTopo=ST?fh+80:200;
    if(!ST){ x.save(); x.translate(fw+20,0); }
  }else if(layout==='circulo' && foto){
    decorar(x,W,H,deco,P.destaque);
    const r=ST?360:300, cx=W/2, cy=ST?660:470;
    x.fillStyle=rgba(P.destaque,.25); x.beginPath(); x.arc(cx,cy,r+46,0,7); x.fill();
    x.save(); x.beginPath(); x.arc(cx,cy,r,0,7); x.clip(); cobrir(x,foto,cx-r,cy-r,2*r,2*r,o.foco); x.restore();
    x.strokeStyle=P.destaque; x.lineWidth=10; x.beginPath(); x.arc(cx,cy,r+4,0,7); x.stroke();
    textoTopo=cy+r+(ST?120:90); alinhar='center';
  }else if(layout==='tipografico' || !foto){
    decorar(x,W,H,deco,P.destaque);
    x.fillStyle=rgba(P.destaque,.16); x.beginPath(); x.arc(W*.85,H*.18,ST?420:340,0,7); x.fill(); x.beginPath(); x.arc(W*.1,H*.85,ST?300:240,0,7); x.fill();
    textoTopo=ST?H*.30:H*.22;
  }else{ // clássico
    const fh=ST?Math.round(H*.52):Math.round(H*.5);
    if(claro){ x.save(); rr(x,40,40,W-80,fh-40,44); x.clip(); cobrir(x,foto,40,40,W-80,fh-40,o.foco); x.restore(); }
    else { cobrir(x,foto,0,0,W,fh+4,o.foco); const gr=x.createLinearGradient(0,fh*.45,0,fh+4); gr.addColorStop(0,rgba(P.fundo,0)); gr.addColorStop(1,P.fundo); x.fillStyle=gr; x.fillRect(0,0,W,fh+4); }
    decorar(x,W,H,deco,P.destaque,fh); textoTopo=fh+(ST?70:46);
  }
  const larg=(layout==='dividido'&&!ST)?W-fwSafe(W)-120:W-150;
  function fwSafe(W){ return Math.round(W*.5); }
  const X0=(layout==='dividido'&&!ST)?60:72, XC=(layout==='dividido'&&!ST)?(W*.5)/2-40:W/2;
  const xTxt=alinhar==='center'?XC:X0; x.textAlign=alinhar;
  if(sombra){ x.shadowColor='rgba(0,0,0,.45)'; x.shadowBlur=18; }
  let y=textoTopo;
  if(etiqueta){ x.font=F(fo.txt.replace(/^\d+|^italic \d+/,'700'),28); const t=etiqueta.toUpperCase(); const tw=x.measureText(t).width+56; const ex=alinhar==='center'?xTxt-tw/2:xTxt; x.shadowColor='transparent'; x.fillStyle=P.destaque; rr(x,ex,y-34,tw,64,32); x.fill(); x.fillStyle=luz(P.destaque)>150?'#141414':'#FFFFFF'; x.textBaseline='middle'; x.fillText(t,alinhar==='center'?xTxt:ex+28,y-2); x.textBaseline='alphabetic'; if(sombra){ x.shadowColor='rgba(0,0,0,.45)'; } y+=78; }
  const ft=(o.tamanho==='grande'?1.18:o.tamanho==='pequeno'?.85:1)*(ST?(layout==='tipografico'?118:96):(layout==='tipografico'?100:80))*((layout==='dividido'&&!ST)?.82:1);
  x.font=F(fo.tit,ft); x.fillStyle=P.texto;
  const maxL=layout==='tipografico'?(ST?5:4):(ST?3:2);
  const linhas=quebrar(x,titulo,larg).slice(0,maxL);
  linhas.forEach((l,i)=>{ y+=ft*1.05; if(o.destacar && i===linhas.length-1){ x.fillStyle=P.destaque; } x.fillText(l,xTxt,y); x.fillStyle=P.texto; });
  if(o.subtitulo){ const fs=ST?42:36; x.font=F(fo.txt,fs); x.fillStyle=P.suave; y+=24; quebrar(x,o.subtitulo,larg).slice(0,layout==='tipografico'?4:2).forEach(l=>{ y+=fs*1.38; x.fillText(l,xTxt,y); }); }
  x.shadowColor='transparent';
  if(layout==='dividido'&&!ST) x.restore();
  // marca
  x.textAlign='left'; const ty=layout==='foto_inteira'||layout==='dividido'?56:60;
  x.font=F(ARTE.marcaFonte,30); const m1=ARTE.nome1, m2=ARTE.nome2; const w1=x.measureText(m1+' ').width; const w2=x.measureText(m2).width;
  x.fillStyle=luz(P.fundo)>150?rgba(P.texto,.88):rgba(P.fundo,.72); rr(x,56,ty,w1+w2+64,72,36); x.fill(); x.textBaseline='middle'; x.fillStyle='#FFFFFF'; x.fillText(m1,88,ty+37); x.fillStyle=P.destaque===P.fundo?'#FFFFFF':(luz(P.destaque)<60?'#FFFFFF':P.destaque); x.fillText(m2,88+w1,ty+37);
  // chamada + contato
  const by=H-(ST?300:200);
  x.fillStyle=P.cta; rr(x,72,by,W-144,110,55); x.fill(); x.fillStyle=P.ctaTexto; x.font=F(fo.txt.replace(/^\d+|^italic \d+/,'700'),38); x.textAlign='center';
  x.fillText(String(o.chamada||ARTE.chamada).slice(0,36),W/2,by+56);
  x.fillStyle=P.suave; x.font=F(fo.txt.replace(/^\d+|^italic \d+/,'500'),30); x.fillText('WhatsApp '+WHATS,W/2,by+165); x.font=F(fo.txt,24); x.fillText(SITE,W/2,by+208);
  x.textAlign='left'; x.textBaseline='alphabetic';
  return cv;
}
const ESQUEMA_ARTE={type:'object',properties:{
  formato:{type:'string',enum:['story','feed']},
  material_id:{type:'string',description:'foto dos Materiais (opcional no layout tipografico)'},
  titulo:{type:'string',description:'até ~7 palavras'}, subtitulo:{type:'string',description:'até ~16 palavras'},
  chamada:{type:'string',description:'texto do botão'}, etiqueta:{type:'string',description:'selo curto; "" para nenhum'},
  layout:{type:'string',enum:['classico','foto_inteira','moldura','dividido','circulo','tipografico'],description:'classico = foto em cima e texto embaixo; foto_inteira = foto ocupando tudo com texto por cima; moldura = foto em polaroid inclinada; dividido = foto cortada na diagonal; circulo = foto redonda no centro; tipografico = só texto grande'},
  tema:{type:'string',enum:Object.keys(TEMAS),description:'paleta pronta; "marca" é a identidade da empresa'},
  estilo:{type:'string',enum:['escuro','claro']},
  cores:{type:'object',description:'cores próprias em hex (#RRGGBB), sobrescrevem o tema',properties:{fundo:{type:'string'},fundo2:{type:'string'},destaque:{type:'string'},cta:{type:'string'},ctaTexto:{type:'string'},texto:{type:'string'},suave:{type:'string'}}},
  decoracao:{type:'string',enum:['nenhuma','neve','estrelas','brilhos','confete','luzes','coracoes']},
  fonte:{type:'string',enum:['marca','elegante','moderna','forte']},
  tamanho:{type:'string',enum:['pequeno','normal','grande']},
  destacar:{type:'boolean',description:'pinta a última linha do título na cor de destaque'},
  foco:{type:'string',enum:['topo','centro','base'],description:'que parte da foto priorizar no recorte'}
},required:['formato','titulo']};


return {desenharArte,TEMAS};})();