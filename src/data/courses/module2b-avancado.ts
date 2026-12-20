import { Course } from '../../types/mba';

export const MODULE_2B_COURSES: Course[] = [
  {
    id: 'visualizacao-dados-storytelling',
    code: 'M2-13',
    order: 13,
    moduleId: 'avancado',
    isElective: true,
    title: 'Visualização de Dados e Storytelling Analítico',
    shortTitle: 'Visualização & Storytelling',
    hours: 20,
    professorId: 'prof-13',
    level: 'Especialização',
    summary:
      'Ciência da percepção visual, design de dashboards executivos de alta clareza, comunicação de incertezas de modelos de IA e storytelling orientado à tomada de decisão.',
    syllabus: [
      'Percepção visual humana, princípios da Gestalt, atributos pré-atentivos e maximização da razão dados-tinta',
      'Taxonomia de gráficos: escolha correta para comparação, evolução temporal, distribuição, composição e correlação',
      'Arquitetura de Dashboards Executivos (hierarquia F/Z, filtros limpos, metas/benchmarks e alertas acionáveis)',
      'Storytelling Analítico para C-Level: estrutura narrativa, apresentação de incerteza e ética visual (anti-distorção)'
    ],
    objectives: [
      'Escolher a representação visual mais precisa e rápida de decodificar para cada pergunta analítica',
      'Eliminar poluição visual e conduzir a atenção do público para o insight principal em menos de 5 segundos',
      'Comunicar resultados, limites e intervalos de confiança de modelos de IA para públicos executivos'
    ],
    competencies: ['Data Storytelling', 'Percepção Visual', 'Dashboards Executivos', 'Comunicação C-Level', 'Ética Visual'],
    bibliography: [
      'KNAFLIC, Cole Nussbaumer. Storytelling com Dados: Um Guia sobre Visualização de Dados para Profissionais de Negócios. Alta Books, 2019.',
      'TUFTE, Edward R. The Visual Display of Quantitative Information. 2ª ed. Graphics Press, 2001.',
      'CAIRO, Alberto. How Charts Lie: Getting Smarter about Visual Information. W. W. Norton, 2019.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Percepção Visual, Gestalt e Atributos Pré-Atentivos',
        durationMinutes: 45,
        summary:
          'Como o cérebro processa cor, posição, tamanho e alinhamento antes mesmo da leitura consciente — e como usar isso a seu favor.',
        content: [
          'Visualização eficaz não é sobre "deixar o gráfico colorido e bonito": é sobre reduzir a carga cognitiva de quem decide. O olho humano processa atributos pré-atentivos (cor de destaque sobre cinza neutro, comprimento alinhado, posição em eixo) em menos de 200 milissegundos.',
          'Os princípios da Gestalt (Proximidade, Semelhança, Fechamento e Continuidade) explicam como agrupamos elementos visualmente. Usar espaços em branco generosos e alinhamento limpo elimina a necessidade de caixas pesadas, grades grossas e bordas redundantes.',
          'A técnica mais poderosa de redesign instantâneo é a Estratégia do Cinza + 1 Cor de Acento: deixe todos os dados de contexto em cinza suave e pinte em cor vibrante apenas a série ou barra que sustenta sua recomendação.'
        ],
        keyTakeaways: [
          'Se tudo está colorido e em negrito, nada está destacado.',
          'Remova grades pesadas, efeitos 3D, sombras e bordas inúteis (aumente o data-ink ratio).',
          'Posicione rótulos diretamente ao lado das linhas/barras em vez de forçar o olhar a ir e voltar até uma legenda distante.'
        ],
        practicalExample: {
          title: 'Checklist de Limpeza Visual (Decluttering em 5 Passos)',
          language: 'framework',
          code: `DECLUTTERING DE GRÁFICOS EM 5 PASSOS
=====================================
1. Remova bordas externas, fundos cinzas pesados e efeitos 3D
2. Suavize ou remova linhas de grade (gridlines) redundantes
3. Troque legendas distantes por rótulos diretos nas séries
4. Aplique cinza neutro ao contexto e 1 cor de destaque ao insight
5. Substitua o título genérico ("Vendas por Mês") por título-conclusão
   ("Conversão cresceu 24% após lançamento do recomendador em Ago")`,
          explanation:
            'Apenas trocar o título descritivo por um título-conclusão + cor estratégica transforma um gráfico comum em argumento executivo.'
        },
        caseStudy: {
          company: 'Diretoria Comercial de SaaS',
          title: 'Redesign de relatório mensal de 42 slides para 8 slides acionáveis',
          scenario:
            'Executivos abandonavam a leitura do deck de KPIs por excesso de tabelas densas e gráficos de pizza.',
          impact:
            'O novo formato com títulos-conclusão e destaque visual reduziu a reunião de revisão de 2h para 35 minutos com decisões claras.'
        },
        professorNote:
          'Teste dos 5 segundos: mostre seu gráfico a um colega por 5 segundos e feche. Se ele não souber dizer a mensagem principal, simplifique.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Escolhendo o Gráfico Certo e Evitando Distorções Visuais',
        durationMinutes: 50,
        summary:
          'Guia prático de escolha visual e como evitar armadilhas éticas (eixo Y truncado em barras, eixos duplos enganosos, gráficos 3D).',
        content: [
          'Cada pergunta analítica pede uma forma visual específica: Comparação entre categorias -> Barras horizontais ordenadas; Evolução temporal -> Gráfico de linhas; Distribuição -> Histograma, Boxplot ou Strip/Beeswarm plot; Relação entre duas variáveis -> Dispersão (Scatter); Parte-do-todo -> Barras empilhadas 100% ou gráfico de cascata (Waterfall).',
          'Cuidado extremo com integridade visual! Em gráficos de barras, truncar o eixo Y fora do zero distorce dramaticamente a percepção proporcional (uma diferença de 2% parece o dobro do tamanho). Eixos Y duplos com escalas arbitrárias criam correlações visuais ilusórias.',
          'Em IA, visualizar incerteza é essencial: use faixas sombreadas (intervalos de confiança/predição) em previsões de séries temporais e barras de erro claras em comparações de modelos.'
        ],
        keyTakeaways: [
          'Gráficos de barras devem SEMPRE começar no zero; gráficos de linha podem ajustar a escala se claramente sinalizado.',
          'Prefira barras horizontais quando os nomes das categorias forem longos — ninguém gosta de ler texto inclinado a 45°.',
          'Nunca use gráficos 3D: a perspectiva distorce comprimentos e áreas.'
        ],
        practicalExample: {
          title: 'Guia Rápido: Pergunta -> Melhor Gráfico',
          language: 'framework',
          code: `TAXONOMIA VISUAL ORIENTADA À PERGUNTA
======================================
- Ranking / Comparação categórica  -> Barras horizontais ordenadas
- Tendência no tempo               -> Linha (com faixa de confiança para forecast)
- Decomposição de ganho/perda      -> Waterfall (Ponte/Cascata)
- Distribuição e outliers          -> Histograma / Boxplot / Violin
- Correlação entre 2 métricas      -> Scatter plot com linha de tendência
- Matriz de desempenho (2 eixos)   -> Heatmap com escala sequencial limpa`,
          explanation:
            'Usar o gráfico semanticamente alinhado à pergunta evita interpretações equivocadas.'
        },
        caseStudy: {
          company: 'Comitê de Risco Financeiro',
          title: 'Correção de gráfico de inadimplência com eixo truncado',
          scenario:
            'Um gráfico de barras começando em 4,5% fez um aumento de 0,3 p.p. parecer um colapso de 300%, gerando pânico desnecessário.',
          impact:
            'Replotar em gráfico de linha com banda histórica normalizada restaurou a leitura objetiva do indicador.'
        },
        professorNote:
          'Honestidade visual constrói reputação: nunca manipule escalas para "forçar" uma narrativa que os dados não sustentam.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Arquitetura de Dashboards Executivos de Alto Impacto',
        durationMinutes: 45,
        summary:
          'Estruturando painéis em camadas (Visão Geral -> Diagnóstico -> Detalhe) com benchmarks, metas e contexto claro.',
        content: [
          'O erro nº 1 em BI é tentar enfiar 25 gráficos numa única tela achando que "mais informação é melhor". Um dashboard executivo excelente respeita a regra das 3 camadas: 1) Topo (3 a 5 KPIs âncora com valor atual + variação vs. meta/período anterior); 2) Meio (2 a 3 gráficos de tendência/causa raiz); 3) Rodapé ou drill-down (tabela detalhada para ação operacional).',
          'Um número solto sem referência ("Receita: R$ 4,2M") não informa se estamos bem ou mal. Todo KPI precisa de contexto imediato: meta, período anterior ou média histórica.',
          'Projete dashboards para decisões específicas e frequência definida (diário operacional vs. semanal tático vs. mensal estratégico).'
        ],
        keyTakeaways: [
          'Um KPI sem meta ou comparação (YoY/MoM) é apenas um número decorativo.',
          'Siga o fluxo natural de leitura em F ou Z: o mais importante fica no canto superior esquerdo.',
          'Menos filtros visíveis e padrões bem escolhidos evitam paralisia de análise.'
        ],
        practicalExample: {
          title: 'Wireframe de Dashboard Executivo em 3 Camadas',
          language: 'text',
          code: `+-------------------------------------------------------------------+
| [KPI 1: +12% vs Meta] [KPI 2: -3% Churn] [KPI 3: ROI IA 4.2x]     |
+-------------------------------------------------------------------+
| Tendência Temporal (Linha + Forecast)  | Principais Causas (Barras)|
| [Contexto cinza + destaque dourado]    | [Ordenado do maior p/ men]|
+-------------------------------------------------------------------+
| Tabela Acionável (Top 10 alertas que exigem ação hoje)            |
+-------------------------------------------------------------------+`,
          explanation:
            'Entrega clareza instantânea no topo e profundidade progressiva apenas quando o gestor precisa investigar.'
        },
        caseStudy: {
          company: 'Rede de Varejo',
          title: 'Consolidação de 14 painéis dispersos em 1 cockpit executivo',
          scenario:
            'Gerentes regionais precisavam abrir 5 abas diferentes para entender vendas, ruptura e margem.',
          impact:
            'O cockpit em 3 camadas aumentou o uso semanal do BI de 32% para 88% da liderança.'
        },
        professorNote:
          'Antes de abrir Power BI, Tableau ou código, desenhe o dashboard no papel com o usuário final respondendo: "Que decisão você toma se este número ficar vermelho?"'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Storytelling Analítico: Vendendo Projetos e Resultados de IA',
        durationMinutes: 45,
        summary:
          'Estruturando apresentações irresistíveis com o Princípio da Pirâmide, tensão narrativa e chamada clara à ação.',
        content: [
          'Cientistas de dados costumam contar histórias na ordem cronológica em que trabalharam ("primeiro limpamos os dados, depois testamos 4 algoritmos..."). Executivos pensam na ordem inversa — o Princípio da Pirâmide (Minto): comece pela conclusão e recomendação, depois sustente com 3 evidências visuais sólidas.',
          'Uma narrativa analítica memorável tem 4 atos: 1) Contexto compartilhado; 2) Tensão/Oportunidade quantificada; 3) Evidência visual central (o ponto de virada dos dados); 4) Recomendação específica com próximos passos, dono e prazo.',
          'Ao apresentar modelos de IA, traduza métricas técnicas (F1, AUC, RMSE) em linguagem de valor (clientes retidos, horas economizadas, margem protegida).'
        ],
        keyTakeaways: [
          'Inverta a ordem: Conclusão primeiro, evidência visual depois, detalhes metodológicos no apêndice.',
          'Traduza AUC/F1 em impacto de negócio concreto.',
          'Termine toda apresentação com uma decisão clara pedida à sala.'
        ],
        practicalExample: {
          title: 'Roteiro Executivo em 4 Atos para Apresentação de IA',
          language: 'framework',
          code: `NARRATIVA DE IMPACTO PARA DIRETORIA
====================================
Ato 1 (Situação):   Hoje perdemos R$ 1,8M/trimestre com cancelamentos silenciosos.
Ato 2 (Insight):    Nosso modelo identifica 74% dos clientes em risco com 30 dias de antecedência.
Ato 3 (Evidência):  Piloto A/B reduziu churn em 18% no grupo tratado (p < 0,01).
Ato 4 (Decisão):    Aprovar roll-out nacional em 60 dias (ROI projetado de 4,5x em 12 meses).`,
          explanation:
            'Direto, quantificado e impossível de ignorar — prepara a sala para dizer "sim" com segurança.'
        },
        caseStudy: {
          company: 'Time de Ciência de Dados Corporativo',
          title: 'Aprovação de orçamento de R$ 1,2M em 15 minutos de conselho',
          scenario:
            'Tentativas anteriores focadas em arquitetura neural haviam sido adiadas duas vezes pelo board.',
          impact:
            'Reestruturar o pitch em 4 atos com gráfico waterfall de ROI garantiu aprovação unânime na primeira apresentação.'
        },
        professorNote:
          'Dados convencem a mente, mas histórias bem contadas com dados honestos movem pessoas e orçamentos.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Qual é o efeito prático de usar "cinza neutro + 1 cor de destaque" em um gráfico executivo?',
        options: [
          'Esconde os dados históricos',
          'Explora atributos pré-atentivos para conduzir o olhar do leitor imediatamente ao ponto principal sem poluição visual',
          'Impede a impressão do relatório',
          'Substitui a necessidade de eixos'
        ],
        correctIndex: 1,
        explanation:
          'O contraste seletivo direciona a atenção em frações de segundo e reduz esforço cognitivo.'
      },
      {
        id: 'q2',
        question: 'Por que truncar o eixo Y fora do zero é considerado uma distorção grave em gráficos de barras?',
        options: [
          'Porque muda os números da tabela original',
          'Porque o cérebro interpreta barras proporcionalmente ao seu comprimento visual; cortar a base exagera pequenas diferenças',
          'Porque não funciona em modo escuro',
          'Porque ocupa mais espaço na tela'
        ],
        correctIndex: 1,
        explanation:
          'Em barras, o comprimento a partir do zero codifica o valor; truncar quebra a proporcionalidade visual.'
      },
      {
        id: 'q3',
        question: 'O que recomenda o Princípio da Pirâmide ao apresentar resultados de IA para executivos?',
        options: [
          'Começar pelos detalhes de limpeza de dados e deixar a conclusão para o último slide',
          'Apresentar primeiro a conclusão e recomendação de negócio, sustentando-a em seguida com evidências visuais e deixando detalhes técnicos no apêndice',
          'Usar apenas tabelas brutas sem gráficos',
          'Evitar mencionar riscos ou limitações'
        ],
        correctIndex: 1,
        explanation:
          'Executivos precisam da resposta principal logo no início para enquadrar a discussão estratégica.'
      },
      {
        id: 'q4',
        question: 'O que torna um cartão de KPI em um dashboard realmente acionável?',
        options: [
          'Usar fonte gigante e animações piscantes',
          'Apresentar o valor atual acompanhado de contexto imediato (meta, variação vs. período anterior ou benchmark)',
          'Mostrar 6 casas decimais',
          'Remover qualquer rótulo de unidade'
        ],
        correctIndex: 1,
        explanation:
          'Sem referência comparativa, o gestor não consegue julgar se o desempenho está acima ou abaixo do esperado.'
      }
    ]
  },
  {
    id: 'interacao-humano-dados-ux-ia',
    code: 'M2-14',
    order: 14,
    moduleId: 'avancado',
    isElective: true,
    title: 'Interação Humano-Dados e UX para Sistemas de IA',
    shortTitle: 'Interação Humano-Dados & UX IA',
    hours: 20,
    professorId: 'prof-14',
    level: 'Especialização',
    summary:
      'Design centrado no humano para produtos probabilísticos de IA: calibração de confiança, fluxos Human-in-the-Loop (HITL), interfaces além do chat, gestão de falhas graciosas e métricas de experiência.',
    syllabus: [
      'Fundamentos de Human-Centered AI (HCAI): equilíbrio entre alta automação e alto controle humano',
      'Design para sistemas probabilísticos: calibração de confiança, comunicação de incerteza e mitigação de viés de automação',
      'Padrões de UX para IA além do chatbot: sugestões inline, copilotos contextuais, canvases e ciclos de feedback',
      'Fluxos Human-in-the-Loop (HITL), acessibilidade, testes de usabilidade com protótipos de IA e métricas de adoção'
    ],
    objectives: [
      'Projetar interfaces de IA que calibrem a confiança do usuário evitando tanto rejeição quanto aceitação cega',
      'Escolher padrões de interação (inline, assistido, autônomo) adequados ao risco da tarefa',
      'Criar ciclos contínuos de feedback humano que melhorem tanto a UX quanto a qualidade do modelo'
    ],
    competencies: ['Human-Centered AI', 'UX para IA', 'Human-in-the-Loop', 'Calibração de Confiança', 'Product Design'],
    bibliography: [
      'SHNEIDERMAN, Ben. Human-Centered AI. Oxford University Press, 2022.',
      'GOOGLE PAIR. People + AI Guidebook (Design Patterns for AI Products). 2024.',
      'NORMAN, Don. O Design do Dia a Dia. Rocco, 2018.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Human-Centered AI: Automação vs. Controle Humano',
        durationMinutes: 45,
        summary:
          'Por que alta automação e alto controle humano não são opostos — e como mapear onde humanos devem liderar, supervisionar ou delegar.',
        content: [
          'Durante décadas pensou-se em automação como uma linha única: mais máquina significava menos humano. A visão moderna de Human-Centered AI (Ben Shneiderman) mostra um plano bidimensional: os melhores sistemas combinam ALTA automação com ALTO controle humano (pense em uma câmera moderna com foco automático onde o fotógrafo ainda escolhe o enquadramento e o disparo).',
          'Definir o nível certo de autonomia depende do custo do erro e da reversibilidade. Sugerir uma resposta de e-mail tem erro barato e reversível; negar uma cirurgia ou aprovar uma transferência milionária exige revisão humana obrigatória.',
          'Usuários rejeitam sistemas de IA que parecem "substituir sua autonomia" sem explicação, mas abraçam copilotos que eliminam trabalho braçal mantendo a palavra final em suas mãos.'
        ],
        keyTakeaways: [
          'Projete IA como amplificador da capacidade humana (supertool), não como caixa-preta autoritária.',
          'Quanto maior o impacto e menor a reversibilidade do erro, maior deve ser o controle humano explícito.',
          'Deixe sempre uma saída fácil ("desfazer", "editar manualmente", "falar com humano").'
        ],
        practicalExample: {
          title: 'Matriz de Autonomia de UX para Produtos de IA',
          language: 'framework',
          code: `NÍVEIS DE AUTONOMIA NA INTERFACE
=================================
Nível 1 (Assistivo):   IA destaca sinais e fontes -> Humano decide e age
Nível 2 (Copiloto):    IA redige rascunho/ação    -> Humano revisa e aprova (1 clique)
Nível 3 (Supervision.): IA age em casos seguros   -> Humano audita exceções/baixa confiança
Nível 4 (Autônomo):    Apenas tarefas de baixíssimo risco + reversíveis com log completo`,
          explanation:
            'Permite evoluir a autonomia gradualmente conforme o sistema conquista confiança empírica.'
        },
        caseStudy: {
          company: 'Healthtech de Prontuário Eletrônico',
          title: 'Copiloto clínico com resumo editável em 1 clique',
          scenario:
            'Médicos rejeitaram uma primeira versão que salvava evoluções clínicas automaticamente sem revisão.',
          impact:
            'Mudar para o padrão Copiloto (rascunho estruturado com trechos clicáveis e botão "Revisar e Assinar") levou a adoção a 86%.'
        },
        professorNote:
          'O melhor elogio que um sistema de IA pode receber não é "que algoritmo inteligente", mas "esse sistema me poupou duas horas hoje sem me atrapalhar".'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Calibração de Confiança e Falhas Graciosas em Sistemas Probabilísticos',
        durationMinutes: 50,
        summary:
          'Evitando os dois extremos destrutivos: desconfiança total (algorithm aversion) e confiança cega (automation bias).',
        content: [
          'Software tradicional é determinístico (clicar "Salvar" sempre salva). Sistemas de IA são probabilísticos: vão acertar 90% das vezes e errar de formas inesperadas nos outros 10%.',
          'Se a interface esconde essa incerteza, usuários caem no Viés de Automação (aceitam erros graves sem conferir) — ou, após o primeiro erro surpreendente, caem em Aversão ao Algoritmo e abandonam a ferramenta.',
          'A solução é Calibração de Confiança: mostrar evidências/fontes clicáveis, indicar quando a confiança é baixa ("verifique este campo"), explicar o porquê em linguagem humana (não em termos matemáticos) e desenhar falhas graciosas com correção em um toque.'
        ],
        keyTakeaways: [
          'Mostrar "87,43% de confiança" confunde usuários comuns; categorias claras ("Alta confiança" / "Revisão recomendada") + evidência funcionam muito melhor.',
          'Permita corrigir o erro da IA diretamente no ponto onde ele aparece — nunca force o usuário a recomeçar do zero.',
          'Transparência sobre limitações antes do uso aumenta a tolerância e a confiança no longo prazo.'
        ],
        practicalExample: {
          title: 'Padrão de Exibição de Explicabilidade Voltada ao Usuário',
          language: 'framework',
          code: `COMPONENTE DE DECISÃO ASSISTIDA (EXEMPLO)
==========================================
Recomendação: Priorizar contato de retenção (Risco Elevado)
Por quê? (3 fatores principais):
  • Queda de 65% no uso do app nos últimos 14 dias
  • 2 chamados de suporte abertos sem resolução
  • Contrato vence em 22 dias
[Aceitar e Criar Tarefa]   [Ignorar · Marcar como Falso Alerta]`,
          explanation:
            'Traduz valores SHAP em razões acionáveis e coleta feedback valioso quando o analista discorda.'
        },
        caseStudy: {
          company: 'Plataforma de Análise de Crédito B2B',
          title: 'Redução de erros de aprovação com destaque de baixa confiança',
          scenario:
            'Analistas aprovavam cegamente recomendações da IA mesmo em empresas recém-abertas sem histórico.',
          impact:
            'Adicionar selo visual "Baixo histórico — verificação manual recomendada" reduziu erros de aprovação em 37%.'
        },
        professorNote:
          'Um bom design de IA não promete perfeição; ele torna o erro fácil de notar e indolor de corrigir.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Além do Chatbot: Padrões de Interface para Produtos de IA',
        durationMinutes: 45,
        summary:
          'Quando usar interfaces contextuais inline, ações sugeridas, canvases colaborativos e busca generativa em vez de uma caixa de chat genérica.',
        content: [
          'Após o boom dos LLMs, muitas empresas colocaram uma janelinha de chat no canto da tela e chamaram isso de "produto com IA". Na maioria dos fluxos de trabalho, o chat introduz atrito: exige que o usuário saiba formular prompts e obriga a copiar e colar resultados manualmente.',
          'Interfaces superiores integram a IA diretamente ao objeto de trabalho: sugestões inline (como autocomplete ou destaque em documentos), botões de ação contextual ("Resumir processo", "Extrair cláusulas"), canvases lado a lado editáveis e formulários pré-preenchidos.',
          'Use chat apenas quando a tarefa for genuinamente exploratória, aberta e conversacional — e mesmo assim ofereça "chips" de perguntas sugeridas para vencer a síndrome da tela em branco.'
        ],
        keyTakeaways: [
          'Elimine a "síndrome da tela em branco" com exemplos clicáveis e ações contextuais prontas.',
          'Streaming progressivo da resposta melhora drasticamente a percepção de velocidade em tarefas generativas.',
          'Traga a IA até onde o usuário já trabalha em vez de obrigá-lo a abrir outra ferramenta.'
        ],
        practicalExample: {
          title: 'Comparativo de Padrões de UX para IA',
          language: 'framework',
          code: `QUANDO USAR CADA PADRÃO DE INTERFACE DE IA
===========================================
- Ação repetitiva bem definida -> Botão contextual / Pré-preenchimento automático
- Criação ou edição complexa   -> Canvas lado a lado (IA sugere, humano edita)
- Exploração aberta / tutoria  -> Chat com sugestões iniciais + citações clicáveis
- Classificação/triagem massiva-> Tabela com colunas enriquecidas e filtro de confiança`,
          explanation:
            'Alinhar o padrão de interface à tarefa multiplica a adoção diária do produto.'
        },
        caseStudy: {
          company: 'Software de Gestão Jurídica',
          title: 'Aumento de 4x no engajamento trocando chat livre por ações contextuais',
          scenario:
            'Advogados quase não usavam o chat lateral por não saberem quais prompts escrever.',
          impact:
            'Substituir o foco por 4 botões contextuais dentro do processo ("Linha do tempo", "Pontos de risco", "Resumo executivo", "Rascunho") quadruplicou o uso diário.'
        },
        professorNote:
          'A melhor interface de IA frequentemente nem parece um chat — ela parece o seu software favorito subitamente muito mais inteligente.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Ciclos Human-in-the-Loop (HITL) e Métricas de Experiência de IA',
        durationMinutes: 45,
        summary:
          'Transformando interações diárias em um volante de melhoria contínua (Data Flywheel) sem sobrecarregar o usuário.',
        content: [
          'Os melhores produtos de IA criam um Data Flywheel: cada vez que o usuário aceita, edita ou rejeita uma sugestão, o sistema captura um sinal implícito de altíssima qualidade para melhorar futuros modelos e prompts.',
          'Feedback explícito (joinha para cima/baixo) tem taxa de resposta baixa (<5%). Combine-o com feedback implícito (taxa de aceitação sem edição, distância de edição, tempo de revisão, taxa de abandono) para medir qualidade real em escala.',
          'Antes de gastar meses treinando modelos complexos, teste a UX com protótipos "Mágico de Oz" (humano simulando a saída da IA) para validar se o usuário realmente valoriza aquela experiência.'
        ],
        keyTakeaways: [
          'Sinais implícitos (aceitou, editou quanto, descartou) são mais abundantes e honestos que botões de thumbs up/down.',
          'Feche o ciclo: mostre ao usuário quando o feedback dele melhorou o sistema.',
          'Prototipação rápida com dados reais (não "Lorem Ipsum") revela falhas de UX que mockups estáticos escondem.'
        ],
        practicalExample: {
          title: 'Painel de Métricas de UX para Produtos de IA',
          language: 'framework',
          code: `MÉTRICAS ESSENCIAIS DE EXPERIÊNCIA DE IA
=========================================
1. Taxa de Adoção Recorrente: % de usuários ativos que usam o recurso semanalmente
2. Taxa de Aceitação (Accept Rate): % de sugestões aceitas (com ou sem edição leve)
3. Taxa de Rejeição / Override: % de vezes que o humano descarta a saída da IA
4. Tempo Economizado na Tarefa: Antes vs. Depois da assistência da IA
5. Taxa de Alucinação Reportada: Incidentes críticos por 1.000 interações`,
          explanation:
            'Conecta qualidade técnica do modelo diretamente à satisfação e produtividade humana.'
        },
        caseStudy: {
          company: 'Plataforma de Atendimento ao Cliente',
          title: 'Data Flywheel baseado em distância de edição de respostas',
          scenario:
            'Botões de "curtir/não curtir" tinham apenas 2% de cliques dos agentes.',
          impact:
            'Medir automaticamente quanto os agentes editavam o rascunho da IA revelou as 5 categorias com pior desempenho e guiou o refinamento mensal.'
        },
        professorNote:
          'Tecnologia brilhante com UX ruim morre na prateleira. Coloque o humano no centro do desenho desde a primeira conversa.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'O que propõe a abordagem Human-Centered AI (HCAI) sobre automação e controle humano?',
        options: [
          'Que devemos eliminar qualquer automação',
          'Que alta automação e alto controle humano podem coexistir, criando sistemas confiáveis onde humanos mantêm supervisão e decisão final em pontos críticos',
          'Que a IA deve decidir tudo sem mostrar explicações',
          'Que apenas engenheiros podem usar sistemas de IA'
        ],
        correctIndex: 1,
        explanation:
          'HCAI combina poder computacional automatizado com agência, transparência e controle humano.'
      },
      {
        id: 'q2',
        question: 'O que é "Viés de Automação" (Automation Bias) na interação humano-IA?',
        options: [
          'Recusar-se a usar qualquer software moderno',
          'A tendência humana de aceitar passivamente recomendações incorretas da IA sem verificação crítica quando a interface parece infalível',
          'Erro de compilação em JavaScript',
          'Excesso de gráficos em um dashboard'
        ],
        correctIndex: 1,
        explanation:
          'Calibrar confiança com sinais de incerteza e evidências reduz a aceitação cega de erros.'
      },
      {
        id: 'q3',
        question: 'Por que uma caixa de chat genérica nem sempre é a melhor interface para IA corporativa?',
        options: [
          'Porque chats não funcionam em navegadores',
          'Porque gera "síndrome da tela em branco" e atrito operacional em tarefas repetitivas onde botões contextuais ou sugestões inline são mais rápidos',
          'Porque LLMs não aceitam texto',
          'Porque consome menos memória'
        ],
        correctIndex: 1,
        explanation:
          'Integrar a IA diretamente ao fluxo de trabalho do usuário costuma gerar muito mais adoção do que chats genéricos.'
      },
      {
        id: 'q4',
        question: 'Por que sinais de feedback implícito (como taxa de aceitação ou edição de sugestões) são tão valiosos em produtos de IA?',
        options: [
          'Porque substituem testes de segurança',
          'Porque ocorrem naturalmente em 100% das interações sem exigir esforço extra do usuário, alimentando melhoria contínua do modelo',
          'Porque eliminam a necessidade de banco de dados',
          'Porque impedem o usuário de editar o texto'
        ],
        correctIndex: 1,
        explanation:
          'Sinais implícitos têm cobertura muito superior a cliques em botões de avaliação manual.'
      }
    ]
  },
  {
    id: 'redes-complexas-grafos-recomendacao',
    code: 'M2-15',
    order: 15,
    moduleId: 'avancado',
    isElective: true,
    title: 'Redes Complexas, Grafos e Sistemas de Recomendação',
    shortTitle: 'Grafos & Recomendação',
    hours: 20,
    professorId: 'prof-15',
    level: 'Especialização',
    summary:
      'Ciência de redes e personalização em escala: teoria dos grafos, métricas de centralidade e comunidades, Graph Neural Networks (GNNs), filtragem colaborativa, arquiteturas Two-Tower e solução de Cold Start.',
    syllabus: [
      'Fundamentos de Redes Complexas: topologia, centralidade (PageRank, Betweenness), detecção de comunidades (Louvain/Leiden)',
      'Bancos de Grafos, detecção de anéis de fraude e aprendizado de representação em grafos (Node2Vec e GNNs)',
      'Sistemas de Recomendação clássicos e modernos: Filtragem Colaborativa, Fatoração de Matrizes e Conteúdo',
      'Arquiteturas de Recomendação em Escala (Two-Tower, Ranking Multi-objetivo), Cold Start e diversidade/serendipidade'
    ],
    objectives: [
      'Modelar entidades e relacionamentos complexos como grafos para extrair features topológicas poderosas',
      'Construir e avaliar motores de recomendação híbridos equilibrando relevância, novidade e negócio',
      'Aplicar ciência de grafos em detecção de fraude, redes sociais e cadeias de suprimentos'
    ],
    competencies: ['Teoria dos Grafos', 'PageRank & Comunidades', 'GNNs', 'Recomendação Híbrida', 'Two-Tower & Cold Start'],
    bibliography: [
      'BARABÁSI, Albert-László. Network Science. Cambridge University Press, 2016.',
      'HAMILTON, William L. Graph Representation Learning. Morgan & Claypool, 2020.',
      'AGGARWAL, Charu C. Recommender Systems: The Textbook. Springer, 2016.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Ciência de Redes: Centralidade, Comunidades e PageRank',
        durationMinutes: 45,
        summary:
          'Descobrindo influenciadores, pontes críticas e grupos ocultos em redes de transações, logística e relacionamentos.',
        content: [
          'Quando o comportamento de uma entidade depende fortemente de com quem ela se conecta, modelar o problema como um grafo G = (V, E) revela padrões invisíveis em tabelas isoladas.',
          'Métricas de centralidade respondem perguntas distintas: Grau (Degree) mede popularidade direta; Betweenness identifica "pontes" críticas cuja remoção fragmenta a rede; PageRank (famoso pelo Google) mede prestígio recursivo — conectar-se a nós importantes vale mais.',
          'Algoritmos de detecção de comunidades (Louvain e Leiden) particionam redes de milhões de nós em agrupamentos densos, revelando nichos de mercado, clusters de produtos ou células coordenadas de fraude.'
        ],
        keyTakeaways: [
          'Features extraídas de grafos (PageRank, grau, número de triângulos, distância até nós fraudulentos) turbinam modelos tabulares como LightGBM.',
          'Redes reais tendem a ser livres de escala (poucos hubs altamente conectados e cauda longa).',
          'Leiden melhora o algoritmo de Louvain garantindo comunidades bem conectadas internamente.'
        ],
        practicalExample: {
          title: 'Extração de Centralidade e Comunidades com NetworkX',
          language: 'python',
          code: `import networkx as nx

G = nx.Graph()
G.add_edges_from([("C1", "DEV_A"), ("C2", "DEV_A"), ("C3", "DEV_A"), ("C3", "DEV_B"), ("C4", "DEV_B")])

pagerank = nx.pagerank(G)
betweenness = nx.betweenness_centrality(G)
print("Nó ponte (maior betweenness):", max(betweenness, key=betweenness.get))
# C3 conecta os dispositivos DEV_A e DEV_B`,
          explanation:
            'Em redes antifraude, contas que atuam como pontes entre múltiplos dispositivos e cartões acendem alertas imediatos.'
        },
        caseStudy: {
          company: 'Fintech de Cartões',
          title: 'Desmantelamento de anéis de fraude com features de grafo',
          scenario:
            'Contas individuais passavam nos filtros tradicionais de crédito antes de aplicar golpes coordenados.',
          impact:
            'Modelar contas, dispositivos, IPs e chaves Pix em grafo e injetar métricas de comunidade no modelo antifraude evitou R$ 19M em perdas anuais.'
        },
        professorNote:
          'Você não precisa começar por GNNs complexas: muitas vezes, apenas adicionar 5 features de grafo ao seu XGBoost já traz um salto enorme de performance.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Graph Neural Networks (GNNs) e Embeddings de Grafos',
        durationMinutes: 50,
        summary:
          'Como o mecanismo de passagem de mensagens (Message Passing) permite que redes neurais aprendam diretamente sobre estruturas de grafos.',
        content: [
          'Enquanto imagens vivem em grades regulares e textos em sequências lineares, grafos possuem vizinhanças de tamanhos arbitrários. Graph Neural Networks (como GraphSAGE e GAT — Graph Attention Networks) resolvem isso via Message Passing.',
          'Em cada camada de uma GNN, cada nó coleta e agrega informações (mensagens) de seus vizinhos diretos e combina com suas próprias features. Após 2 camadas, cada nó incorpora contexto de toda sua vizinhança de até 2 saltos (2-hop neighborhood).',
          'Atenção ao fenômeno de Over-smoothing: empilhar muitas camadas (ex: 10 camadas) faz todos os nós do grafo ficarem parecidos demais; por isso, GNNs em produção costumam usar apenas 2 ou 3 camadas.'
        ],
        keyTakeaways: [
          'GraphSAGE é indutivo: consegue gerar embeddings para nós novos que nunca estiveram no treino.',
          'GAT aplica pesos de atenção para aprender quais vizinhos são mais relevantes.',
          'Use 2 a 3 camadas de Message Passing na maioria dos problemas reais para evitar over-smoothing.'
        ],
        practicalExample: {
          title: 'Intuição do Message Passing em 2 Saltos (GraphSAGE)',
          language: 'framework',
          code: `PASSAGEM DE MENSAGENS EM GNN (CAMADA k)
=======================================
1. Vizinhos u ∈ N(v) enviam seus vetores atuais h_u^(k-1)
2. Agregação invariante à ordem: m_v = MEAN({ h_u^(k-1) })  (ou Attention no GAT)
3. Atualização: h_v^(k) = ReLU( W · CONCAT(h_v^(k-1), m_v) )
Resultado: O embedding final do nó v codifica tanto seus atributos quanto sua vizinhança!`,
          explanation:
            'A agregação invariante à ordem garante que o resultado não dependa de como os vizinhos foram listados.'
        },
        caseStudy: {
          company: 'Rede Social Visual (Referência PinSage)',
          title: 'Recomendação em bilhões de itens com GraphSAGE escalável',
          scenario:
            'Apenas conteúdo visual não capturava gostos estilísticos compartilhados pelos usuários.',
          impact:
            'Combinar grafo usuário-item + atributos visuais via GNN elevou o engajamento em mais de 30% em testes A/B.'
        },
        professorNote:
          'GNNs brilham quando tanto os atributos dos nós quanto a topologia das conexões carregam sinal forte.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Sistemas de Recomendação: Filtragem Colaborativa e Híbrida',
        durationMinutes: 50,
        summary:
          'Dos vizinhos mais próximos e Fatoração de Matrizes (ALS/SVD) aos recomendadores híbridos que vencem o Cold Start.',
        content: [
          'Sistemas de Recomendação movem grande parte da receita de streaming, e-commerce e educação online. A Filtragem Baseada em Conteúdo recomenda itens similares ao que o usuário já consumiu; a Filtragem Colaborativa descobre padrões latentes ("usuários com histórico parecido ao seu gostaram disto").',
          'Na prática, feedbacks explícitos (estrelas 1–5) são raros; trabalhamos majoritariamente com feedback implícito (cliques, tempo assistido, compras, adições ao carrinho), usando algoritmos como ALS (Alternating Least Squares) ou BPR (Bayesian Personalized Ranking).',
          'O grande calcanhar de Aquiles da filtragem colaborativa pura é o Cold Start (usuário novo ou item recém-lançado sem histórico). Sistemas híbridos resolvem isso combinando embeddings de conteúdo com sinais colaborativos.'
        ],
        keyTakeaways: [
          'Feedback implícito exige cuidado: ausência de clique não significa necessariamente rejeição (o usuário pode nunca ter visto o item).',
          'Valide recomendadores temporalmente (prever interações futuras a partir do passado), nunca com divisão aleatória.',
          'Combine sinais colaborativos + conteúdo + contexto (horário, dispositivo, localização).'
        ],
        practicalExample: {
          title: 'Estratégia Híbrida contra Cold Start',
          language: 'framework',
          code: `TRATAMENTO DE COLD START EM PRODUÇÃO
=====================================
- Novo Usuário (0 interações):
  1) Popularidade contextual (região/categoria) + onboarding rápido (3 interesses)
  2) Atualização em sessão (real-time) já a partir do 1º clique

- Novo Item (0 cliques):
  1) Embeddings de conteúdo (título, descrição, imagem) -> similaridade a itens ativos
  2) Faixa de exploração controlada (5-10% das impressões) para coletar feedback inicial`,
          explanation:
            'Garante ótima experiência desde o primeiro segundo e dá visibilidade justa a novos produtos no catálogo.'
        },
        caseStudy: {
          company: 'Plataforma de Streaming Educacional',
          title: 'Aumento de 27% em aulas concluídas com recomendação híbrida',
          scenario:
            'Cursos novos ficavam invisíveis porque o recomendador antigo só promovia títulos antigos com muitos cliques.',
          impact:
            'Embeddings de ementa + exploração controlada deram tração imediata a novos lançamentos e elevaram retenção.'
        },
        professorNote:
          'Um recomendador que só mostra os 10 itens mais populares parece ter bom CTR no curto prazo, mas destrói a descoberta e a retenção no longo prazo.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Arquitetura Two-Tower em Escala, Viés de Posição e Diversidade',
        durationMinutes: 45,
        summary:
          'Como grandes plataformas recomendam em milissegundos usando Two-Tower + ANN e equilibram cliques com retenção e diversidade.',
        content: [
          'A arquitetura Two-Tower (Duas Torres) é o padrão moderno de geração de candidatos em escala: uma rede neural (Torre do Usuário) gera o embedding do usuário e contexto; outra rede (Torre do Item) gera o embedding de cada item. Os embeddings dos itens são pré-computados e indexados em um banco vetorial (ANN) para recuperação instantânea.',
          'No estágio de Ranking Multi-objetivo, um modelo otimiza simultaneamente múltiplos sinais: P(clique), P(compra/conclusão), margem e satisfação de longo prazo — evitando "clickbait" que gera cliques imediatos mas frustra o usuário.',
          'Por fim, uma camada de Re-ranking aplica regras de negócio e diversidade (ex: MMR — Maximal Marginal Relevance) para evitar mostrar 8 itens quase idênticos lado a lado e romper bolhas de filtro.'
        ],
        keyTakeaways: [
          'Two-Tower desacopla usuário e item, permitindo recuperar top-200 candidatos de milhões de itens em <20ms.',
          'Otimize para objetivos de valor real (compra, tempo engajado, retenção), não apenas cliques superficiais.',
          'Diversidade e novidade aumentam a descoberta e a saúde de longo prazo do ecossistema.'
        ],
        practicalExample: {
          title: 'Funil Completo de Recomendação em Produção (4 Estágios)',
          language: 'framework',
          code: `FUNIL DE RECOMENDAÇÃO EM ESCALA
================================
1. Geração de Candidatos (10M -> 500):  Two-Tower + ANN + Regras colaborativas
2. Filtragem de Negócio (500 -> 300):   Estoque, já comprados, elegibilidade
3. Ranking Multi-objetivo (300 -> 50):  Score = w1·P(clique) + w2·P(compra) + w3·Margem
4. Re-ranking & Diversidade (50 -> 12): MMR para variar categorias/preços e evitar repetição`,
          explanation:
            'A mesma arquitetura modular adotada por grandes plataformas globais de streaming e e-commerce.'
        },
        caseStudy: {
          company: 'Varejista Digital',
          title: 'Migração de recomendação por clique para ranking multi-objetivo',
          scenario:
            'Otimizar apenas CTR inundou a vitrine de itens baratos e chamativos que raramente convertiam.',
          impact:
            'Ponderar P(compra) e valor do pedido no estágio de ranking elevou a receita atribuída ao recomendador em 16%.'
        },
        professorNote:
          'Recomendação excelente equilibra três forças: o que o usuário quer agora, o que ele ainda não sabe que vai amar e o que é sustentável para o negócio.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Em uma rede de transações antifraude, o que indica um nó com altíssima centralidade de intermediação (Betweenness)?',
        options: [
          'Que ele é um nó isolado sem conexões',
          'Que ele atua como ponte crítica conectando diferentes grupos ou componentes da rede',
          'Que ele tem o menor valor monetário',
          'Que ele não pode ser usado em Machine Learning'
        ],
        correctIndex: 1,
        explanation:
          'Betweenness mede com que frequência um nó aparece nos caminhos mais curtos entre outros pares de nós.'
      },
      {
        id: 'q2',
        question: 'Por que Graph Neural Networks (GNNs) em produção raramente usam muitas camadas (ex: 10+ camadas)?',
        options: [
          'Porque PyTorch não permite mais de 3 camadas',
          'Devido ao fenômeno de over-smoothing, no qual as representações de todos os nós convergem e perdem capacidade discriminativa',
          'Porque grafos só têm 2 nós',
          'Porque 10 camadas eliminam todas as arestas'
        ],
        correctIndex: 1,
        explanation:
          'Com poucas camadas (2–3), cada nó captura sua vizinhança local relevante sem misturar o grafo inteiro.'
      },
      {
        id: 'q3',
        question: 'Qual é a grande vantagem operacional da arquitetura Two-Tower em Sistemas de Recomendação?',
        options: [
          'Pré-computar e indexar embeddings dos itens em um banco vetorial (ANN), recuperando candidatos para o usuário em milissegundos',
          'Eliminar completamente a necessidade de dados de usuários',
          'Garantir 100% de cliques em todos os itens',
          'Substituir o banco de estoque'
        ],
        correctIndex: 0,
        explanation:
          'Ao separar a torre do usuário da torre do item, a inferência dos itens ocorre offline e a busca online vira uma consulta vetorial ultrarrápida.'
      },
      {
        id: 'q4',
        question: 'Por que uma camada final de Re-ranking com diversidade (ex: MMR) é importante em vitrines de recomendação?',
        options: [
          'Para mostrar apenas os itens mais caros',
          'Para evitar repetição excessiva de itens quase idênticos, melhorar descoberta e reduzir fadiga do usuário',
          'Para remover o filtro de estoque',
          'Para reduzir o número de usuários'
        ],
        correctIndex: 1,
        explanation:
          'Diversidade controlada melhora a experiência visual da vitrine e aumenta a chance de acerto na intenção real do usuário.'
      }
    ]
  },
  {
    id: 'series-temporais-otimizacao',
    code: 'M2-16',
    order: 16,
    moduleId: 'avancado',
    isElective: true,
    title: 'Séries Temporais, Otimização e Decisão sob Incerteza',
    shortTitle: 'Séries Temporais & Otimização',
    hours: 20,
    professorId: 'prof-16',
    level: 'Especialização',
    summary:
      'Do Analytics Preditivo ao Prescritivo: decomposição temporal, validação walk-forward, modelos estatísticos e de ML para forecasting, programação linear/inteira e simulação de Monte Carlo.',
    syllabus: [
      'Análise de Séries Temporais: tendência, sazonalidade, estacionariedade, autocorrelação e validação Walk-Forward',
      'Modelos de Previsão (Forecasting): ETS/SARIMA, Prophet, modelos globais de ML (LightGBM com lags) e Deep Forecasting',
      'Analytics Prescritivo: Programação Linear (LP) e Inteira Mista (MILP) para alocação ótima de recursos e rotas',
      'Decisão sob Incerteza: previsão probabilística (quantis), Simulação de Monte Carlo e Otimização Estocástica'
    ],
    objectives: [
      'Construir pipelines de previsão de demanda e séries financeiras sem vazamento temporal',
      'Avaliar previsões com métricas adequadas (MAE, WAPE, sMAPE, Pinball Loss) e intervalos probabilísticos',
      'Formular problemas reais de alocação, estoque e roteirização como modelos matemáticos de otimização'
    ],
    competencies: ['Forecasting', 'Validação Temporal', 'ML para Séries Temporais', 'Pesquisa Operacional (LP/MILP)', 'Monte Carlo'],
    bibliography: [
      'HYNDMAN, Rob J.; ATHANASOPOULOS, George. Forecasting: Principles and Practice. 3ª ed. OTexts, 2021.',
      'HILLIER, Frederick S.; LIEBERMAN, Gerald J. Introdução à Pesquisa Operacional. 9ª ed. McGraw-Hill, 2013.',
      'VANDENBERGHE, Lieven; BOYD, Stephen. Convex Optimization. Cambridge University Press, 2004.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Anatomia das Séries Temporais e Validação Walk-Forward',
        durationMinutes: 45,
        summary:
          'Decompondo tendência, sazonalidade e ruído, entendendo estacionariedade e validando corretamente no eixo do tempo.',
        content: [
          'Séries temporais violam a premissa clássica de independência das observações: o valor de hoje depende diretamente de ontem, da semana passada e do mesmo mês no ano anterior (autocorrelação e sazonalidades múltiplas).',
          'Sempre decomponha a série em Tendência + Sazonalidade + Resíduo antes de modelar, e comece por baselines ingênuos poderosos: Naive (valor de ontem) e Seasonal Naive (valor da mesma semana do ano passado). Um modelo complexo que não bate o Seasonal Naive não deve ir a produção!',
          'Na validação, use Walk-Forward (backtesting em múltiplas janelas temporais) e métricas que funcionem bem com zeros e escalas diversas: WAPE (Weighted Absolute Percentage Error) costuma ser muito mais estável que o MAPE clássico.'
        ],
        keyTakeaways: [
          'Nunca use K-Fold aleatório em séries temporais — use backtesting temporal (Walk-Forward).',
          'Evite MAPE quando houver valores reais iguais ou próximos de zero (ele explode para infinito); prefira WAPE ou MAE.',
          'Seasonal Naive é o baseline obrigatório em qualquer projeto de previsão de demanda.'
        ],
        practicalExample: {
          title: 'Cálculo de WAPE (métrica robusta para previsão de demanda)',
          language: 'python',
          code: `import numpy as np

def wape(y_true: np.ndarray, y_pred: np.ndarray) -> float:
    return float(np.sum(np.abs(y_true - y_pred)) / np.sum(np.abs(y_true)))

real = np.array([100, 0, 250, 150])
prev = np.array([110, 5, 230, 160])
print(f"WAPE: {wape(real, prev):.2%}")  # WAPE: 9.00% (MAPE quebraria no zero!)`,
          explanation:
            'WAPE pondera automaticamente o erro pelo volume real e lida perfeitamente com SKUs que têm dias com venda zero.'
        },
        caseStudy: {
          company: 'Distribuidora Farmacêutica',
          title: 'Reavaliação honesta de previsão de 12 mil SKUs com WAPE',
          scenario:
            'O time usava MAPE removendo dias com venda zero, mascarando erros graves em itens intermitentes.',
          impact:
            'Adotar WAPE + backtesting em 6 cortes temporais expôs os gargalos reais e reduziu rupturas em 15%.'
        },
        professorNote:
          'Em forecasting, se o seu modelo de Deep Learning não supera o Seasonal Naive no WAPE fora da amostra, simplifique!'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Forecasting Moderno: De SARIMA/ETS a Modelos Globais de ML',
        durationMinutes: 50,
        summary:
          'Quando usar modelos estatísticos locais por série versus modelos globais (LightGBM/CatBoost com lags e variáveis exógenas).',
        content: [
          'Modelos estatísticos clássicos (ETS, SARIMA) ajustam uma equação independente para cada série temporal — ótimos quando há poucas séries longas e bem comportadas. Porém, quando precisamos prever 50.000 produtos simultaneamente com promoções, feriados e preços variáveis, modelos globais de Machine Learning dominam.',
          'Em um modelo global (ex: LightGBM treinado em todas as séries juntas), transformamos o tempo em features ricas: lags (t-1, t-7, t-28), médias e desvios móveis (respeitando o horizonte de previsão para não vazar!), calendário (dia da semana, feriados móveis como Páscoa/Carnaval) e variáveis exógenas (preço, desconto, clima).',
          'A grande vantagem dos modelos globais é o aprendizado cruzado (cross-learning): séries com pouco histórico emprestam padrões de sazonalidade e elasticidade de produtos semelhantes.'
        ],
        keyTakeaways: [
          'Para previsão com horizonte de 14 dias à frente, o lag mínimo disponível sem recursão é lag_14 (nunca lag_1!).',
          'Variáveis exógenas (promoções, preço, feriados brasileiros) frequentemente explicam mais variação do que o histórico puro.',
          'Previsão hierárquica reconciliada garante que a soma das lojas bata com o total regional e nacional.'
        ],
        practicalExample: {
          title: 'Engenharia de features temporais sem vazamento para horizonte H=7',
          language: 'python',
          code: `import pandas as pd

def criar_features_ts(df: pd.DataFrame, horizonte: int = 7) -> pd.DataFrame:
    df = df.sort_values(["sku_id", "data"]).copy()
    g = df.groupby("sku_id")["vendas"]
    df["lag_h"] = g.shift(horizonte)
    df["lag_h_plus_7"] = g.shift(horizonte + 7)
    df["media_movel_28d"] = g.shift(horizonte).rolling(28).mean()
    df["dia_semana"] = pd.to_datetime(df["data"]).dt.dayofweek
    return df`,
          explanation:
            'Deslocar (shift) pelo horizonte de previsão antes da média móvel garante disponibilidade real da feature no momento da previsão.'
        },
        caseStudy: {
          company: 'Rede de Supermercados',
          title: 'Modelo global LightGBM com calendário de promoções e feriados',
          scenario:
            'Modelos ARIMA individuais demoravam horas para rodar e ignoravam encartes promocionais.',
          impact:
            'Um único modelo global LightGBM com features de preço/promoção reduziu o WAPE em 21% e o desperdício de perecíveis em 14%.'
        },
        professorNote:
          'Nunca esqueça os feriados móveis brasileiros (Carnaval, Páscoa, Dia das Mães, Black Friday) — eles deslocam picos de demanda todos os anos.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Analytics Prescritivo: Otimização Matemática (LP e MILP)',
        durationMinutes: 55,
        summary:
          'Transformando restrições operacionais reais em modelos de Programação Linear e Inteira Mista que maximizam lucro ou minimizam custos.',
        content: [
          'Prever que a demanda será de 5.000 unidades não diz automaticamente qual fábrica deve produzir, qual caminhão deve transportar nem qual preço cobrar. É aqui que entra a Pesquisa Operacional (Analytics Prescritivo).',
          'Todo modelo de otimização matemática tem 3 ingredientes claros: 1) Variáveis de Decisão (o que podemos escolher, ex: quantas unidades enviar da fábrica i para a loja j); 2) Função Objetivo (maximizar margem ou minimizar custo total); 3) Restrições (capacidade de produção, orçamento, atendimento mínimo de demanda, regras regulatórias).',
          'Solvers modernos (HiGHS, OR-Tools, CBC, Gurobi) resolvem problemas com dezenas de milhares de variáveis em segundos, encontrando soluções comprovadamente ótimas onde heurísticas manuais deixam milhões na mesa.'
        ],
        keyTakeaways: [
          'Previsão (ML) alimenta Otimização (PO): o output da IA vira parâmetro de entrada do modelo prescritivo.',
          'Programação Linear (variáveis contínuas) resolve em milissegundos; Inteira Mista (MILP, decisões sim/não) modela escolhas discretas como abrir um centro de distribuição.',
          'Análise de sensibilidade (preço-sombra) revela exatamente quanto vale aumentar em 1 unidade um recurso gargalo.'
        ],
        practicalExample: {
          title: 'Formulação de Alocação Ótima de Orçamento de Mídia',
          language: 'framework',
          code: `MODELO DE OTIMIZAÇÃO (PROGRAMAÇÃO LINEAR)
==========================================
Variáveis de decisão: x_i = investimento no canal i (Busca, Social, Display, CRM)
Objetivo:  Maximizar Σ (retorno_marginal_i · x_i)
Sujeito a:
  1) Orçamento total:        Σ x_i <= R$ 500.000
  2) Diversificação mínima:  x_i >= R$ 30.000 para todo canal i
  3) Saturação por canal:    x_i <= limite_saturacao_i
  4) Não-negatividade:       x_i >= 0`,
          explanation:
            'Uma formulação matemática cristalina que qualquer solver (SciPy/HiGHS ou OR-Tools) resolve instantaneamente.'
        },
        caseStudy: {
          company: 'Indústria de Bebidas',
          title: 'Otimização de malha logística entre 6 fábricas e 40 centros de distribuição',
          scenario:
            'O planejamento semanal era feito manualmente em planilhas por 3 analistas.',
          impact:
            'Um modelo MILP em OR-Tools reduziu o custo de frete em 7,8% (economia anual de R$ 11M) rodando em 40 segundos.'
        },
        professorNote:
          'Machine Learning + Pesquisa Operacional é uma das combinações mais raras e bem pagas do mercado de IA.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Decisão sob Incerteza: Quantis e Simulação de Monte Carlo',
        durationMinutes: 45,
        summary:
          'Por que planejar pela média falha ("falácia das médias") e como usar previsão probabilística (P10/P50/P90) e Monte Carlo.',
        content: [
          'Se um produto tem margem alta e custo de estoque baixo, estocar apenas a previsão média (P50) causará ruptura metade das vezes, perdendo vendas lucrativas. A "Falácia das Médias" mostra que otimizar com base apenas no valor esperado ignora a assimetria de custos da incerteza.',
          'Em vez de prever apenas um número pontual, treinamos modelos probabilísticos (ex: LightGBM com objective="quantile" para P10, P50 e P90, avaliados com Pinball Loss). O nível ótimo de serviço define diretamente qual quantil escolher (problema do jornaleiro / Newsvendor).',
          'A Simulação de Monte Carlo complementa a análise gerando milhares de cenários aleatórios correlacionados (demanda, câmbio, atraso de fornecedor) para medir a probabilidade de falha e o risco de cauda (VaR / CVaR) antes de tomar decisões estratégicas.'
        ],
        keyTakeaways: [
          'Previsão pontual (P50) é insuficiente quando o custo de faltar é muito diferente do custo de sobrar.',
          'Quantis (P10/P50/P90) traduzem incerteza diretamente em política de estoque de segurança.',
          'Monte Carlo revela riscos de cauda invisíveis em análises de cenário único.'
        ],
        practicalExample: {
          title: 'Simulação de Monte Carlo para Estoque de Segurança',
          language: 'python',
          code: `import numpy as np

rng = np.random.default_rng(42)
# Demanda semanal ~ Normal(500, 80) | Lead time em semanas ~ Uniforme(1.5, 3.0)
n_cenarios = 20_000
demanda_no_lead = rng.normal(500, 80, n_cenarios) * rng.uniform(1.5, 3.0, n_cenarios)

estoque_p95 = np.percentile(demanda_no_lead, 95)
print(f"Estoque recomendado para 95% de nível de serviço: {estoque_p95:.0f} unidades")`,
          explanation:
            'Combina incerteza de demanda e incerteza do fornecedor simultaneamente em 5 linhas de código.'
        },
        caseStudy: {
          company: 'Empresa de Energia Renovável',
          title: 'Precificação de contratos de longo prazo com Monte Carlo',
          scenario:
            'Variações climáticas (vento e chuvas) geravam exposição financeira severa em contratos fixos.',
          impact:
            'Simulações de 50 mil cenários climáticos calibraram hedges e garantiram previsibilidade de margem no P90.'
        },
        professorNote:
          'Não tenha medo da incerteza — quantifique-a! Quem toma decisões robustas no P90 vence no longo prazo.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Por que a métrica WAPE costuma ser preferida ao MAPE em previsão de demanda de varejo?',
        options: [
          'Porque WAPE ignora erros grandes',
          'Porque WAPE não explode para infinito quando há observações reais iguais a zero e pondera naturalmente itens de maior volume',
          'Porque MAPE só funciona em séries financeiras',
          'Porque WAPE dispensa conjunto de teste'
        ],
        correctIndex: 1,
        explanation:
          'Como MAPE divide por cada y_true individual, qualquer dia com venda zero causa divisão por zero ou explosão numérica.'
      },
      {
        id: 'q2',
        question: 'Se queremos prever a demanda para 14 dias à frente de uma só vez, qual erro causa vazamento temporal?',
        options: [
          'Usar lag_14 e lag_21',
          'Usar lag_1 (vendas de ontem) para prever 14 dias à frente, já que essa informação não existirá no momento da previsão real',
          'Incluir variável de dia da semana',
          'Avaliar com Walk-Forward Validation'
        ],
        correctIndex: 1,
        explanation:
          'Todas as features de lag devem respeitar o horizonte mínimo de previsão para refletir o que estará disponível em produção.'
      },
      {
        id: 'q3',
        question: 'Quais são os 3 componentes fundamentais de um modelo de Otimização Matemática (Programação Linear / MILP)?',
        options: [
          'Embeddings, Softmax e Dropout',
          'Variáveis de Decisão, Função Objetivo e Restrições',
          'Bronze, Prata e Ouro',
          'Query, Key e Value'
        ],
        correctIndex: 1,
        explanation:
          'Todo problema prescritivo define o que decidir, o que maximizar/minimizar e quais limites reais devem ser respeitados.'
      },
      {
        id: 'q4',
        question: 'Por que previsões probabilísticas por quantis (ex: P80 ou P90) são superiores à previsão média (P50) na gestão de estoques?',
        options: [
          'Porque sempre reduzem o estoque a zero',
          'Porque permitem alinhar a decisão ao custo assimétrico entre faltar produto (ruptura) e sobrar produto (armazenagem)',
          'Porque eliminam a sazonalidade',
          'Porque não precisam de dados históricos'
        ],
        correctIndex: 1,
        explanation:
          'Quando o custo de ruptura supera muito o custo de estocagem, o ponto econômico ótimo está acima da média (quantil superior).'
      }
    ]
  }
];
