/* Continental Locação · Secretária IA + Mídias digitais (Spotlab)
   Carregado depois do script principal do painel. Usa o mesmo `state`, `db`, `auth`,
   `saveKey`, `render` etc. A IA passa pela função /.netlify/functions/ia (a chave fica lá). */
(function(){
'use strict';
if(typeof state==='undefined' || typeof NAV_ADMIN==='undefined') return;

const FN='/.netlify/functions/ia';
const WHATS='(11) 99936-6147';
const SITE='continentallocadora.netlify.app';
const PASTAS=[['stories','Stories'],['feed','Feed'],['videos','Vídeos'],['materiais','Materiais']];

/* ---------- ícones e menu ---------- */
ICONES_SVG.spark='<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>';
ICONES_SVG.image='<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>';
ICONES_SVG.send='<path d="M5 12h13M13 6l6 6-6 6"/>';
ICONES_SVG.mic='<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M19 11a7 7 0 0 1-14 0M12 18v3"/>';
ICONES_SVG.voz='<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a3.5 3.5 0 0 1 0 6M18.5 6.5a7 7 0 0 1 0 11"/>';
ICONES_SVG.upload='<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>';
NAV_ADMIN.push({ id:'secretaria', rotulo:'Secretária IA', icone:'spark', subs:[['ia','Secretária IA','spark']] });
NAV_ADMIN.push({ id:'midias', rotulo:'Mídias', icone:'image', subs:[['midias','Mídias digitais','image']] });

const _fin=renderAdminFinanceiro;
renderAdminFinanceiro=function(){
  if(state.adminTab==='ia') return htmlIA();
  if(state.adminTab==='midias') return htmlMidias();
  return _fin.apply(this, arguments);
};
const _render=render;
render=function(){ _render.apply(this, arguments); try{ depoisRender(); }catch(e){ console.error(e); } };

/* ---------- estilos ---------- */
const css=document.createElement('style');
css.textContent=`
.ia-wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;max-width:980px;margin:0 auto}
.ia-card{background:var(--surface);border:1px solid var(--border);border-radius:18px;overflow:hidden;min-width:0}
.ia-head{display:flex;align-items:center;gap:12px;padding:16px 18px;border-bottom:1px solid var(--border);background:linear-gradient(120deg,var(--ink),#173E6E)}
.ia-head .av{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--amber);color:#fff;flex:none}
.ia-head b{display:block;color:#fff;font-family:'Space Grotesk',sans-serif;font-size:17px}
.ia-head small{color:#B9CBE4;font-size:12.5px}
.ia-head .on{margin-left:auto;font-size:12px;color:#BFE6D4;display:flex;align-items:center;gap:6px}
.ia-head .on i{width:8px;height:8px;border-radius:50%;background:#3DD68C;display:inline-block}
.ia-chat{height:min(62vh,560px);overflow-y:auto;padding:18px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain;background:var(--bg)}
.ia-b{max-width:86%;padding:11px 14px;border-radius:16px;font-size:14.5px;line-height:1.5;word-wrap:break-word;overflow-wrap:anywhere}
.ia-b.u{align-self:flex-end;background:var(--amber);color:#fff;border-bottom-right-radius:5px}
.ia-b.a{align-self:flex-start;background:var(--surface);border:1px solid var(--border);border-bottom-left-radius:5px}
.ia-b.s{align-self:center;background:transparent;color:var(--ink-soft);font-size:12.5px;padding:2px 8px}
.ia-b img{display:block;max-width:220px;border-radius:10px;margin-top:8px}
.ia-b .acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.ia-dots span{display:inline-block;width:7px;height:7px;margin-right:4px;border-radius:50%;background:var(--ink-soft);animation:iaP 1s infinite}
.ia-dots span:nth-child(2){animation-delay:.15s}.ia-dots span:nth-child(3){animation-delay:.3s}
@keyframes iaP{0%,80%,100%{opacity:.25}40%{opacity:1}}
.ia-sug{display:flex;gap:8px;overflow-x:auto;padding:12px 16px 0;scrollbar-width:none;scroll-padding:16px}
.ia-sug button{flex:none;border:1px solid var(--border);background:var(--surface);color:var(--ink);border-radius:999px;padding:8px 13px;font-size:13px;touch-action:manipulation}
.ia-form{display:flex;gap:8px;padding:12px 16px 16px;align-items:flex-end}
.ia-form textarea{flex:1;min-width:0;resize:none;border:1px solid var(--border);border-radius:14px;padding:12px 14px;font-size:16px;max-height:140px;background:var(--surface);color:var(--ink)}
.ia-form button{flex:none;width:48px;height:48px;border-radius:50%;border:0;background:var(--amber);color:#fff;display:grid;place-items:center;touch-action:manipulation}
.ia-form button:disabled{opacity:.4}
.ia-aviso{padding:14px 16px;background:#FFF4DC;border-bottom:1px solid #F0D79A;font-size:13.5px;color:#5B4300}
.ia-mem{padding:14px 18px}
.ia-mem h3{font-size:15px;margin-bottom:6px}
.ia-mem li{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;padding:7px 0;border-top:1px solid var(--border);font-size:13.5px}
.ia-mem ul{list-style:none;margin:0;padding:0}
.ia-mem li button{flex:none;border:0;background:none;color:var(--red);font-size:12.5px}
.md-tabs{display:flex;gap:8px;overflow-x:auto;padding:14px 16px;scrollbar-width:none;border-bottom:1px solid var(--border)}
.md-tabs button{flex:none;border:1px solid var(--border);background:var(--surface);color:var(--ink);border-radius:999px;padding:9px 15px;font-size:13.5px;font-weight:600;touch-action:manipulation}
.md-tabs button.on{background:var(--ink);color:#fff;border-color:var(--ink)}
.md-tabs button em{font-style:normal;opacity:.6;margin-left:4px}
.md-bar{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:12px 16px;flex-wrap:wrap}
.md-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;padding:0 16px 16px}
.md-it{position:relative;aspect-ratio:1;border-radius:12px;overflow:hidden;background:var(--gray-bg);border:0;padding:0;touch-action:manipulation}
.md-it img{width:100%;height:100%;object-fit:cover;display:block}
.md-it .vt{position:absolute;left:6px;bottom:6px;background:rgba(15,42,76,.85);color:#fff;font-size:11px;border-radius:6px;padding:2px 6px}
.md-vazio{padding:34px 16px;text-align:center;color:var(--ink-soft);font-size:14px}
.md-ped{padding:4px 16px 16px}
.md-ped li{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-top:1px solid var(--border);font-size:13.5px}
.md-ped ul{list-style:none;margin:0;padding:0}
.md-st{font-size:11.5px;font-weight:700;border-radius:999px;padding:3px 9px;background:#FFF0D6;color:#8A5A00;white-space:nowrap;height:max-content}
.md-st.ok{background:var(--green-bg);color:var(--green)}
.md-vis{position:fixed;inset:0;z-index:9999;background:rgba(10,20,35,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:calc(env(safe-area-inset-top) + 14px) 14px calc(env(safe-area-inset-bottom) + 14px);overscroll-behavior:contain}
.md-vis img,.md-vis video{max-width:100%;max-height:72vh;border-radius:12px;background:#000}
.md-vis .lg{color:#D6E2F2;font-size:13.5px;margin:12px 0;max-width:560px;text-align:center}
.md-vis .acts{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.md-prog{height:4px;background:var(--gray-bg);margin:0 16px 10px;border-radius:4px;overflow:hidden}
.md-prog i{display:block;height:100%;background:var(--amber);width:0;transition:width .2s}
body.ia-lock{overflow:hidden}
@media (min-width:1100px){.ia-wrap.two{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);max-width:1400px}}
.ia-form .ia-mic{background:var(--gray-bg);color:var(--ink)}
.ia-form .ia-mic.rec{background:#E5484D;color:#fff;animation:iaRec 1.2s infinite}
@keyframes iaRec{0%,100%{box-shadow:0 0 0 0 rgba(229,72,77,.45)}50%{box-shadow:0 0 0 9px rgba(229,72,77,0)}}
.ia-voz{margin-left:8px;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;border-radius:999px;width:36px;height:36px;display:grid;place-items:center;flex:none;opacity:.7;touch-action:manipulation}
.ia-voz.on{background:rgba(255,255,255,.2);opacity:1}
@media (prefers-reduced-motion:reduce){.ia-dots span{animation:none}.ia-form .ia-mic.rec{animation:none}}
`;
document.head.appendChild(css);
/* visual 2027 (inspirado no Talmo): fundo neutro, pílulas, cartões brancos, primeiro número em destaque */
const css2=document.createElement('style'); css2.id='sl2css'; css2.textContent='\nbody.sl2.admin-glass:not(.tema-escuro){--sl2ink:#0F2A4C;background:#ECEBE7!important;background-image:none!important}\nbody.sl2.admin-glass:not(.tema-escuro)::before,body.sl2.admin-glass:not(.tema-escuro)::after{display:none!important}\nbody.sl2.admin-glass:not(.tema-escuro) .topbar{background:#ECEBE7!important;color:var(--sl2ink);border:0!important;box-shadow:none!important;padding-top:14px;padding-bottom:10px}\nbody.sl2.admin-glass:not(.tema-escuro) .roadline{display:none!important}\nbody.sl2.admin-glass:not(.tema-escuro) .topbar .btn,body.sl2.admin-glass:not(.tema-escuro) .topbar button{border-radius:999px!important;background:#fff!important;color:var(--sl2ink)!important;border:0!important;box-shadow:none!important;font-family:Inter,system-ui,sans-serif!important;font-weight:600!important}\nbody.sl2.admin-glass:not(.tema-escuro) .topbar .btn-amber,body.sl2.admin-glass:not(.tema-escuro) .topbar .btn-primary{background:var(--sl2ink)!important;color:#fff!important}\nbody.sl2.admin-glass:not(.tema-escuro) .topbar .muted,body.sl2.admin-glass:not(.tema-escuro) .topbar span{color:#6E6E6A}\nbody.sl2.admin-glass:not(.tema-escuro) .main-nav{background:#fff!important;border:0!important;box-shadow:none!important;border-radius:999px!important;padding:5px!important;display:inline-flex!important;flex-wrap:nowrap!important;overflow-x:auto;max-width:100%;scrollbar-width:none;gap:2px!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}\nbody.sl2.admin-glass:not(.tema-escuro) .main-nav button{flex:none;white-space:nowrap;border-radius:999px!important;background:transparent!important;color:#3a3a38!important;box-shadow:none!important;border:0!important;font-weight:500!important}\nbody.sl2.admin-glass:not(.tema-escuro) .main-nav button.active{background:var(--sl2ink)!important;color:#fff!important}\nbody.sl2.admin-glass:not(.tema-escuro) .sub-nav{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;background:transparent!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;gap:6px!important}\nbody.sl2.admin-glass:not(.tema-escuro) .sub-nav button{flex:none;white-space:nowrap;border-radius:999px!important;background:#fff!important;border:0!important;box-shadow:none!important;color:#3a3a38!important}\nbody.sl2.admin-glass:not(.tema-escuro) .sub-nav button.active{background:var(--sl2ink)!important;color:#fff!important}\nbody.sl2.admin-glass:not(.tema-escuro) .card{background:#fff!important;border:0!important;border-radius:20px!important;box-shadow:0 1px 0 rgba(17,17,19,.03)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}\nbody.sl2.admin-glass:not(.tema-escuro) .card .card{background:#F6F6F3!important}\nbody.sl2.admin-glass:not(.tema-escuro) .kpi-row{gap:12px!important;align-items:stretch!important}\nbody.sl2.admin-glass:not(.tema-escuro) .kpi-row>.card.kpi{margin:0!important;transform:none!important}\nbody.sl2.admin-glass:not(.tema-escuro) .kpi-row>.card.kpi:first-child{background:var(--sl2ink)!important;color:#fff!important}\nbody.sl2.admin-glass:not(.tema-escuro) .kpi-row>.card.kpi:first-child *{color:#fff!important}\nbody.sl2.admin-glass:not(.tema-escuro) .kpi-row>.card.kpi:first-child .muted,body.sl2.admin-glass:not(.tema-escuro) .kpi-row>.card.kpi:first-child div:last-child{color:#BDBDB8!important}\nbody.sl2.admin-glass:not(.tema-escuro) .sec-titulo{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;color:#6E6E6A!important;font-size:12.5px!important;letter-spacing:.02em!important;backdrop-filter:none!important}\nbody.sl2.admin-glass:not(.tema-escuro) .btn{border-radius:999px!important}\nbody.sl2.admin-glass:not(.tema-escuro) .btn-outline{background:#fff!important;border:0!important}\nbody.sl2.admin-glass:not(.tema-escuro) input,body.sl2.admin-glass:not(.tema-escuro) select,body.sl2.admin-glass:not(.tema-escuro) textarea{border-radius:12px}\n';
document.head.appendChild(css2); document.body.classList.add('sl2');

/* ---------- utilidades ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
const dig=s=>String(s||'').replace(/\D/g,'');
const nome1=()=>String(state.adminUserNome||'').split(/[\s@]/)[0]||'';
const pausa=ms=>new Promise(r=>setTimeout(r,ms));
function agoraSP(){
  const d=new Date();
  const f=new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',weekday:'long',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
  return f.format(d)+' (ISO local: '+nowLocalString()+')';
}
function carroDe(id){ return state.cars.find(c=>c.id===id); }
function resumoReserva(b){
  const c=carroDe(b.carId);
  return { id:b.id, carro:c?carTxt(c):'(carro removido)', carro_id:b.carId, cliente:b.clienteNome||'', telefone:b.clienteTelefone||'',
    inicio:b.dataInicio, fim:b.dataFim, status:b.status, valor:Math.round((parseFloat(b.valor)||0)*100)/100, pago:!!b.pago,
    tipo:b.tipoContrato||'', obs:(b.obs||'').slice(0,200) };
}
async function tokenIA(){ if(!auth || !auth.currentUser) throw new Error('Entre no painel para usar a Secretária.'); return auth.currentUser.getIdToken(); }
async function chamarIA(corpo){
  const r=await fetch(FN,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+await tokenIA()},body:JSON.stringify(corpo)});
  let j={}; try{ j=await r.json(); }catch(e){}
  if(!r.ok){
    if(j.erro==='sem_chave'){ semChave=true; throw new Error('sem_chave'); }
    throw new Error(j.erro||('Erro '+r.status));
  }
  semChave=false;
  return j;
}
let semChave=false;

/* ---------- memória (aprende com o tempo) ---------- */
let memoria=null;
async function carregarMemoria(){ if(memoria) return memoria; memoria=await loadKey('ia-memoria',[]); if(!Array.isArray(memoria)) memoria=[]; return memoria; }
async function salvarMemoria(){ await saveKey('ia-memoria', memoria.slice(-120)); }
window.iaEsquecer=async function(id){ memoria=(memoria||[]).filter(m=>m.id!==id); await salvarMemoria(); render(); };

/* ---------- confirmações (para ações sensíveis) ---------- */
const confirmacoes={};
function pedirConfirmacao(chat, texto){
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
    chave(){ return 'ia-hist-'+cfg.id+'-'+(state.adminUserUid||'x'); },
    carregar(){ try{ const h=JSON.parse(localStorage.getItem(this.chave())||'[]'); if(Array.isArray(h)){ this.hist=h.filter(m=>m.r!=='s').slice(-40); this.conv=[]; this.hist.forEach(m=>{ if(m.r==='u') this.conv.push({role:'user',content:m.t}); else if(m.r==='a' && m.t && this.conv.length) this.conv.push({role:'assistant',content:m.t}); }); this.ajustarConv(); } }catch(e){} this.uidCarregado=state.adminUserUid; },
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
        if(m.img) extra+='<img src="'+esc(m.img)+'" alt="">';
        if(m.midia) extra+='<div class="acts"><button class="btn btn-outline btn-sm" onclick="mdAbrir(\''+esc(m.midia)+'\')">Abrir</button></div>';
        if(m.link) extra+='<div class="acts"><a class="btn btn-amber btn-sm" href="'+esc(m.link)+'" target="_blank" rel="noopener">'+esc(m.linkTxt||'Abrir')+'</a></div>';
        if(m.conf) extra+='<div class="acts"><button class="btn btn-amber btn-sm" onclick="iaConf(\''+m.conf+'\',true)">Confirmar</button><button class="btn btn-outline btn-sm" onclick="iaConf(\''+m.conf+'\',false)">Cancelar</button></div>';
        return '<div class="ia-b '+m.r+'">'+fmt(m.t)+extra+'</div>';
      }).join('') : '<div class="ia-b a">'+fmt(cfg.boasVindas())+'</div>';
      if(this.ocupado) el.insertAdjacentHTML('beforeend','<div class="ia-b a"><span class="ia-dots"><span></span><span></span><span></span></span>'+(this.status?' <span class="muted" style="font-size:12.5px">'+esc(this.status)+'</span>':'')+'</div>');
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
   SECRETÁRIA IA (reservas, frota, clientes, relatórios)
   ============================================================ */
const statusValidos=['pendente','confirmada','retirada','concluida','cancelada'];
function validarData(s){ return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(String(s||'')); }
function valorReserva(car, ini, fim, segDia, desc){
  const n=diasDoPeriodo(ini,fim).length;
  return Math.round(((calcularValor(car,ini,fim)||0) + (segDia||0)*n - (desc||0))*100)/100;
}
const FERR_IA=[
  { name:'resumo_hoje', rotulo:'Olhando o dia…', description:'Panorama de hoje: retiradas e devoluções do dia, carros na rua, reservas pendentes de confirmação e carros em manutenção.', input_schema:{type:'object',properties:{}},
    run(){
      const hoje=nowLocalString().slice(0,10);
      const ativos=state.bookings.filter(b=>b.status!=='cancelada');
      return {
        hoje,
        retiradas_hoje: ativos.filter(b=>(b.dataInicio||'').slice(0,10)===hoje && b.status!=='concluida').map(resumoReserva),
        devolucoes_hoje: ativos.filter(b=>(b.dataFim||'').slice(0,10)===hoje && b.status==='retirada').map(resumoReserva),
        na_rua: ativos.filter(b=>b.status==='retirada').map(resumoReserva),
        pendentes: state.bookings.filter(b=>b.status==='pendente').map(resumoReserva),
        manutencao: state.cars.filter(c=>c.status==='manutencao'||c.status==='indisponivel').map(c=>({id:c.id,carro:carTxt(c),status:c.status})),
        total_frota: state.cars.length
      };
    }},
  { name:'listar_carros', rotulo:'Vendo a frota…', description:'Lista a frota com id, modelo, placa, categoria, câmbio, cor, ano, diária e status (disponivel, manutencao, indisponivel).', input_schema:{type:'object',properties:{categoria:{type:'string'},texto:{type:'string',description:'filtra por modelo ou placa'}}},
    run(i){
      let l=state.cars.slice();
      if(i.categoria) l=l.filter(c=>(c.categoria||'').toLowerCase().includes(i.categoria.toLowerCase()));
      if(i.texto){ const t=i.texto.toLowerCase(); l=l.filter(c=>(c.modelo||'').toLowerCase().includes(t)||(c.placa||'').toLowerCase().includes(t)); }
      return l.map(c=>({id:c.id,modelo:c.modelo,placa:c.placa,categoria:c.categoria,cambio:c.cambio,cor:c.cor,ano:c.ano,diaria:parseFloat(c.diaria)||0,status:c.status,oferta:c.ofertaAtiva?(c.ofertaDesconto+'% off'):'',seguro_ate:c.seguroVigenciaFim||'',licenciamento:c.licenciamentoVencimento||''}));
    }},
  { name:'carros_livres', rotulo:'Procurando carro livre…', description:'Mostra quais carros estão livres num período (considera reservas pendentes, confirmadas e retiradas, e carros em manutenção) e o valor estimado.', input_schema:{type:'object',properties:{inicio:{type:'string',description:'YYYY-MM-DDTHH:MM'},fim:{type:'string',description:'YYYY-MM-DDTHH:MM'},categoria:{type:'string'}},required:['inicio','fim']},
    run(i){
      if(!validarData(i.inicio)||!validarData(i.fim)) return {erro:'Use datas no formato YYYY-MM-DDTHH:MM'};
      if(i.fim<=i.inicio) return {erro:'O fim precisa ser depois do início'};
      let l=state.cars.filter(c=>carIsAvailable(c.id,i.inicio,i.fim));
      if(i.categoria) l=l.filter(c=>(c.categoria||'').toLowerCase().includes(i.categoria.toLowerCase()));
      return { diarias: diasDoPeriodo(i.inicio,i.fim).length, livres: l.map(c=>({id:c.id,carro:carTxt(c),categoria:c.categoria,cambio:c.cambio,diaria:parseFloat(c.diaria)||0,valor_estimado:Math.round((calcularValor(c,i.inicio,i.fim)||0)*100)/100})), ocupados: state.cars.length-l.length };
    }},
  { name:'buscar_reservas', rotulo:'Buscando reservas…', description:'Busca reservas por status, período (sobreposição com de/ate) e/ou texto (cliente, telefone, carro, placa). Retorna no máximo "limite" (padrão 40), das mais recentes para as mais antigas.', input_schema:{type:'object',properties:{status:{type:'string',enum:statusValidos},de:{type:'string',description:'YYYY-MM-DD'},ate:{type:'string',description:'YYYY-MM-DD'},texto:{type:'string'},limite:{type:'number'}}},
    run(i){
      let l=state.bookings.slice();
      if(i.status) l=l.filter(b=>b.status===i.status);
      if(i.de) l=l.filter(b=>(b.dataFim||'').slice(0,10)>=i.de);
      if(i.ate) l=l.filter(b=>(b.dataInicio||'').slice(0,10)<=i.ate);
      if(i.texto){ const t=i.texto.toLowerCase(), d=dig(i.texto); l=l.filter(b=>{ const c=carroDe(b.carId); return (b.clienteNome||'').toLowerCase().includes(t) || (d.length>=4 && dig(b.clienteTelefone).includes(d)) || (c && ((c.modelo||'').toLowerCase().includes(t)||(c.placa||'').toLowerCase().includes(t))); }); }
      l.sort((a,b)=>(b.dataInicio||'').localeCompare(a.dataInicio||''));
      return { total:l.length, reservas:l.slice(0,Math.min(i.limite||40,100)).map(resumoReserva) };
    }},
  { name:'buscar_clientes', rotulo:'Procurando cliente…', description:'Procura clientes cadastrados por nome, telefone, CPF ou CNPJ.', input_schema:{type:'object',properties:{texto:{type:'string'}},required:['texto']},
    run(i){
      const t=String(i.texto||'').toLowerCase(), d=dig(i.texto);
      const l=state.clients.filter(c=>(c.nome||'').toLowerCase().includes(t) || (d.length>=4 && (dig(c.telefone).includes(d)||dig(c.cpf).includes(d)||dig(c.cnpj).includes(d))));
      return l.slice(0,15).map(c=>({id:c.id,nome:c.nome,tipo:c.tipo,telefone:c.telefone,cpf:c.cpf,cnpj:c.cnpj||'',cidade:c.cidade||'',nascimento:c.nascimento||'',tem_cnh:!!c.temCnh,reservas:state.bookings.filter(b=>b.clientId===c.id).length}));
    }},
  { name:'criar_reserva', rotulo:'Agendando…', description:'Cria uma reserva. Confere se o carro está livre. Use depois de saber o carro, as datas/horas e o nome e telefone do cliente. status: "confirmada" quando o administrador pede para agendar; "pendente" se ainda depende do cliente.', input_schema:{type:'object',properties:{carro_id:{type:'string'},cliente_nome:{type:'string'},cliente_telefone:{type:'string'},cliente_cpf:{type:'string'},inicio:{type:'string',description:'YYYY-MM-DDTHH:MM'},fim:{type:'string',description:'YYYY-MM-DDTHH:MM'},obs:{type:'string'},status:{type:'string',enum:['confirmada','pendente']}},required:['carro_id','cliente_nome','cliente_telefone','inicio','fim']},
    async run(i){
      const car=carroDe(i.carro_id); if(!car) return {erro:'Carro não encontrado. Use listar_carros para pegar o id.'};
      if(!validarData(i.inicio)||!validarData(i.fim)) return {erro:'Datas no formato YYYY-MM-DDTHH:MM'};
      if(i.fim<=i.inicio) return {erro:'O fim precisa ser depois do início'};
      if(!carIsAvailable(car.id,i.inicio,i.fim)) return {erro:'Esse carro não está livre nesse período. Use carros_livres.'};
      if(typeof erroDiasBloqueados==='function'){ try{ const eb=erroDiasBloqueados(i.inicio,i.fim); if(eb) return {erro:String(eb)}; }catch(e){} }
      const tel=String(i.cliente_telefone||'').trim(), cpf=String(i.cliente_cpf||'').trim();
      const existente=state.clients.find(c=>(dig(tel).length>=8 && dig(c.telefone)===dig(tel)) || (dig(cpf).length>=11 && dig(c.cpf)===dig(cpf)));
      const clientId= existente ? existente.id : await findOrCreateClient(i.cliente_nome, tel, cpf);
      const n=diasDoPeriodo(i.inicio,i.fim).length;
      const b={ id:uid(), carId:car.id, clientId, clienteNome:i.cliente_nome, clienteTelefone:tel, clienteCpf:cpf||(existente&&existente.cpf)||'',
        dataInicio:i.inicio, dataFim:i.fim, valor:valorReserva(car,i.inicio,i.fim,0,0), descontoSegundaFeira:0, seguroId:'', seguroNome:'', valorSeguro:0,
        status:i.status==='pendente'?'pendente':'confirmada', criadoEm:new Date().toISOString(), kmRetirada:'', kmDevolucao:'', obs:i.obs||'', pago:false,
        tipoContrato:tipoContratoPorDias(n), mensal:tipoContratoPorDias(n)==='mensal', criadoPor:'Secretária IA · '+(state.adminUserNome||'') };
      state.bookings.push(b);
      if(!(await saveKey('fleet-bookings',[b]))){ state.bookings=state.bookings.filter(x=>x.id!==b.id); return {erro:'Não consegui salvar a reserva.'}; }
      registrarAcao('Secretária IA criou reserva', carTxt(car)+' · '+b.clienteNome+' · '+fmtDateHora(b.dataInicio));
      agendarRender();
      return {ok:true, reserva:resumoReserva(b), observacao:'Seguro não incluído; dá para adicionar na tela da reserva.'};
    }},
  { name:'confirmar_reserva', rotulo:'Confirmando…', description:'Muda uma reserva pendente para confirmada.', input_schema:{type:'object',properties:{reserva_id:{type:'string'}},required:['reserva_id']},
    async run(i){
      const b=state.bookings.find(x=>x.id===i.reserva_id); if(!b) return {erro:'Reserva não encontrada'};
      if(b.status!=='pendente') return {erro:'Ela está '+b.status+', não pendente.'};
      b.status='confirmada'; await saveKey('fleet-bookings',[b]); registrarAcao('Secretária IA confirmou reserva', b.clienteNome); agendarRender();
      return {ok:true, reserva:resumoReserva(b)};
    }},
  { name:'cancelar_reserva', rotulo:'Aguardando sua confirmação…', description:'Cancela uma reserva. Sempre pede confirmação ao usuário na tela antes.', input_schema:{type:'object',properties:{reserva_id:{type:'string'},motivo:{type:'string'}},required:['reserva_id']},
    async run(i, ch){
      const b=state.bookings.find(x=>x.id===i.reserva_id); if(!b) return {erro:'Reserva não encontrada'};
      if(b.status==='cancelada') return {erro:'Já está cancelada'};
      const c=carroDe(b.carId);
      if(!(await pedirConfirmacao(ch,'Cancelar a reserva de **'+b.clienteNome+'** ('+(c?carTxt(c):'carro')+', '+fmtDateHora(b.dataInicio)+' a '+fmtDateHora(b.dataFim)+')?'))) return {cancelado_pelo_usuario:true};
      b.status='cancelada'; if(i.motivo) b.obs=((b.obs||'')+'\nCancelada: '+i.motivo).trim();
      await saveKey('fleet-bookings',[b]); registrarAcao('Secretária IA cancelou reserva', b.clienteNome); agendarRender();
      return {ok:true};
    }},
  { name:'alterar_reserva', rotulo:'Aguardando sua confirmação…', description:'Altera datas, carro ou observação de uma reserva (recalcula o valor). Pede confirmação na tela antes.', input_schema:{type:'object',properties:{reserva_id:{type:'string'},inicio:{type:'string'},fim:{type:'string'},carro_id:{type:'string'},obs:{type:'string'}},required:['reserva_id']},
    async run(i, ch){
      const b=state.bookings.find(x=>x.id===i.reserva_id); if(!b) return {erro:'Reserva não encontrada'};
      const ini=i.inicio||b.dataInicio, fim=i.fim||b.dataFim, carId=i.carro_id||b.carId;
      if(!validarData(ini)||!validarData(fim)||fim<=ini) return {erro:'Datas inválidas'};
      const car=carroDe(carId); if(!car) return {erro:'Carro não encontrado'};
      const outras=state.bookings.filter(x=>x.id!==b.id);
      const livre=!car.status||car.status==='disponivel' ? !outras.some(x=>x.carId===carId && ['pendente','confirmada','retirada'].includes(x.status) && rangesOverlap(ini,fim,x.dataInicio,fimEfetivoReserva(x))) : false;
      if(!livre) return {erro:'O carro não está livre nesse período'};
      const nOld=diasDoPeriodo(b.dataInicio,b.dataFim).length||1;
      const segDia=(parseFloat(b.valorSeguro)||0)/nOld;
      const novo=(i.inicio||i.fim||i.carro_id)? valorReserva(car,ini,fim,segDia,parseFloat(b.descontoSegundaFeira)||0) : b.valor;
      if(!(await pedirConfirmacao(ch,'Alterar a reserva de **'+b.clienteNome+'** para '+carTxt(car)+', '+fmtDateHora(ini)+' a '+fmtDateHora(fim)+(novo!==b.valor?' (valor: '+fmtMoney(b.valor)+' → '+fmtMoney(novo)+')':'')+(i.obs?'\nObs.: '+i.obs:'')+'?'))) return {cancelado_pelo_usuario:true};
      b.dataInicio=ini; b.dataFim=fim; b.carId=carId; b.valor=novo; if(i.obs!=null) b.obs=i.obs;
      const n=diasDoPeriodo(ini,fim).length; b.valorSeguro=Math.round(segDia*n*100)/100; b.tipoContrato=tipoContratoPorDias(n); b.mensal=b.tipoContrato==='mensal';
      await saveKey('fleet-bookings',[b]); registrarAcao('Secretária IA alterou reserva', b.clienteNome); agendarRender();
      return {ok:true, reserva:resumoReserva(b)};
    }},
  { name:'relatorio', rotulo:'Montando o relatório…', description:'Números de um período: reservas, faturamento das reservas (pelo início), ocupação e receita por carro, cancelamentos, ticket médio, novos clientes. Se o Financeiro estiver liberado nesta sessão, inclui gastos e recebimentos lançados.', input_schema:{type:'object',properties:{de:{type:'string',description:'YYYY-MM-DD'},ate:{type:'string',description:'YYYY-MM-DD'}},required:['de','ate']},
    run(i){
      const de=i.de, ate=i.ate; if(!de||!ate||ate<de) return {erro:'Período inválido'};
      const dIni=new Date(de+'T00:00:00'), dFim=new Date(ate+'T23:59:59'); const diasPer=Math.max(1,Math.round((dFim-dIni)/864e5));
      const OK=['confirmada','retirada','concluida'];
      const noPer=state.bookings.filter(b=>(b.dataInicio||'').slice(0,10)>=de && (b.dataInicio||'').slice(0,10)<=ate);
      const validas=noPer.filter(b=>OK.includes(b.status));
      const pendentesPer=noPer.filter(b=>b.status==='pendente');
      const fat=validas.reduce((s,b)=>s+(parseFloat(b.valor)||0),0);
      const porCarro={};
      const pc=id=>(porCarro[id]=porCarro[id]||{dias:new Set(),receita:0});
      state.bookings.filter(b=>OK.includes(b.status)).forEach(b=>{
        diasDoPeriodo(b.dataInicio,b.dataFim).forEach(d=>{ if(d>=de && d<=ate) pc(b.carId).dias.add(d); });
        if((b.dataInicio||'').slice(0,10)>=de && (b.dataInicio||'').slice(0,10)<=ate) pc(b.carId).receita+=parseFloat(b.valor)||0;
      });
      Object.values(porCarro).forEach(v=>v.dias=v.dias.size);
      const carros=state.cars.map(c=>({carro:carTxt(c), dias_alugado:(porCarro[c.id]||{}).dias||0, ocupacao_pct:Math.round(((porCarro[c.id]||{}).dias||0)/diasPer*100), receita:Math.round(((porCarro[c.id]||{}).receita||0)*100)/100})).sort((a,b)=>b.receita-a.receita);
      const out={ periodo:{de,ate,dias:diasPer}, reservas:validas.length, pendentes:pendentesPer.length, canceladas:noPer.filter(b=>b.status==='cancelada').length, faturamento_reservas:Math.round(fat*100)/100, ticket_medio:validas.length?Math.round(fat/validas.length*100)/100:0,
        pagas:validas.filter(b=>b.pago).length, a_receber:Math.round(validas.filter(b=>!b.pago).reduce((s,b)=>s+(parseFloat(b.valor)||0),0)*100)/100,
        ocupacao_media_pct: carros.length?Math.round(carros.reduce((s,c)=>s+c.ocupacao_pct,0)/carros.length):0, por_carro:carros,
        por_tipo:['diario','semanal','mensal'].map(t=>({tipo:t,qtd:validas.filter(b=>(b.tipoContrato||'diario')===t).length})) };
      if(state.financeiroLiberado){
        const data=x=>String(x.data||x.dataVencimento||x.dataPagamento||x.criadoEm||'').slice(0,10);
        const g=state.expenses.filter(x=>data(x)>=de&&data(x)<=ate), r=state.receipts.filter(x=>data(x)>=de&&data(x)<=ate);
        const soma=l=>Math.round(l.reduce((s,x)=>s+(parseFloat(x.valor)||0),0)*100)/100;
        const porTipo={}; g.forEach(x=>{ const k=x.tipo||x.categoria||'Outros'; porTipo[k]=(porTipo[k]||0)+(parseFloat(x.valor)||0); });
        out.financeiro={ gastos:soma(g), recebimentos:soma(r), resultado:Math.round((soma(r)-soma(g))*100)/100, gastos_por_tipo:porTipo };
      }else out.financeiro='bloqueado: o usuário precisa abrir o Financeiro com a senha nesta sessão para eu ver gastos e recebimentos';
      return out;
    }},
  { name:'mensagem_whatsapp', rotulo:'Preparando mensagem…', description:'Prepara uma mensagem de WhatsApp para um cliente e mostra um botão para o usuário enviar. Não envia sozinho.', input_schema:{type:'object',properties:{telefone:{type:'string'},texto:{type:'string'}},required:['telefone','texto']},
    run(i, ch){ const link=waLink(i.telefone,i.texto); ch.hist.push({r:'a',t:i.texto,link,linkTxt:'Enviar no WhatsApp'}); ch.desenhar(); return {ok:true, mostrado:'botão de envio na tela'}; }},
  { name:'salvar_memoria', rotulo:'Anotando…', description:'Guarda uma regra, preferência ou fato da empresa para lembrar nas próximas conversas (ex.: "Polo só sai com caução", "Felipe gosta de relatório em tópicos"). Use quando o usuário ensinar algo ou corrigir você.', input_schema:{type:'object',properties:{texto:{type:'string'}},required:['texto']},
    async run(i){ await carregarMemoria(); const t=String(i.texto||'').trim().slice(0,300); if(!t) return {erro:'vazio'}; memoria.push({id:uid(),t,por:state.adminUserNome||'',em:new Date().toISOString()}); await salvarMemoria(); return {ok:true}; }},
  { name:'esquecer_memoria', rotulo:'Atualizando anotações…', description:'Apaga uma anotação antiga que ficou errada (use o id da lista de anotações).', input_schema:{type:'object',properties:{id:{type:'string'}},required:['id']},
    async run(i){ await carregarMemoria(); const n=memoria.length; memoria=memoria.filter(m=>m.id!==i.id); await salvarMemoria(); return {ok:memoria.length<n}; }},
];
function sistemaIA(){
  const mem=(memoria||[]).map(m=>'- ['+m.id+'] '+m.t).join('\n')||'(nenhuma ainda)';
  return `Você é a Secretária da ${state.settings.nome||'Continental Locação'}, locadora de carros em Santo André/SP. Trabalha dentro do painel administrativo, falando com ${state.adminUserNome||'a equipe'}.
Agora: ${agoraSP()}. Fuso de São Paulo.
Empresa: ${state.settings.endereco||''}. Horário: ${state.settings.horario||''}. WhatsApp: ${WHATS}. Site: ${SITE}.
Frota: ${state.cars.length} carros. Reservas no sistema: ${state.bookings.length}.

Como trabalhar:
- Português do Brasil, curto e direto, como uma secretária experiente. Sem enrolação.
- Use SEMPRE as ferramentas para consultar e agir. Nunca invente carro, valor, cliente ou reserva.
- Datas para as ferramentas: YYYY-MM-DDTHH:MM. Se a pessoa não disser a hora, use 09:00 na retirada e na devolução e avise. "Amanhã", "sexta" etc. contam a partir de agora.
- Para agendar: confira carros_livres, escolha o que a pessoa pediu (ou o mais adequado) e crie a reserva. Se faltar nome ou telefone do cliente, pergunte antes; procure o cliente com buscar_clientes.
- Cancelar e alterar pedem confirmação na tela; isso é normal, só chame a ferramenta.
- Relatórios: use a ferramenta relatorio e responda com os números principais em tópicos curtos, destacando o que chama atenção (carro parado, muitas cancelas, a receber alto).
- Valores em R$ no formato brasileiro.
- Você aprende: quando a pessoa ensinar uma regra, preferência ou corrigir algo, guarde com salvar_memoria e siga sempre. Anotações erradas: esquecer_memoria.
- Não mostre ids internos nem nomes de ferramentas, a não ser que peçam.

Anotações aprendidas:
${mem}`;
}
const chatIA=novoChat({ id:'adm', ferramentas:FERR_IA, sistema:sistemaIA,
  boasVindas:()=> 'Oi'+(nome1()?', '+nome1():'')+'! Sou a Secretária da Continental. Posso ver carro livre, agendar, confirmar ou cancelar reservas, procurar clientes, preparar mensagem de WhatsApp e montar relatórios. O que você precisa?' });
const SUG_IA=['Como está o dia hoje?','Tem carro livre de sexta a domingo?','Reservas pendentes','Relatório deste mês','Quais carros estão parados?'];

function htmlIA(){
  const mem=memoria||[];
  return `<div class="ia-wrap two">
    <div class="ia-card">
      <div class="ia-head"><div class="av">${icone('spark',22)}</div><div><b>Secretária IA</b><small>Reservas, frota, clientes e relatórios</small></div><span class="on"><i></i>online</span><button type="button" class="ia-voz${vozLigada()?' on':''}" onclick="iaVoz()" aria-label="Responder em voz" title="Responder em voz">${icone('voz',18)}</button></div>
      ${semChave?'<div class="ia-aviso">Falta ligar a IA: cadastre a chave <b>ANTHROPIC_API_KEY</b> no Netlify (Project configuration → Environment variables) e faça um novo deploy.</div>':''}
      <div class="ia-chat" id="ia-chat-adm"></div>
      <div class="ia-sug">${SUG_IA.map(s=>`<button onclick="iaPerg('adm',this.textContent)">${esc(s)}</button>`).join('')}</div>
      <form class="ia-form" onsubmit="event.preventDefault();iaEnviar('adm')"><textarea id="ia-in-adm" rows="1" placeholder="Escreva ou fale…" oninput="iaDraft('adm',this)" onkeydown="iaKey(event,'adm')">${esc(rascunho.adm||'')}</textarea><button type="button" class="ia-mic" id="ia-mic-adm" onclick="iaMic('adm')" aria-label="Falar">${icone('mic',20)}</button><button id="ia-send-adm" type="submit" aria-label="Enviar">${icone('send',20)}</button></form>
    </div>
    <div class="ia-card ia-mem">
      <h3>O que eu já aprendi</h3>
      <p class="muted" style="margin:0 0 8px">Ensine regras e preferências no chat (ex.: "nunca agende carro no domingo"). Eu anoto e sigo sempre.</p>
      ${mem.length?'<ul>'+mem.slice().reverse().map(m=>`<li><span>${esc(m.t)}</span><button onclick="iaEsquecer('${esc(m.id)}')">apagar</button></li>`).join('')+'</ul>':'<p class="muted" style="margin:0">Nada anotado ainda.</p>'}
      <p class="muted" style="margin:12px 0 0;font-size:12px">Para cancelar ou alterar reservas eu sempre peço confirmação. Tudo que eu faço fica no registro de ações.</p>
    </div>
  </div>`;
}

/* ============================================================
   MÍDIAS DIGITAIS (Stories, Feed, Vídeos, Materiais)
   ============================================================ */
let midias=[], pedidos=[], midOuvindo=false, pastaAtual='materiais', thumbs={}, progresso=null;
const IDX='kv/midia-index', PED='kv/midia-pedidos';
function ouvirMidias(){
  if(midOuvindo || !db) return; midOuvindo=true;
  db.doc(IDX).onSnapshot(s=>{ midias=(s.exists&&s.data().value)||[]; midias.sort((a,b)=>(b.criadoEm||'').localeCompare(a.criadoEm||'')); if(state.adminTab==='midias') atualizarMidias(); },e=>console.error(e));
  db.doc(PED).onSnapshot(s=>{ pedidos=(s.exists&&s.data().value)||[]; if(state.adminTab==='midias') atualizarMidias(); },e=>console.error(e));
}
const FV=()=>firebase.firestore.FieldValue;
async function addIndice(it){ await db.doc(IDX).set({value:FV().arrayUnion(it)},{merge:true}); }
async function remIndice(it){ await db.doc(IDX).set({value:FV().arrayRemove(it)},{merge:true}); }
async function trocarIndice(antigo, novo){ await remIndice(antigo); await addIndice(novo); }
async function addPedido(p){ await db.doc(PED).set({value:FV().arrayUnion(p)},{merge:true}); }
async function thumbDe(id){
  if(thumbs[id]) return thumbs[id];
  const s=await db.doc('kv/midia-t-'+id).get(); thumbs[id]=s.exists?s.data().value:''; return thumbs[id];
}
async function dadosDe(it){
  const partes=await Promise.all(Array.from({length:it.partes||1},(_,i)=>db.doc('kv/midia-d-'+it.id+'-'+i).get()));
  return partes.map(p=>p.exists?p.data().value:'').join('');
}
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
  for(let i=0;i<partes;i++){ await db.doc('kv/midia-d-'+id+'-'+i).set({value:dataUrl.slice(i*PED_TAM,(i+1)*PED_TAM)}); if(progresso) progresso((i+1)/partes); }
  await db.doc('kv/midia-t-'+id).set({value:thumb}); thumbs[id]=thumb;
  const it={id,pasta,nome:String(nome||'').slice(0,80),tipo,w:w||0,h:h||0,partes,tam:dataUrl.length,legenda:legenda||'',criadoEm:new Date().toISOString(),por:state.adminUserNome||'',origem:origem||''};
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
      '<p class="lg">'+esc(it.legenda||it.nome)+'<br><span style="opacity:.6;font-size:12px">'+esc(PASTAS.find(p=>p[0]===it.pasta)[1])+' · '+esc(it.por||'')+' · '+esc(fmtDate?fmtDate(it.criadoEm.slice(0,10)):it.criadoEm.slice(0,10))+'</span></p>'+
      '<div class="acts"><a class="btn btn-amber btn-sm" href="'+bu+'" download="continental-'+esc(it.pasta)+'-'+esc(it.id)+'.'+ext+'">Baixar</a>'+
      (navigator.share?'<button class="btn btn-outline btn-sm" style="background:#fff" id="md-share">Compartilhar</button>':'')+
      '<button class="btn btn-danger btn-sm" id="md-del">Apagar</button><button class="btn btn-outline btn-sm" style="background:#fff" id="md-x">Fechar</button></div>';
    d.querySelector('#md-x').onclick=fechar;
    const sh=d.querySelector('#md-share'); if(sh) sh.onclick=async()=>{ try{ await navigator.share({files:[new File([blob],'continental.'+ext,{type:blob.type})]}); }catch(e){} };
    const del=d.querySelector('#md-del'); del.onclick=async()=>{
      if(del.dataset.ok!=='1'){ del.dataset.ok='1'; del.textContent='Toque de novo para apagar'; return; }
      await remIndice(it); for(let i=0;i<(it.partes||1);i++) db.doc('kv/midia-d-'+it.id+'-'+i).delete().catch(()=>{}); db.doc('kv/midia-t-'+it.id).delete().catch(()=>{});
      registrarAcao('Apagou mídia', it.nome||it.id); fechar();
    };
  }catch(e){ d.innerHTML='<p class="lg">Não consegui abrir este arquivo.</p><div class="acts"><button class="btn btn-outline btn-sm" style="background:#fff">Fechar</button></div>'; d.querySelector('button').onclick=fechar; }
};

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

const FERR_MID=[
  { name:'listar_materiais', rotulo:'Olhando os materiais…', description:'Lista as fotos e vídeos da pasta Materiais (e opcionalmente das outras), com id, descrição automática, nome do arquivo, tamanho e data. Use para escolher a melhor foto para a arte.', input_schema:{type:'object',properties:{texto:{type:'string',description:'filtra pela descrição/nome'},pasta:{type:'string',enum:['materiais','stories','feed','videos']}}},
    run(i){ let l=midias.filter(m=>m.pasta===(i.pasta||'materiais')); if(i.texto){ const t=i.texto.toLowerCase(); const f=l.filter(m=>((m.legenda||'')+' '+(m.nome||'')).toLowerCase().includes(t)); if(f.length) l=f; } return {total:l.length, itens:l.slice(0,60).map(m=>({id:m.id,tipo:m.tipo,descricao:m.legenda||'(sem descrição)',arquivo:m.nome,formato:m.w&&m.h?(m.w>m.h?'horizontal':m.w<m.h?'vertical':'quadrada'):'',data:(m.criadoEm||'').slice(0,10)}))}; }},
  { name:'ver_foto', rotulo:'Conferindo a foto…', description:'Mostra para você (IA) a miniatura de uma foto dos materiais, para conferir se combina com o pedido antes de usar.', input_schema:{type:'object',properties:{id:{type:'string'}},required:['id']},
    async run(i){ const m=midias.find(x=>x.id===i.id); if(!m) return {erro:'não encontrada'}; const t=await thumbDe(m.id); if(!t) return {erro:'sem miniatura'}; return [{type:'image',source:{type:'base64',media_type:'image/jpeg',data:t.split(',')[1]}},{type:'text',text:'Miniatura de '+(m.legenda||m.nome)}]; }},
  { name:'listar_carros', rotulo:'Vendo a frota…', description:'Lista os carros da frota (modelo, categoria, câmbio, diária, oferta) para usar como informação nas artes. Só use valores se o usuário pedir para colocar preço.', input_schema:{type:'object',properties:{}},
    run(){ return state.cars.filter(c=>c.status!=='indisponivel').map(c=>({modelo:c.modelo,categoria:c.categoria,cambio:c.cambio,cor:c.cor,ano:c.ano,diaria:parseFloat(c.diaria)||0,oferta:c.ofertaAtiva?(c.ofertaDesconto+'%'):''})); }},
  { name:'criar_arte', rotulo:'Criando a arte…', description:'Cria uma arte (story 1080x1920 ou post de feed 1080x1350) e salva na pasta Stories ou Feed. É totalmente personalizável: layout, tema pronto (Natal, Ano Novo, Black Friday, verão, elegante, vibrante...), cores próprias em hex, decoração (neve, confete, luzes, estrelas, corações), fonte, tamanho do título. Logo, WhatsApp e site da empresa entram sempre. Pode ser chamada várias vezes para fazer variações.', input_schema:ESQUEMA_ARTE,
    async run(i, ch){
      let foto=null;
      if(i.material_id){ const m=midias.find(x=>x.id===i.material_id && x.tipo==='img'); if(!m) return {erro:'Foto não encontrada nos materiais'}; foto=await carregarImg(await dadosDe(m)); }
      else if(i.layout!=='tipografico') return {erro:'Escolha uma foto (material_id) ou use layout tipografico'};
      const cv=await desenharArte({...i, foto});
      const url=cv.toDataURL('image/jpeg',.9);
      const th=quadrado(cv,320);
      const it=await guardarMidia({pasta:i.formato==='story'?'stories':'feed', nome:(i.titulo||'arte').slice(0,60), dataUrl:url, tipo:'img', w:cv.width, h:cv.height, thumb:th, legenda:i.titulo+(i.subtitulo?' — '+i.subtitulo:''), origem:'IA'});
      const prev=reduzir(cv,420,.8).url;
      ch.hist.push({r:'a',t:'Pronto: '+(i.formato==='story'?'story':'post do feed')+' salvo na pasta '+(i.formato==='story'?'Stories':'Feed')+'.',img:prev,midia:it.id}); ch.desenhar();
      return {ok:true, id:it.id, pasta:it.pasta};
    }},
  { name:'apagar_arte', rotulo:'Apagando…', description:'Apaga uma arte que você mesma criou e a pessoa não gostou (só artes criadas pela IA nas pastas Stories/Feed).', input_schema:{type:'object',properties:{id:{type:'string'}},required:['id']},
    async run(i){ const it=midias.find(m=>m.id===i.id); if(!it||it.origem!=='IA') return {erro:'Só apago artes criadas por mim'}; await remIndice(it); return {ok:true}; }},
  { name:'pedir_video', rotulo:'Registrando o pedido…', description:'Registra um pedido de vídeo (ou de arte especial que você não consegue montar) para a Spotlab produzir, com os materiais escolhidos. Fica na lista de pedidos.', input_schema:{type:'object',properties:{descricao:{type:'string'},materiais_ids:{type:'array',items:{type:'string'}},prazo:{type:'string'}},required:['descricao']},
    async run(i){ const p={id:uid(),tipo:'video',descricao:String(i.descricao).slice(0,600),materiais:(i.materiais_ids||[]).slice(0,20),prazo:i.prazo||'',status:'aberto',por:state.adminUserNome||'',em:new Date().toISOString()}; await addPedido(p); registrarAcao('Pediu vídeo', p.descricao.slice(0,80)); return {ok:true, pedido:p.id, aviso:'A Spotlab produz e coloca na pasta Vídeos.'}; }},
];
function sistemaMid(){
  const mem=(memoria||[]).map(m=>'- '+m.t).join('\n')||'(nenhuma)';
  return `Você é a assistente de mídias digitais da Continental Locação (aluguel de carros em Santo André/SP; WhatsApp ${WHATS}; site ${SITE}). Agora: ${agoraSP()}.
Pastas: Stories, Feed, Vídeos e Materiais. A equipe sobe fotos e vídeos em Materiais; você cria as artes a partir deles.
Quando pedirem um story ou post:
1) listar_materiais (use as descrições) e escolha a foto que mais combina; se tiver dúvida, use ver_foto para conferir.
2) criar_arte. Faça do jeito que a pessoa pedir: troque cores, tema, layout, decoração, fonte e textos à vontade. Se ela não disser nada, varie (não repita sempre o mesmo layout) e escolha o que combina com a data e o assunto. Se ela pedir algo diferente ("mais natalino", "azul e dourado", "mais chamativo"), refaça com essas mudanças. Se pedir opções, faça 2 ou 3 variações.
3) Responda em uma ou duas frases dizendo o que fez. Se a pessoa não gostou de uma arte, pode apagar com apagar_arte e refazer.
Textos verdadeiros: preço, desconto ou promoção só se a pessoa disser (preço da diária via listar_carros). Se não houver foto boa, use o layout tipografico ou peça para subir fotos em Materiais.
Vídeo: você não edita vídeo aqui; registre com pedir_video e avise que a Spotlab produz e coloca na pasta Vídeos.
Português do Brasil, direto. Não mostre ids.
Anotações da empresa:
${mem}`;
}
const chatMid=novoChat({ id:'mid', ferramentas:FERR_MID, sistema:sistemaMid,
  boasVindas:()=>'Me diga o que você quer postar e eu monto com as fotos da pasta Materiais. Ex.: "story do Polo branco para o feriado" ou "post de feed: carros para viagem de fim de ano".' });
const SUG_MID=['Story de carro para viagem','Post de feed com o carro mais bonito','Story: reserve para o fim de ano','Quero um vídeo de 15s da frota'];

function htmlMidias(){
  return `<div class="ia-wrap two">
    <div class="ia-card">
      <div class="md-tabs" id="md-tabs"></div>
      <div class="md-bar"><span class="muted" id="md-info"></span><button class="btn btn-amber btn-sm" onclick="mdEnviar()">${icone('upload',16)} Enviar fotos/vídeos</button><input type="file" id="md-file" accept="image/*,video/*" multiple hidden onchange="mdArquivos(this)"></div>
      <div class="md-prog"><i></i></div>
      <div class="md-grid" id="md-grid"></div>
      <div class="md-ped" id="md-ped"></div>
    </div>
    <div class="ia-card">
      <div class="ia-head"><div class="av">${icone('image',22)}</div><div><b>Pedir mídia</b><small>Story, post ou vídeo com as fotos dos Materiais</small></div><span class="on"><i></i>online</span><button type="button" class="ia-voz${vozLigada()?' on':''}" onclick="iaVoz()" aria-label="Responder em voz" title="Responder em voz">${icone('voz',18)}</button></div>
      ${semChave?'<div class="ia-aviso">Falta ligar a IA: cadastre a chave <b>ANTHROPIC_API_KEY</b> no Netlify.</div>':''}
      <div class="ia-chat" id="ia-chat-mid" style="height:min(52vh,480px)"></div>
      <div class="ia-sug">${SUG_MID.map(s=>`<button onclick="iaPerg('mid',this.textContent)">${esc(s)}</button>`).join('')}</div>
      <form class="ia-form" onsubmit="event.preventDefault();iaEnviar('mid')"><textarea id="ia-in-mid" rows="1" placeholder="Peça um story ou post…" oninput="iaDraft('mid',this)" onkeydown="iaKey(event,'mid')">${esc(rascunho.mid||'')}</textarea><button type="button" class="ia-mic" id="ia-mic-mid" onclick="iaMic('mid')" aria-label="Falar">${icone('mic',20)}</button><button id="ia-send-mid" type="submit" aria-label="Enviar">${icone('send',20)}</button></form>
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
  g.innerHTML= lista.length ? lista.map(m=>`<button class="md-it" onclick="mdAbrir('${m.id}')" title="${esc(m.legenda||m.nome)}"><img data-t="${m.id}" alt="" src="${thumbs[m.id]||'data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA='}">${m.tipo==='video'?'<span class="vt">vídeo</span>':''}</button>`).join('')
    : `<div class="md-vazio" style="grid-column:1/-1">${pastaAtual==='materiais'?'Nenhum material ainda. Toque em <b>Enviar fotos/vídeos</b> e suba fotos dos carros, do pátio, da equipe.':'Vazio por enquanto. Peça uma mídia no chat ao lado.'}</div>`;
  const tk=++tokenGrade;
  lista.filter(m=>!thumbs[m.id]).slice(0,60).forEach(m=>thumbDe(m.id).then(t=>{ if(tk!==tokenGrade) return; const im=g.querySelector('img[data-t="'+m.id+'"]'); if(im&&t) im.src=t; }));
  const pe=document.getElementById('md-ped');
  const ab=pedidos.slice().sort((a,b)=>(b.em||'').localeCompare(a.em||'')).slice(0,8);
  pe.innerHTML= ab.length ? '<h3 style="font-size:14px;margin:8px 0 4px">Pedidos para a Spotlab</h3><ul>'+ab.map(p=>`<li><span>${esc(p.descricao)}<br><span class="muted" style="font-size:12px">${esc(p.por||'')} · ${esc((p.em||'').slice(0,10).split('-').reverse().join('/'))}</span></span><span class="md-st ${p.status==='feito'?'ok':''}">${p.status==='feito'?'Pronto':'Em produção'}</span></li>`).join('')+'</ul>' : '';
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
function agendarRender(){ clearTimeout(rTimer); rTimer=setTimeout(()=>{ if(state.adminTab!=='ia' && state.adminTab!=='midias') render(); else { /* não redesenha o chat no meio da conversa */ } },300); }
function depoisRender(){
  if(state.view!=='admin' || !state.adminUnlocked) return;
  [chatIA,chatMid].forEach(ch=>{ if(ch.uidCarregado!==state.adminUserUid) ch.carregar(); });
  if(state.adminTab==='ia'){ chatIA.rolar=true; chatIA.desenhar(); if(!memoria) carregarMemoria().then(()=>{ if(state.adminTab==='ia') render(); }); }
  if(state.adminTab==='midias'){ ouvirMidias(); atualizarMidias(); chatMid.rolar=true; chatMid.desenhar(); if(!memoria) carregarMemoria(); }
}
window.__spotlabIA={FERR_IA,FERR_MID,desenharArte,sistemaIA};
// se a página já estiver aberta no admin quando este arquivo carregar
try{ if(!state.loading) render(); }catch(e){}
})();
