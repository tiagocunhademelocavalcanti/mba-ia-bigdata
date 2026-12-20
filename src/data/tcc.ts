export interface TccChecklistItem {
  id: string;
  phase: string;
  title: string;
  description: string;
}

export interface TccProjectIdea {
  id: string;
  domain: string;
  title: string;
  techniques: string[];
  datasetHint: string;
  businessMetric: string;
}

export const TCC_CHECKLIST: TccChecklistItem[] = [
  {
    id: 'tcc-1',
    phase: 'Fase 1 · Concepção (Meses 10–11)',
    title: 'Delimitar problema real e pergunta de pesquisa',
    description: 'Escolher um desafio específico, mensurável e com escopo concluível.',
  },
  {
    id: 'tcc-2',
    phase: 'Fase 1 · Concepção (Meses 10–11)',
    title: 'Validar acesso à base de dados e conformidade LGPD',
    description: 'Confirmar origem, volume, autorização de uso e anonimização de campos pessoais.',
  },
  {
    id: 'tcc-3',
    phase: 'Fase 2 · Referencial & EDA (Mês 12)',
    title: 'Revisar 5 a 10 trabalhos relacionados recentes',
    description: 'Situar sua abordagem no estado da arte e justificar o diferencial do projeto.',
  },
  {
    id: 'tcc-4',
    phase: 'Fase 2 · Referencial & EDA (Mês 12)',
    title: 'Concluir Análise Exploratória (EDA) e definir Baseline',
    description: 'Documentar qualidade dos dados, distribuição do alvo e métrica do modelo baseline.',
  },
  {
    id: 'tcc-5',
    phase: 'Fase 3 · Modelagem & Engenharia (Meses 13–14)',
    title: 'Executar experimentos reprodutíveis sem Data Leakage',
    description: 'Versionar código em Git, fixar seeds e comparar modelos candidatos com validação rigorosa.',
  },
  {
    id: 'tcc-6',
    phase: 'Fase 3 · Modelagem & Engenharia (Meses 13–14)',
    title: 'Realizar Análise de Erros, Explicabilidade (SHAP) e Avaliação de Viés',
    description: 'Investigar falhas críticas, interpretar previsões e documentar limitações.',
  },
  {
    id: 'tcc-7',
    phase: 'Fase 4 · Monografia & Defesa (Mês 15)',
    title: 'Redigir Monografia Técnica e README executivo',
    description: 'Consolidar capítulos (Introdução, Referencial, Metodologia, Resultados e Conclusão).',
  },
  {
    id: 'tcc-8',
    phase: 'Fase 4 · Monografia & Defesa (Mês 15)',
    title: 'Montar apresentação de 12 slides e ensaiar defesa de 15 min',
    description: 'Preparar narrativa executiva + apêndice técnico e demo/screenshots de backup.',
  },
];

export const TCC_IDEAS: TccProjectIdea[] = [
  {
    id: 'idea-1',
    domain: 'Finanças & Crédito',
    title: 'Scoring de Inadimplência com LightGBM Calibrado e Explicabilidade SHAP (LGPD Art. 20)',
    techniques: ['LightGBM', 'Calibração', 'TreeSHAP', 'Auditoria de Fairness'],
    datasetHint: 'Dados públicos de crédito (Kaggle Home Credit / Banco Central) ou base corporativa anonimizada',
    businessMetric: 'Redução de perdas por inadimplência mantendo taxa de aprovação',
  },
  {
    id: 'idea-2',
    domain: 'IA Generativa & Jurídico',
    title: 'Assistente RAG Híbrido (BM25 + Vetorial + Reranking) para Auditoria de Contratos',
    techniques: ['RAG Híbrido', 'RRF', 'Structured Outputs', 'LLM-as-a-Judge'],
    datasetHint: 'Acervo público de contratos/licitações (PNCP) ou normas regulatórias',
    businessMetric: 'Faithfulness > 95% e redução de 70% no tempo de revisão contratual',
  },
  {
    id: 'idea-3',
    domain: 'Varejo & Supply Chain',
    title: 'Previsão Probabilística de Demanda (P50/P90) Integrada a Otimização de Estoque',
    techniques: ['Séries Temporais', 'LightGBM Quantile', 'Walk-Forward', 'Programação Linear'],
    datasetHint: 'Dataset M5 Forecasting ou histórico de vendas de varejo com calendário de feriados',
    businessMetric: 'Redução combinada de ruptura e custo de excesso de estoque (WAPE)',
  },
  {
    id: 'idea-4',
    domain: 'Saúde & Visão Computacional',
    title: 'Triagem Assistida de Exames de Imagem com Transfer Learning e Calibração de Confiança',
    techniques: ['Transfer Learning (ConvNeXt/ViT)', 'Grad-CAM', 'GroupKFold por Paciente'],
    datasetHint: 'Bases públicas anonimizadas (NIH ChestX-ray / ISIC Dermatologia)',
    businessMetric: 'Sensibilidade > 94% na triagem prioritária com baixa taxa de falso alarme',
  },
  {
    id: 'idea-5',
    domain: 'CX & Mineração de Textos',
    title: 'Motor de Voz do Cliente com BERTopic e Análise de Sentimentos por Aspectos (ABSA)',
    techniques: ['BERTopic', 'ABSA', 'Embeddings Multilíngues', 'Dashboard Executivo'],
    datasetHint: 'Reviews públicos de e-commerce brasileiro (Olist / Reclame Aqui / App Stores)',
    businessMetric: 'Detecção precoce de crises operacionais e priorização de melhorias por impacto no NPS',
  },
  {
    id: 'idea-6',
    domain: 'Meios de Pagamento & Grafos',
    title: 'Detecção de Anéis de Fraude Combinando Features de Grafo (PageRank/Comunidades) e Boosting',
    techniques: ['NetworkX / Neo4j', 'Leiden Communities', 'XGBoost', 'PR-AUC'],
    datasetHint: 'Datasets sintéticos/públicos de transações financeiras (PaySim / IEEE-CIS)',
    businessMetric: 'Aumento do Recall@1% de alertas investigados sem elevar falsos bloqueios',
  },
];
