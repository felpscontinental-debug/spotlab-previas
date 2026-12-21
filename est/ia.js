/* Continental Estética · Secretária IA + Mídias digitais (Spotlab)
   Carregado depois de /admin/app.js. Usa S, FB, salvar, techLivre, render etc.
   A IA passa pela função /.netlify/functions/ia (a chave fica lá). */
(function(){
'use strict';
if(!/^\/admin/.test(location.pathname) || typeof S==='undefined' || typeof ICON==='undefined') return;
const FN='/.netlify/functions/ia';
const WHATS='(11) 99915-9038';
const SITE='continentalequipamentosestetica.netlify.app';
const NOME='Continental Estética';
const PASTAS=[['stories','Stories'],['feed','Feed'],['videos','Vídeos'],['materiais','Materiais']];
ICON.ia='<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>';
ICON.midias='<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>';
ICON.send='<path d="M5 12h13M13 6l6 6-6 6"/>';
ICON.mic='<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M19 11a7 7 0 0 1-14 0M12 18v3"/>';
ICON.voz='<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a3.5 3.5 0 0 1 0 6M18.5 6.5a7 7 0 0 1 0 11"/>';
ICON.upload='<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>';
const icone=(n,t)=>svg(ICON[n]||'',t||18);
const U=()=>{ const u=FB&&FB.auth&&FB.auth.currentUser; const e=(u&&u.email)||''; const n=(u&&u.displayName)||e.replace(/@.*/,''); return {uid:u?u.uid:'', nome:n?n.charAt(0).toUpperCase()+n.slice(1):''}; };
const registrarAcao=()=>{};
// armazenamento no Firestore (coleção "midia", a mesma das fotos do painel)
const D={
  async get(k){ const s=await FB.getDoc(FB.doc(FB.db,'midia',k)); return s.exists()?s.data().value:undefined; },
  set(k,v){ return FB.setDoc(FB.doc(FB.db,'midia',k),{value:v}); },
  del(k){ return FB.deleteDoc(FB.doc(FB.db,'midia',k)); },
  on(k,cb){ return FB.onSnapshot(FB.doc(FB.db,'midia',k), s=>cb(s.exists()?s.data().value:undefined), e=>console.error(e)); }
};
const css=document.createElement('style');
css.textContent=`
.ia-wrap{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;max-width:980px;margin:0 auto}
.ia-card{background:var(--glass-strong);border:1px solid var(--line);border-radius:18px;overflow:hidden;min-width:0}
.ia-head{display:flex;align-items:center;gap:12px;padding:16px 18px;border-bottom:1px solid var(--line);background:linear-gradient(120deg,#46182B,#7A2440)}
.ia-head .av{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--wine);color:#fff;flex:none}
.ia-head b{display:block;color:#fff;font-family:var(--display);font-size:17px}
.ia-head small{color:#F1D5DD;font-size:12.5px}
.ia-head .on{margin-left:auto;font-size:12px;color:#BFE6D4;display:flex;align-items:center;gap:6px}
.ia-head .on i{width:8px;height:8px;border-radius:50%;background:#3DD68C;display:inline-block}
.ia-chat{height:min(62vh,560px);overflow-y:auto;padding:18px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain;background:rgba(255,255,255,.4)}
.ia-b{max-width:86%;padding:11px 14px;border-radius:16px;font-size:14.5px;line-height:1.5;word-wrap:break-word;overflow-wrap:anywhere}
.ia-b.u{align-self:flex-end;background:var(--wine);color:#fff;border-bottom-right-radius:5px}
.ia-b.a{align-self:flex-start;background:var(--glass-strong);border:1px solid var(--line);border-bottom-left-radius:5px}
.ia-b.s{align-self:center;background:transparent;color:var(--ink-soft);font-size:12.5px;padding:2px 8px}
.ia-b img{display:block;max-width:220px;border-radius:10px;margin-top:8px}
.ia-b .acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.ia-dots span{display:inline-block;width:7px;height:7px;margin-right:4px;border-radius:50%;background:var(--ink-soft);animation:iaP 1s infinite}
.ia-dots span:nth-child(2){animation-delay:.15s}.ia-dots span:nth-child(3){animation-delay:.3s}
@keyframes iaP{0%,80%,100%{opacity:.25}40%{opacity:1}}
.ia-sug{display:flex;gap:8px;overflow-x:auto;padding:12px 16px 0;scrollbar-width:none;scroll-padding:16px}
.ia-sug button{flex:none;border:1px solid var(--line);background:var(--glass-strong);color:var(--ink);border-radius:999px;padding:8px 13px;font-size:13px;touch-action:manipulation}
.ia-form{display:flex;gap:8px;padding:12px 16px 16px;align-items:flex-end}
.ia-form textarea{min-height:48px;height:48px;line-height:1.4;flex:1;min-width:0;resize:none;border:1px solid var(--line);border-radius:14px;padding:12px 14px;font-size:16px;max-height:140px;background:var(--glass-strong);color:var(--ink)}
.ia-form button{flex:none;width:48px;height:48px;border-radius:50%;border:0;background:var(--wine);color:#fff;display:grid;place-items:center;touch-action:manipulation}
.ia-form button:disabled{opacity:.4}
.ia-aviso{padding:14px 16px;background:#FFF4DC;border-bottom:1px solid #F0D79A;font-size:13.5px;color:#5B4300}
.ia-mem{padding:14px 18px}
.ia-mem h3{font-size:15px;margin-bottom:6px}
.ia-mem li{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;padding:7px 0;border-top:1px solid var(--line);font-size:13.5px}
.ia-mem ul{list-style:none;margin:0;padding:0}
.ia-mem li button{flex:none;border:0;background:none;color:var(--bad);font-size:12.5px}
.md-tabs{display:flex;gap:8px;overflow-x:auto;padding:14px 16px;scrollbar-width:none;border-bottom:1px solid var(--line)}
.md-tabs button{flex:none;border:1px solid var(--line);background:var(--glass-strong);color:var(--ink);border-radius:999px;padding:9px 15px;font-size:13.5px;font-weight:600;touch-action:manipulation}
.md-tabs button.on{background:var(--ink);color:#fff;border-color:var(--ink)}
.md-tabs button em{font-style:normal;opacity:.6;margin-left:4px}
.md-bar{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:12px 16px;flex-wrap:wrap}
.md-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;padding:0 16px 16px}
.md-it{position:relative;aspect-ratio:1;border-radius:12px;overflow:hidden;background:var(--blush);border:0;padding:0;touch-action:manipulation}
.md-it img{width:100%;height:100%;object-fit:cover;display:block}
.md-it .vt{position:absolute;left:6px;bottom:6px;background:rgba(58,30,40,.85);color:#fff;font-size:11px;border-radius:6px;padding:2px 6px}
.md-vazio{padding:34px 16px;text-align:center;color:var(--ink-soft);font-size:14px}
.md-ped{padding:4px 16px 16px}
.md-ped li{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-top:1px solid var(--line);font-size:13.5px}
.md-ped ul{list-style:none;margin:0;padding:0}
.md-st{font-size:11.5px;font-weight:700;border-radius:999px;padding:3px 9px;background:#FFF0D6;color:#8A5A00;white-space:nowrap;height:max-content}
.md-st.ok{background:var(--ok-bg);color:var(--ok)}
.md-vis{position:fixed;inset:0;z-index:9999;background:rgba(30,10,18,.93);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:calc(env(safe-area-inset-top) + 14px) 14px calc(env(safe-area-inset-bottom) + 14px);overscroll-behavior:contain}
.md-vis img,.md-vis video{max-width:100%;max-height:72vh;border-radius:12px;background:#000}
.md-vis .lg{color:#F3DDE3;font-size:13.5px;margin:12px 0;max-width:560px;text-align:center}
.md-vis .acts{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.md-prog{height:4px;background:var(--blush);margin:0 16px 10px;border-radius:4px;overflow:hidden}
.md-prog i{display:block;height:100%;background:var(--wine);width:0;transition:width .2s}
body.ia-lock{overflow:hidden}
@media (min-width:1100px){.ia-wrap.two{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);max-width:1400px}}
.ia-form .ia-mic{background:var(--blush);color:var(--wine)}
.ia-form .ia-mic.rec{background:#E5484D;color:#fff;animation:iaRec 1.2s infinite}
@keyframes iaRec{0%,100%{box-shadow:0 0 0 0 rgba(229,72,77,.45)}50%{box-shadow:0 0 0 9px rgba(229,72,77,0)}}
.ia-voz{margin-left:8px;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;border-radius:999px;width:36px;height:36px;display:grid;place-items:center;flex:none;opacity:.7;touch-action:manipulation}
.ia-voz.on{background:rgba(255,255,255,.2);opacity:1}
@media (prefers-reduced-motion:reduce){.ia-dots span{animation:none}.ia-form .ia-mic.rec{animation:none}}
`;
document.head.appendChild(css);


/* ---------- utilidades ---------- */
const esc2=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=t=>esc2(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
const dig=s=>String(s||'').replace(/\D/g,'');
const nome1=()=>String(U().nome||'').split(/\s/)[0]||'';
function agoraSP(){ const d=new Date(); return new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',weekday:'long',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).format(d)+' (hoje = '+hoje()+')'; }
async function tokenIA(){ const u=FB&&FB.auth&&FB.auth.currentUser; if(!u) throw new Error('Entre no painel para usar a Secretária.'); return u.getIdToken(); }
let semChave=false;
async function chamarIA(corpo){
  const r=await fetch(FN,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+await tokenIA()},body:JSON.stringify(corpo)});
  let j={}; try{ j=await r.json(); }catch(e){}
  if(!r.ok){ if(j.erro==='sem_chave'){ semChave=true; throw new Error('sem_chave'); } throw new Error(j.erro||('Erro '+r.status)); }
  semChave=false; return j;
}
let memoria=null;
async function carregarMemoria(){ if(memoria) return memoria; try{ memoria=(await D.get('ia-memoria'))||[]; }catch(e){ memoria=[]; } if(!Array.isArray(memoria)) memoria=[]; return memoria; }
async function salvarMemoria(){ await D.set('ia-memoria', memoria.slice(-120)); }
window.iaEsquecer=async function(id){ memoria=(memoria||[]).filter(m=>m.id!==id); await salvarMemoria(); render(); };
/* ---------- confirmações (para ações sensíveis) ---------- */
const confirmacoes={};
function iaPedirConf(chat, texto){
  return new Promise(res=>{
    const id='c'+uid();
    confirmacoes[id]=res;
    chat.hist.push({r:'a', t:texto, conf:id});
    chat.desenhar();
  });
}
window.iaConf=function(id, ok){
  const res=confirmacoes[id]; if(!res) return;
  delete confirmacoes[id];
  [chatIA, chatMid].forEach(ch=>ch.hist.forEach(m=>{ if(m.conf===id){ m.conf=null; m.t+= ok?'\n\n✅ Confirmado.':'\n\n✖ Cancelado.'; } }));
  chatIA.desenhar(); chatMid.desenhar();
  res(ok);
};

/* ---------- motor de chat com ferramentas ---------- */
function novoChat(cfg){
  const ch={ id:cfg.id, hist:[], conv:[], ocupado:false, cfg,
    chave(){ return 'ia-hist-'+cfg.id+'-'+(U().uid||'x'); },
    carregar(){ try{ const h=JSON.parse(localStorage.getItem(this.chave())||'[]'); if(Array.isArray(h)){ this.hist=h.filter(m=>m.r!=='s').slice(-40); this.conv=[]; this.hist.forEach(m=>{ if(m.r==='u') this.conv.push({role:'user',content:m.t}); else if(m.r==='a' && m.t && this.conv.length) this.conv.push({role:'assistant',content:m.t}); }); this.ajustarConv(); } }catch(e){} this.uidCarregado=U().uid; },
    guardar(){ try{ localStorage.setItem(this.chave(), JSON.stringify(this.hist.filter(m=>m.r!=='s' && !m.conf).map(m=>({r:m.r,t:m.t,img:m.img&&m.img.length<200?m.img:undefined,midia:m.midia})).slice(-40))); }catch(e){} },
    ajustarConv(){
      // mantém o contexto curto, sempre começando numa pergunta de texto e alternando corretamente
      const limpa=[]; this.conv.forEach(m=>{ const ult=limpa[limpa.length-1]; if(ult && ult.role===m.role && typeof m.content==='string' && typeof ult.content==='string'){ ult.content+='\n'+m.content; } else limpa.push(m); });
      this.conv=limpa;
      if(this.conv.length>36){ let i=this.conv.length-36; while(i<this.conv.length && !(this.conv[i].role==='user' && typeof this.conv[i].content==='string')) i++; this.conv=this.conv.slice(i); }
      while(this.conv.length && this.conv[0].role!=='user') this.conv.shift();
    },
    desenhar(){
      const el=document.getElementById('ia-chat-'+cfg.id); if(!el) return;
      const perto=el.scrollHeight-el.scrollTop-el.clientHeight<120;
      el.innerHTML=this.hist.length? this.hist.map(m=>{
        let extra='';
        if(m.img) extra+='<img src="'+esc2(m.img)+'" alt="">';
        if(m.midia) extra+='<div class="acts"><button class="btn b-line sm" onclick="mdAbrir(\''+esc2(m.midia)+'\')">Abrir</button></div>';
        if(m.link) extra+='<div class="acts"><a class="btn b-wine sm" href="'+esc2(m.link)+'" target="_blank" rel="noopener">'+esc2(m.linkTxt||'Abrir')+'</a></div>';
        if(m.conf) extra+='<div class="acts"><button class="btn b-wine sm" onclick="iaConf(\''+m.conf+'\',true)">Confirmar</button><button class="btn b-line sm" onclick="iaConf(\''+m.conf+'\',false)">Cancelar</button></div>';
        return '<div class="ia-b '+m.r+'">'+fmt(m.t)+extra+'</div>';
      }).join('') : '<div class="ia-b a">'+fmt(cfg.boasVindas())+'</div>';
      if(this.ocupado) el.insertAdjacentHTML('beforeend','<div class="ia-b a"><span class="ia-dots"><span></span><span></span><span></span></span>'+(this.status?' <span class="muted" style="font-size:12.5px">'+esc2(this.status)+'</span>':'')+'</div>');
      if(perto || this.rolar){ el.scrollTop=el.scrollHeight; this.rolar=false; }
      const b=document.getElementById('ia-send-'+cfg.id); if(b) b.disabled=this.ocupado;
    },
    async perguntar(texto){
      texto=String(texto||'').trim(); if(!texto || this.ocupado) return;
      this.hist.push({r:'u',t:texto}); this.conv.push({role:'user',content:texto}); this.ajustarConv();
      this.ocupado=true; this.status=''; this.rolar=true; this.desenhar();
      try{
        await carregarMemoria();
        // o "pensamento" da IA fica preso ao texto de sistema daquela rodada: tira os antigos
        const semPensar=m=> (m.role==='assistant' && Array.isArray(m.content)) ? {...m, content:m.content.filter(b=>b.type!=='thinking'&&b.type!=='redacted_thinking')} : m;
        this.conv=this.conv.map(semPensar).filter(m=>!(Array.isArray(m.content)&&!m.content.length));
        const sistema=cfg.sistema();
        for(let passo=0; passo<10; passo++){
          const r=await chamarIA({ system:sistema, messages:this.conv, tools:cfg.ferramentas.map(f=>({name:f.name,description:f.description,input_schema:f.input_schema})), max_tokens:1800 });
          const blocos=r.content||[];
          this.conv.push({role:'assistant',content:blocos});
          const usos=blocos.filter(b=>b.type==='tool_use');
          const txt=blocos.filter(b=>b.type==='text').map(b=>b.text).join('\n').trim();
          if(!usos.length){ if(txt){ this.hist.push({r:'a',t:txt}); falar(txt); } break; }
          if(txt) this.hist.push({r:'a',t:txt});
          const resultados=[];
          for(const u of usos){
            const f=cfg.ferramentas.find(x=>x.name===u.name);
            this.status=(f&&f.rotulo)||'Trabalhando…'; this.desenhar();
            let out;
            try{ out=f? await f.run(u.input||{}, this) : {erro:'ferramenta desconhecida'}; }
            catch(e){ out={erro:String(e&&e.message||e)}; }
            resultados.push({type:'tool_result', tool_use_id:u.id, content:(Array.isArray(out)&&out[0]&&out[0].type)?out:JSON.stringify(out).slice(0,30000)});
          }
          this.conv.push({role:'user',content:resultados});
        }
      }catch(e){
        const m=String(e.message||e);
        this.hist.push({r:'a', t: m==='sem_chave' ? 'Ainda não estou ligada: falta cadastrar a chave da IA (ANTHROPIC_API_KEY) no Netlify. Assim que o Felipe colocar, eu já começo a trabalhar.' : 'Não consegui responder agora ('+m+'). Tenta de novo em instantes.'});
        // remove a pergunta sem resposta do contexto para não travar a conversa
        while(this.conv.length && this.conv[this.conv.length-1].role!=='user') this.conv.pop();
        if(this.conv.length) this.conv.pop();
      }
      this.conv=this.conv.map(m=> (m.role==='assistant' && Array.isArray(m.content)) ? {...m, content:m.content.filter(b=>b.type!=='thinking'&&b.type!=='redacted_thinking')} : m).filter(m=>!(Array.isArray(m.content)&&!m.content.length));
      this.ocupado=false; this.status=''; this.guardar(); this.desenhar();
      if(cfg.depois) cfg.depois();
    }
  };
  return ch;
}


/* ============================================================
   MÍDIAS DIGITAIS
   ============================================================ */
let midias=[], pedidos=[], midOuvindo=false, pastaAtual='materiais', thumbs={}, progresso=null;
function ordenar(){ midias.sort((a,b)=>(b.criadoEm||'').localeCompare(a.criadoEm||'')); }
function ouvirMidias(){
  if(midOuvindo) return; midOuvindo=true;
  D.on('md-index', v=>{ midias=Array.isArray(v)?v:[]; ordenar(); if(S.tab==='midias') atualizarMidias(); });
  D.on('md-pedidos', v=>{ pedidos=Array.isArray(v)?v:[]; if(S.tab==='midias') atualizarMidias(); });
}
async function mudarIndice(fn){ const l=(await D.get('md-index'))||[]; const n=fn(l); await D.set('md-index', n); midias=n; ordenar(); }
const addIndice=it=>mudarIndice(l=>l.filter(x=>x.id!==it.id).concat([it]));
const remIndice=it=>mudarIndice(l=>l.filter(x=>x.id!==it.id));
const trocarIndice=(a,n)=>mudarIndice(l=>l.map(x=>x.id===a.id?n:x));
async function addPedido(p){ const l=(await D.get('md-pedidos'))||[]; l.push(p); await D.set('md-pedidos', l.slice(-200)); }
async function thumbDe(id){ if(thumbs[id]!=null) return thumbs[id]; try{ thumbs[id]=(await D.get('mdt-'+id))||''; }catch(e){ thumbs[id]=''; } return thumbs[id]; }
async function dadosDe(it){ const p=await Promise.all(Array.from({length:it.partes||1},(_,i)=>D.get('mdd-'+it.id+'-'+i))); return p.map(x=>x||'').join(''); }
function lerArquivo(f){ return new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=rej; r.readAsDataURL(f); }); }
function carregarImg(src){ return new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=rej; i.src=src; }); }
function reduzir(img, max, q){
  const k=Math.min(1,max/Math.max(img.naturalWidth||img.width,img.naturalHeight||img.height));
  const c=document.createElement('canvas'); c.width=Math.round((img.naturalWidth||img.width)*k); c.height=Math.round((img.naturalHeight||img.height)*k);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height); return {url:c.toDataURL('image/jpeg',q),w:c.width,h:c.height};
}
function quadrado(img, lado){
  const c=document.createElement('canvas'); c.width=c.height=lado; const w=img.naturalWidth||img.width, h=img.naturalHeight||img.height, m=Math.min(w,h);
  c.getContext('2d').drawImage(img,(w-m)/2,(h-m)/2,m,m,0,0,lado,lado); return c.toDataURL('image/jpeg',.72);
}
function frameVideo(url){
  return new Promise(res=>{ const v=document.createElement('video'); v.muted=true; v.playsInline=true; v.preload='auto'; v.src=url;
    let feito=false; const fim=x=>{ if(!feito){ feito=true; res(x); } };
    v.onloadeddata=()=>{ try{ v.currentTime=Math.min(1,(v.duration||2)/3); }catch(e){ fim(null); } };
    v.onseeked=()=>{ try{ const c=document.createElement('canvas'); c.width=v.videoWidth; c.height=v.videoHeight; c.getContext('2d').drawImage(v,0,0); fim({img:c, dur:v.duration}); }catch(e){ fim(null); } };
    v.onerror=()=>fim(null); setTimeout(()=>fim(null),8000); });
}
async function guardarMidia({pasta, nome, dataUrl, tipo, w, h, thumb, legenda, origem}){
  const id=uid(); const PED_TAM=900000; const partes=Math.ceil(dataUrl.length/PED_TAM);
  for(let i=0;i<partes;i++){ await D.set('mdd-'+id+'-'+i, dataUrl.slice(i*PED_TAM,(i+1)*PED_TAM)); if(progresso) progresso((i+1)/partes); }
  await D.set('mdt-'+id, thumb); thumbs[id]=thumb;
  const it={id,pasta,nome:String(nome||'').slice(0,80),tipo,w:w||0,h:h||0,partes,tam:dataUrl.length,legenda:legenda||'',criadoEm:new Date().toISOString(),por:U().nome||'',origem:origem||''};
  await addIndice(it); return it;
}
async function legendarAuto(it, thumbUrl){
  // descreve a foto para a IA conseguir escolher depois ("Polo branco de frente, pátio")
  try{
    const r=await chamarIA({ system:'Descreva fotos para um banco de imagens de uma locadora de carros. Responda só a descrição, em português, até 18 palavras: o que aparece (modelo/cor do carro se der, pessoas, lugar, detalhe), sem inventar.', max_tokens:120,
      messages:[{role:'user',content:[{type:'image',source:{type:'base64',media_type:'image/jpeg',data:thumbUrl.split(',')[1]}},{type:'text',text:'Descreva.'}]}] });
    const t=(r.content||[]).filter(b=>b.type==='text').map(b=>b.text).join(' ').trim().slice(0,200);
    if(t){ const atual=midias.find(m=>m.id===it.id)||it; await trocarIndice(atual,{...atual,legenda:t}); }
  }catch(e){}
}
window.mdPasta=function(p){ pastaAtual=p; atualizarMidias(); };
window.mdEnviar=function(){ const i=document.getElementById('md-file'); if(i){ i.value=''; i.click(); } };
window.mdArquivos=async function(inp){
  const fs=Array.from(inp.files||[]); if(!fs.length) return;
  const pasta=pastaAtual; const barra=document.querySelector('.md-prog i');
  let feitos=0;
  for(const f of fs){
    try{
      const ehVideo=/^video\//.test(f.type);
      if(ehVideo){
        if(f.size>40*1024*1024){ avisoMd('O vídeo "'+f.name+'" passa de 40 MB. Mande uma versão menor.'); continue; }
        const url=await lerArquivo(f);
        const fr=await frameVideo(URL.createObjectURL(f));
        const th=fr?quadrado(fr.img,320):'';
        progresso=p=>{ if(barra) barra.style.width=Math.round(((feitos+p)/fs.length)*100)+'%'; };
        await guardarMidia({pasta, nome:f.name, dataUrl:url, tipo:'video', w:fr?fr.img.width:0, h:fr?fr.img.height:0, thumb:th});
      }else if(/^image\//.test(f.type) || /\.(heic|heif)$/i.test(f.name)){
        let img; try{ img=await carregarImg(URL.createObjectURL(f)); }catch(e){ avisoMd('Não consegui abrir "'+f.name+'". Se for HEIC, exporte como JPG.'); continue; }
        const g=reduzir(img,1920,.86), th=quadrado(img,320);
        progresso=p=>{ if(barra) barra.style.width=Math.round(((feitos+p)/fs.length)*100)+'%'; };
        const it=await guardarMidia({pasta, nome:f.name, dataUrl:g.url, tipo:'img', w:g.w, h:g.h, thumb:th});
        if(pasta==='materiais') legendarAuto(it, reduzir(img,512,.75).url);
      }
    }catch(e){ console.error(e); avisoMd('Falhou ao enviar "'+f.name+'".'); }
    feitos++; if(barra) barra.style.width=Math.round(feitos/fs.length*100)+'%';
  }
  progresso=null; setTimeout(()=>{ if(barra) barra.style.width='0'; },800);
  registrarAcao('Enviou mídias', fs.length+' arquivo(s) em '+pasta);
};
function avisoMd(t){ chatMid.hist.push({r:'s',t}); chatMid.desenhar(); }
window.mdAbrir=async function(id){
  const it=midias.find(m=>m.id===id); if(!it) return;
  const d=document.createElement('div'); d.className='md-vis'; document.body.appendChild(d); document.body.classList.add('ia-lock');
  d.innerHTML='<p class="lg">Carregando…</p>';
  const fechar=()=>{ d.remove(); document.body.classList.remove('ia-lock'); };
  d.onclick=e=>{ if(e.target===d) fechar(); };
  try{
    const url=await dadosDe(it); const blob=await (await fetch(url)).blob(); const bu=URL.createObjectURL(blob);
    const ext=it.tipo==='video'?((blob.type.split('/')[1]||'mp4').replace('quicktime','mov')):'jpg';
    d.innerHTML=(it.tipo==='video'?'<video src="'+bu+'" controls playsinline></video>':'<img src="'+bu+'" alt="">')+
      '<p class="lg">'+esc2(it.legenda||it.nome)+'<br><span style="opacity:.6;font-size:12px">'+esc2(PASTAS.find(p=>p[0]===it.pasta)[1])+' · '+esc2(it.por||'')+' · '+esc2(fmtD(it.criadoEm.slice(0,10)))+'</span></p>'+
      '<div class="acts"><a class="btn b-wine sm" href="'+bu+'" download="continental-'+esc2(it.pasta)+'-'+esc2(it.id)+'.'+ext+'">Baixar</a>'+
      (navigator.share?'<button class="btn b-line sm" style="background:#fff" id="md-share">Compartilhar</button>':'')+
      '<button class="btn b-bad sm" id="md-del">Apagar</button><button class="btn b-line sm" style="background:#fff" id="md-x">Fechar</button></div>';
    d.querySelector('#md-x').onclick=fechar;
    const sh=d.querySelector('#md-share'); if(sh) sh.onclick=async()=>{ try{ await navigator.share({files:[new File([blob],'continental.'+ext,{type:blob.type})]}); }catch(e){} };
    const del=d.querySelector('#md-del'); del.onclick=async()=>{
      if(del.dataset.ok!=='1'){ del.dataset.ok='1'; del.textContent='Toque de novo para apagar'; return; }
      await remIndice(it); for(let i=0;i<(it.partes||1);i++) D.del('mdd-'+it.id+'-'+i).catch(()=>{}); D.del('mdt-'+it.id).catch(()=>{});
      registrarAcao('Apagou mídia', it.nome||it.id); fechar();
    };
  }catch(e){ d.innerHTML='<p class="lg">Não consegui abrir este arquivo.</p><div class="acts"><button class="btn b-line sm" style="background:#fff">Fechar</button></div>'; d.querySelector('button').onclick=fechar; }
};


/* ---------- artes automáticas (story 1080x1920, feed 1080x1350) — identidade Continental Estética ---------- */
function quebrar(ctx, txt, larg){ const ps=String(txt||'').split(/\s+/); const ls=[]; let l=''; ps.forEach(p=>{ const t=l?l+' '+p:p; if(ctx.measureText(t).width>larg && l){ ls.push(l); l=p; } else l=t; }); if(l) ls.push(l); return ls; }
function rr(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
async function desenharArte({formato, foto, titulo, subtitulo, chamada, estilo, etiqueta}){
  try{ await Promise.all([document.fonts.load('600 80px Lora'),document.fonts.load('500 40px Poppins')]); }catch(e){}
  const W=1080, H=formato==='story'?1920:1350;
  const c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  const VINHO='#7A2440', ESC='#2A1118', ROSA='#F6E2E6', OURO='#E7C9A9';
  const claro=estilo==='claro';
  x.fillStyle=claro?'#FBF3F5':ESC; x.fillRect(0,0,W,H);
  const fh=formato==='story'?Math.round(H*.52):Math.round(H*.5);
  const iw=foto.naturalWidth||foto.width, ih=foto.naturalHeight||foto.height, k=Math.max(W/iw,fh/ih);
  x.save(); if(claro){ rr(x,40,40,W-80,fh-40,44); x.clip(); }
  x.drawImage(foto,(W-iw*k)/2,(fh-ih*k)/2,iw*k,ih*k); x.restore();
  if(!claro){ const g=x.createLinearGradient(0,fh*.45,0,fh+4); g.addColorStop(0,'rgba(42,17,24,0)'); g.addColorStop(1,ESC); x.fillStyle=g; x.fillRect(0,0,W,fh+4); }
  const ty=claro?72:64;
  x.fillStyle=claro?VINHO:'rgba(42,17,24,.72)'; rr(x,64,ty,500,74,37); x.fill();
  x.textBaseline='middle'; x.fillStyle='#fff'; x.font='600 30px Lora,serif'; x.fillText('Continental',96,ty+38); x.fillStyle=claro?ROSA:OURO; x.font='italic 600 30px Lora,serif'; x.fillText('Estética',290,ty+38);
  let y=fh+(formato==='story'?70:46);
  if(etiqueta){ x.font='500 28px Poppins,sans-serif'; const t=etiqueta.toUpperCase(); const tw=x.measureText(t).width+56; x.fillStyle=claro?ROSA:VINHO; rr(x,72,y-34,tw,64,32); x.fill(); x.fillStyle=claro?VINHO:'#fff'; x.fillText(t,100,y-2); y+=78; }
  x.textBaseline='alphabetic'; x.fillStyle=claro?'#3A1E28':'#fff'; const ft=formato==='story'?94:80; x.font='600 '+ft+'px Lora,serif';
  quebrar(x,titulo,W-150).slice(0,formato==='story'?3:2).forEach(l=>{ y+=ft*1.05; x.fillText(l,72,y); });
  if(subtitulo){ x.fillStyle=claro?'#6E4F58':'#E9CFD6'; x.font='400 '+(formato==='story'?42:36)+'px Poppins,sans-serif'; y+=22; quebrar(x,subtitulo,W-150).slice(0,2).forEach(l=>{ y+=(formato==='story'?58:50); x.fillText(l,72,y); }); }
  const by=H-(formato==='story'?300:200);
  const gb=x.createLinearGradient(0,by,0,by+110); gb.addColorStop(0,'#86304D'); gb.addColorStop(1,'#6E1F39');
  x.fillStyle=gb; rr(x,72,by,W-144,110,55); x.fill(); x.fillStyle='#fff'; x.font='500 38px Poppins,sans-serif'; x.textAlign='center'; x.textBaseline='middle';
  x.fillText((chamada||'Fale com a gente no WhatsApp').slice(0,36),W/2,by+56);
  x.fillStyle=claro?'#6E4F58':'#C9A7B1'; x.font='500 32px Poppins,sans-serif'; x.fillText('WhatsApp '+WHATS,W/2,by+165); x.font='400 24px Poppins,sans-serif'; x.fillText(SITE,W/2,by+210);
  x.textAlign='left';
  return c;
}

/* ============================================================
   SECRETÁRIA IA — reservas da Hakon 4D, clínicas, relatórios
   ============================================================ */
const STS=['pendente','confirmada','entregue','concluida','cancelada'];
const okData=s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s||''));
const techNome=id=>{ const t=techById(id); return t?(t.nome+(t.serie?' · nº '+t.serie:'')):'(sem tecnologia)'; };
function rRes(b){ return {id:b.id, clinica:b.clinica||'', responsavel:b.responsavel||'', telefone:b.telefone||'', cidade:b.cidade||'', endereco:(b.endereco||'').slice(0,120), tecnologia:techNome(b.techId), tech_id:b.techId||'', inicio:b.inicio, fim:b.fim, dias:dias(b.inicio,b.fim), entrega:b.periodoEntrega||'', status:b.status, status_txt:STATUS_TXT[b.status]||b.status, valor:parseFloat(b.valor)||0, obs:(b.obs||'').slice(0,200)}; }
function estadoTech(t, d){ if((t.revisoes||[]).some(r=>d>=r.inicio && d<=(r.fim||'9999-12-31'))) return 'revisão técnica'; const b=S.bookings.find(b=>b.techId===t.id && ATIVAS.includes(b.status) && d>=b.inicio && d<=b.fim); return b? (b.status==='entregue'?'em locação':'reservada')+' ('+(b.clinica||'')+')' : 'livre'; }
const FERR_IA=[
  { name:'resumo_hoje', rotulo:'Olhando o dia…', description:'Panorama: entregas e devoluções de hoje e amanhã, equipamentos em locação, solicitações pendentes e equipamentos em revisão.', input_schema:{type:'object',properties:{}},
    run(){ const h=hoje(), d=new Date(h+'T12:00'); d.setDate(d.getDate()+1); const am=d.toISOString().slice(0,10);
      const at=S.bookings.filter(b=>b.status!=='cancelada');
      return { hoje:h, amanha:am,
        entregas:at.filter(b=>['pendente','confirmada'].includes(b.status)&&(b.inicio===h||b.inicio===am)).map(rRes),
        devolucoes:at.filter(b=>['confirmada','entregue'].includes(b.status)&&(b.fim===h||b.fim===am)).map(rRes),
        em_locacao:at.filter(b=>b.status==='entregue').map(rRes),
        pendentes:S.bookings.filter(b=>b.status==='pendente').map(rRes),
        tecnologias:S.techs.map(t=>({id:t.id,nome:techNome(t.id),hoje:estadoTech(t,h)})) }; }},
  { name:'listar_tecnologias', rotulo:'Vendo os equipamentos…', description:'Lista os equipamentos (tecnologias) com id, nome, categoria, número de série, diária e situação hoje.', input_schema:{type:'object',properties:{}},
    run(){ const h=hoje(); return S.techs.map(t=>({id:t.id,nome:t.nome,categoria:t.modelo||'',serie:t.serie||'',diaria:parseFloat(t.diaria)||0,hoje:estadoTech(t,h)})); }},
  { name:'tecnologias_livres', rotulo:'Vendo a agenda…', description:'Quais equipamentos estão livres entre duas datas (considera reservas ativas e revisões técnicas) e o valor pela diária.', input_schema:{type:'object',properties:{inicio:{type:'string',description:'YYYY-MM-DD'},fim:{type:'string',description:'YYYY-MM-DD'}},required:['inicio','fim']},
    run(i){ if(!okData(i.inicio)||!okData(i.fim)) return {erro:'Datas no formato YYYY-MM-DD'}; if(i.fim<i.inicio) return {erro:'O fim precisa ser igual ou depois do início'};
      const n=dias(i.inicio,i.fim); const l=S.techs.filter(t=>techLivre(t.id,i.inicio,i.fim));
      return { dias:n, livres:l.map(t=>({id:t.id,nome:techNome(t.id),diaria:parseFloat(t.diaria)||0,valor:Math.round((parseFloat(t.diaria)||0)*n*100)/100})), ocupados:S.techs.filter(t=>!l.includes(t)).map(t=>({nome:techNome(t.id),situacao:estadoTech(t,i.inicio)})) }; }},
  { name:'buscar_reservas', rotulo:'Buscando reservas…', description:'Busca reservas por status, período (sobreposição de/ate) e texto (clínica, responsável, telefone, cidade). Mais recentes primeiro.', input_schema:{type:'object',properties:{status:{type:'string',enum:STS},de:{type:'string'},ate:{type:'string'},texto:{type:'string'},limite:{type:'number'}}},
    run(i){ let l=S.bookings.slice(); if(i.status) l=l.filter(b=>b.status===i.status); if(i.de) l=l.filter(b=>(b.fim||'')>=i.de); if(i.ate) l=l.filter(b=>(b.inicio||'')<=i.ate);
      if(i.texto){ const t=i.texto.toLowerCase(), d=dig(i.texto); l=l.filter(b=>[b.clinica,b.responsavel,b.cidade,b.endereco].join(' ').toLowerCase().includes(t) || (d.length>=4 && dig(b.telefone).includes(d))); }
      l.sort((a,b)=>(b.inicio||'').localeCompare(a.inicio||'')); return {total:l.length, reservas:l.slice(0,Math.min(i.limite||40,100)).map(rRes)}; }},
  { name:'buscar_clinicas', rotulo:'Procurando a clínica…', description:'Procura clínicas cadastradas por nome, responsável, telefone ou cidade, com o número de locações.', input_schema:{type:'object',properties:{texto:{type:'string'}},required:['texto']},
    run(i){ const t=String(i.texto||'').toLowerCase(), d=dig(i.texto); return S.clients.filter(c=>[c.clinica,c.responsavel,c.cidade].join(' ').toLowerCase().includes(t)||(d.length>=4&&dig(c.telefone).includes(d))).slice(0,15).map(c=>({id:c.id,clinica:c.clinica,responsavel:c.responsavel||'',telefone:c.telefone||'',cidade:c.cidade||'',endereco:c.endereco||'',documento:c.documento||'',locacoes:S.bookings.filter(b=>b.clientId===c.id&&b.status!=='cancelada').length})); }},
  { name:'criar_reserva', rotulo:'Agendando…', description:'Cria uma reserva de equipamento para uma clínica. Confere se está livre. status "confirmada" quando a equipe pede para agendar; "pendente" se ainda depende da clínica. Valor padrão = diária × dias.', input_schema:{type:'object',properties:{tech_id:{type:'string'},clinica:{type:'string'},responsavel:{type:'string'},telefone:{type:'string'},cidade:{type:'string',enum:CIDADES},endereco:{type:'string'},inicio:{type:'string',description:'YYYY-MM-DD'},fim:{type:'string',description:'YYYY-MM-DD'},periodo_entrega:{type:'string',enum:['Manhã','Tarde','A combinar']},valor:{type:'number'},obs:{type:'string'},status:{type:'string',enum:['confirmada','pendente']}},required:['tech_id','clinica','telefone','inicio','fim']},
    async run(i){
      const t=techById(i.tech_id); if(!t) return {erro:'Equipamento não encontrado; use listar_tecnologias.'};
      if(!okData(i.inicio)||!okData(i.fim)||i.fim<i.inicio) return {erro:'Datas inválidas (YYYY-MM-DD)'};
      if(!techLivre(t.id,i.inicio,i.fim)) return {erro:'Esse equipamento não está livre no período. Use tecnologias_livres.'};
      let c=S.clients.find(x=>(x.clinica||'').toLowerCase()===String(i.clinica).toLowerCase() || (dig(i.telefone).length>=8 && dig(x.telefone)===dig(i.telefone)));
      c=Object.assign(c?{...c}:{id:uid(),criadoEm:new Date().toISOString(),documento:''},{clinica:i.clinica,responsavel:i.responsavel||(c&&c.responsavel)||'',telefone:i.telefone,cidade:i.cidade||(c&&c.cidade)||'',endereco:i.endereco||(c&&c.endereco)||''});
      if(!(await salvar('clientes',c))) return {erro:'Não consegui salvar a clínica'};
      const n=dias(i.inicio,i.fim);
      const b={id:uid(),clinica:c.clinica,responsavel:c.responsavel,telefone:c.telefone,documento:c.documento||'',cidade:c.cidade,endereco:c.endereco,techId:t.id,inicio:i.inicio,fim:i.fim,periodoEntrega:i.periodo_entrega||'A combinar',valor:i.valor!=null?i.valor:Math.round((parseFloat(t.diaria)||0)*n*100)/100,obs:i.obs||'',clientId:c.id,status:i.status==='pendente'?'pendente':'confirmada',origem:'secretaria-ia',criadoEm:new Date().toISOString(),criadoPor:'Secretária IA · '+U().nome};
      if(b.status==='confirmada') b.confirmadaEm=b.criadoEm;
      if(!(await salvar('reservas',b))) return {erro:'Não consegui salvar a reserva'};
      agendarRender(); return {ok:true, reserva:rRes(b)}; }},
  { name:'confirmar_reserva', rotulo:'Confirmando…', description:'Confirma uma solicitação pendente (precisa ter equipamento livre no período).', input_schema:{type:'object',properties:{reserva_id:{type:'string'}},required:['reserva_id']},
    async run(i){ const o=S.bookings.find(x=>x.id===i.reserva_id); if(!o) return {erro:'Reserva não encontrada'}; if(o.status!=='pendente') return {erro:'Ela está '+(STATUS_TXT[o.status]||o.status)};
      if(!o.techId||!techLivre(o.techId,o.inicio,o.fim,o.id)) return {erro:'Sem equipamento livre definido para o período; use alterar_reserva para escolher um.'};
      const t=techById(o.techId); const b={...o,status:'confirmada',confirmadaEm:new Date().toISOString()}; if((b.valor===''||b.valor==null)&&t&&t.diaria) b.valor=Math.round(t.diaria*dias(b.inicio,b.fim)*100)/100;
      if(!(await salvar('reservas',b))) return {erro:'Não consegui salvar'}; agendarRender(); return {ok:true,reserva:rRes(b)}; }},
  { name:'cancelar_reserva', rotulo:'Aguardando sua confirmação…', description:'Cancela uma reserva pendente ou confirmada. Pede confirmação na tela.', input_schema:{type:'object',properties:{reserva_id:{type:'string'},motivo:{type:'string'}},required:['reserva_id']},
    async run(i,ch){ const o=S.bookings.find(x=>x.id===i.reserva_id); if(!o) return {erro:'Reserva não encontrada'}; if(!['pendente','confirmada'].includes(o.status)) return {erro:'Só dá para cancelar pendente ou confirmada (está '+(STATUS_TXT[o.status]||o.status)+')'};
      if(!(await iaPedirConf(ch,'Cancelar a reserva de **'+o.clinica+'** ('+techNome(o.techId)+', '+fmtD(o.inicio)+' a '+fmtD(o.fim)+')?'))) return {cancelado_pelo_usuario:true};
      const b={...o,status:'cancelada',canceladaEm:new Date().toISOString()}; if(i.motivo) b.obs=((o.obs||'')+'\nCancelada: '+i.motivo).trim();
      if(!(await salvar('reservas',b))) return {erro:'Não consegui salvar'}; agendarRender(); return {ok:true}; }},
  { name:'alterar_reserva', rotulo:'Aguardando sua confirmação…', description:'Altera datas, equipamento, período de entrega, valor ou observação de uma reserva ativa. Pede confirmação na tela.', input_schema:{type:'object',properties:{reserva_id:{type:'string'},inicio:{type:'string'},fim:{type:'string'},tech_id:{type:'string'},periodo_entrega:{type:'string',enum:['Manhã','Tarde','A combinar']},valor:{type:'number'},obs:{type:'string'}},required:['reserva_id']},
    async run(i,ch){ const o=S.bookings.find(x=>x.id===i.reserva_id); if(!o) return {erro:'Reserva não encontrada'}; if(!ATIVAS.includes(o.status)) return {erro:'Reserva não está ativa'};
      const b={...o}; if(i.inicio) b.inicio=i.inicio; if(i.fim) b.fim=i.fim; if(i.tech_id) b.techId=i.tech_id; if(i.periodo_entrega) b.periodoEntrega=i.periodo_entrega; if(i.obs!=null) b.obs=i.obs;
      if(!okData(b.inicio)||!okData(b.fim)||b.fim<b.inicio) return {erro:'Datas inválidas'}; if(!techById(b.techId)) return {erro:'Equipamento não encontrado'};
      if(!techLivre(b.techId,b.inicio,b.fim,b.id)) return {erro:'Equipamento não está livre nesse período'};
      if(i.valor!=null) b.valor=i.valor; else if(i.inicio||i.fim||i.tech_id){ const t=techById(b.techId); if(t&&t.diaria) b.valor=Math.round(t.diaria*dias(b.inicio,b.fim)*100)/100; }
      if(!(await iaPedirConf(ch,'Alterar a reserva de **'+o.clinica+'** para '+techNome(b.techId)+', '+fmtD(b.inicio)+' a '+fmtD(b.fim)+(b.valor!==o.valor?' (valor: '+fmtM(o.valor)+' → '+fmtM(b.valor)+')':'')+'?'))) return {cancelado_pelo_usuario:true};
      if(!(await salvar('reservas',b))) return {erro:'Não consegui salvar'}; agendarRender(); return {ok:true,reserva:rRes(b)}; }},
  { name:'relatorio', rotulo:'Montando o relatório…', description:'Números de um período (pela data de início): locações, faturamento, ticket médio, dias locados e ocupação por equipamento, por cidade e clínicas que mais alugaram.', input_schema:{type:'object',properties:{de:{type:'string'},ate:{type:'string'}},required:['de','ate']},
    run(i){ const de=i.de, ate=i.ate; if(!okData(de)||!okData(ate)||ate<de) return {erro:'Período inválido'}; const nPer=dias(de,ate);
      const OK=['confirmada','entregue','concluida']; const noP=S.bookings.filter(b=>(b.inicio||'')>=de&&(b.inicio||'')<=ate); const v=noP.filter(b=>OK.includes(b.status));
      const fat=v.reduce((s,b)=>s+(parseFloat(b.valor)||0),0);
      const porTech=S.techs.map(t=>{ const ds=new Set(); S.bookings.filter(b=>b.techId===t.id&&OK.includes(b.status)).forEach(b=>{ for(let d=new Date(b.inicio+'T12:00');;d.setDate(d.getDate()+1)){ const s=d.toISOString().slice(0,10); if(s>b.fim) break; if(s>=de&&s<=ate) ds.add(s); } }); return {equipamento:techNome(t.id),dias_locado:ds.size,ocupacao_pct:Math.round(ds.size/nPer*100),receita:Math.round(v.filter(b=>b.techId===t.id).reduce((s,b)=>s+(parseFloat(b.valor)||0),0)*100)/100}; });
      const cid={}; v.forEach(b=>{ const k=b.cidade||'—'; cid[k]=(cid[k]||0)+1; });
      const cli={}; v.forEach(b=>{ const k=b.clinica||'—'; cli[k]=(cli[k]||0)+(parseFloat(b.valor)||0); });
      return { periodo:{de,ate,dias:nPer}, locacoes:v.length, pendentes:noP.filter(b=>b.status==='pendente').length, canceladas:noP.filter(b=>b.status==='cancelada').length, faturamento:Math.round(fat*100)/100, ticket_medio:v.length?Math.round(fat/v.length*100)/100:0, por_equipamento:porTech, por_cidade:cid, top_clinicas:Object.entries(cli).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([c,r])=>({clinica:c,receita:Math.round(r*100)/100})) }; }},
  { name:'mensagem_whatsapp', rotulo:'Preparando mensagem…', description:'Prepara uma mensagem de WhatsApp para a clínica e mostra um botão para a equipe enviar. Não envia sozinho.', input_schema:{type:'object',properties:{telefone:{type:'string'},texto:{type:'string'}},required:['telefone','texto']},
    run(i,ch){ ch.hist.push({r:'a',t:i.texto,link:waLink(i.telefone,i.texto),linkTxt:'Enviar no WhatsApp'}); ch.desenhar(); return {ok:true}; }},
  { name:'salvar_memoria', rotulo:'Anotando…', description:'Guarda uma regra, preferência ou fato da empresa para lembrar sempre (ex.: "entrega só de manhã em Mauá"). Use quando a equipe ensinar algo ou corrigir você.', input_schema:{type:'object',properties:{texto:{type:'string'}},required:['texto']},
    async run(i){ await carregarMemoria(); const t=String(i.texto||'').trim().slice(0,300); if(!t) return {erro:'vazio'}; memoria.push({id:uid(),t,por:U().nome,em:new Date().toISOString()}); await salvarMemoria(); return {ok:true}; }},
  { name:'esquecer_memoria', rotulo:'Atualizando anotações…', description:'Apaga uma anotação errada pelo id.', input_schema:{type:'object',properties:{id:{type:'string'}},required:['id']},
    async run(i){ await carregarMemoria(); const n=memoria.length; memoria=memoria.filter(m=>m.id!==i.id); await salvarMemoria(); return {ok:memoria.length<n}; }},
];
function sistemaIA(){
  const mem=(memoria||[]).map(m=>'- ['+m.id+'] '+m.t).join('\n')||'(nenhuma ainda)';
  return `Você é a Secretária da ${NOME} (Continental Locadora de Equipamentos Estéticos), que aluga a máquina de depilação a laser Hakon 4D para clínicas e esteticistas do ABC paulista. Trabalha dentro do painel, falando com ${U().nome||'a equipe'}.
Agora: ${agoraSP()}. WhatsApp da empresa: ${WHATS}. Site: ${SITE}.
Equipamentos: ${S.techs.length}. Reservas no sistema: ${S.bookings.length}. Status: pendente (aguardando confirmação), confirmada, entregue (em locação), concluida (finalizada), cancelada.

Como trabalhar:
- Português do Brasil, curto e direto, como uma secretária experiente.
- Use SEMPRE as ferramentas. Nunca invente clínica, valor, data ou reserva.
- Datas no formato YYYY-MM-DD (a locação é por dia). "Amanhã", "sábado" etc. contam a partir de hoje.
- Para agendar: veja tecnologias_livres, confira a clínica com buscar_clinicas e crie a reserva. Se faltar nome da clínica ou WhatsApp, pergunte antes. Cidade deve ser uma de: ${CIDADES.join(', ')}.
- Registrar entrega e devolução (fotos, contador de disparos, assinatura) é feito pela equipe na aba Reservas; você só avisa.
- Cancelar e alterar pedem confirmação na tela; é normal, só chame a ferramenta.
- Relatórios: use relatorio e responda em tópicos curtos com o que chama atenção.
- Valores em R$ no formato brasileiro.
- Você aprende: quando a equipe ensinar uma regra ou corrigir algo, guarde com salvar_memoria e siga sempre.
- Não mostre ids nem nomes de ferramentas.

Anotações aprendidas:
${mem}`;
}
const chatIA=novoChat({ id:'adm', ferramentas:FERR_IA, sistema:sistemaIA,
  boasVindas:()=> 'Oi'+(nome1()?', '+nome1():'')+'! Sou a Secretária da Continental Estética. Vejo a agenda da Hakon 4D, agendo, confirmo ou cancelo locações, procuro clínicas, preparo mensagem de WhatsApp e monto relatórios. O que você precisa?' });
const SUG_IA=['Como está a agenda hoje?','A Hakon está livre no próximo fim de semana?','Solicitações pendentes','Relatório deste mês','Quais clínicas mais alugaram?'];
function htmlIA(){
  const mem=memoria||[];
  return `<div class="ia-wrap two">
    <div class="ia-card">
      <div class="ia-head"><div class="av">${icone('ia',22)}</div><div><b>Secretária IA</b><small>Agenda, clínicas e relatórios</small></div><span class="on"><i></i>online</span><button type="button" class="ia-voz${vozLigada()?' on':''}" onclick="iaVoz()" aria-label="Responder em voz" title="Responder em voz">${icone('voz',18)}</button></div>
      ${semChave?'<div class="ia-aviso">Falta ligar a IA: cadastre a chave <b>ANTHROPIC_API_KEY</b> no Netlify (Project configuration → Environment variables).</div>':''}
      <div class="ia-chat" id="ia-chat-adm"></div>
      <div class="ia-sug">${SUG_IA.map(s=>`<button onclick="iaPerg('adm',this.textContent)">${esc2(s)}</button>`).join('')}</div>
      <form class="ia-form" onsubmit="event.preventDefault();iaEnviar('adm')"><textarea id="ia-in-adm" rows="1" placeholder="Escreva ou fale…" oninput="iaDraft('adm',this)" onkeydown="iaKey(event,'adm')">${esc2(rascunho.adm||'')}</textarea><button type="button" class="ia-mic" id="ia-mic-adm" onclick="iaMic('adm')" aria-label="Falar">${icone('mic',20)}</button><button id="ia-send-adm" type="submit" aria-label="Enviar">${icone('send',20)}</button></form>
    </div>
    <div class="ia-card ia-mem">
      <h3>O que eu já aprendi</h3>
      <p class="muted" style="margin:0 0 8px">Ensine regras e preferências no chat (ex.: "entrega em Mauá só de manhã"). Eu anoto e sigo sempre.</p>
      ${mem.length?'<ul>'+mem.slice().reverse().map(m=>`<li><span>${esc2(m.t)}</span><button onclick="iaEsquecer('${esc2(m.id)}')">apagar</button></li>`).join('')+'</ul>':'<p class="muted" style="margin:0">Nada anotado ainda.</p>'}
      <p class="muted" style="margin:12px 0 0;font-size:12px">Para cancelar ou alterar reservas eu sempre peço confirmação.</p>
    </div>
  </div>`;
}
const FERR_MID=[
  { name:'listar_materiais', rotulo:'Olhando os materiais…', description:'Lista as fotos e vídeos da pasta Materiais (e opcionalmente das outras), com id, descrição automática, nome do arquivo, tamanho e data. Use para escolher a melhor foto para a arte.', input_schema:{type:'object',properties:{texto:{type:'string',description:'filtra pela descrição/nome'},pasta:{type:'string',enum:['materiais','stories','feed','videos']}}},
    run(i){ let l=midias.filter(m=>m.pasta===(i.pasta||'materiais')); if(i.texto){ const t=i.texto.toLowerCase(); const f=l.filter(m=>((m.legenda||'')+' '+(m.nome||'')).toLowerCase().includes(t)); if(f.length) l=f; } return {total:l.length, itens:l.slice(0,60).map(m=>({id:m.id,tipo:m.tipo,descricao:m.legenda||'(sem descrição)',arquivo:m.nome,formato:m.w&&m.h?(m.w>m.h?'horizontal':m.w<m.h?'vertical':'quadrada'):'',data:(m.criadoEm||'').slice(0,10)}))}; }},
  { name:'ver_foto', rotulo:'Conferindo a foto…', description:'Mostra para você (IA) a miniatura de uma foto dos materiais, para conferir se combina com o pedido antes de usar.', input_schema:{type:'object',properties:{id:{type:'string'}},required:['id']},
    async run(i){ const m=midias.find(x=>x.id===i.id); if(!m) return {erro:'não encontrada'}; const t=await thumbDe(m.id); if(!t) return {erro:'sem miniatura'}; return [{type:'image',source:{type:'base64',media_type:'image/jpeg',data:t.split(',')[1]}},{type:'text',text:'Miniatura de '+(m.legenda||m.nome)}]; }},
  { name:'listar_tecnologias', rotulo:'Vendo os equipamentos…', description:'Lista os equipamentos para locação (nome, categoria, diária) para usar como informação nas artes. Só use valores se o usuário pedir para colocar preço.', input_schema:{type:'object',properties:{}},
    run(){ return S.techs.map(t=>({nome:t.nome,categoria:t.modelo||'',diaria:parseFloat(t.diaria)||0})); }},
  { name:'criar_arte', rotulo:'Criando a arte…', description:'Cria uma arte pronta com a identidade da Continental Locação (azul/marinho, logo, WhatsApp e site) usando uma foto dos materiais, e salva na pasta Stories (formato story 1080x1920) ou Feed (1080x1350). Textos curtos: título até ~6 palavras, subtítulo até ~14.', input_schema:{type:'object',properties:{formato:{type:'string',enum:['story','feed']},material_id:{type:'string'},titulo:{type:'string'},subtitulo:{type:'string'},chamada:{type:'string',description:'texto do botão, ex.: "Reserve pelo WhatsApp"'},etiqueta:{type:'string',description:'selo curto opcional, ex.: "Oferta", "Novo na frota"'},estilo:{type:'string',enum:['escuro','claro']}},required:['formato','material_id','titulo']},
    async run(i, ch){
      const m=midias.find(x=>x.id===i.material_id && x.tipo==='img'); if(!m) return {erro:'Foto não encontrada nos materiais'};
      const foto=await carregarImg(await dadosDe(m));
      const cv=await desenharArte({formato:i.formato, foto, titulo:i.titulo, subtitulo:i.subtitulo, chamada:i.chamada, etiqueta:i.etiqueta, estilo:i.estilo});
      const url=cv.toDataURL('image/jpeg',.9);
      const th=quadrado(cv,320);
      const it=await guardarMidia({pasta:i.formato==='story'?'stories':'feed', nome:(i.titulo||'arte').slice(0,60), dataUrl:url, tipo:'img', w:cv.width, h:cv.height, thumb:th, legenda:i.titulo+(i.subtitulo?' — '+i.subtitulo:''), origem:'IA'});
      const prev=reduzir(cv,420,.8).url;
      ch.hist.push({r:'a',t:'Pronto: '+(i.formato==='story'?'story':'post do feed')+' salvo na pasta '+(i.formato==='story'?'Stories':'Feed')+'.',img:prev,midia:it.id}); ch.desenhar();
      
      return {ok:true, id:it.id, pasta:it.pasta};
    }},
  { name:'pedir_video', rotulo:'Registrando o pedido…', description:'Registra um pedido de vídeo (ou de arte especial que você não consegue montar) para a Spotlab produzir, com os materiais escolhidos. Fica na lista de pedidos.', input_schema:{type:'object',properties:{descricao:{type:'string'},materiais_ids:{type:'array',items:{type:'string'}},prazo:{type:'string'}},required:['descricao']},
    async run(i){ const p={id:uid(),tipo:'video',descricao:String(i.descricao).slice(0,600),materiais:(i.materiais_ids||[]).slice(0,20),prazo:i.prazo||'',status:'aberto',por:U().nome||'',em:new Date().toISOString()}; await addPedido(p);  return {ok:true, pedido:p.id, aviso:'A Spotlab produz e coloca na pasta Vídeos.'}; }},
];

function sistemaMid(){
  const mem=(memoria||[]).map(m=>'- '+m.t).join('\n')||'(nenhuma)';
  return `Você é a assistente de mídias digitais da ${NOME}, que aluga a máquina de depilação a laser Hakon 4D para clínicas e esteticistas do ABC (WhatsApp ${WHATS}; site ${SITE}). Agora: ${agoraSP()}.
O público das artes são donas de clínica e esteticistas (B2B): fale de faturar mais, atender mais clientes, tecnologia de 4 comprimentos de onda, sem precisar comprar a máquina. Tom elegante.
Pastas: Stories, Feed, Vídeos e Materiais. A equipe sobe fotos e vídeos em Materiais; você cria as artes a partir deles.
Quando pedirem story ou post: 1) listar_materiais e escolha a foto que mais combina (ver_foto para conferir); 2) criar_arte com textos curtos e verdadeiros (sem inventar preço, desconto ou promoção não pedida; preço só se pedirem, via listar_tecnologias); 3) responda em uma ou duas frases.
Vídeo: registre com pedir_video e avise que a Spotlab produz e coloca na pasta Vídeos.
Português do Brasil. Não mostre ids.
Anotações da empresa:
${mem}`;
}
const chatMid=novoChat({ id:'mid', ferramentas:FERR_MID, sistema:sistemaMid,
  boasVindas:()=>'Me diga o que você quer postar e eu monto com as fotos da pasta Materiais. Ex.: "story: Hakon 4D disponível para dezembro" ou "post de feed para atrair clínicas de Santo André".' });
const SUG_MID=['Story: agenda aberta para dezembro','Post: por que alugar em vez de comprar','Story com a foto da Hakon','Quero um vídeo de 15s da máquina'];
function htmlMidias(){
  return `<div class="ia-wrap two">
    <div class="ia-card">
      <div class="md-tabs" id="md-tabs"></div>
      <div class="md-bar"><span class="muted" id="md-info"></span><button class="btn b-wine sm" onclick="mdEnviar()">${icone('upload',16)} Enviar fotos/vídeos</button><input type="file" id="md-file" accept="image/*,video/*" multiple hidden onchange="mdArquivos(this)"></div>
      <div class="md-prog"><i></i></div>
      <div class="md-grid" id="md-grid"></div>
      <div class="md-ped" id="md-ped"></div>
    </div>
    <div class="ia-card">
      <div class="ia-head"><div class="av">${icone('midias',22)}</div><div><b>Pedir mídia</b><small>Story, post ou vídeo com as fotos dos Materiais</small></div><span class="on"><i></i>online</span><button type="button" class="ia-voz${vozLigada()?' on':''}" onclick="iaVoz()" aria-label="Responder em voz" title="Responder em voz">${icone('voz',18)}</button></div>
      ${semChave?'<div class="ia-aviso">Falta ligar a IA: cadastre a chave <b>ANTHROPIC_API_KEY</b> no Netlify.</div>':''}
      <div class="ia-chat" id="ia-chat-mid" style="height:min(52vh,480px)"></div>
      <div class="ia-sug">${SUG_MID.map(s=>`<button onclick="iaPerg('mid',this.textContent)">${esc2(s)}</button>`).join('')}</div>
      <form class="ia-form" onsubmit="event.preventDefault();iaEnviar('mid')"><textarea id="ia-in-mid" rows="1" placeholder="Peça um story ou post…" oninput="iaDraft('mid',this)" onkeydown="iaKey(event,'mid')">${esc2(rascunho.mid||'')}</textarea><button type="button" class="ia-mic" id="ia-mic-mid" onclick="iaMic('mid')" aria-label="Falar">${icone('mic',20)}</button><button id="ia-send-mid" type="submit" aria-label="Enviar">${icone('send',20)}</button></form>
    </div>
  </div>`;
}
let tokenGrade=0;
function atualizarMidias(){
  const tabs=document.getElementById('md-tabs'); if(!tabs) return;
  tabs.innerHTML=PASTAS.map(([id,n])=>`<button class="${pastaAtual===id?'on':''}" onclick="mdPasta('${id}')">${n}<em>${midias.filter(m=>m.pasta===id).length}</em></button>`).join('');
  const lista=midias.filter(m=>m.pasta===pastaAtual);
  const info=document.getElementById('md-info');
  if(info) info.textContent= pastaAtual==='materiais' ? 'Fotos e vídeos da equipe para usar nas artes' : pastaAtual==='videos' ? 'Vídeos prontos' : 'Prontos para postar';
  const g=document.getElementById('md-grid');
  g.innerHTML= lista.length ? lista.map(m=>`<button class="md-it" onclick="mdAbrir('${m.id}')" title="${esc2(m.legenda||m.nome)}"><img data-t="${m.id}" alt="" src="${thumbs[m.id]||'data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA='}">${m.tipo==='video'?'<span class="vt">vídeo</span>':''}</button>`).join('')
    : `<div class="md-vazio" style="grid-column:1/-1">${pastaAtual==='materiais'?'Nenhum material ainda. Toque em <b>Enviar fotos/vídeos</b> e suba fotos da Hakon 4D, das clínicas, de resultados e da equipe.':'Vazio por enquanto. Peça uma mídia no chat ao lado.'}</div>`;
  const tk=++tokenGrade;
  lista.filter(m=>!thumbs[m.id]).slice(0,60).forEach(m=>thumbDe(m.id).then(t=>{ if(tk!==tokenGrade) return; const im=g.querySelector('img[data-t="'+m.id+'"]'); if(im&&t) im.src=t; }));
  const pe=document.getElementById('md-ped');
  const ab=pedidos.slice().sort((a,b)=>(b.em||'').localeCompare(a.em||'')).slice(0,8);
  pe.innerHTML= ab.length ? '<h3 style="font-size:14px;margin:8px 0 4px">Pedidos para a Spotlab</h3><ul>'+ab.map(p=>`<li><span>${esc2(p.descricao)}<br><span class="muted" style="font-size:12px">${esc2(p.por||'')} · ${esc2((p.em||'').slice(0,10).split('-').reverse().join('/'))}</span></span><span class="md-st ${p.status==='feito'?'ok':''}">${p.status==='feito'?'Pronto':'Em produção'}</span></li>`).join('')+'</ul>' : '';
}



/* ---------- voz: falar com a secretária e ouvir a resposta ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null, gravando=null;
function vozLigada(){ try{ return localStorage.getItem('ia-voz')==='1'; }catch(e){ return false; } }
window.iaVoz=function(){ try{ localStorage.setItem('ia-voz', vozLigada()?'0':'1'); }catch(e){} document.querySelectorAll('.ia-voz').forEach(b=>b.classList.toggle('on',vozLigada())); if(!vozLigada() && window.speechSynthesis) speechSynthesis.cancel(); else if(window.speechSynthesis){ const u=new SpeechSynthesisUtterance('Pronto, vou responder em voz.'); u.lang='pt-BR'; speechSynthesis.speak(u); } };
function falar(t){
  if(!vozLigada() || !window.speechSynthesis) return;
  const limpo=String(t).replace(/\*\*/g,'').replace(/https?:\/\/\S+/g,'').replace(/[•\-–]\s/g,'').slice(0,900);
  try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(limpo); u.lang='pt-BR'; u.rate=1.05; const v=speechSynthesis.getVoices().find(v=>/pt[-_]BR/i.test(v.lang)); if(v) u.voice=v; speechSynthesis.speak(u); }catch(e){}
}
function micBtn(k){ const b=document.getElementById('ia-mic-'+k); if(b) b.classList.toggle('rec', gravando===k); }
window.iaMic=function(k){
  if(!SR){ CH[k].hist.push({r:'s',t:'Este navegador não tem ditado por voz. No iPhone use o Safari; no Android e no computador, o Chrome. Dá também para usar o microfone do teclado do celular.'}); CH[k].desenhar(); return; }
  if(gravando){ try{ rec.stop(); }catch(e){} return; }
  if(window.speechSynthesis) speechSynthesis.cancel();
  const el=document.getElementById('ia-in-'+k); const base=el?el.value.trim():'';
  rec=new SR(); rec.lang='pt-BR'; rec.interimResults=true; rec.continuous=false; rec.maxAlternatives=1;
  let ouvido='';
  rec.onresult=e=>{ let t=''; for(let i=0;i<e.results.length;i++) t+=e.results[i][0].transcript; ouvido=t; const x=document.getElementById('ia-in-'+k); if(x){ x.value=(base?base+' ':'')+t; iaDraft(k,x); } };
  rec.onerror=e=>{ if(e.error==='not-allowed'||e.error==='service-not-allowed'){ CH[k].hist.push({r:'s',t:'Libere o microfone para este site nas permissões do navegador e toque de novo.'}); CH[k].desenhar(); } };
  rec.onend=()=>{ gravando=null; micBtn(k); const x=document.getElementById('ia-in-'+k); if(ouvido.trim() && x && x.value.trim()) iaEnviar(k); };
  try{ rec.start(); gravando=k; micBtn(k); }catch(e){ gravando=null; micBtn(k); }
};

/* ---------- ligação com a tela ---------- */
const rascunho={adm:'',mid:''};
const CH={adm:chatIA, mid:chatMid};
window.iaDraft=function(k,el){ rascunho[k]=el.value; el.style.height='auto'; el.style.height=Math.min(el.scrollHeight,140)+'px'; };
window.iaKey=function(e,k){ if(e.key==='Enter' && !e.shiftKey && matchMedia('(pointer:fine)').matches){ e.preventDefault(); iaEnviar(k); } };
window.iaEnviar=function(k){ const el=document.getElementById('ia-in-'+k); const t=el?el.value:rascunho[k]; rascunho[k]=''; if(el){ el.value=''; el.style.height='auto'; } CH[k].perguntar(t); };
window.iaPerg=function(k,t){ CH[k].perguntar(t); };
let rTimer=null;
function agendarRender(){ clearTimeout(rTimer); rTimer=setTimeout(()=>{ if(S.tab!=='ia' && S.tab!=='midias') render(); },300); }
const _render=render;
const NOSSAS=[['ia','Secretária IA'],['midias','Mídias']];
render=function(){
  const nossa=NOSSAS.some(a=>a[0]===S.tab) && S.access!=='login';
  const tab=S.tab;
  if(nossa) S.tab='reservas';
  try{ _render.apply(this, arguments); } finally { if(nossa) S.tab=tab; }
  try{
    const nav=document.querySelector('nav.nav');
    if(nav && !nav.querySelector('[data-ia]')){
      NOSSAS.forEach(([id,l])=>nav.insertAdjacentHTML('beforeend','<button data-ia="'+id+'" onclick="irPara(\''+id+'\')">'+svg(ICON[id])+l+'</button>'));
    }
    if(nossa && nav){
      nav.querySelectorAll('button').forEach(b=>{ const on=b.dataset.ia===tab; b.classList.toggle('on',on); if(on) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current'); });
      const main=document.querySelector('main.main');
      if(main) main.innerHTML=(window.vAvisos?vAvisos():'')+(tab==='ia'?htmlIA():htmlMidias());
    }
    depoisRender();
  }catch(e){ console.error(e); }
};
function depoisRender(){
  if(S.access==='login') return;
  [chatIA,chatMid].forEach(ch=>{ if(ch.uidCarregado!==U().uid) ch.carregar(); });
  if(S.tab==='ia'){ chatIA.rolar=true; chatIA.desenhar(); if(!memoria) carregarMemoria().then(()=>{ if(S.tab==='ia') render(); }); }
  if(S.tab==='midias'){ ouvirMidias(); atualizarMidias(); chatMid.rolar=true; chatMid.desenhar(); if(!memoria) carregarMemoria(); }
}
window.__spotlabIA={FERR_IA,FERR_MID,desenharArte,sistemaIA};
try{ if(S.access!=='login') render(); }catch(e){}
})();
