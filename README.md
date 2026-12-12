# Site Ronald Bosco — protótipo

Protótipo da presença digital de Ronald Bosco, corretor de imóveis (CRECI 305.465-F). Ele tem uma página principal em formato de apresentação e uma página por imóvel, cada uma pronta para receber anúncios.

Planejamento: [análise inicial](planejamento/analise-inicial.md), [direção editorial](planejamento/direcao-editorial.md) e [design aprovado](docs/superpowers/specs/2026-12-12-site-ronald-bosco-design.md).

## Como abrir

- **Direto:** dê um duplo clique em `site/index.html`. Funciona sem internet e sem servidor.
- **Com servidor local** (para testar no celular na mesma rede): `npm run serve` e abra `http://<ip-do-computador>:8080`.

| Página | Arquivo |
| --- | --- |
| Principal | `site/index.html` |
| Neo Milano — Vila Romana | `site/imoveis/neo-milano-vila-romana/index.html` |
| Condomínio Família — 55 m² | `site/imoveis/apartamento-55m2-freguesia-do-o/index.html` |
| Condomínio Família — 52 m² | `site/imoveis/apartamento-52m2-freguesia-do-o/index.html` |

## Como editar

Os arquivos de `site/*.html` e `site/assets/css` e `site/assets/js` são **gerados**. Edite as fontes e rode o build:

```bash
npm install        # uma vez
npm run build      # gera HTML (tools/build.mjs) e CSS (lessc)
```

| O que mudar | Onde |
| --- | --- |
| Textos, preços, fichas, legendas, ordem das fotos | `src/data.mjs` |
| Estrutura das páginas | `tools/build.mjs` |
| Visual (cores, fontes, espaçamentos) | `src/less/` (paleta em `_variaveis.less`) |
| Interações (galeria, formulário, barra fixa) | `src/js/main.js` |
| Fotos | `python tools/images.py <pasta-fotos-55m2> <pasta-fotos-52m2>` gera WebP em `site/assets/img/` |

**Para trocar uma foto:** salve o arquivo novo como `site/assets/img/<imovel>/<nome>-1600.webp` e `-800.webp`, ou ajuste o mapeamento em `tools/images.py` e rode o script de novo.

**Tecnologia:**
- HTML, CSS e JS puros, sem nenhuma biblioteca no navegador.
- LESS compilado com `lessc`.
- Fontes locais: Libre Caslon Display para títulos e Manrope para textos.

## O que o protótipo não faz

- O formulário **não envia dados**. Ele valida os campos, mostra um aviso de protótipo e oferece continuar pelo WhatsApp, com o resumo já preenchido.
- As páginas têm `noindex`, para não aparecerem em buscadores enquanto forem protótipo.
- Não há galeria geral, blog, agente, painel nem captura real de dados.

## Pendências para confirmar com Ronald

**Fotos e material**
1. Fotos **sem marca d'água** dos dois apartamentos do Condomínio Família. As fotos atuais vêm dos anúncios e têm o logo da imobiliária parceira; as páginas mostram esse crédito.
2. Fotos das **áreas comuns do Neo Milano**. A página mostra um espaço reservado para elas.
3. Fotos do Neo Milano com **objetos pessoais** (quarto infantil): avaliar se devem continuar.

**Dados dos imóveis**

4. **IPTU do Neo Milano** (R$ 604): é mensal ou anual? Hoje aparece sem periodicidade.
5. **IPTU dos apartamentos do Condomínio Família:** não informado no anúncio.
6. **Endereço do Neo Milano:** pode publicar o número (Rua Coriolano, 1642)? Hoje aparece só a rua.
7. **Bairro dos dois apartamentos:** o mesmo endereço (Rua Jacaré-Copaíba, 30) está cadastrado como Vila Marina e como Freguesia do Ó. O site usa Freguesia do Ó.
8. **Mobília:** os anúncios dizem "mobiliado/semimobiliado", mas as fotos mostram as unidades vazias. O site fala apenas em "armários planejados".
9. **Andar exato** dos apartamentos de 55 m² e 52 m². O anúncio diz apenas "mediano" ou "intermediário".
10. **Metrô:** o anúncio cita a Estação Itaberaba a cerca de 860 m. O site omite essa informação até confirmar se a linha já está em operação.

**Ronald e atendimento**

11. **As quatro etapas do atendimento** (conversa, visita, documentação, proposta) e os textos sobre o Ronald foram escritos a partir da bio do Instagram (Zona Norte, Direito, regularização, inventário, leilões). É preciso validar com ele.
12. **Telefone:** o site usa (11) 98549-6715, do cartão. As artes do Instagram mostram (11) 97619-5496.
13. **Marca:** o site usa "Ronald Bosco". Falta definir o papel de "B Bosco Imóveis".
14. **Fluxo de contato e campos do formulário:** definir com o especialista de tráfego antes de ativar a captura real.
