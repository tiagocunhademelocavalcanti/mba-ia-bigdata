import { Course } from '../../types/mba';

export const MODULE_2A_COURSES: Course[] = [
  {
    id: 'pln-llms-ia-generativa',
    code: 'M2-09',
    order: 9,
    moduleId: 'avancado',
    isElective: true,
    title: 'Processamento de Linguagem Natural (PLN), LLMs e IA Generativa',
    shortTitle: 'PLN, LLMs & IA Generativa',
    hours: 20,
    professorId: 'prof-09',
    level: 'Especialização',
    summary:
      'Engenharia avançada de Large Language Models: tokenização, embeddings, arquitetura RAG de alta precisão, Function Calling / Agentes, Fine-Tuning eficiente (LoRA) e avaliação rigorosa.',
    syllabus: [
      'Evolução do PLN: de Word2Vec e BERT aos LLMs modernos (pré-treino, SFT, RLHF/DPO e raciocínio)',
      'Engenharia de Contexto e RAG Avançado: chunking semântico, busca híbrida (BM25 + vetorial) e Reranking',
      'Agentes Autônomos, Function Calling, Structured Outputs e arquiteturas multi-etapa seguras',
      'Adaptação de modelos (LoRA/QLoRA) e Avaliação de sistemas generativos (Faithfulness, Relevance, LLM-as-a-Judge)'
    ],
    objectives: [
      'Arquitetar pipelines RAG corporativos com citações rastreáveis e baixa taxa de alucinação',
      'Construir agentes confiáveis usando saída estruturada (JSON Schema) e chamadas de ferramentas',
      'Implementar rotinas sistemáticas de avaliação automatizada (evals) antes de cada alteração de prompt ou modelo'
    ],
    competencies: ['LLMs & Prompting', 'RAG Avançado', 'Agentes & Tools', 'LoRA Fine-Tuning', 'LLM Evals'],
    bibliography: [
      'JURAFSKY, Dan; MARTIN, James H. Speech and Language Processing. 3ª ed. Stanford, 2024.',
      'ALAMMAR, Jay; GROOTENDORST, Maarten. Hands-On Large Language Models. O’Reilly Media, 2024.',
      'HUYEN, Chip. AI Engineering: Building Applications with Foundation Models. O’Reilly Media, 2025.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Anatomia dos LLMs: Tokenização, Alinhamento e Engenharia de Contexto',
        durationMinutes: 50,
        summary:
          'Como LLMs representam texto em subpalavras, passam por pós-treinamento (SFT/RLHF) e como projetar contextos determinísticos.',
        content: [
          'Large Language Models não leem palavras inteiras — leem tokens (subpalavras via BPE/SentencePiece). Em português, uma palavra pode custar de 1,3 a 2 tokens, impactando diretamente latência, limite de contexto e faturamento.',
          'Um modelo base apenas prevê o próximo token. É o pós-treinamento — Supervised Fine-Tuning (SFT) seguido de alinhamento por preferência (RLHF ou DPO) — que o transforma em um assistente útil, seguro e capaz de seguir instruções complexas.',
          'Mais importante do que "truques mágicos de prompt" é a Engenharia de Contexto: estruturar papel, restrições explícitas, exemplos few-shot representativos, delimitadores claros e saída estruturada validada por JSON Schema.'
        ],
        keyTakeaways: [
          'Baixe temperature (0.0–0.2) em tarefas analíticas/extração; eleve apenas em tarefas criativas.',
          'Few-shot prompting (2 a 4 exemplos bem escolhidos) frequentemente melhora precisão mais do que parágrafos longos de regras.',
          'Structured Outputs (JSON Schema) eliminam falhas de parsing ao integrar LLMs com código de produção.'
        ],
        practicalExample: {
          title: 'Template de Prompt de Extração Estruturada para Produção',
          language: 'framework',
          code: `SYSTEM:
Você é um extrator financeiro preciso. Responda APENAS em JSON válido seguindo o schema:
{"empresa": string, "valor_brl": number | null, "risco": "BAIXO"|"MEDIO"|"ALTO", "evidencia": string}
Regras:
- Se o valor não constar explicitamente no texto, retorne null (nunca estime).
- Copie o trecho exato no campo "evidencia".`,
          explanation:
            'Restrições explícitas de abstenção ("retorne null se ausente") e campo de evidência reduzem drasticamente invenções.'
        },
        caseStudy: {
          company: 'Corretora de Seguros',
          title: 'Extração automatizada de cláusulas em apólices PDF',
          scenario:
            'Analistas revisavam manualmente 1.500 apólices/mês de 40 páginas cada para conferir franquias e coberturas.',
          impact:
            'Pipeline LLM com JSON Schema + evidência citada reduziu o tempo de conferência em 78% com 97% de precisão auditada.'
        },
        professorNote:
          'Prompt engineering sem conjunto de avaliação é apenas tentativa e erro: sempre teste mudanças contra 30–100 casos reais.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'RAG de Alta Precisão: Chunking, Busca Híbrida e Reranking',
        durationMinutes: 55,
        summary:
          'Por que o RAG ingênuo falha em produção e como elevar a qualidade da recuperação com busca híbrida e Cross-Encoders.',
        content: [
          'Um RAG (Retrieval-Augmented Generation) ingênuo — cortar PDFs a cada 500 caracteres e buscar os 3 vetores mais próximos — falha frequentemente em tabelas, siglas, códigos de produto e perguntas multi-documento.',
          'Um RAG de produção combina: 1) Ingestão limpa preservando títulos e tabelas; 2) Chunking semântico/hierárquico com metadados (documento, seção, data, ACL); 3) Busca Híbrida (BM25 lexical para termos exatos + embeddings densos para sinônimos, fundidos via Reciprocal Rank Fusion); 4) Reranker (Cross-Encoder) para reordenar os top-20 candidatos nos top-5 melhores.',
          'Lembre-se: se o retriever não trouxer o trecho certo no contexto, o melhor LLM do mundo não conseguirá responder corretamente.'
        ],
        keyTakeaways: [
          '80% dos erros de RAG vêm da camada de recuperação (chunking/busca), não do modelo gerador.',
          'Busca híbrida (lexical + vetorial) supera busca puramente vetorial em praticamente todos os domínios corporativos.',
          'Sempre exija citações explícitas [Doc X, pág Y] para auditoria humana instantânea.'
        ],
        practicalExample: {
          title: 'Fusão de Ranking Híbrido (Reciprocal Rank Fusion — RRF)',
          language: 'python',
          code: `def rrf_fusion(ranking_bm25: list[str], ranking_vetorial: list[str], k: int = 60) -> list[tuple[str, float]]:
    scores: dict[str, float] = {}
    for ranking in (ranking_bm25, ranking_vetorial):
        for pos, doc_id in enumerate(ranking, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + pos)
    return sorted(scores.items(), key=lambda x: x[1], reverse=True)`,
          explanation:
            'RRF combina rankings de escalas totalmente diferentes (score BM25 vs distância cosseno) sem precisar normalizar pesos manualmente.'
        },
        caseStudy: {
          company: 'Escritório de Engenharia Industrial',
          title: 'Assistente técnico sobre 40.000 manuais de normas e equipamentos',
          scenario:
            'Busca vetorial pura errava códigos exatos de peças (ex: "VLV-402B").',
          impact:
            'A introdução de busca híbrida (BM25 + embeddings) com RRF e reranking elevou o Recall@5 de 64% para 91%.'
        },
        professorNote:
          'Antes de culpar o LLM por alucinar, imprima os chunks recuperados: quase sempre o problema está na qualidade do contexto enviado.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Function Calling, Agentes Autônomos e Orquestração Segura',
        durationMinutes: 50,
        summary:
          'Conectando LLMs a APIs, bancos de dados e ferramentas externas usando padrões determinísticos (workflows) versus loops agênticos.',
        content: [
          'Com Function Calling (Tool Use), o LLM deixa de apenas gerar texto e passa a decidir quando invocar ferramentas definidas (consultar CRM, calcular frete, buscar estoque), recebendo a resposta estruturada para formular a ação final.',
          'Nem todo problema precisa de um agente totalmente autônomo em loop aberto. Prefira padrões de workflow previsíveis (Roteamento, Encadeamento, Paralelização, Avaliador-Otimizador) sempre que o fluxo de negócio for conhecido; reserve agentes autônomos para problemas abertos que exigem planejamento dinâmico.',
          'Em produção, todo agente precisa de orçamento máximo de passos, validação de parâmetros antes de executar ações de escrita e confirmação humana para operações críticas.'
        ],
        keyTakeaways: [
          'Use o padrão mais simples que resolve o problema: workflows determinísticos com chamadas LLM são mais baratos e confiáveis que agentes livres.',
          'Descrições claras e concisas das ferramentas são tão importantes quanto o próprio código da ferramenta.',
          'Trate erros de ferramenta devolvendo mensagens claras ao modelo para que ele possa se recuperar.'
        ],
        practicalExample: {
          title: 'Contrato de Ferramenta (Tool Schema) bem especificado',
          language: 'framework',
          code: `TOOL: consultar_pedido
Descrição: Retorna status de entrega, transportadora e previsão de um pedido específico.
Parâmetros:
  - pedido_id (string, obrigatório): Código no formato "PED-XXXXXX"
Retorno esperado:
  {"status": "EM_TRANSITO", "previsao": "2026-12-23", "rastreio": "BR123"}
Política: Somente leitura (sem aprovação humana necessária).`,
          explanation:
            'Especificar formato exato do parâmetro e natureza somente-leitura reduz chamadas inválidas e garante segurança.'
        },
        caseStudy: {
          company: 'SaaS B2B de ERP',
          title: 'Copiloto de suporte nível 2 com consulta segura ao status de notas fiscais',
          scenario:
            'Clientes abriam milhares de tickets perguntando motivos de rejeição na SEFAZ.',
          impact:
            'Um agente com 3 ferramentas somente-leitura resolveu 54% dos tickets automaticamente em menos de 40 segundos.'
        },
        professorNote:
          'A melhor engenharia de agentes é 20% modelo e 80% design excelente de ferramentas, estado e guardrails.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Fine-Tuning Eficiente (LoRA/QLoRA) e Avaliação (Evals) de LLMs',
        durationMinutes: 45,
        summary:
          'Quando adaptar pesos com LoRA e como construir uma suíte de Evals automatizados com métricas determinísticas e LLM-as-a-Judge.',
        content: [
          'Fine-tuning completo de um LLM de dezenas de bilhões de parâmetros exige clusters caros. Técnicas PEFT como LoRA (Low-Rank Adaptation) congelam os pesos originais e treinam apenas pequenas matrizes adaptadoras de baixo posto (<1% dos parâmetros), e QLoRA combina isso com quantização em 4 bits.',
          'Contudo, o pilar mais subestimado da engenharia de IA Generativa é a Avaliação (Evals). Construa um Golden Dataset de 50 a 200 exemplos reais cobrindo casos comuns e casos extremos (edge cases).',
          'Avalie em duas camadas: 1) Asserções determinísticas (JSON válido, citações existentes, latência, ausência de PII); 2) LLM-as-a-Judge calibrado com rubrica clara para medir fidelidade ao contexto (faithfulness), relevância e tom.'
        ],
        keyTakeaways: [
          'Esgote engenharia de contexto e RAG antes de investir em Fine-Tuning.',
          'Fine-Tuning ensina FORMATO, ESTILO e COMPORTAMENTO — RAG fornece CONHECIMENTO atualizado.',
          'Sem Evals automatizados, você nunca sabe se uma alteração no prompt melhorou 10 casos e quebrou 15.'
        ],
        practicalExample: {
          title: 'Rubrica de Avaliação LLM-as-a-Judge (Fidelidade em RAG)',
          language: 'framework',
          code: `AVALIAÇÃO DE FIDELIDADE (FAITHFULNESS 1 a 5)
=============================================
5 - Todas as afirmações da resposta estão 100% suportadas pelo contexto recuperado.
4 - Resposta correta com inferência mínima óbvia sem contradição.
3 - Contém informação parcialmente não suportada, mas sem impacto crítico.
2 - Extrapola ou inventa fatos importantes ausentes do contexto.
1 - Contradiz diretamente o contexto ou alucina números/políticas.`,
          explanation:
            'Rubricas objetivas de 1 a 5 aumentam drasticamente a concordância entre o juiz automatizado e avaliadores humanos.'
        },
        caseStudy: {
          company: 'EdTech Brasileira',
          title: 'Fine-tuning QLoRA de modelo 8B para correção de redações',
          scenario:
            'Usar modelos frontier para milhões de correções mensais tornava a margem apertada.',
          impact:
            'Destilar 15 mil exemplos validados via QLoRA em um modelo compacto reduziu o custo em 82% mantendo 94% de concordância com corretores humanos.'
        },
        professorNote:
          'Quem domina Evals domina IA Generativa em produção: avaliar bem é o superpoder que transforma protótipos frágeis em produtos sólidos.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Por que a busca híbrida (BM25 + embeddings vetoriais) costuma superar a busca puramente vetorial em sistemas RAG corporativos?',
        options: [
          'Porque dispensa o uso de banco de dados',
          'Porque combina correspondência exata de termos/códigos raros (BM25) com similaridade semântica de sinônimos (vetorial)',
          'Porque elimina a necessidade de chunking',
          'Porque funciona apenas em inglês'
        ],
        correctIndex: 1,
        explanation:
          'Embeddings capturam significado amplo, mas frequentemente falham em códigos exatos, siglas ou nomes próprios — onde BM25 é imbatível.'
      },
      {
        id: 'q2',
        question: 'Em qual situação Fine-Tuning (como LoRA) é MAIS indicado do que RAG?',
        options: [
          'Para consultar políticas internas que mudam toda semana',
          'Para moldar estilo específico, formato estruturado consistente, terminologia de domínio ou destilar comportamento em um modelo menor e mais rápido',
          'Para garantir citações exatas de documentos recém-publicados',
          'Para substituir testes de software'
        ],
        correctIndex: 1,
        explanation:
          'RAG atualiza conhecimento dinamicamente; Fine-Tuning especializa comportamento, estilo e eficiência.'
      },
      {
        id: 'q3',
        question: 'O que a técnica LoRA (Low-Rank Adaptation) faz durante o fine-tuning de um LLM?',
        options: [
          'Apaga metade das camadas do Transformer',
          'Congela os pesos originais do modelo e treina apenas pequenas matrizes adaptadoras de baixo posto, reduzindo drasticamente VRAM e custo',
          'Converte o modelo em uma árvore de decisão',
          'Remove a camada de atenção'
        ],
        correctIndex: 1,
        explanation:
          'LoRA permite adaptar modelos gigantes treinando menos de 1% dos parâmetros originais.'
      },
      {
        id: 'q4',
        question: 'O que mede a métrica de "Faithfulness" (Fidelidade) na avaliação de um sistema RAG?',
        options: [
          'A velocidade da conexão de internet',
          'Se todas as afirmações da resposta gerada estão estritamente fundamentadas no contexto recuperado, sem alucinações',
          'O número total de caracteres da resposta',
          'A quantidade de documentos armazenados no disco'
        ],
        correctIndex: 1,
        explanation:
          'Faithfulness verifica diretamente se o modelo inventou fatos ausentes dos documentos fornecidos.'
      }
    ]
  },
  {
    id: 'inteligencia-analitica-mineracao-textos',
    code: 'M2-10',
    order: 10,
    moduleId: 'avancado',
    isElective: true,
    title: 'Inteligência Analítica usando Mineração de Textos',
    shortTitle: 'Mineração de Textos',
    hours: 20,
    professorId: 'prof-10',
    level: 'Especialização',
    summary:
      'Extração de conhecimento em larga escala de acervos textuais em português: normalização linguística, TF-IDF, classificação de documentos, Topic Modeling (LDA e BERTopic), NER e Análise de Sentimentos por Aspectos.',
    syllabus: [
      'Pipeline de mineração de textos em língua portuguesa: limpeza, lematização, n-gramas e representação TF-IDF',
      'Classificação supervisionada de textos em alta escala (Linear SVM, Logistic Regression e Transformers encoders)',
      'Descoberta de temas latentes: Topic Modeling clássico (LDA) e neural moderno (BERTopic com UMAP + HDBSCAN)',
      'Extração de Entidades Nomeadas (NER) e Análise de Sentimentos Baseada em Aspectos (ABSA) para Voz do Cliente'
    ],
    objectives: [
      'Transformar grandes volumes de textos não estruturados (tickets, contratos, reviews) em indicadores analíticos',
      'Escolher com critério entre modelos léxicos rápidos (TF-IDF) e representações densas neurais',
      'Descobrir tendências emergentes e causas raiz de insatisfação via Topic Modeling e ABSA'
    ],
    competencies: ['TF-IDF & BM25', 'BERTopic', 'NER em Português', 'Análise de Sentimentos (ABSA)', 'Text Classification'],
    bibliography: [
      'AGGARWAL, Charu C. Machine Learning for Text. 2ª ed. Springer, 2022.',
      'VAJIALA, Sowmya et al. Practical Natural Language Processing. O’Reilly Media, 2020.',
      'MANNING, Christopher D.; RAGHAVAN, Prabhakar; SCHÜTZE, Hinrich. Introduction to Information Retrieval. Cambridge, 2008.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Representação Textual em Português: Pré-processamento e TF-IDF',
        durationMinutes: 45,
        summary:
          'Dominando nuances da língua portuguesa (acentuação, negações, n-gramas) e o poder surpreendente de TF-IDF como baseline.',
        content: [
          'Cuidado com receitas genéricas de pré-processamento copiadas do inglês! Em português, remover cegamente stopwords como "não", "nem" ou "sem" inverte completamente o sentimento de frases como "não gostei do atendimento".',
          'TF-IDF (Term Frequency – Inverse Document Frequency) pondera palavras que aparecem muito em um documento específico mas são raras no restante do acervo. Combinado com n-gramas (unigramas + bigramas) e modelos lineares regularizados, produz baselines extremamente rápidos e competitivos.',
          'Em muitos casos de triagem de centenas de milhares de chamados ou documentos jurídicos, TF-IDF + Regressão Logística roda em CPU em segundos com custo próximo de zero.'
        ],
        keyTakeaways: [
          'Preserve palavras de negação ao fazer análise de sentimento.',
          'Sempre construa um baseline TF-IDF + modelo linear antes de subir uma GPU para Deep Learning.',
          'Use n-gramas (1, 2) para capturar expressões compostas como "taxa abusiva" ou "entrega atrasada".'
        ],
        practicalExample: {
          title: 'Classificador baseline rápido com TF-IDF + LinearSVC',
          language: 'python',
          code: `from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import LinearSVC
from sklearn.pipeline import make_pipeline

clf_texto = make_pipeline(
    TfidfVectorizer(ngram_range=(1, 2), min_df=3, max_features=30_000, sublinear_tf=True),
    LinearSVC(C=1.0, class_weight="balanced"),
)`,
          explanation:
            'sublinear_tf=True aplica escala logarítmica à frequência de termos, evitando que palavras repetidas dominem o vetor.'
        },
        caseStudy: {
          company: 'Ouvidoria de Banco Nacional',
          title: 'Roteamento automático de 120 mil manifestações mensais',
          scenario:
            'Triagem manual direcionava erroneamente 28% dos chamados entre 18 áreas especialistas.',
          impact:
            'Um pipeline TF-IDF + LinearSVC calibrado atingiu 91% de acerto nas classes prioritárias rodando em CPU comum.'
        },
        professorNote:
          'Nunca subestime um bom baseline TF-IDF: ele é rápido, explicável (você vê exatamente os pesos de cada palavra) e excelente régua de comparação.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Topic Modeling Moderno: De LDA ao BERTopic',
        durationMinutes: 50,
        summary:
          'Descobrindo automaticamente temas emergentes e evoluções temporais em milhares de avaliações, pesquisas abertas e notícias.',
        content: [
          'Quando você recebe 80 mil respostas abertas de pesquisa NPS, não há como ler todas manualmente. Topic Modeling descobre automaticamente os grandes agrupamentos temáticos presentes no acervo.',
          'O algoritmo clássico LDA (Latent Dirichlet Allocation) modela cada documento como uma mistura probabilística de tópicos baseados em coocorrência de palavras. Já o BERTopic eleva a qualidade semântica em 4 etapas modulares: 1) Embeddings multilíngues densos; 2) Redução de dimensionalidade (UMAP); 3) Clusterização baseada em densidade (HDBSCAN); 4) Extração de palavras-chave por cluster (c-TF-IDF).',
          'Acompanhar a frequência dos tópicos ao longo do tempo (Topics over Time) transforma texto em alertas precoces de crises operacionais.'
        ],
        keyTakeaways: [
          'BERTopic entende sinônimos ("app travando" e "aplicativo fechando sozinho" caem no mesmo cluster).',
          'HDBSCAN identifica documentos ruidosos no cluster -1 em vez de forçá-los em tópicos errados.',
          'Opcionalmente, use um LLM apenas sobre as palavras-chave e 3 exemplos de cada cluster para gerar nomes executivos limpos.'
        ],
        practicalExample: {
          title: 'Arquitetura Modular do Pipeline BERTopic',
          language: 'framework',
          code: `PIPELINE BERTOPIC (TEXTOS EM PORTUGUÊS)
=======================================
1. Embeddings:   Modelo multilíngue (ex: BGE-M3 / multilingual-e5)
2. Redução:      UMAP (n_neighbors=15, n_components=5, metric="cosine")
3. Clusters:     HDBSCAN (min_cluster_size=30 -> separa ruído em -1)
4. Representação: c-TF-IDF (extrai termos distintivos de cada cluster)
5. Rotulagem:    Nomeação executiva + evolução semanal em dashboard`,
          explanation:
            'A modularidade permite trocar qualquer etapa (ex: embedding ou clusterizador) conforme o volume e domínio do corpus.'
        },
        caseStudy: {
          company: 'Aplicativo de Delivery',
          title: 'Descoberta precoce de falha no fluxo de pagamento via Pix',
          scenario:
            'A nota na loja de aplicativos caiu 0,4 estrela em 48h sem alerta evidente nos logs de erro HTTP.',
          impact:
            'O monitoramento diário de tópicos com BERTopic destacou um pico súbito no cluster "QR Code Pix expirado", acelerando o hotfix.'
        },
        professorNote:
          'Topic Modeling não termina no algoritmo: termine sempre traduzindo os clusters em volume, tendência semanal e impacto no NPS.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Extração de Entidades (NER) e Estruturação de Documentos',
        durationMinutes: 50,
        summary:
          'Identificando pessoas, organizações, valores, datas, cláusulas e entidades clínicas ou jurídicas em texto livre.',
        content: [
          'Named Entity Recognition (NER) transforma parágrafos soltos em campos estruturados prontos para bancos de dados e grafos de conhecimento. Além de entidades genéricas (PESSOA, ORG, LOCAL), o maior valor corporativo está em entidades de domínio: número de processo, medicamento, dosagem, CNPJ, produto ou cláusula contratual.',
          'Abordagens híbridas funcionam melhor na prática: regras/regex determinísticas para padrões rígidos (CPF, CNPJ, datas, códigos internos) combinadas com modelos neurais (spaCy / Transformers fine-tuned ou LLMs com schema) para entidades contextuais ambíguas.',
          'NER também é a peça-chave para mascaramento automático de dados pessoais (PII) em conformidade com a LGPD.'
        ],
        keyTakeaways: [
          'Combine regex (precisão 100% em padrões fixos) com NER neural (generalização contextual).',
          'Avalie NER por F1 a nível de entidade completa (exact span match), não apenas por token isolado.',
          'Use NER para alimentar bancos relacionais, auditorias e grafos de relacionamento.'
        ],
        practicalExample: {
          title: 'Extração híbrida: Regex para CNPJ/Valores + Normalização',
          language: 'python',
          code: `import re

texto = "Contrato com ACME Ltda (CNPJ 12.345.678/0001-90) no valor de R$ 45.800,00."
cnpjs = re.findall(r"\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}", texto)
valores = re.findall(r"R\\$\\s?[\\d\\.]+,\\d{2}", texto)
print({"cnpjs": cnpjs, "valores": valores})`,
          explanation:
            'Padrões determinísticos brasileiros (CNPJ, CPF, OAB, valores em R$) são capturados com custo zero e altíssima precisão antes da camada neural.'
        },
        caseStudy: {
          company: 'LegalTech Brasileira',
          title: 'Indexação automática de 500 mil diários oficiais por semana',
          scenario:
            'Advogados perdiam prazos por dificuldade em filtrar intimações relevantes em textos densos.',
          impact:
            'Pipeline híbrido Regex + NER Transformer atingiu 96% de recall na extração de partes, prazos e valores de causa.'
        },
        professorNote:
          'Antes de treinar um modelo NER do zero, rotule 200 documentos cuidadosamente e cheque a concordância entre anotadores — rótulos ambíguos arruínam qualquer modelo.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Análise de Sentimentos Baseada em Aspectos (ABSA) e Voz do Cliente',
        durationMinutes: 45,
        summary:
          'Indo além de "positivo/negativo": decompondo avaliações por atributo (entrega, preço, qualidade, atendimento) para ação gerencial.',
        content: [
          'Classificar uma avaliação inteira como "neutra" esconde o que realmente importa. Considere: "O produto é excelente, mas a entrega atrasou 10 dias e o suporte não respondeu." Um único rótulo global perde os três sinais distintos.',
          'A Análise de Sentimentos Baseada em Aspectos (ABSA) extrai pares (Aspecto, Polaridade): Produto -> Positivo; Entrega -> Negativo; Suporte -> Negativo. Isso permite que Logística, Produto e Atendimento recebam cada um seu próprio painel acionável.',
          'Em português, ironia, gírias regionais e comparações exigem modelos contextualizados (Transformers ou LLMs compactos) avaliados periodicamente contra uma amostra revisada por humanos.'
        ],
        keyTakeaways: [
          'Sentimento global é vaidade; sentimento por aspecto (ABSA) gera plano de ação por diretoria.',
          'Cruze polaridade por aspecto com volume de menções para construir uma matriz de prioridade de melhorias.',
          'Acompanhe a evolução pós-intervenção para comprovar que a correção operacional reduziu reclamações.'
        ],
        practicalExample: {
          title: 'Saída estruturada de ABSA para Painel de Voz do Cliente',
          language: 'framework',
          code: `AVALIAÇÃO ORIGINAL:
"A câmera do aparelho é fantástica, mas a bateria não dura meio dia e o frete foi caro."

EXTRAÇÃO ABSA ESTRUTURADA:
- Aspecto: Camera   | Polaridade: POSITIVO | Área: Produto
- Aspecto: Bateria  | Polaridade: NEGATIVO | Área: Engenharia
- Aspecto: Frete    | Polaridade: NEGATIVO | Área: Logística/Pricing`,
          explanation:
            'Permite agregar milhares de opiniões livres em métricas limpas por área responsável.'
        },
        caseStudy: {
          company: 'Rede Hoteleira',
          title: 'Aumento de 14 pontos de NPS com inteligência de reviews (ABSA)',
          scenario:
            'Avaliações médias pareciam estáveis em 4,1 estrelas, mascarando queda crônica na percepção de Wi-Fi e check-in.',
          impact:
            'O painel ABSA isolou os 2 gargalos prioritários; após investimento focado, o NPS subiu 14 pontos em 6 meses.'
        },
        professorNote:
          'Texto é o banco de dados mais honesto que existe sobre o seu cliente — quem sabe minerá-lo escuta o mercado em tempo real.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Por que remover stopwords genericamente pode prejudicar modelos de Análise de Sentimentos em português?',
        options: [
          'Porque aumenta o tamanho do arquivo',
          'Porque listas genéricas costumam remover palavras de negação como "não", "nem" e "sem", invertendo o sentido da frase',
          'Porque TF-IDF não aceita letras minúsculas',
          'Porque impede o uso de acentos'
        ],
        correctIndex: 1,
        explanation:
          'Remover "não" transforma "não recomendo" em "recomendo", corrompendo totalmente a polaridade.'
      },
      {
        id: 'q2',
        question: 'Qual a principal vantagem do BERTopic sobre o LDA clássico em textos curtos e variados?',
        options: [
          'Não precisa de Python',
          'Usa embeddings semânticos densos + UMAP + HDBSCAN, agrupando textos por significado mesmo quando usam sinônimos diferentes',
          'Exige que todos os textos tenham exatamente 10 palavras',
          'Funciona apenas com números inteiros'
        ],
        correctIndex: 1,
        explanation:
          'Embeddings capturam equivalência semântica entre palavras distintas, enquanto LDA depende apenas de coocorrência lexical exata.'
      },
      {
        id: 'q3',
        question: 'O que diferencia a Análise de Sentimentos Baseada em Aspectos (ABSA) da análise de sentimento tradicional?',
        options: [
          'ABSA ignora textos negativos',
          'ABSA identifica a polaridade específica para cada atributo mencionado no texto (ex: produto positivo, entrega negativa)',
          'ABSA só funciona em áudio',
          'ABSA não precisa de avaliação humana'
        ],
        correctIndex: 1,
        explanation:
          'Ao separar o sentimento por aspecto, a empresa consegue direcionar ações corretivas específicas para cada área.'
      },
      {
        id: 'q4',
        question: 'Por que pipelines corporativos de NER frequentemente combinam Regex com modelos neurais?',
        options: [
          'Para aproveitar precisão determinística em padrões fixos (CPF, CNPJ, códigos) e generalização contextual neural em entidades ambíguas',
          'Porque modelos neurais não conseguem ler números',
          'Porque Regex substitui completamente o aprendizado de máquina',
          'Apenas para deixar o código mais longo'
        ],
        correctIndex: 0,
        explanation:
          'Abordagens híbridas unem o melhor dos dois mundos: confiabilidade exata em formatos padronizados e flexibilidade semântica no texto livre.'
      }
    ]
  },
  {
    id: 'analise-dados-multimidia-visao',
    code: 'M2-11',
    order: 11,
    moduleId: 'avancado',
    isElective: true,
    title: 'Análise de Dados Multimídia e Visão Computacional',
    shortTitle: 'Visão Computacional & Multimídia',
    hours: 20,
    professorId: 'prof-11',
    level: 'Especialização',
    summary:
      'Processamento inteligente de imagens, vídeos e áudio: detecção e segmentação de objetos (YOLO, SAM), Vision Transformers, modelos multimodais (CLIP/VLMs), transcrição de áudio e deploy em borda (Edge AI).',
    syllabus: [
      'Representação digital de imagens, áudio (espectrogramas Mel) e vídeo, pré-processamento e Data Augmentation',
      'Detecção de objetos em tempo real (família YOLO), segmentação semântica/instância (SAM) e métricas (IoU, mAP)',
      'Vision Transformers (ViT), aprendizado contrastivo (CLIP) e Modelos de Visão-Linguagem (VLMs)',
      'Análise de áudio/fala (Whisper), análise temporal de vídeo e otimização para produção/Edge (ONNX, TensorRT)'
    ],
    objectives: [
      'Selecionar a tarefa visual correta (classificação, detecção, segmentação ou VLM) para cada problema real',
      'Avaliar modelos visuais com rigor usando IoU, mAP@50 e mAP@50:95',
      'Projetar soluções multimodais eficientes de imagem, vídeo e áudio com latência controlada'
    ],
    competencies: ['Computer Vision', 'YOLO & SAM', 'VLMs & CLIP', 'Áudio / Espectrogramas', 'ONNX & Edge AI'],
    bibliography: [
      'SZELISKI, Richard. Computer Vision: Algorithms and Applications. 2ª ed. Springer, 2022.',
      'GONZALEZ, Rafael C.; WOODS, Richard E. Processamento Digital de Imagens. 4ª ed. Pearson, 2018.',
      'ELGENDY, Mohamed. Deep Learning for Vision Systems. Manning, 2020.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Representação Multimídia e Engenharia de Datasets Visuais',
        durationMinutes: 45,
        summary:
          'Como imagens (tensores H×W×C), vídeos e áudio (espectrogramas) entram em redes profundas e como construir datasets robustos.',
        content: [
          'Para um modelo de IA, uma imagem RGB é um tensor tridimensional (altura × largura × 3 canais). Um vídeo adiciona a dimensão temporal (T × H × W × C). Já o áudio bruto em forma de onda 1D é frequentemente convertido via Transformada de Fourier em um Espectrograma Mel 2D — permitindo aplicar arquiteturas visuais para classificar sons industriais ou voz.',
          'Em Visão Computacional, a qualidade da coleta e rotulagem vence ajustes de arquitetura. Variações de iluminação, desfoque de movimento, ângulo de câmera e oclusão devem estar representadas no conjunto de treino e validação.',
          'Data Augmentation (flips coerentes, jitter de brilho/contraste, Mosaic, MixUp) multiplica a generalização — mas cuidado: inverter horizontalmente uma placa de trânsito ou dígito altera seu significado!'
        ],
        keyTakeaways: [
          'Verifique sempre se o Data Augmentation escolhido preserva o rótulo real do domínio.',
          'Espectrogramas Mel transformam classificação de áudio em um problema visual muito bem resolvido por CNNs/Transformers.',
          'Nunca coloque frames consecutivos do mesmo vídeo no treino e no teste — faça divisão por vídeo/câmera para evitar data leakage.'
        ],
        practicalExample: {
          title: 'Cálculo de IoU (Intersection over Union) para Detecção de Objetos',
          language: 'python',
          code: `def calcular_iou(box_a: tuple[float, float, float, float], box_b: tuple[float, float, float, float]) -> float:
    x1 = max(box_a[0], box_b[0])
    y1 = max(box_a[1], box_b[1])
    x2 = min(box_a[2], box_b[2])
    y2 = min(box_a[3], box_b[3])
    inter = max(0.0, x2 - x1) * max(0.0, y2 - y1)
    area_a = (box_a[2] - box_a[0]) * (box_a[3] - box_a[1])
    area_b = (box_b[2] - box_b[0]) * (box_b[3] - box_b[1])
    uniao = area_a + area_b - inter
    return inter / uniao if uniao > 0 else 0.0`,
          explanation:
            'IoU mede a sobreposição entre a caixa predita e a caixa real (ground truth), sendo a base da métrica mAP em detecção.'
        },
        caseStudy: {
          company: 'Usina Sucroenergética',
          title: 'Prevenção de vazamento de dados em detecção de pragas por drone',
          scenario:
            'Dividir frames aleatoriamente de um mesmo voo gerou 99% de mAP em teste, mas 71% na fazenda vizinha.',
          impact:
            'Separar treino/validação por talhão e horário de sol permitiu treinar com augmentation realista, atingindo 92% em novas áreas.'
        },
        professorNote:
          'Em vídeo, frames separados por 0,1 segundo são quase idênticos — dividir por frame é a forma nº 1 de vazamento silencioso em Visão.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Detecção de Objetos (YOLO), Segmentação (SAM) e Métricas (mAP)',
        durationMinutes: 55,
        summary:
          'Localizando múltiplos objetos em tempo real, segmentando pixels com modelos fundacionais e interpretando mAP.',
        content: [
          'Enquanto classificação responde "o que há na imagem?", Detecção de Objetos responde "o que há e onde está?" via caixas delimitadoras (bounding boxes), e Segmentação delimita exatamente cada pixel do objeto.',
          'A família YOLO (You Only Look Once) popularizou detecção em estágio único capaz de rodar a dezenas ou centenas de FPS em GPUs e dispositivos embarcado, usando Non-Maximum Suppression (NMS) ou arquiteturas end-to-end para eliminar detecções duplicadas.',
          'Modelos fundacionais de segmentação como SAM (Segment Anything Model) revolucionaram tanto a inferência zero-shot quanto a aceleração da rotulagem humana de datasets (reduzindo tempo de anotação em até 10x).'
        ],
        keyTakeaways: [
          'mAP@50 considera acerto quando IoU >= 0,50; mAP@50:95 é muito mais exigente na precisão geométrica da caixa.',
          'Use SAM em pipelines de auto-anotação assistida por humanos para acelerar criação de datasets.',
          'Objetos muito pequenos em imagens 4K exigem fatiamento em tiles (tiling/SAHI) em vez de redimensionar tudo para 640×640.'
        ],
        practicalExample: {
          title: 'Escolha da Tarefa de Visão Computacional por Problema',
          language: 'framework',
          code: `MAPA DE DECISÃO EM VISÃO COMPUTACIONAL
=======================================
- Aprovar/Reprovar peça inteira        -> Classificação (ConvNeXt / ViT)
- Contar EPIs ou veículos em câmera    -> Detecção (YOLO / RT-DETR)
- Medir área exata de lesão/desmatam.  -> Segmentação (Mask2Former / SAM)
- Ler documentos + raciocinar contexto -> VLM Multimodal (Gemini / Qwen-VL)`,
          explanation:
            'Escolher a abstração mínima necessária reduz drasticamente o custo de rotulagem e de inferência.'
        },
        caseStudy: {
          company: 'Mineradora Brasileira',
          title: 'Monitoramento automático de uso de EPIs em áreas de risco',
          scenario:
            'Inspeções manuais não cobriam 24h das operações de campo.',
          impact:
            'Detector YOLO otimizado em câmeras edge atingiu 95% de mAP@50 com alertas em <150ms, reduzindo incidentes de segurança.'
        },
        professorNote:
          'Se o objeto ocupa menos de 20 pixels após o resize da imagem, nenhum detector fará milagre — use tiling ou melhore o enquadramento da câmera.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Vision Transformers (ViT), CLIP e Modelos Multimodais (VLMs)',
        durationMinutes: 50,
        summary:
          'Como o Transformer conquistou a visão dividindo imagens em patches e como modelos multimodais unem imagem e texto no mesmo espaço.',
        content: [
          'O Vision Transformer (ViT) aplica a mesma arquitetura dos LLMs a imagens: divide a imagem em pequenos blocos (patches de 16×16 pixels), projeta cada patch em um vetor e processa tudo com Self-Attention, capturando contexto global desde as primeiras camadas.',
          'O aprendizado contrastivo (CLIP / SigLIP) treina um codificador de imagem e um de texto juntos para que descrições e fotos correspondentes fiquem próximas no mesmo espaço vetorial — habilitando classificação zero-shot e busca por texto em acervos de fotos.',
          'Modelos de Visão-Linguagem (VLMs) modernos conectam codificadores visuais a LLMs, permitindo ler notas fiscais complexas, interpretar gráficos, inspecionar prateleiras e responder perguntas abertas sobre fotos e vídeos.'
        ],
        keyTakeaways: [
          'CLIP/SigLIP permite classificar ou buscar imagens por descrições em texto sem treinar classificador específico.',
          'VLMs são excelentes para prototipação rápida, OCR complexo e raciocínio visual aberto.',
          'Para alta taxa de quadros e custo mínimo em escala, use VLMs para rotular dados e treine um modelo compacto especializado (destilação).'
        ],
        practicalExample: {
          title: 'Fluxo de Destilação VLM -> Detector Especializado',
          language: 'framework',
          code: `ESTRATÉGIA HÍBRIDA DE ALTO ROI EM VISÃO
========================================
1. Coleta: 5.000 imagens reais do ambiente de produção
2. Auto-rotulagem: VLM / GroundingDINO pré-rotula candidatos
3. Curadoria: Humano revisa apenas casos de baixa confiança (Active Learning)
4. Treino: Fine-tuning de detector compacto (YOLO/ViT) em 48h
5. Deploy: Inferência a 60 FPS com custo 20x menor que chamadas de VLM`,
          explanation:
            'Combina a inteligência zero-shot dos modelos fundacionais com a eficiência operacional de modelos compactos.'
        },
        caseStudy: {
          company: 'Indústria de Bens de Consumo (CPG)',
          title: 'Auditoria de gôndolas em supermercados via foto de celular',
          scenario:
            'Promotores tiravam fotos de prateleiras, mas auditar ruptura e share de gôndola manualmente levava dias.',
          impact:
            'Pipeline híbrido detector + VLM passou a entregar o diagnóstico da gôndola em 8 segundos ainda dentro da loja.'
        },
        professorNote:
          'A fronteira entre Visão Computacional e PLN desapareceu: hoje falamos de IA Multimodal unificada.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Áudio, Vídeo e Otimização para Produção e Edge (ONNX / Quantização)',
        durationMinutes: 45,
        summary:
          'Transcrição e análise de fala, amostragem inteligente em vídeo e aceleração de modelos com ONNX Runtime, TensorRT e quantização INT8.',
        content: [
          'Em áudio corporativo (call centers, telemedicina, reuniões), modelos como Whisper combinados com diarização de falantes (quem falou quando) transformam milhares de horas de gravação em texto analisável para compliance, vendas e qualidade.',
          'Em vídeo, processar 30 quadros por segundo na nuvem é caro e redundante: técnicas de amostragem adaptativa (extrair 1–2 FPS ou disparar inferência pesada apenas quando um detector leve nota movimento) reduzem custos em até 90%.',
          'Para rodar modelos em borda (câmeras inteligentes, celulares, Jetson) ou reduzir contas de GPU em nuvem, exportamos o modelo PyTorch para ONNX / TensorRT e aplicamos quantização (FP16 ou INT8), multiplicando a velocidade em 2x–4x com perda mínima de precisão.'
        ],
        keyTakeaways: [
          'Combine transcrição (ASR) + diarização + ABSA para criar inteligência completa de call centers.',
          'Exportar modelos para ONNX Runtime/TensorRT + FP16/INT8 é passo padrão antes de produção em escala.',
          'Em Edge AI, latência, consumo elétrico e privacidade (processar o vídeo localmente sem subir à nuvem) são decisivos.'
        ],
        practicalExample: {
          title: 'Checklist de Otimização de Inferência Visual',
          language: 'framework',
          code: `OTIMIZAÇÃO DE MODELO VISUAL PARA PRODUÇÃO
==========================================
1. Exportação: PyTorch -> ONNX -> TensorRT / OpenVINO
2. Quantização: FP32 -> FP16 (quase zero perda) ou INT8 com dataset de calibração
3. Batching Dinâmico: Agrupar frames na GPU para maximizar throughput
4. Privacidade: Borrar rostos/placas na borda antes de salvar qualquer imagem`,
          explanation:
            'Alinha performance de hardware com conformidade à LGPD em ambientes com câmeras.'
        },
        caseStudy: {
          company: 'Contact Center Financeiro',
          title: 'Monitoria automática de 100% das ligações de vendas',
          scenario:
            'Auditores humanos conseguiam ouvir apenas 2% das chamadas para checar conformidade regulatória.',
          impact:
            'Pipeline Whisper otimizado + extração de checklist auditou 100% das chamadas com custo inferior a R$ 0,04 por ligação.'
        },
        professorNote:
          'Privacidade em dados multimídia (rostos, vozes, biometria) exige cuidado redobrado: anonimize na origem sempre que a identidade não for necessária.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Como o áudio é frequentemente representado para aproveitar arquiteturas de redes convolucionais ou Transformers visuais?',
        options: [
          'Como arquivo CSV de palavras',
          'Como Espectrograma Mel 2D (tempo × frequência × intensidade)',
          'Como uma matriz de cores RGB aleatória',
          'Apenas pela duração em segundos'
        ],
        correctIndex: 1,
        explanation:
          'O espectrograma Mel traduz energia acústica em uma representação visual 2D alinhada à percepção auditiva humana.'
      },
      {
        id: 'q2',
        question: 'O que a métrica IoU (Intersection over Union) mede em Detecção de Objetos?',
        options: [
          'A velocidade da GPU em quadros por segundo',
          'A razão entre a área de sobreposição e a área da união entre a caixa predita e a caixa real',
          'O número total de pixels brancos da imagem',
          'A quantidade de classes no dataset'
        ],
        correctIndex: 1,
        explanation:
          'Quanto mais próximo de 1,0 for o IoU, mais precisa é a localização espacial da caixa delimitadora.'
      },
      {
        id: 'q3',
        question: 'Por que dividir frames aleatoriamente de um mesmo vídeo entre treino e teste gera vazamento de dados?',
        options: [
          'Porque vídeos não podem ser lidos em Python',
          'Porque frames vizinhos são quase idênticos, inflando artificialmente a métrica de teste sem refletir generalização para novos vídeos',
          'Porque reduz o brilho das imagens',
          'Porque aumenta o número de classes'
        ],
        correctIndex: 1,
        explanation:
          'A divisão deve ser agrupada por vídeo, câmera ou local para medir generalização real.'
      },
      {
        id: 'q4',
        question: 'Qual o principal benefício de exportar um modelo visual para ONNX/TensorRT e aplicar quantização FP16/INT8?',
        options: [
          'Aumentar o tamanho do arquivo em disco',
          'Reduzir latência, consumo de memória e custo de inferência em produção/Edge mantendo alta precisão',
          'Substituir o conjunto de dados de treino',
          'Eliminar a necessidade de câmera'
        ],
        correctIndex: 1,
        explanation:
          'Compilação de grafo e menor precisão numérica aceleram drasticamente a inferência em GPUs e dispositivos embarcados.'
      }
    ]
  },
  {
    id: 'recuperacao-informacoes-imagens',
    code: 'M2-12',
    order: 12,
    moduleId: 'avancado',
    isElective: true,
    title: 'Recuperação de Informações e Imagens por Conteúdo',
    shortTitle: 'Recuperação de Info & CBIR',
    hours: 20,
    professorId: 'prof-12',
    level: 'Especialização',
    summary:
      'Engenharia de motores de busca semântica e visual (CBIR): espaços métricos, embeddings multimodais, índices vetoriais aproximados (HNSW, IVF-PQ), quantização e avaliação rigorosa de ranking (NDCG, MRR).',
    syllabus: [
      'Fundamentos de Recuperação de Informações (IR): índice invertido, BM25 e espaços métricos de similaridade',
      'Busca por Conteúdo em Imagens (CBIR): descritores profundos (DINOv2, CLIP), busca visual e deduplicação',
      'Busca Vetorial em Larga Escala (ANN): algoritmos HNSW, IVF-PQ, quantização binária/escalar e bancos vetoriais',
      'Learning to Rank (LTR), Reranking multi-estágio e métricas de avaliação (Recall@K, MRR, MAP e NDCG@K)'
    ],
    objectives: [
      'Projetar arquiteturas de busca sub-50ms sobre milhões de documentos ou imagens',
      'Escolher métricas de distância e índices ANN adequados equilibrando recall, memória e latência',
      'Avaliar objetivamente sistemas de busca e ranking usando Recall@K, MRR e NDCG@K'
    ],
    competencies: ['Busca Vetorial (ANN)', 'HNSW & IVF-PQ', 'CBIR (DINOv2/CLIP)', 'BM25 & Índice Invertido', 'Métricas NDCG/MRR'],
    bibliography: [
      'BAEZA-YATES, Ricardo; RIBEIRO-NETO, Berthier. Recuperação de Informação: Conceitos e Tecnologia das Máquinas de Busca. 2ª ed. Bookman, 2013.',
      'MANNING, Christopher D. et al. Introduction to Information Retrieval. Cambridge University Press, 2008.',
      'DOUZE, Matthijs et al. The Faiss Library (Meta AI Technical Report). 2024.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Do Índice Invertido (BM25) aos Espaços Vetoriais de Similaridade',
        durationMinutes: 45,
        summary:
          'Como motores de busca clássicos encontram termos exatos em milissegundos e como distâncias geométricas (cosseno, L2) medem similaridade semântica.',
        content: [
          'A Recuperação de Informações clássica (Elasticsearch/OpenSearch) apoia-se no Índice Invertido: um mapeamento de cada termo para a lista de documentos que o contêm, ranqueado pelo algoritmo BM25 — que pondera frequência do termo com saturação e normalização pelo tamanho do documento.',
          'A busca semântica projeta documentos, imagens ou áudios em vetores densos (embeddings) de centenas ou milhares de dimensões, onde itens semelhantes ficam próximos geometricamente.',
          'A escolha da métrica importa: Similaridade de Cosseno mede o ângulo entre vetores (invariante à norma), enquanto Distância Euclidiana (L2) considera magnitude. Se os embeddings forem normalizados (norma L2 = 1), produto escalar, cosseno e L2 produzem exatamente a mesma ordenação!'
        ],
        keyTakeaways: [
          'Normalize embeddings (L2 norm = 1) para usar Produto Escalar ultrarrápido equivalente à Similaridade de Cosseno.',
          'BM25 ainda é padrão-ouro para buscas exatas (SKUs, nomes, códigos de erro); vetores brilham em intenção e sinônimos.',
          'Métrica de distância usada na busca deve sempre corresponder à função de perda usada no treino do embedding.'
        ],
        practicalExample: {
          title: 'Similaridade de Cosseno vetorizada em NumPy',
          language: 'python',
          code: `import numpy as np

def top_k_cosseno(query: np.ndarray, base: np.ndarray, k: int = 3):
    q_norm = query / np.linalg.norm(query)
    b_norm = base / np.linalg.norm(base, axis=1, keepdims=True)
    scores = b_norm @ q_norm
    idx = np.argsort(scores)[::-1][:k]
    return list(zip(idx.tolist(), np.round(scores[idx], 4).tolist()))`,
          explanation:
            'A multiplicação matriz-vetor calcula similaridade de cosseno contra dezenas de milhares de itens em poucos milissegundos.'
        },
        caseStudy: {
          company: 'Portal de Classificados Automotivos',
          title: 'Busca por intenção ("SUV econômico para família")',
          scenario:
            'Usuários digitavam necessidades em linguagem natural e recebiam zero resultados na busca exata por palavras.',
          impact:
            'A busca híbrida BM25 + embeddings reduziu buscas sem resultado em 68% e elevou leads qualificados em 19%.'
        },
        professorNote:
          'Antes de instalar um cluster vetorial complexo, lembre-se: até ~100 mil vetores, busca exata vetorizada em memória (ou pgvector) já responde em milissegundos.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'CBIR: Recuperação de Imagens por Conteúdo Visual e Multimodal',
        durationMinutes: 50,
        summary:
          'Como construir sistemas de "busca por foto" usando embeddings visuais (DINOv2, CLIP) para moda, diagnóstico médico e deduplicação.',
        content: [
          'CBIR (Content-Based Image Retrieval) responde a consultas como: "encontre os produtos mais parecidos com esta foto" ou "localize radiografias históricas com padrão visual similar a este caso".',
          'Historicamente, o CBIR dependia de histogramas de cor e descritores manuais (SIFT/ORB). Hoje, backbones auto-supervisionados como DINOv2 capturam similaridade visual fina (formato, textura, padrão), enquanto modelos multimodais como CLIP/SigLIP permitem busca cruzada: texto -> imagem, imagem -> imagem e imagem + texto ("este vestido, mas em verde").',
          'Em e-commerce, combinar um detector de objeto (para recortar apenas o sapato ou bolsa da foto) antes de extrair o embedding visual multiplica a relevância dos resultados.'
        ],
        keyTakeaways: [
          'Recorte o objeto de interesse (crop via detector) antes de gerar o embedding em fotos de usuários com fundo poluído.',
          'DINOv2 destaca-se em similaridade visual pura; CLIP/SigLIP brilha em busca multimodal texto-imagem.',
          'CBIR também resolve deduplicação de catálogos e detecção de fraude documental/imagens reutilizadas.'
        ],
        practicalExample: {
          title: 'Pipeline de Busca Visual para E-commerce (CBIR)',
          language: 'framework',
          code: `ARQUITETURA DE BUSCA VISUAL (CBIR)
===================================
Foto do Usuário -> [Detector de Produto (Crop)] -> [Encoder Visual (CLIP/DINOv2)]
                                                             |
                                                             v
                                              [Índice Vetorial HNSW + Filtros]
                                              (categoria, preço, em estoque)
                                                             |
                                                             v
                                               [Top-20 Produtos Similares]`,
          explanation:
            'Aplicar filtros estruturados (estoque ativo, categoria) junto com a busca vetorial garante resultados comercialmente válidos.'
        },
        caseStudy: {
          company: 'Marketplace de Moda',
          title: 'Funcionalidade "Busque pela Foto" com 4 milhões de peças',
          scenario:
            'Consumidores tinham dificuldade em descrever estampas e cortes específicos em texto.',
          impact:
            'O motor CBIR com detecção prévia de peça + HNSW elevou a conversão de sessões com busca visual em 2,3x.'
        },
        professorNote:
          'No CBIR, pré-filtrar por categoria ou disponibilidade exige cuidado no índice ANN (prefiltering vs postfiltering) para não retornar resultados vazios.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Busca Vetorial em Larga Escala (ANN): HNSW, IVF-PQ e Quantização',
        durationMinutes: 55,
        summary:
          'Como pesquisar em dezenas de milhões de vetores trocando 1% de exatidão por 100x mais velocidade e 4x menos memória RAM.',
        content: [
          'A busca exata (k-NN força bruta) compara a consulta contra todos os N vetores (O(N·d)) — inviável quando N chega a milhões. Algoritmos de Vizinhos Mais Próximos Aproximados (ANN) estruturam o espaço para visitar apenas uma fração minúscula dos vetores.',
          'Os dois grandes pilares são: HNSW (grafo hierárquico navegável — latência ultrabaixa e altíssimo recall, porém maior uso de RAM) e IVF-PQ (particiona o espaço em clusters de Voronoi e comprime vetores com Product Quantization — ideal para economia extrema de memória em bilhões de vetores).',
          'Técnicas modernas de quantização escalar (FP32 -> INT8) ou binária (1 bit por dimensão) combinadas com re-scoring exato dos top-100 candidatos cortam o custo de RAM em 4x a 32x preservando >98% do recall.'
        ],
        keyTakeaways: [
          'Todo índice ANN navega no triângulo: Recall vs. Latência vs. Uso de Memória RAM.',
          'HNSW é a escolha padrão para a maioria das aplicações de até dezenas de milhões de vetores.',
          'Quantização + Oversampling com Re-scoring entrega quase a mesma qualidade de FP32 por uma fração do custo de infraestrutura.'
        ],
        practicalExample: {
          title: 'Parâmetros-chave de sintonia do índice HNSW',
          language: 'framework',
          code: `TUNING DE ÍNDICE HNSW
======================
- M (conexões por nó, ex: 16-32):     Maior M = melhor recall, mais RAM e build mais lento
- efConstruction (ex: 100-200):       Qualidade do grafo na indexação (mais lento ao construir)
- efSearch (ex: 64-256):              Ajustável em tempo de consulta! Maior = mais recall e latência`,
          explanation:
            'Compreender esses três hiperparâmetros permite calibrar qualquer banco vetorial (Qdrant, pgvector, Milvus, Faiss).'
        },
        caseStudy: {
          company: 'Banco de Imagens Editorial',
          title: 'Redução de 70% na conta de RAM com Quantização Escalar INT8',
          scenario:
            'Manter 30 milhões de embeddings FP32 em HNSW exigia servidores com centenas de GB de RAM.',
          impact:
            'Quantização INT8 + re-scoring dos top-50 em disco NVMe cortou o custo mensal em 70% mantendo 98,5% de Recall@10.'
        },
        professorNote:
          'Sempre meça o Recall do seu índice ANN comparando contra a busca exata (brute-force) em 500 consultas de amostra.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Arquitetura Multi-Estágio e Métricas de Ranking (MRR, MAP, NDCG)',
        durationMinutes: 45,
        summary:
          'O funil clássico de busca (Retrieval -> Reranking) e como medir se os resultados certos estão realmente no topo da página.',
        content: [
          'Sistemas de busca de classe mundial operam em funil multi-estágio: 1) Retrieval rápido (BM25 + ANN) reduz milhões de itens para 200 candidatos em <15ms; 2) Reranking pesado (Cross-Encoder ou modelo Learning-to-Rank com LightGBM) ordena com máxima precisão os 200 candidatos nos top-10 exibidos ao usuário.',
          'Para avaliar a qualidade, escolha a métrica certa: Recall@K mede se o item relevante apareceu entre os K primeiros; MRR (Mean Reciprocal Rank) mede quão perto da 1ª posição está o primeiro acerto (ótimo para perguntas factuais); NDCG@K (Normalized Discounted Cumulative Gain) suporta relevância graduada (0, 1, 2, 3) e penaliza logaritmicamente resultados relevantes que caem para baixo.',
          'Offline evals orientam o desenvolvimento, mas métricas online (CTR na posição 1, taxa de busca sem clique, conversão) dão o veredito final.'
        ],
        keyTakeaways: [
          'Funil Retrieval + Reranking une a velocidade de índices aproximados com a inteligência de modelos profundos.',
          'Use Recall@K para diagnosticar o Retriever e NDCG@K para diagnosticar o Reranker.',
          'Relevância graduada (ex: perfeito=3, bom=2, parcial=1, irrelevante=0) reflete muito melhor a experiência real do usuário.'
        ],
        practicalExample: {
          title: 'Cálculo de MRR e NDCG@K em Python puro',
          language: 'python',
          code: `import math

def ndcg_at_k(relevancias: list[int], k: int) -> float:
    dcg = sum(rel / math.log2(i + 2) for i, rel in enumerate(relevancias[:k]))
    ideal = sorted(relevancias, reverse=True)[:k]
    idcg = sum(rel / math.log2(i + 2) for i, rel in enumerate(ideal))
    return round(dcg / idcg, 4) if idcg > 0 else 0.0

print("NDCG@4:", ndcg_at_k([3, 1, 2, 0], k=4))  # 0.9685`,
          explanation:
            'Penaliza a inversão entre os níveis de relevância 1 e 2 nas posições 2 e 3, normalizando contra a ordenação ideal.'
        },
        caseStudy: {
          company: 'Varejista Online de Eletrônicos',
          title: 'Ganho de +11% em receita por busca com Reranker LightGBM',
          scenario:
            'A busca retornava acessórios baratos (capinhas) acima dos smartphones buscados pelos clientes.',
          impact:
            'Um segundo estágio de Learning-to-Rank incorporando popularidade, margem e histórico de cliques resolveu o ranking e elevou o NDCG@10 em 18%.'
        },
        professorNote:
          'Busca é o motor silencioso por trás do e-commerce, do RAG e dos sistemas de recomendação — dominar IR multiplica seu impacto em toda a IA.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Se todos os vetores (embeddings) estiverem normalizados com norma L2 = 1, qual afirmação é verdadeira?',
        options: [
          'Produto Escalar e Similaridade de Cosseno retornam exatamente o mesmo valor e ordenação',
          'Não é mais possível calcular distância entre vetores',
          'O vetor perde todas as informações semânticas',
          'Apenas o algoritmo BM25 funciona'
        ],
        correctIndex: 0,
        explanation:
          'Como cos(a,b) = (a·b)/(||a||·||b||), quando as normas são 1 o denominador desaparece e o produto escalar iguala o cosseno.'
      },
      {
        id: 'q2',
        question: 'Qual o principal papel dos índices ANN (como HNSW e IVF-PQ) em busca vetorial?',
        options: [
          'Substituir o treinamento de redes neurais',
          'Encontrar vizinhos mais próximos em milhões de vetores com baixíssima latência, trocando uma fração mínima de exatidão por grande ganho de velocidade',
          'Aumentar a dimensão dos embeddings',
          'Converter imagens em arquivos SQL'
        ],
        correctIndex: 1,
        explanation:
          'Índices ANN evitam a comparação força-bruta O(N) contra todos os vetores da base.'
      },
      {
        id: 'q3',
        question: 'Por que sistemas de busca modernos utilizam uma arquitetura em dois estágios (Retrieval + Reranking)?',
        options: [
          'Para duplicar o custo do servidor',
          'Porque o Retrieval filtra milhões de itens em milissegundos para poucas centenas, permitindo que um Reranker mais preciso e pesado ordene o topo final',
          'Porque o Reranker não funciona com texto',
          'Porque BM25 só retorna 1 documento'
        ],
        correctIndex: 1,
        explanation:
          'O funil multi-estágio equilibra perfeitamente escalabilidade (estágio 1) e precisão fina de ordenação (estágio 2).'
      },
      {
        id: 'q4',
        question: 'Qual métrica de Recuperação de Informação suporta níveis graduados de relevância (0, 1, 2, 3) e valoriza mais acertos nas primeiras posições?',
        options: [
          'RMSE',
          'NDCG@K (Normalized Discounted Cumulative Gain)',
          'Silhouette Score',
          'Acurácia simples'
        ],
        correctIndex: 1,
        explanation:
          'NDCG@K aplica desconto logarítmico por posição e normaliza pelo ranking ideal, sendo padrão-ouro para avaliação de busca.'
      }
    ]
  }
];
