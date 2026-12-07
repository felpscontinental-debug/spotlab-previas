# Prospecção diária Spotlab — procedimento

Objetivo: todo dia, 5 a 8 empresas pequenas/médias do BRASIL INTEIRO (desde 07/12/2026; antes era só o ABC) recebem no direct, pela conta @spot_lab_studio, uma prévia de site + cartão virtual feita com a identidade delas e a proposta de preço.

Nichos: barbearias · estéticas/clínicas de estética · açaí/lanches/hamburguerias/restaurantes · oficinas mecânicas (exceto funilaria/pintura em Santo André) · dentistas/consultórios odontológicos · pet shops/banho e tosa · nail designers/manicures · personal trainers/estúdios de treino · estúdios de tatuagem. Varie o nicho, a cidade e o estado a cada dia: misture capitais e cidades médias de todas as regiões (ex.: Curitiba, Goiânia, Recife, Campinas, Joinville, Ribeirão Preto, Fortaleza, BH, Uberlândia, Florianópolis...), no máximo 2 empresas da mesma cidade por dia, e pelo menos 1 por dia do ABC/Grande SP.

## 1. Escolher as empresas
- Navegador integrado do app do Claude (ferramentas Claude_Browser), já logado em @spot_lab_studio. Abra uma aba própria (preview_start) para não atrapalhar outras tarefas. Confira o @ logado antes de qualquer mensagem.
- Busque em https://www.instagram.com/explore/search/ com termos tipo "barbearia curitiba", "estética goiânia", "açaí recife", "mecânica campinas", "barbearia santo andré".
- Bom alvo: perfil comercial ativo (post nos últimos 30 dias), 500 a 20 mil seguidores, SEM site próprio na bio (só WhatsApp/Linktree/app de agendamento), fotos boas para usar.
- Pule quem está em `_kit/prospectados.md` (nunca contatar duas vezes) e quem está na lista "Nunca prospectar".

## 2. Coletar o material (só o que é público no perfil)
- Texto: get_page_text do perfil (nome, bio, endereço, WhatsApp/link, horários se houver, serviços dos destaques).
- Fotos (6 a 10): abra o post, mostre a imagem em tela cheia com um overlay JS (fundo preto, img object-fit:contain) e tire screenshot; recorte as bordas com `python3 _kit/trim.py _kit/src/<slug>/a origem.jpg=nome ...`. Prefira fachada, ambiente, trabalhos/pratos, logo. Corte textos sobrepostos quando atrapalharem.
- Nunca invente preço, depoimento, número, prêmio ou horário que não esteja no perfil. Se não souber o horário, não coloque horário.

## 3. Montar a prévia
- `_kit/src/<slug>/site.html` e `cartao.html`: use os 5 exemplos em `_kit/src/` como referência de estrutura e qualidade, mas CADA empresa ganha um design próprio (cores do logo dela, fontes diferentes, layout diferente). Fontes disponíveis no kitlib: Cardo, Montserrat, Lora, DM Sans, Gelasio, Crimson Text, Anton, Bitter, Archivo Black, Inter.
- Siga o padrão visual Spotlab de usabilidade (skill spotlab-padrao-visual): celular primeiro, sem rolagem lateral, campos ≥16px etc. Marca "Spotlab · Studio digital" discreta no rodapé.
- Adicione a entrada do slug no CFG de `_kit/build.py` (nome, fontes, cores, favicon e links reais: WhatsApp, Instagram, Maps, agendamento/pedido).
- `python3 _kit/build.py <slug>` → gera `/<slug>/index.html` e `/<slug>/cartao/index.html` com aviso de expiração em 14 dias.
- `bash _kit/shots.sh <slug>` e OLHE `_kit/chk/sheet_<slug>.jpg`: nada cortado, texto não cobre rosto, sem rolagem lateral (sw 390), sem erro no console. Corrija antes de publicar.

## 4. Publicar
- Adicione a empresa na página índice só se ela já listar as outras; atualize `_kit/prospectados.md` (status "enviado" depois do envio).
- `git add -A && git commit && git push` na main. O Netlify (projeto spotlab-previas, público) publica sozinho em ~1 min.
- Confira com WebFetch que https://spotlab-previas.netlify.app/<slug>/ e /<slug>/cartao/ abrem (não "Site not found").

## 5. Mensagem (direct pelo @spot_lab_studio)
Modelo (adapte a 2ª frase com 2–3 detalhes reais da identidade da empresa):

```
Olá, <nome>! Tudo bem? Aqui é o Felipe, da Spotlab, um Studio digital de Santo André (SP). Atendo empresas do Brasil todo, tudo online.

Montei uma prévia de site e cartão virtual com a identidade de vocês: <detalhes reais>, com botão de <agendar/pedir> direto no <WhatsApp/link>.

🌐 Site
https://spotlab-previas.netlify.app/<slug>/

💳 Cartão virtual
https://spotlab-previas.netlify.app/<slug>/cartao/

💰 Pacote completo (site + cartão virtual + ajuste do Instagram + perfil no Google): R$ 197,90, pagamento único.
🔧 Manutenção opcional: R$ 45/mês ou R$ 80 por alteração avulsa.

A prévia fica no ar até <dd/mm>. Se curtirem, me chamem aqui que eu deixo tudo pronto do jeito de vocês.

Abraço!
Felipe · Spotlab · Studio digital
```
- Links sempre com https:// e cada um na sua linha. Não chamar de "presente".
- Envio: perfil → "Enviar mensagem" → colar via JS (ClipboardEvent paste no último `[contenteditable=true][role=textbox]`) → screenshot para conferir → botão enviar → zoom para confirmar a bolha enviada.
- Envie a partir das 15:00 (horário de São Paulo), com 1–3 min entre uma e outra. Máximo 8 por dia.
- Se o Instagram mostrar limite/bloqueio de ação, captcha, login ou verificação: PARE de enviar e avise o Felipe.
- Não seguir, não curtir, não comentar, não trocar de conta, nunca abrir @21_abreu_.

## 5b. Follow-up (antes dos novos envios do dia)
- No prospectados.md, para cada empresa com status "enviado" há 3 dias ou mais: abra a conversa no direct do @spot_lab_studio. Se ela não respondeu, mande UMA vez o follow-up do _kit/fechamento.md (seção 5) e mude o status para "followup". Se respondeu, marque "respondeu". Nunca mande segundo follow-up. Conta no limite de 8 mensagens/dia? Não: follow-ups são à parte, mas no máximo 8 follow-ups por dia.
- Respostas: quem responder é tratado pela tarefa do direct com o _kit/fechamento.md.

## 6. Registro e resumo
- Salve `_kit/lote_<data>.md` (tabela: empresa, @, cidade, nicho, links, status) e a mensagem enviada de cada uma; commit + push.
- Resumo final para o Felipe: empresas contatadas com links, quem caiu em pedidos de mensagem, quem já tinha respondido lotes anteriores (olhe o direct do Spotlab e marque "respondeu" no prospectados.md).

## 7. Espanha (EM PREPARAÇÃO — ainda NÃO prospectar)
Decidido pelo Felipe em 07/12/2026: expandir para a Espanha (começando por Madrid), preço €100 pagamento único pelo pacote (site + cartão virtual + ajuste do Instagram + perfil no Google). Só começar quando o Felipe tiver: (1) uma conta de Instagram própria em espanhol, criada por ele, e o @ estiver anotado aqui; (2) uma forma de receber em euro (Wise/Stripe/PayPal) anotada aqui. Até lá, não mandar nada para a Espanha.
Quando liberar: 3 a 5 empresas por dia, só perfis comerciais, prévias e mensagem 100% em espanhol (ver mensaje_es.md), parar e registrar "no_contactar" se a empresa disser que não tem interesse.
