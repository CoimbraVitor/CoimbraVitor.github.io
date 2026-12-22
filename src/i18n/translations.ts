export type PageId = 'home' | 'vitrip' | 'grpc' | 'f1' | 'hamburgueria';

export interface PageMetaPT {
  title: string;
  description: string;
}

export const PT_META: Record<PageId, PageMetaPT> = {
  home: {
    title: 'Vitor Coimbra — Engenheiro de Software Full-Stack',
    description:
      'Portfólio de engenharia de Vitor Coimbra — Engenheiro de Software Full-Stack desenvolvendo aplicações web ponta a ponta, APIs REST e OAuth 2.0 seguras, integrações de busca e sistemas de IA fundamentados.',
  },
  vitrip: {
    title: 'Estudo de Caso ViTrip — Vitor Coimbra',
    description:
      'Estudo de caso de arquitetura, segurança e RAG do ViTrip: PWA Full-Stack de viagem com Arquitetura Hexagonal, Supabase pgvector, BYOK AES-256-GCM e 75 testes automatizados.',
  },
  grpc: {
    title: 'Estudo de Caso gRPC vs. REST — Vitor Coimbra',
    description:
      'Benchmark empírico controlado (8.000 observações) comparando gRPC (HTTP/2 + Protobuf) e REST (HTTP/1.1 + JSON) em Go 1.24 com validação estatística em Python.',
  },
  f1: {
    title: 'Estudo de Caso Chatbot Híbrido de Fórmula 1 — Vitor Coimbra',
    description:
      'Estudo de caso do Chatbot Híbrido de Fórmula 1 combinando pipeline FastF1 → Parquet com roteamento determinístico e fallback para LLM local Qwen2.5-1.5B-Instruct.',
  },
  hamburgueria: {
    title: 'Estudo de Caso Tonin Burguer (23 Padrões GoF em Java) — Vitor Coimbra',
    description:
      'Implementação de referência em Java de todos os 23 padrões GoF em um único domínio com JUnit 5 no CI, diagramas PlantUML e análise crítica de trade-offs arquiteturais.',
  },
};

export const PT_COMMON: Record<string, string> = {
  'skip.main': 'Pular para o conteúdo principal',
  'nav.projects': 'Projetos',
  'nav.impact': 'Impacto',
  'nav.stack': 'Stack',
  'footer.copy': '© 2026 Vitor Coimbra · Juiz de Fora, MG — Brasil',
  'cs.back': '← Voltar para projetos em destaque',
  'cs.demo': 'Demo Interativa ↗',
  'cs.source': 'Ver Código no GitHub ↗',
  'cs.next.vitrip': 'Próximo Estudo de Caso: ViTrip — PWA de Viagem com IA →',
  'cs.next.grpc': 'Próximo Estudo de Caso: Benchmark gRPC vs. REST →',
  'cs.next.f1': 'Próximo Estudo de Caso: Chatbot Híbrido de Fórmula 1 →',
  'cs.next.hamburgueria': 'Próximo Estudo de Caso: Tonin Burguer — 23 Padrões GoF →',
};

export const PT_PAGES: Record<PageId, Record<string, string>> = {
  home: {
    'hero.eyebrow': 'Engenheiro de Software Full-Stack · Web, APIs Backend & IA Aplicada',
    'hero.lead':
      'Desenvolvo aplicações web ponta a ponta, integrações backend confiáveis e recursos práticos de IA — unindo resultados claros de negócio com arquitetura limpa, segurança e verificação automatizada.',
    'hero.cta': 'Ver Estudos de Caso ↓',
    'hero.location': 'Juiz de Fora, MG — Brasil',
    'snap.title': 'Histórico de Engenharia Verificado',
    'snap.status': 'Prod & CI',
    'snap.s1': 'Redução no tempo de deploy (1 min → 10 s) liderando a migração Java 8 → 17 na NVOIP',
    'snap.s2': 'Menos retrabalho manual dos clientes via integrações REST e webhooks com Zapier e Make',
    'snap.s3': 'Amostras em benchmark controlado em Go provando gRPC 60,6–62,8% mais rápido (p < 0,0001)',
    'snap.s4': 'Testes unitários automatizados, gate de arquitetura no CI e 8 migrations SQL RLS no ViTrip',

    'sec.projects.kicker': '01 / Projetos de Engenharia em Destaque',
    'sec.projects.heading': 'Sistemas Construídos, Medidos e Documentados',
    'sec.projects.note':
      'Repositórios públicos MIT com GitHub Actions CI verde, resumos claros de problema e trade-offs de arquitetura.',

    'vitrip.kicker': 'Destaque · Demo ao Vivo',
    'vitrip.ci': '75 Testes · arch:check CI',
    'vitrip.title': 'ViTrip — PWA Full-Stack de Viagem com IA',
    'vitrip.desc':
      'Organizador de viagem mobile-first que mantém roteiros, mapas e comprovantes em PDF acessíveis mesmo sem internet — com um assistente de IA que responde estritamente com base nos seus documentos enviados, exibindo citações.',
    'vitrip.tech':
      '<strong style="color:var(--text);">Profundidade técnica:</strong> Arquitetura Hexagonal validada por gate automático no CI (<code>npm run arch:check</code>), RAG isolado por viagem com <code>pgvector</code> e extração local via <code>unpdf</code>, 8 migrations SQL com Row Level Security e credenciais BYOK criptografadas com AES-256-GCM.',
    'vitrip.cta.case': 'Ler Estudo de Caso →',
    'vitrip.cta.demo': 'Demo Interativa (Sem Login) ↗',
    'vitrip.diag.label': 'Arquitetura de Fronteiras Hexagonais',
    'vitrip.diag.n1.t': 'Next.js 15 App Router · PWA Offline',
    'vitrip.diag.n1.s': 'React 19 · Mapas Leaflet · Carteira de Viagem',
    'vitrip.diag.n2.t': 'Núcleo de Domínio & Portas (TS Puro)',
    'vitrip.diag.n2.s': 'Zero imports de framework · gate de CI',
    'vitrip.diag.a1.s': '8 migrations SQL',
    'vitrip.diag.a2.s': 'unpdf + citações',
    'vitrip.diag.a3.s': 'AES-256-GCM',
    'vitrip.spec1.k': 'Segurança',
    'vitrip.spec2.k': 'Testes',
    'vitrip.spec2.v': '75 passando',
    'vitrip.spec3.k': 'Demo',
    'vitrip.spec3.v': 'Sem login',

    'grpc.kicker': 'Pesquisa Empírica',
    'grpc.ci': 'CI Verde',
    'grpc.title': 'gRPC vs. REST — Benchmark Empírico de Latência',
    'grpc.desc':
      'Estudo baseado em dados reais mostrando quando APIs binárias (gRPC) realmente superam APIs JSON REST em diferentes tamanhos de payload — substituindo achismos por 8.000 medições controladas.',
    'grpc.vis.cap': 'Latência 100 KB – 4 MB (p < 0,0001)',
    'grpc.cta': 'Ler Estudo de Caso →',

    'f1.kicker': 'IA Aplicada',
    'f1.ci': 'CI Verde',
    'f1.title': 'Chatbot Híbrido de IA para Fórmula 1',
    'f1.desc':
      'Assistente de automobilismo que responde estatísticas exatas de corrida a partir de dados estruturados em vez de deixar a LLM chutar — reservando o modelo local para perguntas abertas.',
    'f1.vis.cap': 'Roteamento Híbrido de Consultas',
    'f1.vis.n1': 'Estatísticas → FastF1/Parquet',
    'f1.vis.n2': 'Perguntas Abertas → Qwen2.5-1.5B',
    'f1.cta': 'Ler Estudo de Caso →',

    'gof.kicker': 'Arquitetura Java',
    'gof.ci': 'JUnit 5 CI',
    'gof.title': 'Tonin Burguer — 23 Padrões de Projeto GoF',
    'gof.desc':
      'Implementação de referência em Java aplicando todos os 23 padrões clássicos GoF em um único domínio coeso — com testes automatizados e notas honestas sobre quando código mais simples vence.',
    'gof.vis.cap': 'Cobertura Verificada de Padrões',
    'gof.p1': '5 Criacionais',
    'gof.p2': '7 Estruturais',
    'gof.p3': '11 Comportamentais',
    'gof.cta': 'Ler Estudo de Caso →',

    'sec.impact.kicker': '02 / Impacto em Produção',
    'sec.impact.heading': 'Sistemas Entregues e Resultados Mensuráveis',
    'sec.impact.note':
      'Entregas reais em produção abrangendo sistemas web corporativos e APIs de telefonia em nuvem (VoIP).',

    'levty.role': 'Engenheiro de Software',
    'levty.date': 'Ago 2025 – Atual',
    'levty.summary':
      'Desenvolvimento ponta a ponta de sistemas web corporativos — do alinhamento técnico com clientes e lideranças até a entrega em produção.',
    'levty.b1':
      'Desenvolvimento, evolução e manutenção de interfaces web corporativas interativas com <strong style="color:var(--text);">JavaScript e React</strong>.',
    'levty.b2':
      'Desenho e integração de <strong style="color:var(--text);">APIs REST</strong> conectando fluxos internos de negócio a serviços corporativos externos.',
    'levty.b3':
      'Implementação e ajuste de indexação e buscas com <strong style="color:var(--text);">Elasticsearch</strong> para consultas operacionais rápidas e confiáveis.',

    'nvoip.role': 'Desenvolvedor Backend',
    'nvoip.date': 'Jul 2024 – Ago 2025',
    'nvoip.summary':
      'Plataforma de telefonia em nuvem (VoIP) fornecendo APIs de voz e mensageria em produção.',
    'nvoip.b1':
      '<strong style="color:var(--text);">Deploys Mais Rápidos:</strong> liderei a migração estrutural de Java 8 → Java 17, reduzindo o tempo de deploy em <span class="hl">83% (1 min → 10 s)</span>.',
    'nvoip.b2':
      '<strong style="color:var(--text);">Autenticação Centralizada:</strong> arquitetei um Authorization Server OAuth 2.0 / JWT com Spring Security e Spring Authorization Server, unificando políticas de refresh token entre serviços.',
    'nvoip.b3':
      '<strong style="color:var(--text);">Automação de Fluxos de Clientes:</strong> liderei integrações via API REST e webhooks com Zapier e Make, reduzindo o retrabalho operacional dos clientes em <span class="hl">30%</span>.',
    'nvoip.b4':
      '<strong style="color:var(--text);">Cobrança Multicanal:</strong> evoluí o motor de assinaturas para suportar <strong style="color:var(--text);">PIX, boleto e cartão de crédito (Cielo)</strong> aplicando Clean Code, SOLID, MySQL e PostgreSQL.',

    'sec.stack.kicker': '03 / Stack Principal & Formação',
    'sec.stack.heading': 'Tecnologias e Práticas de Engenharia',
    'sec.stack.note':
      'Tecnologias centrais utilizadas em sistemas em produção e repositórios públicos verificados.',
    'stack.c1': 'Backend & Segurança',
    'stack.c2': 'Frontend & Full-Stack',
    'stack.c3': 'IA Aplicada & Práticas de Engenharia',
    'edu.title': 'Bacharelado em Engenharia de Software — Uniacademia',
    'edu.desc':
      'Foco em arquitetura de software, engenharia de requisitos, bancos de dados, algoritmos, qualidade de software e pesquisa empírica de desempenho de APIs (<code>gRPC vs. REST</code>).',
    'edu.date': '2023 – 2027 (Previsão)',
  },

  vitrip: {
    'badge.cat': 'Estudo de Caso Principal',
    'badge.ci': '75 Testes Unitários · arch:check CI',
    'title': 'ViTrip — PWA Full-Stack de Viagem com IA',
    'lead':
      'Organizador de viagens mobile-first que mantém roteiros, mapas e comprovantes PDF acessíveis offline — combinado a um assistente de IA fundamentado estritamente nos documentos de cada viagem, com citações.',
    'm1.k': 'Arquitetura',
    'm1.v': 'Hexagonal + arch:check',
    'm2.k': 'Verificação',
    'm2.v': '75 testes · CI verde',
    'm3.k': 'Segurança',
    'm3.v': '8 SQL RLS + AES-256-GCM',
    'm4.k': 'Demo & Código',

    's1.h': '1. Contexto e Problema',
    's1.p1':
      'Durante viagens internacionais, passageiros lidam com confirmações de voo, vouchers de hotel em PDF e roteiros espalhados por e-mails e aplicativos — precisando de códigos de reserva exatamente em aeroportos ou imigração sem sinal estável.',
    's1.p2':
      'Wrappers genéricos de IA falham em três pontos práticos: param de funcionar offline, misturam ou alucinam dados de reserva quando a busca vetorial não é bem isolada e acoplam SDKs de UI/banco diretamente nas regras de negócio. O ViTrip foi projetado para resolver os três problemas com guardrails verificáveis e uma demo interativa sem login (<a class="link-accent" href="https://vi-trip.vercel.app/demo" target="_blank" rel="noopener noreferrer">vi-trip.vercel.app/demo</a>) com custo zero de tokens.',

    's2.h': '2. Arquitetura e Decisões Principais',
    's2.p1':
      'O ViTrip aplica <strong>Arquitetura Hexagonal (Ports &amp; Adapters)</strong> mantendo o núcleo de domínio em TypeScript puro, sem nenhum import de Next.js, Supabase ou SDK do Gemini. Em vez de depender apenas de convenção humana, um gate automatizado (<code>npm run arch:check</code>) roda no CI e bloqueia violações de fronteira.',
    'd.n1.t': 'Camada de Entrada: Next.js 15 App Router · React 19 · Leaflet · Carteira de Viagem PWA Offline',
    'd.n1.s': 'UI mobile-first + acesso offline a documentos via Service Worker',
    'd.n2.t': 'Núcleo de Domínio & Portas de Aplicação (TypeScript Puro)',
    'd.n2.s': 'Validado no CI via npm run arch:check — zero imports externos de framework',
    'd.a1.s': 'Auth + 8 migrations SQL RLS',
    'd.a2.t': 'RAG Isolado com pgvector',
    'd.a2.s': 'unpdf → match_document_chunks',
    'd.a3.t': 'Adaptador BYOK & Gemini',
    'd.a3.s': 'AES-256-GCM + idempotência',
    's2.b1':
      '<strong>RAG em PDF com Isolamento por Usuário e Viagem:</strong> vouchers enviados têm o texto extraído localmente com <code>unpdf</code>, fragmentado e consultado via <code>match_document_chunks</code> filtrado estritamente por <code>trip_id</code> e <code>user_id</code>, retornando respostas com citações.',
    's2.b2':
      '<strong>Segurança Real (RLS + BYOK):</strong> o acesso ao banco é isolado por Row Level Security em 8 migrations SQL versionadas. Chaves próprias de API (BYOK) do Gemini são criptografadas em repouso com <strong>AES-256-GCM</strong>, somadas a proteção de idempotência.',
    's2.b3':
      '<strong>Carteira de Viagem Offline-First:</strong> o Service Worker PWA mantém roteiros e comprovantes essenciais legíveis sem roaming de dados.',
    'tradeoff.t': 'Trade-off Principal',
    'tradeoff.p':
      'Exigir fronteiras Hexagonais adiciona código de adaptadores comparado a chamar o Supabase direto em Server Components. O retorno compensa: as regras de domínio rodam sob testes unitários rápidos (75 testes sem subir banco) e eliminam acoplamento forte a fornecedores.',

    's3.h': '3. Verificação e Provas',
    'th1': 'Camada de Verificação',
    'th2': 'Implementação',
    'th3': 'Prova',
    'r1.c1': 'Fronteiras de Arquitetura',
    'r1.c2': 'Verificador automático de grafo de imports (<code>npm run arch:check</code>)',
    'r1.c3': 'Validado no CI',
    'r2.c1': 'Isolamento de Dados',
    'r2.c2': 'Políticas de Row Level Security no PostgreSQL',
    'r2.c3': '8 Migrations SQL',
    'r3.c1': 'Criptografia de Segredos',
    'r3.c2': 'Credenciais BYOK em repouso com AES-256-GCM + idempotência',
    'r3.c3': 'Validado em Testes',
    'r4.c1': 'Suíte Automatizada',
    'r4.c2': 'Testes unitários cobrindo domínio, formatação de RAG e criptografia',
    'r4.c3': '75 Testes Passando',
    'r5.c1': 'Avaliação Interativa',
    'r5.c2': 'Experiência completa sem cadastro e custo zero de tokens',
  },

  grpc: {
    'badge.cat': 'Pesquisa Empírica de Sistemas',
    'badge.ci': 'go vet · go build · py_compile CI',
    'title': 'gRPC vs. REST — Benchmark Empírico de Latência',
    'lead':
      'Experimento controlado em Go 1.24 com 8.000 medições de alta resolução entre payloads de 1 KB e 4 MB para medir — com rigor estatístico — quando o gRPC realmente supera o REST.',
    'm1.k': 'Amostras',
    'm1.v': '8.000 medições válidas',
    'm2.k': 'Ganho de Latência',
    'm2.v': '-60,6% a -62,8%',
    'm3.k': 'Redução de Payload',
    'm3.v': '29% – 30% menor',
    'm4.k': 'Validação',
    'm4.v': 'p < 0,0001 · CI verde',

    's1.h': '1. Contexto e Problema',
    's1.p1':
      'Equipes frequentemente debatem a troca de REST (HTTP/1.1 + JSON) por gRPC (HTTP/2 + Protocol Buffers) em comunicação entre serviços internos. Muitos benchmarks de internet usam poucas amostras, ignoram assimetria estatística ou escondem o custo fixo em payloads pequenos.',
    's1.p2':
      'Este estudo — desenvolvido junto à minha pesquisa acadêmica no Bacharelado em Engenharia de Software na Uniacademia — isola a latência de serialização e transporte em quatro faixas determinísticas (<code>1 KB</code>, <code>100 KB</code>, <code>1 MB</code> e <code>4 MB</code>) com relógio monotônico de hardware e testes estatísticos não paramétricos.',

    's2.h': '2. Metodologia e Resultados Empíricos',
    's2.p1':
      'Servidores e clientes foram escritos em <strong>Go 1.24</strong> com payloads determinísticos idênticos e medição monotônica de alta resolução (<code>mach_absolute_time</code> / <code>QueryPerformanceCounter</code>). As distribuições são analisadas em Python via <strong>Kolmogorov-Smirnov</strong> (normalidade), <strong>Levene</strong> (homogeneidade de variância), <strong>Mann-Whitney U</strong> e <strong>Kruskal-Wallis</strong>.',
    'd.cap': 'Comparativo Empírico de Latência (8.000 Observações)',
    'd.t1': 'Payload de 1 KB — Empate Prático',
    'd.t2': 'Payloads de 100 KB a 4 MB — Vantagem Decisiva do gRPC (p < 0,0001)',
    'd.sub': 'Codificação binária Protobuf reduziu o tamanho do payload trafegado em 29%–30% frente ao JSON',

    'th1': 'Faixa de Payload',
    'th2': 'Resultado Observado',
    'th3': 'Validação Estatística',
    'r1.c2': 'Empate prático (<span class="mono">0,0405 ms</span> gRPC vs <span class="mono">0,0403 ms</span> REST)',
    'r1.c3': 'Overhead fixo de transporte domina a serialização',
    'r2.c2': 'gRPC <strong style="color:var(--accent);">60,6% a 62,8% mais rápido</strong> que REST',
    'r2.c3': 'p < 0,0001 (Mann-Whitney / Kruskal-Wallis)',
    'r3.c1': 'Tamanho do Payload',
    'r3.c2': 'Protobuf reduziu o volume trafegado em <strong style="color:var(--text);">29% – 30%</strong>',
    'r3.c3': 'Comparação determinística de schema em todas as faixas',

    'tradeoff.t': 'Trade-off de Engenharia',
    'tradeoff.p':
      'Em APIs pequenas (~1 KB) — especialmente públicas ou consumidas por navegador — a simplicidade de depuração e ecossistema do REST compensa diferenças irrelevantes de microssegundos. A partir de payloads maiores (100 KB+), o gRPC entrega redução decisiva e estatisticamente significativa de latência e banda.',

    's3.h': '3. Verificação e Reprodutibilidade',
    's3.b1':
      '<strong>Pipeline de CI Automatizado:</strong> o GitHub Actions executa <code>go vet</code>, <code>go build</code> e <code>py_compile</code> a cada push garantindo integridade de compilação e dos scripts estatísticos.',
    's3.b2':
      '<strong>Rigor Não Paramétrico:</strong> como distribuições de latência não seguem normalidade (confirmado via Kolmogorov-Smirnov) e apresentam variâncias distintas (Levene), as comparações usam testes baseados em postos em vez de médias simples enganosas.',
  },

  f1: {
    'badge.cat': 'IA Aplicada & Pipeline de Dados',
    'badge.ci': 'CI Verde',
    'title': 'Chatbot Híbrido de IA para Fórmula 1',
    'lead':
      'Assistente de automobilismo que direciona estatísticas objetivas de corrida para um pipeline estruturado FastF1 → Parquet em vez de deixar uma LLM chutar — combinando precisão factual com conversa natural.',
    'm1.k': 'Padrão Central',
    'm1.v': 'Híbrido Determinístico / LLM',
    'm2.k': 'Pipeline de Dados',
    'm2.v': 'FastF1 → Parquet',
    'm3.k': 'Modelo Local',
    'm4.k': 'Verificação',
    'm4.v': 'CI Verde · Racional Documentado',

    's1.h': '1. Contexto e Problema',
    's1.p1':
      'Quem acompanha Fórmula 1 faz dois tipos bem diferentes de pergunta: consultas numéricas exatas (<em>"Quem venceu determinado GP?"</em>, tempos de volta, classificação) e perguntas conceituais abertas (<em>"Como o DRS impacta ultrapassagens?"</em>).',
    's1.p2':
      'Enviar consultas objetivas diretamente a um modelo pequeno gera alucinações confiantes — tempos inventados ou vencedores incorretos. O foco de engenharia foi evitar alucinação na arquitetura, decidindo <strong>quando não usar uma LLM</strong>.',

    's2.h': '2. Arquitetura e Roteamento Híbrido',
    's2.p1':
      'O backend separa ingestão offline de roteamento em tempo de requisição. Dados oficiais são coletados com <strong>FastF1</strong> e salvos em arquivos colunares <strong>Parquet</strong> para consultas rápidas. A camada em Flask analisa a intenção da pergunta: consultas objetivas vão para handlers determinísticos, enquanto perguntas abertas seguem para o modelo local do Hugging Face (<code>Qwen2.5-1.5B-Instruct</code>).',
    'd.n1.t': 'Interface Web de Chat (HTML / CSS / JavaScript)',
    'd.n1.s': 'Pergunta do usuário enviada para a API backend',
    'd.n2.t': 'Roteador Híbrido Flask',
    'd.n2.s': 'Classifica estatísticas exatas de corrida vs. perguntas abertas',
    'd.a1.t': 'Caminho Estruturado Determinístico',
    'd.a1.s': 'Consultas exatas em FastF1 → Parquet (0% alucinação)',
    'd.a2.t': 'Fallback para LLM Local',
    'd.a2.s': 'Hugging Face Qwen2.5-1.5B-Instruct (perguntas abertas)',
    'tradeoff.t': 'Trade-off Principal',
    'tradeoff.p':
      'Rodar um modelo local compacto (<code>Qwen2.5-1.5B-Instruct</code>) elimina custos por token e dependências de API externa, trocando parte da amplitude de raciocínio de modelos maiores. Delegar consultas factuais ao Parquet torna um modelo 1.5B confiável e viável.',

    's3.h': '3. Verificação e Provas',
    'th1': 'Área',
    'th2': 'Controle de Engenharia',
    'th3': 'Status',
    'r1.c1': 'Precisão Factual',
    'r1.c2': 'Consultas estruturadas resolvidas direto nos arquivos FastF1 Parquet',
    'r1.c3': 'Determinístico',
    'r2.c1': 'Racional Técnico',
    'r2.c2': 'Fronteiras de roteamento híbrido e trade-offs documentados no repositório',
    'r2.c3': 'Documentado',
    'r3.c1': 'Integração Contínua',
    'r3.c2': 'Pipeline no GitHub Actions validando a base Python',
    'r3.c3': 'CI Verde',
  },

  hamburgueria: {
    'badge.cat': 'Referência de Arquitetura Java',
    'badge.ci': 'JUnit 5 · mvn -B test CI',
    'title': 'Tonin Burguer — 23 Padrões de Projeto GoF em Java',
    'lead':
      'Implementação coesa em Java de todos os 23 padrões Gang of Four dentro de um único domínio de pedidos — acompanhada de testes JUnit 5 no CI, diagramas PlantUML e críticas sinceras sobre over-engineering.',
    'm1.k': 'Cobertura',
    'm1.v': '23 / 23 Padrões GoF',
    'm2.k': 'Testes',
    'm2.v': 'JUnit 5 · mvn -B test',
    'm3.k': 'Modelagem',
    'm3.v': 'Diagrama de Classes PlantUML',
    'm4.k': 'Princípios',
    'm4.v': 'SOLID & Clean Code',

    's1.h': '1. Contexto e Problema',
    's1.p1':
      'Tutoriais de design patterns normalmente apresentam exemplos isolados de 20 linhas que nunca interagem, dificultando entender como padrões colaboram — ou pior, incentivando desenvolvedores a forçar padrões desnecessários em produção.',
    's1.p2':
      'O Tonin Burguer reúne todos os 23 padrões Gang of Four em um único domínio de hamburgueria para que cada padrão possa ser inspecionado em contexto, testado automaticamente e avaliado de forma crítica frente a alternativas mais simples.',

    's2.h': '2. Organização dos Padrões e Trade-offs Reais',
    'th1': 'Categoria',
    'th2': 'Qtd.',
    'th3': 'Padrões e Lente Prática de Produção',
    'r1.c1': 'Criacionais',
    'r1.c3':
      'Singleton, Factory Method, Abstract Factory, Builder, Prototype — alto valor em montagem complexa de objetos (Builder/Factory), enquanto Singleton cru frequentemente prejudica a testabilidade.',
    'r2.c1': 'Estruturais',
    'r2.c3':
      'Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy — altíssimo uso no dia a dia de integrações backend (Adapter, Facade, Decorator, Proxy).',
    'r3.c1': 'Comportamentais',
    'r3.c3':
      'Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor — Strategy, State e Observer brilham em regras de negócio; Interpreter/Visitor raramente se justificam fora de engines específicas.',
    'tradeoff.t': 'Crítica Honesta a Over-Engineering',
    'tradeoff.p':
      'Implementar todos os 23 padrões juntos tem propósito intencional de estudo comparativo e referência — <strong>não</strong> é receita para serviços em produção. O repositório documenta abertamente onde cada padrão gera indireção desnecessária, criticando inclusive o uso indiscriminado de <strong>Singleton</strong> em produção pelo estado global oculto, acoplamento forte e dificuldade em testes unitários (onde injeção de dependência é muito superior).',

    's3.h': '3. Verificação e Provas',
    's3.b1':
      '<strong>Suíte JUnit 5 no CI:</strong> o GitHub Actions executa <code>mvn -B test</code> a cada push, garantindo o comportamento correto das implementações.',
    's3.b2':
      '<strong>Arquitetura Visual UML:</strong> inclui diagrama de classes em PlantUML mapeando as relações entre entidades e interfaces.',
    's3.b3':
      '<strong>Clean Code &amp; SOLID:</strong> organização padronizada com Maven e separação clara de pacotes por responsabilidade.',
  },
};
