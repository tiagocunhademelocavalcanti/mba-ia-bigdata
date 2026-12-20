import { Course } from '../../types/mba';

export const MODULE_3_COURSES: Course[] = [
  {
    id: 'tendencias-estrategia-mercado-ia',
    code: 'M3-17',
    order: 17,
    moduleId: 'solucoes',
    title: 'Tendências, Estratégia e Mercado em IA e Big Data',
    shortTitle: 'Estratégia e Mercado em IA',
    hours: 30,
    professorId: 'prof-17',
    level: 'Capstone',
    summary:
      'Visão executiva e de mercado para transformar iniciativas de IA e Big Data em vantagem competitiva sustentável: portfólio, ROI, Build vs. Buy, modelos operacionais e tendências globais.',
    syllabus: [
      'Estratégia corporativa orientada a dados e matriz de priorização de casos de uso de IA',
      'Modelagem econômica: ROI, TCO de inferência/treinamento e gestão de portfólio de PoCs',
      'Decisão Build vs. Buy vs. Partner e arquitetura de modelos operacionais (CoE, Hub-and-Spoke)',
      'Tendências de fronteira: Agentes Autônomos, IA Multimodal, Edge AI e ecossistema brasileiro'
    ],
    objectives: [
      'Priorizar iniciativas de IA com base em impacto financeiro, prontidão de dados e risco',
      'Construir business cases realistas contemplando custos ocultos de manutenção e inferência',
      'Estruturar governança, times e cultura para escalar IA além de projetos piloto'
    ],
    competencies: [
      'Estratégia de IA',
      'Business Case & ROI',
      'Build vs. Buy',
      'Operating Model (CoE)',
      'Gestão de Mudança'
    ],
    bibliography: [
      'AGRAWAL, Ajay; GANS, Joshua; GOLDFARB, Avi. Máquinas Preditivas: A Simples Economia da Inteligência Artificial. Alta Books, 2018.',
      'IANSITI, Marco; LAKHANI, Karim R. Competing in the Age of AI. Harvard Business Review Press, 2020.',
      'DAVENPORT, Thomas H.; MITTAL, Nitin. All-In on AI: How Smart Companies Win Big with Artificial Intelligence. HBR Press, 2023.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Da Febre de PoCs ao Portfólio Estratégico de IA',
        durationMinutes: 50,
        summary:
          'Por que a maioria das provas de conceito trava antes da produção e como estruturar um portfólio balanceado de casos de uso.',
        content: [
          'Empresas que tratam IA como "projeto de inovação isolado" acumulam dezenas de protótipos impressionantes em apresentações, mas sem impacto no DRE. Estratégia de IA começa pelo gargalo econômico do negócio: reduzir custo unitário, aumentar conversão, mitigar risco ou criar nova receita.',
          'Uma matriz de priorização madura avalia dois eixos compostos: Valor de Negócio (receita incremental, economia recorrente, diferencial competitivo) e Viabilidade (disponibilidade/qualidade de dados, complexidade de integração ao fluxo operacional e risco regulatório).',
          'Balanceie o portfólio em três horizontes: Vitórias Rápidas (3-6 meses, baixo risco), Transformação de Processos Core (6-12 meses) e Apostas Estratégicas de Fronteira (12-24 meses).'
        ],
        keyTakeaways: [
          'Comece sempre pela decisão de negócio que será melhorada, nunca pelo algoritmo da moda.',
          'Defina a métrica baseline antes de iniciar o piloto — sem baseline, não há prova de ROI.',
          'Integração ao fluxo de trabalho do usuário final vale tanto quanto a acurácia do modelo.'
        ],
        practicalExample: {
          title: 'Matriz de Priorização de Portfólio de IA (Score Ponderado)',
          language: 'framework',
          code: `FRAMEWORK DE PRIORIZAÇÃO — PORTFÓLIO DE IA (0 a 5)
===================================================
1. Impacto Econômico (peso 35%): aumento de margem ou receita mensurável
2. Prontidão dos Dados (peso 25%): dados acessíveis, limpos e sob LGPD
3. Adoção Operacional (peso 20%): sponsor executivo + encaixe no fluxo real
4. Risco & Regulação (peso 20%): reversibilidade de erros e compliance

Regra de Corte:
- Score >= 4.0  -> Prioridade Q1 (Fast-track para produção)
- Score 3.0-3.9 -> Discovery / Saneamento de dados prévio
- Score < 3.0   -> Backlog (não iniciar PoC ainda)`,
          explanation:
            'Um critério transparente evita que projetos sejam escolhidos apenas por entusiasmo momentâneo e alinha TI, Dados e Diretoria.'
        },
        caseStudy: {
          company: 'Varejista Nacional de Moda',
          title: 'Reestruturação do portfólio de IA de 18 PoCs para 4 produtos core',
          scenario:
            'A companhia tinha 18 iniciativas paralelas sem nenhum modelo em produção após 12 meses.',
          impact:
            'Ao concentrar energia em 4 casos prioritários (alocação de estoque, markdown dinâmico, busca semântica e atendimento), gerou R$ 28M em margem incremental no primeiro ano.'
        },
        professorNote:
          'Se o dono do processo de negócio não aceitar colocar a meta do projeto de IA no próprio bônus anual, desconfie: o projeto provavelmente é um experimento de vitrine.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Economia da IA: ROI, TCO e Armadilhas de Custo em Produção',
        durationMinutes: 50,
        summary:
          'Como calcular o Custo Total de Propriedade (TCO) de sistemas de IA tradicionais e generativos, incluindo inferência, dados e manutenção.',
        content: [
          'O erro mais frequente em business cases de IA é estimar apenas o custo de desenvolvimento inicial. Na prática, o TCO de 3 anos inclui: engenharia e rotulagem de dados, infraestrutura de inferência (GPUs ou tokens de API em escala), monitoramento de drift, retreinamento periódico e gestão de mudança.',
          'Na IA Generativa, o custo variável por token escala linearmente com o uso. Roteamento inteligente de modelos (enviar 80% das tarefas simples para modelos rápidos/baratos e 20% complexas para modelos frontier) frequentemente corta custos de API em 60% a 80% sem perda de qualidade.',
          'Meça tanto o ROI financeiro direto (economia de horas, aumento de conversão, redução de inadimplência) quanto indicadores líderes (taxa de adoção semanal, taxa de aceitação das sugestões da IA).'
        ],
        keyTakeaways: [
          'Custo de construção é apenas a ponta do iceberg: inclua inferência, dados e MLOps no TCO.',
          'Model routing e cache semântico são alavancas essenciais de FinOps em IA Generativa.',
          'Acompanhe adoção real: um modelo com 95% de acurácia que o time ignora tem ROI negativo.'
        ],
        practicalExample: {
          title: 'Simulador simples de ROI e Payback de projeto de IA',
          language: 'python',
          code: `def calcular_roi_ia(
    investimento_inicial: float,
    custo_mensal_operacao: float,
    ganho_mensal_estimado: float,
    meses: int = 12,
) -> dict:
    custo_total = investimento_inicial + custo_mensal_operacao * meses
    ganho_total = ganho_mensal_estimado * meses
    lucro_liquido = ganho_total - custo_total
    roi_pct = (lucro_liquido / custo_total) * 100
    margem_mensal = ganho_mensal_estimado - custo_mensal_operacao
    payback = investimento_inicial / margem_mensal if margem_mensal > 0 else float("inf")
    return {"roi_12m_pct": round(roi_pct, 1), "payback_meses": round(payback, 1)}

print(calcular_roi_ia(350_000, 25_000, 95_000))
# {'roi_12m_pct': 75.4, 'payback_meses': 5.0}`,
          explanation:
            'Modelar o custo recorrente de operação separado do CAPEX inicial revela rapidamente se o projeto tem payback saudável.'
        },
        caseStudy: {
          company: 'Operadora de Telefonia',
          title: 'Otimização de custos de copiloto de atendimento com roteamento de modelos',
          scenario:
            'Um assistente de IA para 4.000 atendentes usava um único modelo pesado para todas as requisições, projetando custo anual inviável.',
          impact:
            'A adoção de um classificador leve + roteamento para modelo compacto em perguntas frequentes reduziu o custo de inferência em 71% mantendo CSAT estável.'
        },
        professorNote:
          'CFOs adoram sensibilidade: sempre apresente três cenários no seu business case (conservador, base e otimista) mostrando que o projeto ainda se paga no cenário conservador.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Build vs. Buy, Modelos Operacionais e Cultura Data-Driven',
        durationMinutes: 50,
        summary:
          'Quando construir internamente, quando comprar SaaS e como estruturar times de Dados & IA (Centralizado, Descentralizado ou Hub-and-Spoke).',
        content: [
          'Nenhuma empresa precisa construir tudo do zero. A regra estratégica: compre (Buy) capacidades de suporte e produtividade geral; personalize (Fine-tune/RAG) fluxos críticos sobre modelos fundacionais; construa (Build) algoritmos proprietários onde você possui dados exclusivos e vantagem competitiva central.',
          'Em termos organizacionais, empresas iniciantes costumam centralizar talentos em um Centro de Excelência (CoE) para criar padrões e massa crítica. À medida que amadurecem, o modelo Hub-and-Spoke vence: o Hub define plataforma, governança e carreira, enquanto os Spokes (squads) atuam dentro das áreas de negócio.',
          'Cultura data-driven não significa todos saberem programar: significa decisões relevantes serem debatidas com evidências, experimentos controlados e transparência sobre incertezas.'
        ],
        keyTakeaways: [
          'Diferenciação competitiva real vem da combinação de dados proprietários + execução operacional, não apenas do acesso a APIs públicas.',
          'O modelo Hub-and-Spoke equilibra padronização técnica (Hub) com velocidade e contexto de negócio (Spokes).',
          'Treinar lideranças médias (gestores de área) é o fator mais decisivo para adoção de IA.'
        ],
        practicalExample: {
          title: 'Matriz de Decisão Build vs. Customize vs. Buy',
          language: 'framework',
          code: `DECISÃO ARQUITETURAL DE PRODUTOS DE IA
=======================================
[BUY]       -> Tarefa genérica + sem dado proprietário crítico
               Ex: transcrição de reuniões, revisão gramatical, busca interna padrão

[CUSTOMIZE] -> Fluxo de negócio específico + conhecimento proprietário (RAG/Agentes)
               Ex: copiloto jurídico com contratos internos, suporte técnico especializado

[BUILD]     -> Core do P&L + dados proprietários exclusivos em escala
               Ex: motor de crédito proprietário, precificação dinâmica, antifraude real-time`,
          explanation:
            'Evita desperdiçar engenharia cara reinventando commodities, direcionando talento para onde a empresa realmente se diferencia.'
        },
        caseStudy: {
          company: 'Instituição Financeira Tradicional',
          title: 'Transição para modelo Hub-and-Spoke de Dados e IA',
          scenario:
            'Um time centralizado de 40 cientistas tinha fila de 9 meses para atender áreas de crédito, seguros e marketing.',
          impact:
            'A criação de plataforma compartilhada (Hub) com squads embutidos nas diretorias reduziu o lead time de entrega de 7 meses para 6 semanas.'
        },
        professorNote:
          'Antes de contratar 10 cientistas de dados, garanta que você tenha engenharia de dados e um Sponsor executivo com problema claro.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Tendências de Fronteira: Agentes, Multimodalidade e IA no Brasil',
        durationMinutes: 45,
        summary:
          'O horizonte dos próximos anos: sistemas agênticos com uso de ferramentas, modelos multimodais nativos, IA na borda e oportunidades no mercado brasileiro.',
        content: [
          'A transição de "chatbots que respondem" para "sistemas agênticos que planejam e executam ações com ferramentas" redefine automação corporativa. O desafio central deixa de ser apenas fluência linguística e passa a ser confiabilidade, permissões granulares, auditoria e supervisão humana.',
          'Modelos multimodais nativos unificam texto, voz, imagem e vídeo em tempo real, destravando casos de uso inéditos em telemedicina, agronegócio, indústria 4.0, educação personalizada e inspeção de campo.',
          'No Brasil, setores com alta digitalização e escala — serviços financeiros (Pix/Open Finance), agronegócio de precisão, saúde suplementar, energia renovável e varejo — oferecem terreno fértil para soluções de IA aplicadas com impacto global.'
        ],
        keyTakeaways: [
          'Agentes confiáveis exigem guardrails, logs de ação, limites de autonomia e aprovação humana em operações sensíveis.',
          'A queda contínua no custo por milhão de tokens viabiliza casos de uso antes economicamente impossíveis.',
          'Profissionais híbridos — que unem profundidade técnica em IA com visão de negócio — são os mais disputados do mercado.'
        ],
        practicalExample: {
          title: 'Checklist de Prontidão para Sistemas Agênticos Corporativos',
          language: 'framework',
          code: `GUARDRAILS PARA AGENTES DE IA EM PRODUÇÃO
==========================================
[x] Escopo restrito de ferramentas (princípio do menor privilégio)
[x] Aprovação humana obrigatória (HITL) para ações irreversíveis ou financeiras
[x] Trilha completa de auditoria (prompt, contexto, ferramenta chamada, resposta)
[x] Limite de passos/custo por execução (circuit breaker contra loops)
[x] Suite de avaliação automatizada (golden dataset) antes de cada release`,
          explanation:
            'Estabelece o padrão mínimo de engenharia responsável para levar agentes autônomos do laboratório para a operação real.'
        },
        caseStudy: {
          company: 'Cooperativa Agrícola Brasileira',
          title: 'Assistente multimodal de campo para agrônomos',
          scenario:
            'Agrônomos precisavam consultar manuais técnicos extensos e identificar pragas por foto em áreas com conectividade limitada.',
          impact:
            'Um assistente multimodal com diagnóstico assistido e recomendações auditáveis acelerou o atendimento aos produtores em 3,5x.'
        },
        professorNote:
          'O mercado não premia quem apenas conhece a ferramenta do mês, mas quem sabe arquitetar valor duradouro mesmo quando os modelos mudam a cada trimestre.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Qual é o principal motivo pelo qual muitas Provas de Conceito (PoCs) de IA não chegam à produção?',
        options: [
          'Falta de frameworks open-source gratuitos',
          'Iniciam pela tecnologia sem alinhamento a um gargalo real de negócio, sem baseline e sem plano de integração operacional',
          'Porque Python não suporta ambientes corporativos',
          'Porque apenas grandes bancos conseguem usar nuvem'
        ],
        correctIndex: 1,
        explanation:
          'Sem problema de negócio claro, métrica baseline e integração ao fluxo de trabalho do usuário, a PoC fica isolada e não comprova retorno.'
      },
      {
        id: 'q2',
        question: 'Na matriz Build vs. Buy para produtos de IA, quando faz mais sentido construir (Build) internamente?',
        options: [
          'Para qualquer tarefa de escritório como transcrever atas de reunião',
          'Quando o caso de uso é core do negócio, depende de dados proprietários exclusivos e gera vantagem competitiva direta',
          'Sempre que houver engenheiros disponíveis, mesmo em funcionalidades commodity',
          'Apenas quando não existir internet disponível'
        ],
        correctIndex: 1,
        explanation:
          'Construir internamente justifica o alto investimento contínuo quando há diferenciação competitiva ancorada em dados proprietários e processos core.'
      },
      {
        id: 'q3',
        question: 'O que caracteriza o modelo operacional Hub-and-Spoke para times de Dados e IA?',
        options: [
          'Terceirizar 100% da equipe de dados',
          'Um núcleo central (Hub) que define plataforma, padrões e governança, combinado a especialistas (Spokes) embutidos nas áreas de negócio',
          'Um único cientista de dados atendendo toda a empresa sem ferramentas',
          'Cada departamento comprar sua própria nuvem isolada sem governança'
        ],
        correctIndex: 1,
        explanation:
          'O Hub garante excelência técnica, infraestrutura e governança comum, enquanto os Spokes trazem velocidade e profundo domínio de negócio.'
      },
      {
        id: 'q4',
        question: 'Qual prática de FinOps reduz drasticamente custos de inferência em aplicações de IA Generativa?',
        options: [
          'Usar sempre o maior modelo disponível para todas as requisições',
          'Roteamento inteligente de modelos (modelos leves para tarefas simples e frontier apenas nas complexas) e cache semântico',
          'Desativar logs e monitoramento de produção',
          'Retreinar o LLM do zero toda semana'
        ],
        correctIndex: 1,
        explanation:
          'Model routing e cache evitam pagar o custo de modelos pesados em consultas simples ou repetitivas.'
      }
    ]
  },
  {
    id: 'metodologia-projeto-aplicado-tcc',
    code: 'M3-18',
    order: 18,
    moduleId: 'solucoes',
    title: 'Metodologia, Projeto Aplicado e Monografia (TCC)',
    shortTitle: 'Metodologia e TCC',
    hours: 90,
    professorId: 'prof-18',
    level: 'Capstone',
    summary:
      'Disciplina integradora final dedicada à concepção, execução experimental, redação científica e defesa do Trabalho de Conclusão de Curso (Projeto Aplicado ou Monografia) em IA e Big Data.',
    syllabus: [
      'Formulação do problema de pesquisa aplicada, objetivos SMART e delimitação de escopo',
      'Revisão bibliográfica sistemática, estado da arte e reprodutibilidade científica',
      'Desenho experimental rigoroso: baselines, validação estatística, análise de erros e ética',
      'Estruturação da monografia técnica, storytelling de defesa e apresentação perante banca'
    ],
    objectives: [
      'Definir um problema real de IA ou Big Data com escopo executável e dados validados',
      'Conduzir experimentos reprodutíveis com comparação honesta contra baselines',
      'Redigir e defender um Projeto Aplicado com rigor acadêmico e clareza executiva'
    ],
    competencies: [
      'Metodologia Científica',
      'Desenho Experimental',
      'Redação Técnica',
      'Arquitetura End-to-End',
      'Defesa de Banca'
    ],
    bibliography: [
      'WAZLAWICK, Raul Sidnei. Metodologia de Pesquisa para Ciência da Computação. 3ª ed. LTC, 2020.',
      'GIL, Antonio Carlos. Como Elaborar Projetos de Pesquisa. 7ª ed. Atlas, 2022.',
      'PROVOST, Foster; FAWCETT, Tom. Data Science para Negócios. Alta Books, 2016.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Recorte do Problema, Pergunta de Pesquisa e Viabilidade de Dados',
        durationMinutes: 50,
        summary:
          'Como transformar uma ideia ampla em uma proposta de TCC específica, mensurável e concluível com excelência.',
        content: [
          'Um excelente TCC começa com um recorte cirúrgico. Temas vagos ("Aplicação de IA na Indústria") levam a textos superficiais. Um bom recorte especifica domínio, tarefa, dados e critério de sucesso: por exemplo, "Detecção precoce de falhas em bombas centrífugas via séries temporais multivariadas e LightGBM".',
          'Valide a disponibilidade dos dados na primeira semana! Se usar dados corporativos, obtenha autorização formal e aplique anonimização rigorosa (LGPD). Se usar dados públicos (Kaggle, IBGE, DataSUS, Hugging Face, INEP), garanta documentação clara da origem e licença.',
          'Formule uma pergunta de pesquisa clara e de 1 a 3 hipóteses testáveis. Toda seção da sua monografia existirá para responder a essa pergunta com evidência empírica.'
        ],
        keyTakeaways: [
          'Sem dados acessíveis e verificados, não há projeto empírico — valide o dataset antes de fechar o título.',
          'Quanto mais específico o problema, mais profundo e convincente será seu trabalho.',
          'Inclua sempre o critério de sucesso técnico (ex: PR-AUC) e o critério de valor prático.'
        ],
        practicalExample: {
          title: 'Template de Proposta de Projeto Aplicado (1 Página)',
          language: 'framework',
          code: `CANVAS DE PROPOSTA DE TCC — MBA IA & BIG DATA
=============================================
1. Título Provisório: [Ação + Técnica/Abordagem + Domínio]
2. Problema Real: Qual dor existe hoje e quanto custa?
3. Pergunta de Pesquisa: Em que medida [abordagem X] supera [baseline Y]?
4. Base de Dados: Origem, volume, período, variáveis-alvo e status LGPD
5. Baseline de Comparação: Regra atual ou modelo simples de referência
6. Métricas de Avaliação: Técnica (ex: F1/RMSE/NDCG) + Negócio (ex: tempo/R$)
7. Entregável Prático: Repositório Git + Notebook/App + Monografia`,
          explanation:
            'Condensar a proposta em uma página força clareza absoluta antes de escrever código ou capítulos.'
        },
        caseStudy: {
          company: 'Projeto Aplicado Nota 10 (Modelo Referência)',
          title: 'Predição de evasão em cursos EAD com explicabilidade SHAP',
          scenario:
            'Um aluno iniciou querendo "melhorar a educação com IA" e redirecionou o foco para prever risco de evasão na 3ª semana de curso.',
          impact:
            'O recorte preciso permitiu entregar um pipeline reprodutível com ganho de 22% em Recall@20% e recomendações acionáveis para tutores.'
        },
        professorNote:
          'Dica da Profa. Patrícia: um TCC excelente não precisa inventar um algoritmo novo — precisa resolver um problema real com rigor metodológico irrepreensível.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Revisão Bibliográfica e Protocolo Experimental Reprodutível',
        durationMinutes: 50,
        summary:
          'Como construir um referencial teórico conciso e desenhar experimentos comparáveis, auditáveis e livres de vazamento de dados.',
        content: [
          'A revisão bibliográfica não é uma colagem de definições de livros básicos. Ela deve situar seu problema no estado da arte, comparar de 5 a 10 trabalhos relacionados recentes (artigos de conferências/periódicos ou estudos técnicos sólidos) e evidenciar a lacuna que seu projeto endereça.',
          'No protocolo experimental, defina previamente: estratégia de divisão dos dados (estratificada, por grupo ou temporal), pré-processamento encapsulado em pipeline, seed aleatória fixa, baseline simples (ex: regressão logística ou heurística atual) e modelos candidatos.',
          'Documente o ambiente computacional (versões de Python/bibliotecas em requirements.txt), tempos de treino/inferência e realize testes estatísticos ou intervalos de confiança ao comparar modelos próximos.'
        ],
        keyTakeaways: [
          'Sempre compare seu modelo avançado contra um baseline simples — às vezes o baseline surpreende.',
          'Reprodutibilidade (Git, seeds fixas, pipeline versionado) é o selo de qualidade científica.',
          'Evite "cherry-picking": reporte também experimentos que não funcionaram e explique o porquê.'
        ],
        practicalExample: {
          title: 'Estrutura profissional de repositório para TCC em IA',
          language: 'text',
          code: `tcc-mba-ia-bigdata/
├── README.md                 # Resumo executivo, como reproduzir e resultados
├── requirements.txt          # Dependências com versões fixadas
├── data/
│   ├── raw/                  # Dados originais (imutáveis, fora do git se grandes)
│   └── processed/            # Datasets tratados
├── notebooks/
│   ├── 01_eda.ipynb          # Análise exploratória
│   └── 02_error_analysis.ipynb
├── src/
│   ├── features.py           # Engenharia de atributos sem data leakage
│   ├── train.py              # Treino reprodutível com seed fixa
│   └── evaluate.py           # Métricas + gráficos + SHAP
└── docs/
    └── monografia_final.pdf`,
          explanation:
            'Organizar o projeto como software de engenharia facilita revisão pela banca e transforma seu TCC em peça de portfólio profissional.'
        },
        caseStudy: {
          company: 'Pesquisa Aplicada em Saúde Pública',
          title: 'Triagem de radiografias torácicas com validação externa',
          scenario:
            'Ao separar pacientes (e não apenas imagens) entre treino e teste, a acurácia aparente caiu de 98% para 89%, revelando vazamento anterior.',
          impact:
            'A correção metodológica foi o ponto mais elogiado pela banca, demonstrando maturidade científica genuína.'
        },
        professorNote:
          'A análise de erros (olhar os 10 piores casos em que seu modelo errou) frequentemente gera os insights mais valiosos de toda a monografia.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Redação da Monografia Técnica com Clareza e Rigor',
        durationMinutes: 45,
        summary:
          'Arquitetura capítulo a capítulo da monografia de MBA: da introdução envolvente à discussão crítica de resultados e limitações.',
        content: [
          'Uma monografia de MBA bem escrita respeita o tempo do leitor. Estrutura clássica recomendada: 1) Resumo/Abstract; 2) Introdução (contexto, problema, objetivos); 3) Fundamentação Teórica e Trabalhos Relacionados; 4) Metodologia e Arquitetura da Solução; 5) Experimentos, Resultados e Análise Crítica; 6) Conclusões, Limitações e Trabalhos Futuros.',
          'Prefira frases diretas, voz ativa ou impessoal consistente, gráficos autoexplicativos com títulos que destacam a conclusão e tabelas comparativas limpas (negrito no melhor resultado).',
          'A seção de Limitações e Ética não enfraquece seu trabalho — pelo contrário, demonstra domínio crítico sobre onde o modelo pode falhar, riscos de viés e cuidados de LGPD.'
        ],
        keyTakeaways: [
          'Escreva a Introdução e o Resumo por último, quando os resultados finais já estiverem consolidados.',
          'Toda figura ou tabela deve ser citada e interpretada no texto — nunca jogue gráficos soltos.',
          'Discuta explicitamente limitações, custo computacional e próximos passos para produção.'
        ],
        practicalExample: {
          title: 'Checklist de Qualidade Antes da Entrega da Monografia',
          language: 'framework',
          code: `REVISÃO FINAL DA MONOGRAFIA
============================
[ ] O título reflete fielmente o que foi executado?
[ ] Cada objetivo específico listado na Introdução foi respondido nos Resultados?
[ ] Todas as métricas possuem unidade, conjunto (teste/validação) e baseline?
[ ] Gráficos estão legíveis com eixos rotulados e sem sobreposição?
[ ] Referências bibliográficas seguem padrão consistente (ABNT ou IEEE)?
[ ] Dados sensíveis de empresas ou pessoas foram devidamente anonimizados?`,
          explanation:
            'Passar por este checklist elimina 90% das ressalvas comuns em bancas de pós-graduação.'
        },
        caseStudy: {
          company: 'Monografia Premiada em Finanças',
          title: 'Explicabilidade em modelos de inadimplência de microcrédito',
          scenario:
            'O autor combinou rigor estatístico com uma seção executiva traduzindo cada ponto percentual de ganho em provisão economizada.',
          impact:
            'Além da aprovação com distinção, o trabalho foi aprovado pela diretoria da instituição para implantação real.'
        },
        professorNote:
          'Escreva pensando em dois leitores simultâneos: o pesquisador que vai checar sua metodologia e o executivo que quer entender o valor gerado.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Preparação e Storytelling para a Defesa Perante a Banca',
        durationMinutes: 45,
        summary:
          'Como estruturar uma apresentação de 15 a 20 minutos, conduzir demonstração ao vivo com segurança e responder arguições com tranquilidade.',
        content: [
          'A defesa não é a leitura em voz alta da monografia. Em 15 a 20 minutos (12 a 15 slides limpos), conduza a banca por uma narrativa lógica: 1) O problema e por que importa (2 min); 2) Dados e arquitetura proposta (4 min); 3) Experimentos, resultados e análise de erros (6 min); 4) Demo rápida ou arquitetura de impacto (3 min); 5) Conclusões e próximos passos (2 min).',
          'Se for demonstrar um sistema ou notebook ao vivo, tenha sempre um vídeo curto ou screenshots de backup para o caso de falha de rede ou ambiente.',
          'Na arguição, ouça a pergunta inteira antes de responder, anote os pontos da banca, reconheça sugestões válidas com elegância ("excelente ponto, podemos incorporar como trabalho futuro") e responda sempre ancorado nos seus dados.'
        ],
        keyTakeaways: [
          'Regra de 1 minuto por slide: menos texto, mais diagramas limpos e tabelas-resumo.',
          'Treine com cronômetro ao menos duas vezes e prepare 3 slides de apêndice para perguntas técnicas.',
          'A banca não é sua adversária — é um painel qualificado para validar e enriquecer sua entrega.'
        ],
        practicalExample: {
          title: 'Roteiro de 12 Slides para Defesa de 15 Minutos',
          language: 'framework',
          code: `ROTEIRO DE DEFESA (15 MINUTOS)
==============================
Slide 01: Título, Autor, Orientador e Instituição (30s)
Slide 02: Contexto e Problema Real de Negócio (1m30)
Slide 03: Objetivo Geral, Específicos e Pergunta de Pesquisa (1m)
Slide 04: Estado da Arte / Lacuna Identificada (1m)
Slide 05: Base de Dados, Qualidade e Cuidados LGPD (1m30)
Slide 06: Arquitetura da Solução & Pipeline Metodológico (2m)
Slide 07: Protocolo Experimental e Baselines (1m30)
Slide 08: Resultados Quantitativos Comparativos (2m)
Slide 09: Explicabilidade e Análise de Erros (1m30)
Slide 10: Impacto Prático / Demo da Solução (1m30)
Slide 11: Limitações e Trabalhos Futuros (30s)
Slide 12: Conclusão Final e Agradecimentos (30s)`,
          explanation:
            'Distribui o tempo proporcionalmente onde a banca mais presta atenção: metodologia, resultados e análise crítica.'
        },
        caseStudy: {
          company: 'Banca Final de MBA',
          title: 'Defesa executiva com apêndice técnico preparado',
          scenario:
            'Questionado sobre a escolha de hiperparâmetros e custo de inferência, o candidato abriu imediatamente o slide de apêndice com a curva de latência vs. F1.',
          impact:
            'Demonstrou domínio total do projeto e recebeu recomendação para submissão em congresso nacional de IA.'
        },
        professorNote:
          'Ao concluir esta etapa e o checklist da Central do TCC, você estará pronto para emitir seu Certificado de Conclusão. Muito sucesso na sua jornada!'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Qual é o primeiro passo crítico para garantir a viabilidade de um Projeto Aplicado (TCC) em IA e Big Data?',
        options: [
          'Escolher o modelo de Deep Learning com mais parâmetros',
          'Definir um recorte específico do problema e validar o acesso, qualidade e legalidade (LGPD) da base de dados',
          'Escrever o resumo e a conclusão antes dos experimentos',
          'Comprar um servidor próprio de GPUs'
        ],
        correctIndex: 1,
        explanation:
          'Recorte claro e dados verificados são os pilares que garantem que o projeto seja executável dentro do prazo e gere evidência real.'
      },
      {
        id: 'q2',
        question: 'Por que incluir um baseline simples no protocolo experimental do TCC é indispensável?',
        options: [
          'Para aumentar o número de páginas da monografia',
          'Para comprovar objetivamente se a complexidade adicional do modelo proposto realmente traz ganho mensurável',
          'Porque modelos simples não precisam de conjunto de teste',
          'Para evitar fazer revisão bibliográfica'
        ],
        correctIndex: 1,
        explanation:
          'Sem um ponto de referência (baseline), uma métrica isolada (ex: 82% de acurácia) não diz se a solução proposta representa um avanço real.'
      },
      {
        id: 'q3',
        question: 'Qual o papel da seção de "Limitações e Análise de Erros" em uma monografia de MBA?',
        options: [
          'Deve ser omitida para não reduzir a nota da banca',
          'Demonstra maturidade científica e senso crítico ao explicitar onde o modelo falha, vieses potenciais e fronteiras de aplicação',
          'Serve apenas para justificar falta de tempo',
          'Substitui a seção de resultados quantitativos'
        ],
        correctIndex: 1,
        explanation:
          'Bancas avaliam fortemente a capacidade crítica do aluno em compreender limitações, riscos e condições de contorno da sua própria solução.'
      },
      {
        id: 'q4',
        question: 'Qual prática melhora diretamente a reprodutibilidade do projeto de TCC?',
        options: [
          'Rodar células do notebook fora de ordem sem registrar seeds',
          'Versionar código em Git, fixar versões de dependências (requirements.txt), fixar seeds aleatórias e encapsular pré-processamento em pipelines',
          'Salvar resultados apenas em prints de tela',
          'Misturar dados de treino e teste antes da normalização'
        ],
        correctIndex: 1,
        explanation:
          'Controle de versão, ambiente documentado, seeds fixas e pipelines limpos garantem que qualquer avaliador reproduza os resultados.'
      }
    ]
  }
];
