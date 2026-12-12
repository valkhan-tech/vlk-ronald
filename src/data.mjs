// Conteúdo do site. Fonte de cada dado indicada em comentários.
// Fatos não confirmados ficam fora do texto público e listados em README.md.

export const ronald = {
  nome: 'Ronald Bosco',
  titulo: 'Corretor de Imóveis',
  creci: 'CRECI 305.465-F', // cartão de visita
  telefone: '(11) 98549-6715', // cartão de visita, confirmado pelo usuário
  whatsapp: '5511985496715',
  email: 'ronaldbbosco@gmail.com', // cartão de visita
  endereco: 'Rua Ziba, 38, sala 07 — São Paulo/SP', // cartão de visita
  instagram: 'ronaldbosco_corretor', // captura do perfil
  foto: 'ronald/ronald-bosco',
};

const lazerFamilia = [
  { img: 'familia-52/piscina', legenda: 'Piscina' },
  { img: 'familia-52/academia', legenda: 'Academia' },
  { img: 'familia-52/salao-jogos', legenda: 'Salão de jogos' },
  { img: 'familia-52/espaco-gourmet', legenda: 'Espaço gourmet' },
  { img: 'familia-52/playground', legenda: 'Playground' },
  { img: 'familia-52/salao-festas', legenda: 'Salão de festas' },
  { img: 'familia-52/jogos', legenda: 'Sala de jogos' },
  { img: 'familia-52/fachada', legenda: 'Edifício' },
];

// Entorno: dados exibidos no anúncio do portal para Rua Jacaré-Copaíba, 30.
const entornoFamilia = [
  { item: 'Escola estadual', dist: 'a cerca de 70 m' },
  { item: 'Supermercado', dist: 'a cerca de 150 m' },
  { item: 'Farmácia', dist: 'a cerca de 160 m' },
  { item: 'Hospital Geral de Vila Penteado', dist: 'a cerca de 720 m' },
];

export const imoveis = [
  {
    slug: 'neo-milano-vila-romana',
    pasta: 'neo-milano',
    nomeCurto: 'Neo Milano',
    rotulo: 'Apartamento reformado · Vila Romana',
    bairro: 'Vila Romana',
    regiao: 'Zona Oeste · São Paulo',
    localTexto: 'Rua Coriolano, Vila Romana', // número omitido até aprovação
    titulo: '[126 m²] para viver a [Vila Romana].',
    tituloCurto: '126 m² reformados no 15º andar',
    linha: 'Apartamento reformado no 15º andar do Condomínio Neo Milano, com varanda, cozinha gourmet e quatro dormitórios.',
    preco: 'R$ 1.800.000',
    precoNumero: 1800000,
    capa: 'varanda-vista',
    capaLegenda: 'Varanda com vista, 15º andar',
    fatos: [
      ['126 m²', 'área'],
      ['4 dorm.', '2 suítes'],
      ['3', 'banheiros'],
      ['2 vagas', 'cobertas e fixas'],
      ['15º', 'andar'],
    ],
    argumento: 'Uma reforma completa, armários novos embutidos e uma sala ampla que se abre para a varanda. Espaço para a família crescer, dentro de um condomínio com lazer de clube.',
    destaquesHome: ['cozinha-bancada', 'sala-integrada', 'suite-principal'],
    ambientes: [
      {
        titulo: 'Sala e varanda',
        texto: 'Sala ampla, com estar e jantar integrados, aberta para a varanda. Do 15º andar, a vista acompanha o dia inteiro.',
        fotos: [['sala-estar', 'Sala de estar e jantar'], ['varanda', 'Varanda'], ['sala-jantar', 'Jantar integrado à sala'], ['sala-tv', 'Estar com TV'], ['sala-integrada', 'Sala integrada'], ['sala-ambientes', 'Ambientes da sala'], ['sala-buffet', 'Jantar e buffet']],
      },
      {
        titulo: 'Cozinha gourmet',
        texto: 'Cozinha reformada, com bancada para refeições, armários planejados e espaço para receber enquanto se cozinha.',
        fotos: [['cozinha-bancada', 'Cozinha com bancada'], ['cozinha-gourmet', 'Cozinha gourmet'], ['cozinha', 'Cozinha'], ['cozinha-churrasqueira', 'Cozinha'], ['cozinha-pia', 'Pia e cooktop'], ['cozinha-armarios', 'Armários planejados']],
      },
      {
        titulo: 'Quatro dormitórios, duas suítes',
        texto: 'Suíte principal com armários e acesso ao banho; mais três dormitórios, um deles também suíte. Armários novos embutidos.',
        fotos: [['suite-principal', 'Suíte principal'], ['suite-principal-2', 'Suíte principal'], ['closet-corredor', 'Armários da suíte'], ['dormitorio-1', 'Dormitório'], ['dormitorio-1-painel', 'Dormitório'], ['dormitorio-2', 'Dormitório'], ['dormitorio-3', 'Dormitório'], ['dormitorio-3-armarios', 'Dormitório com armários']],
      },
      {
        titulo: 'Banheiros e lavanderia',
        texto: 'Três banheiros e lavanderia separada, com área de serviço organizada.',
        fotos: [['banheiro-social', 'Banheiro'], ['banheiro-suite', 'Banheiro da suíte'], ['banheiro-bancada', 'Bancada'], ['banheiro-2', 'Banheiro'], ['banheiro-2-pia', 'Banheiro'], ['lavanderia', 'Lavanderia'], ['area-servico', 'Área de serviço']],
      },
    ],
    diferenciais: [
      ['Reformado', 'Pronto para morar, com armários novos embutidos.'],
      ['Duas vagas cobertas e fixas', 'Sem rodízio nem disputa por vaga na garagem.'],
      ['15º andar', 'Luz natural e vista a partir da sala e da varanda.'],
      ['Cozinha gourmet', 'Integrada ao convívio, com bancada para refeições.'],
    ],
    condominio: {
      nome: 'Condomínio Neo Milano',
      texto: 'Lazer completo para todas as idades, sem sair de casa.',
      itens: ['2 piscinas', 'Academia', 'Quadra poliesportiva', 'Salão de jogos', 'Salão de festas', 'Churrasqueira', 'Sauna', 'Sala de massagem', 'Brinquedoteca'],
      fotos: [],
    },
    entorno: [],
    ficha: [
      ['Valor', 'R$ 1.800.000'],
      ['Área', '126 m²'],
      ['Dormitórios', '4, sendo 2 suítes'],
      ['Banheiros', '3'],
      ['Vagas', '2 cobertas e fixas'],
      ['Andar', '15º'],
      ['Condomínio', 'R$ 2.190/mês'],
      ['IPTU', 'R$ 604'],
    ],
    fotoCredito: null,
  },
  {
    slug: 'apartamento-55m2-freguesia-do-o',
    pasta: 'familia-55',
    nomeCurto: 'Condomínio Família · 55 m²',
    rotulo: 'Apartamento com sacada · Freguesia do Ó',
    bairro: 'Freguesia do Ó',
    regiao: 'Zona Norte · São Paulo',
    localTexto: 'Rua Jacaré-Copaíba, Freguesia do Ó',
    titulo: '[55 m²] com sacada aberta para a cidade, por [R$ 424 mil].',
    tituloCurto: '55 m² com sacada e lazer completo',
    linha: 'Dois dormitórios, sendo uma suíte, sala em dois ambientes com sacada e um condomínio com lazer completo.',
    preco: 'R$ 424.000',
    precoNumero: 424000,
    capa: 'sala-sacada',
    fatos: [
      ['55 m²', 'úteis'],
      ['2 dorm.', '1 suíte'],
      ['1', 'banheiro'],
      ['1 vaga', 'coberta'],
    ],
    argumento: 'Documentação em ordem, aceita financiamento e um condomínio com portaria 24 horas, piscina e academia. Conforto, segurança e lazer em um só lugar.',
    ambientes: [
      {
        titulo: 'Sala com sacada',
        texto: 'Sala em dois ambientes, com piso laminado, que se abre para a sacada. Andar mediano, com vista para o bairro.',
        fotos: [['sala-sacada', 'Sala com acesso à sacada'], ['vista', 'Vista da sacada'], ['sacada', 'Sacada'], ['sacada-porta', 'Sacada'], ['sacada-pia', 'Sacada com pia'], ['sala', 'Sala'], ['sala-entrada', 'Entrada']],
      },
      {
        titulo: 'Cozinha e lavanderia',
        texto: 'Cozinha com armários planejados e lavanderia separada.',
        fotos: [['cozinha', 'Cozinha com armários planejados'], ['cozinha-2', 'Cozinha'], ['cozinha-3', 'Cozinha'], ['lavanderia', 'Lavanderia']],
      },
      {
        titulo: 'Dormitórios',
        texto: 'Dois dormitórios, sendo uma suíte, com janelas voltadas para fora.',
        fotos: [['suite', 'Suíte'], ['dormitorio', 'Dormitório'], ['dormitorio-2', 'Dormitório'], ['corredor', 'Circulação'], ['banheiro', 'Banheiro']],
      },
    ],
    diferenciais: [
      ['Documentação em ordem', 'Aceita financiamento bancário.'],
      ['Sacada', 'Sala em dois ambientes integrada à sacada.'],
      ['Armários planejados', 'Cozinha pronta para o dia a dia.'],
      ['Vaga coberta', 'Uma vaga de garagem coberta.'],
    ],
    condominio: {
      nome: 'Condomínio Família',
      texto: 'Portaria 24 horas e lazer completo: piscina, churrasqueira, salão de festas, salão de jogos, playground e academia.',
      itens: ['Portaria 24 horas', 'Piscina', 'Academia', 'Churrasqueira', 'Salão de festas', 'Salão de jogos', 'Playground'],
      fotos: lazerFamilia,
    },
    entorno: entornoFamilia,
    ficha: [
      ['Valor', 'R$ 424.000'],
      ['Área', '55 m² úteis'],
      ['Dormitórios', '2, sendo 1 suíte'],
      ['Banheiros', '1'],
      ['Vagas', '1 coberta'],
      ['Andar', 'Mediano'],
      ['Condomínio', 'R$ 550/mês'],
      ['Financiamento', 'Aceita'],
    ],
    fotoCredito: 'Fotos de divulgação da imobiliária parceira.',
  },
  {
    slug: 'apartamento-52m2-freguesia-do-o',
    pasta: 'familia-52',
    nomeCurto: 'Condomínio Família · 52 m²',
    rotulo: 'Pronto para morar · Freguesia do Ó',
    bairro: 'Freguesia do Ó',
    regiao: 'Zona Norte · São Paulo',
    localTexto: 'Rua Jacaré-Copaíba, Freguesia do Ó',
    titulo: '[52 m²] prontos para morar, com [dois banheiros] e fechadura digital.',
    tituloCurto: '52 m² prontos para morar',
    linha: 'Dois dormitórios, sendo uma suíte, armários planejados e sala integrada à sacada, em um condomínio com lazer completo.',
    preco: 'R$ 450.000',
    precoNumero: 450000,
    capa: 'sala-sacada',
    fatos: [
      ['52 m²', 'privativos'],
      ['2 dorm.', '1 suíte'],
      ['2', 'banheiros'],
      ['1 vaga', 'coberta'],
    ],
    argumento: 'Armários planejados, aquecedor novo e banheiros com box instalado: é chegar e morar. Mesmo condomínio do apartamento de 55 m², com uma suíte completa e um segundo banheiro.',
    ambientes: [
      {
        titulo: 'Sala integrada à sacada',
        texto: 'Sala ampla para dois ambientes, integrada à sacada, com boa entrada de luz.',
        fotos: [['sala-sacada', 'Sala integrada à sacada'], ['sacada', 'Sacada'], ['sacada-pia', 'Sacada com pia'], ['sala', 'Sala'], ['corredor', 'Entrada']],
      },
      {
        titulo: 'Cozinha funcional',
        texto: 'Cozinha com armários planejados e área de serviço equipada com aquecedor novo.',
        fotos: [['cozinha', 'Cozinha com armários planejados'], ['cozinha-sala', 'Cozinha e sala'], ['cozinha-cooktop', 'Cooktop e forno'], ['lavanderia', 'Área de serviço']],
      },
      {
        titulo: 'Dormitórios e banheiros',
        texto: 'Dois dormitórios com armários, sendo uma suíte. Dois banheiros com box instalado.',
        fotos: [['suite', 'Suíte'], ['dormitorio', 'Dormitório'], ['armarios', 'Armários planejados'], ['armarios-2', 'Armários'], ['banheiro', 'Banheiro'], ['banheiro-2', 'Banheiro']],
      },
    ],
    diferenciais: [
      ['Pronto para morar', 'Móveis planejados na cozinha e nos dormitórios.'],
      ['Dois banheiros', 'Suíte completa e banheiro social, ambos com box.'],
      ['Fechadura digital', 'Na entrada principal.'],
      ['Aquecedor novo', 'Na área de serviço.'],
    ],
    condominio: {
      nome: 'Condomínio Família',
      texto: 'Portaria e segurança 24 horas, com lazer para todas as idades.',
      itens: ['Portaria 24 horas', 'Piscina', 'Academia equipada', 'Churrasqueira', 'Salão de festas', 'Salão de jogos', 'Playground'],
      fotos: lazerFamilia,
    },
    entorno: entornoFamilia,
    ficha: [
      ['Valor', 'R$ 450.000'],
      ['Área', '52 m² privativos'],
      ['Dormitórios', '2, sendo 1 suíte'],
      ['Banheiros', '2'],
      ['Vagas', '1 coberta'],
      ['Andar', 'Intermediário'],
      ['Condomínio', 'R$ 550/mês'],
      ['Financiamento', 'Aceita'],
    ],
    fotoCredito: 'Fotos de divulgação da imobiliária parceira.',
  },
];

export const processo = [
  ['Conversa', 'Entender o que você procura: região, tamanho, prazo e forma de pagamento.'],
  ['Visita', 'Ronald acompanha a visita e mostra o imóvel e o condomínio com calma.'],
  ['Documentação', 'Com formação em Direito, ele ajuda a verificar documentos e condições antes da proposta.'],
  ['Proposta', 'Negociação e acompanhamento até a assinatura.'],
];
