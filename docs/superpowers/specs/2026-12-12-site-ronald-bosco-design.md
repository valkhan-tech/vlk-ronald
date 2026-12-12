# Site Ronald Bosco — design aprovado (12/12/2026)

## Intenção
Protótipo navegável para a reunião de 16/12: uma landing page principal em formato de apresentação (referência: Alexandre Couto) e uma landing page por imóvel, cada uma capaz de receber tráfego pago diretamente. Base: [análise inicial](../../../planejamento/analise-inicial.md) e [direção editorial](../../../planejamento/direcao-editorial.md).

## Decisões do usuário
- Neo Milano (Vila Romana) abre a página principal; seleção de 3 imóveis no total.
- Paleta extraída do cartão: marinho/azul, dourado e marfim.
- Contato: telefone do cartão (11) 98549-6715; foto nova `foto-ronald-bosco.png`.
- Fotos: Neo Milano a partir de `referencia/foto-imovel-180000`; apartamentos do Condomínio Família extraídos dos anúncios do Chaves na Mão (com marca d'água da parceira até chegarem as fotos sem logo).

## Approaches considerados
1. **Páginas estáticas geradas por script Node a partir de um arquivo de dados (escolhido)** — HTML final puro, cabeçalho/rodapé/fichas consistentes, troca de dados e fotos em um único lugar.
2. HTML escrito à mão por página — sem build, mas duplicação de cabeçalho, rodapé e formulários em 4 arquivos.
3. Uma página que renderiza tudo via JS — pior para anúncios/SEO e para abrir sem servidor.

## Escolhas técnicas (decisão do Claude)
- LESS compilado com `lessc`; JS puro sem bibliotecas no navegador (revelação ao rolar, lightbox, barra fixa de contato no celular, formulário simulado).
- Fontes locais (Cormorant Garamond + Manrope via @fontsource) para funcionar offline.
- Fotos redimensionadas para WebP (1600 px e 800 px) com `srcset`.
- Saída em `site/`, abre por duplo clique em `index.html` (links relativos).

## Paleta
Marinho `#121A2B` (base, do fundo do cartão `#10141C`), azul de apoio `#1F3566`, dourado `#C2934A`, marfim `#F5F1E8`.

## Regras de conteúdo
- Apenas fatos dos materiais: mensagens do Ronald, anúncios e bio do Instagram. Sem depoimentos, números de experiência ou promessas.
- Bairro dos dois apartamentos: Freguesia do Ó (mesmo endereço, Rua Jacaré-Copaíba, 30). Não citar "mobiliado" (fotos mostram unidade vazia). Não citar metrô (status da linha a confirmar).
- Neo Milano: endereço sem número; IPTU R$ 604 sem periodicidade.
- Formulário não envia dados; mensagem de protótipo e saída para WhatsApp com resumo.

## Fora do escopo
Galeria geral, blog, agente, painel, captura real de dados, publicação.
