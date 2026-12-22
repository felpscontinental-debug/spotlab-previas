/* Primeiras entregas da equipe (preparadas em 21/12/2026). Ficam na Biblioteca da Sala. */
window.SALA_INICIAL = [
{
  id:'ini-espiao-1221', agente:'rafa', tipo:'Varredura', titulo:'O que está em alta em sites (dez/2026)', em:'2026-12-21T23:30:00-03:00',
  texto:`**Resumo:** o "limpo e correto" virou comum porque a IA faz igual. O que destaca agora é personalidade: tipografia grande e animada, blocos de tamanhos diferentes (bento) e textura de verdade (foto real, grão, papel).

**5 tendências para usar já nos sites dos clientes**
1. **Grade bento** — a página em blocos de tamanhos diferentes: um bloco grande com a mensagem principal e blocos menores com detalhes (horário, avaliações, WhatsApp, Instagram). Bom para barbearia, estética e comida.
2. **Tipografia em movimento** — o título entra palavra por palavra ou desliza com a rolagem. Usar só no topo da página, sem atrapalhar a leitura.
3. **Textura real** — fotos reais do cliente (fachada, equipe, antes e depois) com leve grão. Banco de imagem e arte genérica de IA estão saindo de moda.
4. **Rolagem que conta história** — cada dobra da página é um passo: problema → serviço → prova → como agendar.
5. **Interface quase invisível** — muito espaço, poucas cores, botões em pílula preta. É o estilo do dashboard "Talmo" que você mandou.

**Referências para estudar (Awwwards, out–nov/2026):** Forge Automotive (12 Studio) para oficinas; Agrumea Farm (Studio K95) para comida e produto; SANTAL (The First The Last) para estética e beleza; Grids e FORMAT (Obys) para tipografia.

**Para a Spotlab aplicar:** novo modelo de prévia com bento + título animado; trocar fotos genéricas por fotos do Instagram do cliente; cada prévia com uma seção "como agendar" em 3 passos.`,
  fontes:[
    {t:'Bubble — Web Design Trends 2026', u:'https://bubble.io/blog/web-design-trends/'},
    {t:'Netguru — Web design trends 2026', u:'https://www.netguru.com/blog/top-web-design-trends'},
    {t:'B12 — Bento grids e kinetic typography', u:'https://www.b12.io/resource-center/website-design/web-design-guide-bento-grids-and-kinetic-typography/'},
    {t:'Awwwards — GSAP (sites do dia)', u:'https://www.awwwards.com/inspiration_search/gsap/'}
  ]
},
{
  id:'ini-videos-1221', agente:'duda', tipo:'Análise', titulo:'Como os vídeos de referência vendem', em:'2026-12-21T23:30:00-03:00',
  texto:`**Anúncio Agency Machine (29s, story):** um cenário só (mesa escura com luz quente) e por cima telas e cards trocando a cada 1,5–2s; legenda palavra por palavra no topo; números concretos ("15 profissionais", "1 arquivo + 1 prompt"); mostra o produto funcionando dentro de um chat; termina com "na próxima página eu te mostro… clique abaixo".

**Vídeo do Matheus Borges (71s):** tela dividida — em cima animações (os agentes ligados ao Claude como bolinhas conectadas, um gestor de tráfego montando campanha), embaixo ele falando no microfone. Prova com número ("198 mil") e chamada "Clique em Saiba mais".

**Vídeo do Christian Balian (YouTube, 15min, 637 mil views):** o Claude escolheu um nicho (barbearias de Campinas), achou os comércios no Google Maps, montou planilha, fez um site de exemplo para cada um e mandou proposta pelo WhatsApp. Fechou a R$ 297 (metade agora, metade na entrega) depois de o dono pedir R$ 200. A lição dele: quem decide é a quantidade de propostas, e mesmo com site bonito alguns recusam.

**O que copiar:** (1) narrar com a sua voz, rosto na metade de baixo, animação na de cima; (2) uma ideia por tela, troca rápida; (3) mostrar a prévia real do cliente rodando no celular; (4) chamada que vende o próximo passo ("manda o @ que eu monto a sua prévia grátis").`,
  fontes:[
    {t:'Anúncio Agency Machine (Instagram)', u:'https://www.instagram.com/p/DhMj2iyMIDC/'},
    {t:'Vídeo Matheus Borges (Instagram)', u:'https://www.instagram.com/p/DgsZGlQMH9F/'},
    {t:'ChatGPT vs Claude — Christian Balian (YouTube)', u:'https://www.youtube.com/watch?v=7QFk1y7wBN8'}
  ]
},
{
  id:'ini-campanha-1221', agente:'leo', tipo:'Plano', titulo:'Primeira campanha no Meta: clique para WhatsApp', em:'2026-12-21T23:30:00-03:00',
  texto:`**Objetivo:** fazer o dono do negócio pedir a prévia, em vez de a gente ir atrás. Campanha de **mensagens com destino WhatsApp** (o botão do anúncio abre uma conversa com a Spotlab).

**Por que WhatsApp e não formulário:** a conversa já qualifica o cliente e você responde na hora; o formulário traz mais nomes, mas de pior qualidade. Conversa iniciada pelo anúncio abre uma janela de 72h para responder.

**Estrutura**
- Campanha: Engajamento (ou Leads, se aparecer a opção de WhatsApp) → local da conversão: Apps de mensagens → WhatsApp.
- Público: até ~15 km de Santo André, 25–55 anos, Advantage+ ligado. Sem interesses detalhados no começo: o criativo é que filtra ("dono de barbearia, estética, restaurante…").
- Orçamento: um valor diário fixo por 7 dias seguidos (a Meta recomenda pelo menos 7 dias). O valor quem define é você.
- Criativos (3 para testar): (A) reel 15s antes/depois do Instagram para o site; (B) story "Seu cliente procurou no Google e achou o concorrente"; (C) carrossel com 3 prévias reais.
- Mensagem automática ao abrir o WhatsApp: "Oi! Quero a prévia grátis do site da minha empresa. Meu @ é: ___".

**Oferta:** prévia grátis em 24h → proposta com **mensalidade** (ver plano de preços na Biblioteca do Copy).

**O que falta para publicar (você):** entrar no Gerenciador de Anúncios no navegador do Mac, ter a conta de anúncios com cartão, e o WhatsApp da Spotlab conectado à página do Facebook. Eu monto tudo e só publico com o seu ok.`,
  fontes:[
    {t:'WhatsApp Business — Como criar anúncios de clique para o WhatsApp', u:'https://whatsappbusiness.com/pt-br/products/create-ads-that-click-to-whatsapp/'},
    {t:'Kommo — Anúncios click to WhatsApp', u:'https://www.kommo.com/br/blog/click-to-whatsapp/'},
    {t:'Wati — Click-to-WhatsApp vs formulário', u:'https://www.wati.io/en/blog/click-to-whatsapp-ads-vs-lead-form-ads-roas/'}
  ]
},
{
  id:'ini-precos-1221', agente:'bia', tipo:'Proposta', titulo:'Planos com mensalidade (para você decidir)', em:'2026-12-21T23:30:00-03:00',
  texto:`Hoje: R$ 197,90 uma vez + manutenção opcional R$ 45/mês. A mensalidade opcional quase ninguém escolhe. Três jeitos de transformar em receita fixa (valores são sugestão, você decide):

**1. Sem entrada, só mensalidade** — "Seu site no ar por R$ XX/mês": site + cartão + Google + ajustes ilimitados pequenos + hospedagem. Fidelidade de 12 meses. Mais fácil de vender (sem susto de entrada).

**2. Entrada + mensalidade baixa** — entrada (ex.: os R$ 197,90 de hoje) + R$ XX/mês obrigatório de hospedagem e manutenção. Quem para de pagar, o site sai do ar.

**3. Três níveis** — Básico (site + cartão), Profissional (+ agenda online e painel), Completo (+ posts no Instagram e Secretária IA). A agenda online e a IA justificam uma mensalidade maior, e já temos os dois prontos (DVL, Continental).

**Frase para a proposta:** "Você não paga para fazer o site; você paga um valor por mês e o site fica sempre no ar, atualizado e aparecendo no Google."`,
  fontes:[]
}
];
