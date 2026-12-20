import { Course } from '../../types/mba';

export const MODULE_1_COURSES: Course[] = [
  {
    id: 'linguagens-ferramentas-python-sql',
    code: 'M1-02',
    order: 2,
    moduleId: 'fundamentacao',
    title: 'Linguagens, Ferramentas e Frameworks para Dados (Python & SQL)',
    shortTitle: 'Python, SQL & Frameworks',
    hours: 30,
    professorId: 'prof-02',
    level: 'Essencial',
    summary:
      'Domínio prático do ecossistema moderno de manipulação de dados: SQL analítico avançado (CTEs e Window Functions), NumPy, Pandas, Polars e DuckDB para pipelines limpos e performáticos.',
    syllabus: [
      'SQL Analítico Profissional: modelagem relacional/dimensional, CTEs, Joins complexos e Window Functions',
      'Computação vetorizada com NumPy e manipulação de DataFrames em escala com Pandas',
      'Processamento ultrarrápido local e colunar com Polars e DuckDB sobre arquivos Parquet',
      'Boas práticas de engenharia analítica: qualidade de dados, tipagem, reprodutibilidade e ambientes virtuais'
    ],
    objectives: [
      'Escrever consultas SQL analíticas de alta legibilidade e baixa latência',
      'Substituir loops lentos por operações vetorizadas em NumPy, Pandas e Polars',
      'Construir tabelas analíticas (ABTs) limpas e prontas para modelos de Machine Learning'
    ],
    competencies: ['SQL Analítico', 'Window Functions', 'Pandas', 'Polars', 'DuckDB', 'NumPy'],
    bibliography: [
      'MCKINNEY, Wes. Python para Análise de Dados. 3ª ed. Novatec, 2023.',
      'TANIMURA, Cathy. SQL for Data Analysis. O’Reilly Media, 2021.',
      'KIMBALL, Ralph; ROSS, Margy. The Data Warehouse Toolkit. 3ª ed. Wiley, 2013.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'SQL Analítico Profissional: CTEs e Window Functions',
        durationMinutes: 55,
        summary:
          'Como estruturar consultas analíticas legíveis com CTEs e criar métricas temporais, rankings e coortes com Window Functions.',
        content: [
          'SQL continua sendo a língua franca dos dados corporativos. A diferença entre um SQL iniciante e um SQL analítico sênior está na organização modular com CTEs (Common Table Expressions) e no domínio de Window Functions.',
          'Diferente do GROUP BY, que reduz várias linhas em uma única linha agregada, as Window Functions (OVER, PARTITION BY, ORDER BY) calculam médias móveis, somas acumuladas, deltas temporais (LAG/LEAD) e rankings (ROW_NUMBER/DENSE_RANK) preservando cada registro original.',
          'Para Ciência de Dados, Window Functions são indispensáveis na criação de features históricas livres de vazamento temporal (ex: "gasto médio do cliente nos 30 dias anteriores à transação atual").'
        ],
        keyTakeaways: [
          'Use CTEs nomeadas para transformar consultas complexas em etapas legíveis de cima para baixo.',
          'Prefira QUALIFY ou subconsulta com ROW_NUMBER() para deduplicar registros mais recentes por chave.',
          'Sempre especifique ROWS BETWEEN ao calcular janelas móveis para evitar ambiguidade de empate.'
        ],
        practicalExample: {
          title: 'Ticket médio móvel dos últimos 3 pedidos por cliente (SQL)',
          language: 'sql',
          code: `WITH pedidos_limpos AS (
  SELECT cliente_id, pedido_id, data_pedido, valor_total
  FROM vendas.pedidos
  WHERE status = 'PAGO'
)
SELECT
  cliente_id,
  pedido_id,
  data_pedido,
  valor_total,
  ROUND(AVG(valor_total) OVER (
    PARTITION BY cliente_id
    ORDER BY data_pedido
    ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING
  ), 2) AS media_3_pedidos_anteriores
FROM pedidos_limpos;`,
          explanation:
            'A cláusula "3 PRECEDING AND 1 PRECEDING" exclui a linha atual do cálculo, garantindo que a feature não vaze o valor do próprio pedido.'
        },
        caseStudy: {
          company: 'Banco Digital Brasileiro',
          title: 'Geração de 120 features comportamentais direto no Data Warehouse',
          scenario:
            'Scripts Python baixavam 80 milhões de transações para calcular histórico de clientes em memória, estourando RAM.',
          impact:
            'A migração para CTEs + Window Functions no banco reduziu o processamento de 3 horas para 4 minutos.'
        },
        professorNote:
          'Se você dominar CTEs, Joins e Window Functions em SQL, já está à frente da maioria dos profissionais de dados no mercado.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Computação Vetorizada com NumPy e Pandas Idiomático',
        durationMinutes: 55,
        summary:
          'Por que a vetorização multiplica a velocidade em 50x–100x e como usar encadeamento de métodos (.pipe, .assign) no Pandas.',
        content: [
          'Iterar linha a linha sobre um DataFrame com .iterrows() desperdiça o maior trunfo do NumPy e Pandas: operações vetorizadas executadas em C/SIMD diretamente sobre blocos contíguos de memória.',
          'Pandas idiomático (Modern Pandas) favorece imutabilidade e legibilidade usando encadeamento de métodos (.query, .assign, .groupby, .agg) em vez de mutações espalhadas que geram SettingWithCopyWarning.',
          'Otimizar tipos de dados (category para strings repetitivas, float32/int32 quando apropriado) reduz frequentemente o consumo de memória RAM em 60% a 80%.'
        ],
        keyTakeaways: [
          'Evite .iterrows() e .apply(axis=1) em tabelas grandes — use operações vetoriais ou np.where / np.select.',
          'Downcasting de tipos e uso de category economizam gigabytes de RAM.',
          'Method chaining torna o código de preparação de dados fácil de auditar e versionar.'
        ],
        practicalExample: {
          title: 'Pipeline limpo com Method Chaining e vetorização',
          language: 'python',
          code: `import numpy as np
import pandas as pd

resumo = (
    df_vendas
    .query("status == 'PAGO' and valor > 0")
    .assign(
        faixa=lambda d: np.where(d["valor"] >= 500, "Alto", "Padrao"),
        mes=lambda d: pd.to_datetime(d["data"]).dt.to_period("M"),
    )
    .groupby(["mes", "faixa"], as_index=False)
    .agg(receita=("valor", "sum"), pedidos=("pedido_id", "nunique"))
)`,
          explanation:
            'Um pipeline declarativo e vetorizado sem loops manuais, legível como uma receita SQL.'
        },
        caseStudy: {
          company: 'Seguradora Automotiva',
          title: 'Otimização de rotina de cálculo de sinistralidade',
          scenario:
            'Um notebook com loops aninhados levava 28 minutos para consolidar apólices mensais.',
          impact:
            'A reescrita vetorizada em NumPy/Pandas concluiu a mesma carga em 9 segundos.'
        },
        professorNote:
          'Sempre meça o uso de memória com df.info(memory_usage="deep") antes de achar que precisa de um cluster Spark.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Nova Geração Local de Alta Performance: Polars e DuckDB',
        durationMinutes: 50,
        summary:
          'Como processar dezenas de gigabytes em um único notebook usando execução preguiçosa (Lazy API), paralelismo em Rust e consultas SQL diretas em Parquet.',
        content: [
          'Durante anos existiu um abismo entre Pandas (uma thread, limitado à RAM) e Apache Spark (cluster distribuído complexo). Ferramentas modernas como Polars (escrito em Rust) e DuckDB (banco analítico embarcado) preencheram perfeitamente esse espaço.',
          'A Lazy API do Polars constrói um plano lógico de consulta, aplica otimizações automáticas (predicate pushdown e projection pushdown — lendo apenas as colunas e linhas necessárias de arquivos Parquet) e executa em todos os núcleos da CPU.',
          'O DuckDB permite rodar SQL completo diretamente sobre arquivos Parquet, CSV ou DataFrames Pandas/Polars sem levantar nenhum servidor de banco de dados.'
        ],
        keyTakeaways: [
          'Armazene datasets analíticos em Parquet em vez de CSV: menor espaço em disco e leitura 10x–30x mais rápida.',
          'Polars Lazy (scan_parquet -> filter -> group_by -> collect) evita carregar dados desnecessários na RAM.',
          'DuckDB + Parquet resolve 90% dos casos que antes exigiam clusters caros.'
        ],
        practicalExample: {
          title: 'Consulta Lazy em Polars sobre múltiplos arquivos Parquet',
          language: 'python',
          code: `import polars as pl

relatorio = (
    pl.scan_parquet("dados/transacoes_*.parquet")
    .filter(pl.col("pais") == "BR")
    .group_by("categoria")
    .agg([
        pl.col("valor").sum().alias("receita_total"),
        pl.col("cliente_id").n_unique().alias("clientes_unicos"),
    ])
    .sort("receita_total", descending=True)
    .collect()
)`,
          explanation:
            'scan_parquet só lê as colunas pais, categoria, valor e cliente_id, ignorando o resto do arquivo graças ao projection pushdown.'
        },
        caseStudy: {
          company: 'Consultoria de Varejo',
          title: 'Análise de 45 GB de cupons fiscais em máquina local',
          scenario:
            'A equipe pagava alto custo mensal de cluster cloud apenas para análises exploratórias ad-hoc.',
          impact:
            'Com DuckDB e Polars sobre Parquet particionado, os analistas passaram a rodar explorações em segundos localmente, reduzindo custos de cloud em 55%.'
        },
        professorNote:
          'Regra prática: comece simples com DuckDB/Polars em uma máquina boa; só escale para Spark quando os dados realmente exigirem processamento distribuído.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Qualidade de Dados, Contratos e Construção de ABTs',
        durationMinutes: 45,
        summary:
          'Como estruturar a Analytical Base Table (ABT), validar contratos de schema e garantir reprodutibilidade em projetos de IA.',
        content: [
          'Uma Analytical Base Table (ABT) consolida em uma única tabela plana a unidade de análise (ex: 1 linha por cliente por mês de referência) com todas as features explicativas e a variável-alvo.',
          'Antes de alimentar qualquer modelo, aplicamos testes automatizados de qualidade de dados (ex: Pandera, Great Expectations ou dbt tests): unicidade de chaves primárias, faixas válidas de valores, taxa máxima de nulos e consistência referencial.',
          'Versionar dependências (uv / poetry / requirements.txt) e separar scripts de extração, transformação e modelagem evita o clássico problema do "só funciona no meu notebook".'
        ],
        keyTakeaways: [
          'Defina explicitamente o grão (unidade de análise) e a data de corte (safra) da sua ABT.',
          'Valide schema e domínio dos dados automaticamente antes do treino e antes da inferência.',
          'Dados confiáveis superam ajustes finos de hiperparâmetros quase todas as vezes.'
        ],
        practicalExample: {
          title: 'Checklist de Validação de Contrato de Dados (ABT)',
          language: 'framework',
          code: `CONTRATO DE QUALIDADE DA ABT (PRE-MODELAGEM)
============================================
1. Unicidade: (cliente_id, mes_ref) sem duplicatas
2. Completude: colunas críticas com < 2% de valores ausentes
3. Domínio: idade entre 18 e 110; renda >= 0
4. Integridade Temporal: todas as features calculadas com data < data_alvo
5. Estabilidade: volume mensal dentro de +/- 20% da média móvel`,
          explanation:
            'Transformar premissas silenciosas em asserções automáticas impede que modelos degradem silenciosamente.'
        },
        caseStudy: {
          company: 'Marketplace B2B',
          title: 'Detecção precoce de quebra de schema em feed de parceiro',
          scenario:
            'Um parceiro trocou valores de moeda de centavos para reais sem aviso, distorcendo previsões de demanda por 2 semanas.',
          impact:
            'A introdução de contratos de dados bloqueou cargas anômalas automaticamente na ingestão.'
        },
        professorNote:
          'Garbage in, garbage out — nunca confie cegamente na tabela "final_v3_agora_vai". Teste seus dados como testa código.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Qual é a principal diferença entre GROUP BY e Window Functions em SQL?',
        options: [
          'Window Functions só funcionam em bancos NoSQL',
          'GROUP BY colapsa linhas por grupo, enquanto Window Functions calculam agregações preservando o grão original de cada linha',
          'GROUP BY não aceita funções como SUM ou AVG',
          'Window Functions substituem completamente a cláusula WHERE'
        ],
        correctIndex: 1,
        explanation:
          'Window Functions aplicam cálculos sobre janelas definidas por PARTITION BY / ORDER BY sem colapsar os registros originais.'
      },
      {
        id: 'q2',
        question: 'Por que devemos evitar .iterrows() ao transformar grandes DataFrames no Pandas?',
        options: [
          'Porque ele apaga valores nulos automaticamente',
          'Porque executa loops interpretados em Python linha a linha, perdendo o ganho de velocidade da vetorização em C/SIMD',
          'Porque não funciona com colunas de texto',
          'Porque exige conexão ativa com banco SQL'
        ],
        correctIndex: 1,
        explanation:
          'Operações vetorizadas do NumPy/Pandas processam blocos inteiros de memória em código compilado, sendo ordens de grandeza mais rápidas.'
      },
      {
        id: 'q3',
        question: 'O que é "projection pushdown" em motores modernos como Polars e DuckDB sobre arquivos Parquet?',
        options: [
          'Converter todas as colunas em texto antes de ler',
          'Ler do disco apenas as colunas efetivamente usadas na consulta, ignorando o restante do arquivo',
          'Enviar os dados para a nuvem automaticamente',
          'Duplicar as linhas para acelerar joins'
        ],
        correctIndex: 1,
        explanation:
          'Como Parquet é colunar, o motor lê apenas as colunas necessárias, economizando drasticamente I/O e memória.'
      },
      {
        id: 'q4',
        question: 'Na construção de uma ABT (Analytical Base Table), por que a "data de corte" é crítica?',
        options: [
          'Apenas para estética do relatório',
          'Para garantir que todas as features reflitam apenas informações disponíveis ANTES do evento-alvo, evitando vazamento temporal',
          'Para remover todas as linhas com mais de 30 dias',
          'Para substituir a necessidade de chave primária'
        ],
        correctIndex: 1,
        explanation:
          'Sem uma data de corte rigorosa, variáveis futuras contaminam o treino e invalidam a performance real do modelo.'
      }
    ]
  },
  {
    id: 'estatistica-computacao-experimental',
    code: 'M1-03',
    order: 3,
    moduleId: 'fundamentacao',
    title: 'Estatística na Ciência da Computação Experimental',
    shortTitle: 'Estatística Experimental',
    hours: 30,
    professorId: 'prof-03',
    level: 'Essencial',
    summary:
      'Fundamentos probabilísticos, distribuições, inferência estatística, planejamento de experimentos A/B, testes de hipótese, poder estatístico e introdução à inferência bayesiana e causalidade.',
    syllabus: [
      'Análise exploratória rigorosa, probabilidade condicional, Teorema de Bayes e distribuições fundamentais',
      'Teorema Central do Limite, intervalos de confiança, bootstrap e quantificação de incerteza',
      'Testes de hipótese (t-test, Mann-Whitney, Qui-quadrado), p-valor, poder estatístico e correção para múltiplos testes',
      'Experimentação A/B em produção, inferência bayesiana aplicada e diferença entre correlação e causalidade'
    ],
    objectives: [
      'Quantificar incerteza em métricas de modelos e experimentos computacionais',
      'Planejar, dimensionar e analisar testes A/B sem cair em armadilhas estatísticas',
      'Distinguir correlação espúria de relação causal ao fundamentar decisões executivas'
    ],
    competencies: [
      'Probabilidade & Bayes',
      'Testes de Hipótese',
      'Bootstrap & ICs',
      'Experimentação A/B',
      'Inferência Causal'
    ],
    bibliography: [
      'BRUCE, Peter; BRUCE, Andrew; GEDECK, Peter. Estatística Prática para Cientistas de Dados. 2ª ed. Alta Books, 2021.',
      'BUSSAB, Wilton O.; MORETTIN, Pedro A. Estatística Básica. 9ª ed. Saraiva, 2017.',
      'KOHAVI, Ron; TANG, Diane; XU, Ya. Trustworthy Online Controlled Experiments. Cambridge University Press, 2020.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Probabilidade, Distribuições e o Teorema de Bayes na Prática',
        durationMinutes: 55,
        summary:
          'Como modelar incerteza com distribuições (Normal, Binomial, Poisson) e atualizar crenças diante de novas evidências via Teorema de Bayes.',
        content: [
          'Médias isoladas enganam: em dados assimétricos (como renda, valor de compras ou latência de APIs), a mediana e os percentis (P90, P95, P99) revelam a realidade operacional que a média esconde.',
          'Distribuições probabilísticas descrevem processos geradores de dados: Binomial modela conversões/cliques; Poisson modela chegadas de eventos por intervalo (chamados, pedidos); Normal emerge de somas de efeitos independentes graças ao Teorema Central do Limite.',
          'O Teorema de Bayes — P(A|B) = P(B|A)·P(A) / P(B) — mostra por que a taxa base (prior) é crucial: em detecção de fraudes raras (0,1% das transações), até um classificador com 99% de especificidade gera muitos falsos positivos se ignorarmos a prevalência.'
        ],
        keyTakeaways: [
          'Em métricas assimétricas, reporte mediana + intervalo interquartil (IQR) ou percentis (P95/P99).',
          'Ignorar a taxa base (base-rate fallacy) leva a falsos alarmes caros em fraude e diagnósticos.',
          'O Teorema Central do Limite justifica intervalos de confiança para médias amostrais mesmo quando o dado bruto não é normal.'
        ],
        practicalExample: {
          title: 'Paradoxo dos Falsos Positivos via Teorema de Bayes',
          language: 'python',
          code: `def prob_fraude_dado_alerta(prevalencia=0.002, sensibilidade=0.95, falso_positivo=0.02):
    p_alerta = sensibilidade * prevalencia + falso_positivo * (1 - prevalencia)
    return (sensibilidade * prevalencia) / p_alerta

print(f"Probabilidade real de fraude dado alerta: {prob_fraude_dado_alerta():.2%}")
# Probabilidade real de fraude dado alerta: 8.69%`,
          explanation:
            'Mesmo com 95% de sensibilidade e apenas 2% de falso positivo, como a fraude é rara (0,2%), mais de 91% dos alertas são falsos positivos!'
        },
        caseStudy: {
          company: 'Adquirente de Cartões',
          title: 'Recalibração de limiar de bloqueio preventivo',
          scenario:
            'Um modelo antifraude bloqueava cartões legítimos em excesso gerando atrito e perda de receita.',
          impact:
            'A incorporação da taxa base por segmento e matriz de custo reduziu falsos bloqueios em 48% mantendo a captura de fraude.'
        },
        professorNote:
          'Sempre pergunte: "Qual é a prevalência do evento na população real?" antes de comemorar 95% de acurácia.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Intervalos de Confiança, Bootstrap e Validação Experimental',
        durationMinutes: 50,
        summary:
          'Como usar reamostragem Bootstrap para construir intervalos de confiança para qualquer métrica de IA (F1, AUC, RMSE) sem assumir normalidade.',
        content: [
          'Reportar que "o modelo B teve F1 = 0,832 contra 0,825 do modelo A" sem intervalo de confiança é insuficiente: a diferença pode ser mero ruído amostral.',
          'O Bootstrap não-paramétrico resolve isso de forma elegante: sorteamos milhares de reamostras com reposição do conjunto de teste, calculamos a métrica em cada uma e obtemos diretamente o intervalo de confiança de 95% (percentis 2,5 e 97,5).',
          'Essa técnica funciona para médias, medianas, F1-score, PR-AUC e até para a diferença entre dois modelos avaliados sobre o mesmo conjunto de teste (bootstrap pareado).'
        ],
        keyTakeaways: [
          'Toda métrica estimada em uma amostra tem incerteza — reporte sempre o intervalo de confiança.',
          'Bootstrap pareado testa diretamente se a diferença (Modelo B - Modelo A) cruza o zero.',
          'Quanto menor o conjunto de teste, mais largo o intervalo de confiança e maior o risco de decisões precipitadas.'
        ],
        practicalExample: {
          title: 'Intervalo de Confiança 95% via Bootstrap em NumPy',
          language: 'python',
          code: `import numpy as np

def ic_bootstrap_media(dados: np.ndarray, n_boot: int = 2000, seed: int = 42):
    rng = np.random.default_rng(seed)
    amostras = rng.choice(dados, size=(n_boot, len(dados)), replace=True)
    medias = amostras.mean(axis=1)
    return np.percentile(medias, [2.5, 97.5])

latencias_ms = np.array([120, 135, 118, 240, 129, 142, 115, 198, 131])
print("IC 95% da latência média:", np.round(ic_bootstrap_media(latencias_ms), 1))`,
          explanation:
            'Em 6 linhas de NumPy vetorizado, estimamos a incerteza sem depender de premissas rígidas de distribuição.'
        },
        caseStudy: {
          company: 'Healthtech de Triagem',
          title: 'Comparação rigorosa entre dois modelos diagnósticos',
          scenario:
            'Um novo modelo custava 4x mais em GPU e exibia +0,4% de AUC em um teste de 500 exames.',
          impact:
            'O bootstrap pareado mostrou IC 95% de [-0,8%, +1,6%], provando que o ganho não era estatisticamente significativo e economizando R$ 400 mil/ano.'
        },
        professorNote:
          'Na ciência experimental, uma estimativa pontual sem barra de erro é apenas metade da informação.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Testes de Hipótese, Poder Estatístico e Armadilhas do p-valor',
        durationMinutes: 55,
        summary:
          'Entendimento rigoroso de Erro Tipo I (α), Erro Tipo II (β), Poder Estatístico (1-β), tamanho de efeito e correção de Bonferroni/FDR.',
        content: [
          'Um teste de hipótese contrasta a hipótese nula H0 (ausência de efeito) com a alternativa H1. O nível de significância α (geralmente 0,05) limita a taxa de falsos positivos; o poder estatístico (geralmente 80%) garante sensibilidade suficiente para detectar um efeito real mínimo relevante (MDE).',
          'Duas armadilhas destroem experimentos corporativos: 1) Peeking — olhar o p-valor todo dia e parar o teste assim que bate < 0,05 infla drasticamente os falsos positivos; 2) Múltiplas comparações — testar 20 métricas simultaneamente quase garante um falso positivo por puro acaso (use correção de Bonferroni ou Benjamini-Hochberg).',
          'Além disso, com milhões de amostras, diferenças minúsculas e sem valor econômico ficam "estatisticamente significantes". Avalie sempre significância estatística + relevância prática.'
        ],
        keyTakeaways: [
          'Calcule o tamanho mínimo da amostra ANTES de rodar o experimento (α, poder e MDE).',
          'Não encerre testes A/B precocemente ao olhar o p-valor diário (use testes sequenciais se precisar parar cedo).',
          'Significância estatística não implica relevância de negócio.'
        ],
        practicalExample: {
          title: 'Dimensionamento de amostra para Teste A/B de conversão',
          language: 'python',
          code: `import math

def tamanho_amostra_ab(p_base=0.05, mde_relativo=0.10, z_alpha=1.96, z_beta=0.84):
    p1 = p_base
    p2 = p_base * (1 + mde_relativo)
    p_bar = (p1 + p2) / 2
    n = ((z_alpha * math.sqrt(2 * p_bar * (1 - p_bar)) +
          z_beta * math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2) / ((p2 - p1) ** 2)
    return math.ceil(n)

print("Usuários por variante:", tamanho_amostra_ab(0.05, 0.10))
# Usuários por variante: ~31234`,
          explanation:
            'Detectar um ganho relativo de 10% sobre uma conversão base de 5% exige ~31 mil usuários por grupo — rodar com 1.000 usuários teria poder quase nulo.'
        },
        caseStudy: {
          company: 'Plataforma de E-commerce',
          title: 'Eliminação de "falsas vitórias" em testes de recomendação',
          scenario:
            'Times comemoravam +8% de conversão em testes encerrados no 3º dia, mas o ganho desaparecia no faturamento mensal.',
          impact:
            'A padronização de cálculo de poder e duração mínima de 14 dias (2 ciclos semanais) trouxe previsibilidade real aos lançamentos.'
        },
        professorNote:
          'Um teste mal dimensionado é pior do que não testar: ele gera falsa confiança para decisões ruins.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Experimentação A/B, Abordagem Bayesiana e Causalidade',
        durationMinutes: 50,
        summary:
          'Randomização limpa, detecção de SRM (Sample Ratio Mismatch), testes bayesianos e introdução à inferência causal quando randomizar não é possível.',
        content: [
          'O padrão-ouro para provar causalidade é o experimento controlado randomizado (Teste A/B). Antes de ler qualquer métrica, cheque o SRM (Sample Ratio Mismatch): se você configurou 50/50 e recebeu 52/48, há bug de coleta ou roteamento invalidando o teste.',
          'Em testes A/B bayesianos, modelamos a distribuição posterior da taxa de conversão (ex: Beta-Binomial) e respondemos diretamente à pergunta executiva: "Qual a probabilidade de B superar A e qual a perda esperada caso escolhamos errado?".',
          'Quando não é possível randomizar (ex: política de crédito histórica ou impacto de uma campanha regional), recorremos a métodos quasi-experimentais de inferência causal: Difference-in-Differences (DiD), Propensity Score Matching e gráficos causais (DAGs) para controlar variáveis de confusão.'
        ],
        keyTakeaways: [
          'Sempre valide SRM e métricas de guarda (guardrails como latência, erro e churn) antes de declarar vencedor.',
          'Correlação observacional frequentemente sofre de variáveis de confusão (confounders).',
          'Inferência causal (DAGs, DiD, Uplift Modeling) responde "o que acontece se eu intervir?" — diferente de mera predição.'
        ],
        practicalExample: {
          title: 'Simulação Bayesiana Beta-Binomial para Teste A/B',
          language: 'python',
          code: `import numpy as np

rng = np.random.default_rng(7)
# Prior uniforme Beta(1, 1) atualizado com cliques e visitas
post_a = rng.beta(1 + 480, 1 + 10000 - 480, size=50_000)
post_b = rng.beta(1 + 530, 1 + 10000 - 530, size=50_000)

prob_b_melhor = np.mean(post_b > post_a)
ganho_medio = np.mean((post_b - post_a) / post_a)
print(f"P(B > A) = {prob_b_melhor:.2%} | Lift médio esperado = {ganho_medio:.2%}")`,
          explanation:
            'A simulação Monte Carlo sobre as distribuições posteriores entrega diretamente a probabilidade de superioridade da variante B.'
        },
        caseStudy: {
          company: 'Rede de Farmácias',
          title: 'Avaliação causal de campanha de cupons com Difference-in-Differences',
          scenario:
            'Não era viável randomizar clientes individualmente em lojas físicas para uma ação regional.',
          impact:
            'Usando cidades-controle pareadas e DiD, isolaram o efeito causal real de +4,2% nas vendas incrementais, descontando sazonalidade.'
        },
        professorNote:
          'Guarde esta frase para a carreira inteira: Machine Learning prevê o que acontece quando você observa o mundo; Causalidade prevê o que acontece quando você age sobre ele.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Em um cenário de evento raro (ex: 0,2% de fraude), por que um modelo com 95% de sensibilidade e 2% de falsos positivos ainda gera maioria de falsos alarmes?',
        options: [
          'Porque o modelo não usou Python',
          'Devido à baixa prevalência (taxa base) na população, conforme demonstrado pelo Teorema de Bayes',
          'Porque 95% é menor que 99%',
          'Porque a distribuição é normal'
        ],
        correctIndex: 1,
        explanation:
          '2% de falsos positivos sobre 99,8% de transações legítimas gera muito mais alertas falsos do que 95% sobre apenas 0,2% de fraudes reais.'
      },
      {
        id: 'q2',
        question: 'Qual é o risco principal de praticar "peeking" (encerrar um teste A/B no primeiro dia em que p < 0,05)?',
        options: [
          'Aumentar a velocidade da consulta SQL',
          'Inflar severamente a taxa real de falsos positivos (Erro Tipo I)',
          'Reduzir o tamanho do banco de dados',
          'Garantir maior precisão causal'
        ],
        correctIndex: 1,
        explanation:
          'Olhar repetidamente e parar no primeiro cruzamento de p < 0,05 pode elevar a taxa real de falsos positivos de 5% para mais de 25%.'
      },
      {
        id: 'q3',
        question: 'O que indica um SRM (Sample Ratio Mismatch) detectado em um teste A/B configurado para 50% / 50%?',
        options: [
          'Que a variante B venceu com folga',
          'Que há provável bug na randomização, telemetria ou direcionamento de tráfego, comprometendo a validade do experimento',
          'Que o modelo precisa de mais épocas de treino',
          'Que a amostra é grande demais'
        ],
        correctIndex: 1,
        explanation:
          'Desproporções estatisticamente improváveis na divisão dos grupos sinalizam viés de seleção ou falha técnica que invalida a conclusão.'
      },
      {
        id: 'q4',
        question: 'Para que serve o método Bootstrap na avaliação de modelos de Machine Learning?',
        options: [
          'Estimar intervalos de confiança de métricas (como F1 ou AUC) via reamostragem com reposição, sem assumir normalidade',
          'Substituir a coleta de dados reais por dados inventados',
          'Acelerar o treinamento de GPUs',
          'Remover automaticamente colunas correlacionadas'
        ],
        correctIndex: 0,
        explanation:
          'O Bootstrap permite quantificar a incerteza amostral de praticamente qualquer métrica de desempenho.'
      }
    ]
  },
  {
    id: 'ciencia-dados-machine-learning',
    code: 'M1-04',
    order: 4,
    moduleId: 'fundamentacao',
    title: 'Ciência de Dados, Aprendizado de Máquina e Mineração de Dados',
    shortTitle: 'Machine Learning & Mineração',
    hours: 30,
    professorId: 'prof-04',
    level: 'Essencial',
    summary:
      'Ciclo completo de Machine Learning supervisionado e não supervisionado: engenharia de atributos, validação cruzada sem leakage, ensembles (XGBoost/LightGBM), clusterização e explicabilidade com SHAP.',
    syllabus: [
      'Paradigmas de ML, trade-off Viés-Variância, validação cruzada e prevenção rigorosa de Data Leakage',
      'Modelos lineares regularizados, árvores de decisão e Ensembles de alta performance (Random Forest, XGBoost, LightGBM)',
      'Aprendizado não supervisionado: K-Means, HDBSCAN, redução de dimensionalidade (PCA/UMAP) e detecção de anomalias',
      'Métricas para classes desbalanceadas, calibração de probabilidades e explicabilidade local/global com SHAP'
    ],
    objectives: [
      'Construir pipelines de Machine Learning reprodutíveis em scikit-learn sem vazamento de dados',
      'Selecionar algoritmos e métricas rigorosamente alinhados ao custo econômico de cada tipo de erro',
      'Explicar previsões individuais e globais de modelos complexos para stakeholders e auditores'
    ],
    competencies: [
      'Scikit-learn Pipelines',
      'XGBoost & LightGBM',
      'Clusterização & Anomalias',
      'Validação & Métricas',
      'Explicabilidade (SHAP)'
    ],
    bibliography: [
      'GÉRON, Aurélien. Mãos à Obra: Aprendizado de Máquina com Scikit-Learn, Keras & TensorFlow. 3ª ed. Alta Books, 2024.',
      'HASTIE, Trevor; TIBSHIRANI, Robert; FRIEDMAN, Jerome. The Elements of Statistical Learning. 2ª ed. Springer, 2009.',
      'MOLNAR, Christoph. Interpretable Machine Learning. 2ª ed. 2022.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Trade-off Viés-Variância, Validação e Prevenção de Data Leakage',
        durationMinutes: 55,
        summary:
          'Os alicerces da generalização: como dividir dados corretamente, encapsular transformações em Pipelines e evitar vazamentos sutis.',
        content: [
          'O objetivo do Aprendizado de Máquina não é decorar os dados de treino, mas generalizar bem para dados futuros inéditos. Modelos simples demais sofrem de alto viés (underfitting); modelos complexos demais memorizam ruído e sofrem de alta variância (overfitting).',
          'Data Leakage ocorre quando informações do conjunto de teste ou do futuro "vazam" para o treino — por exemplo, calcular a média para imputar nulos no dataset inteiro antes do train_test_split, ou incluir uma coluna que só é preenchida após o evento-alvo.',
          'Use StratifiedKFold para classificação desbalanceada, GroupKFold quando o mesmo cliente/paciente aparece em múltiplas linhas e TimeSeriesSplit para dados ordenados no tempo — sempre dentro de um Pipeline.'
        ],
        keyTakeaways: [
          'Encapsule imputação, scaling e encoding dentro de ColumnTransformer + Pipeline.',
          'Nunca faça seleção de features ou SMOTE antes da divisão de validação cruzada.',
          'Se um modelo parece bom demais para ser verdade (ex: AUC = 0,998 no primeiro teste), investigue Data Leakage imediatamente.'
        ],
        practicalExample: {
          title: 'Pipeline anti-leakage com scikit-learn',
          language: 'python',
          code: `from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.ensemble import HistGradientBoostingClassifier

prep = ColumnTransformer([
    ("num", Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler())]), ["renda", "idade"]),
    ("cat", Pipeline([("imp", SimpleImputer(strategy="most_frequent")), ("oh", OneHotEncoder(handle_unknown="ignore"))]), ["regiao"]),
])

modelo = Pipeline([
    ("prep", prep),
    ("clf", HistGradientBoostingClassifier(max_depth=6, random_state=42)),
])`,
          explanation:
            'Durante cross_val_score, cada dobra ajusta o imputer e o scaler exclusivamente na fração de treino, eliminando vazamento.'
        },
        caseStudy: {
          company: 'Operadora de Saúde',
          title: 'Descoberta de vazamento em modelo de predição de internação',
          scenario:
            'Um modelo piloto alcançou 0,97 de AUC, mas falhou completamente no primeiro mês em produção.',
          impact:
            'A auditoria identificou uma coluna de "código de autorização hospitalar" preenchida após a admissão. Removida a variável e refeito o pipeline, o modelo entregou 0,84 de AUC estável em produção.'
        },
        professorNote:
          'A disciplina na validação separa quem faz demonstrações bonitas de quem constrói modelos que geram milhões em produção.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Ensembles de Alta Performance: Random Forest, XGBoost e LightGBM',
        durationMinutes: 55,
        summary:
          'Como Bagging e Gradient Boosting combinam árvores fracas em modelos estado-da-arte para dados tabulares.',
        content: [
          'Ensembles combinam múltiplos modelos para reduzir erro. No Bagging (Random Forest), dezenas ou centenas de árvores profundas são treinadas em paralelo sobre amostras bootstrap e subconjuntos aleatórios de features, reduzindo variância.',
          'No Gradient Boosting (XGBoost, LightGBM, CatBoost), árvores rasas são treinadas sequencialmente: cada nova árvore foca em corrigir os erros residuais (gradientes da função de perda) deixados pelas árvores anteriores.',
          'Para controle de overfitting em boosting, combine learning_rate baixo (0,02–0,05), early stopping em validação, limites de profundidade/folhas (max_depth, num_leaves) e subamostragem de linhas e colunas.'
        ],
        keyTakeaways: [
          'Gradient Boosted Trees (LightGBM/XGBoost/CatBoost) são o baseline campeão para dados tabulares estruturados.',
          'CatBoost lida nativamente com variáveis categóricas de alta cardinalidade sem explosão de colunas.',
          'Otimização bayesiana de hiperparâmetros (Optuna) supera Grid Search exaustivo em tempo e qualidade.'
        ],
        practicalExample: {
          title: 'Treinamento com Early Stopping e controle de overfitting',
          language: 'python',
          code: `# Exemplo conceitual com LightGBM / HistGradientBoosting
from sklearn.ensemble import HistGradientBoostingClassifier

clf = HistGradientBoostingClassifier(
    learning_rate=0.03,
    max_iter=800,
    max_leaf_nodes=31,
    min_samples_leaf=50,
    l2_regularization=1.0,
    early_stopping=True,
    validation_fraction=0.15,
    random_state=42,
)`,
          explanation:
            'Early stopping interrompe o treinamento automaticamente quando a perda de validação para de melhorar, protegendo contra overfitting.'
        },
        caseStudy: {
          company: 'Fintech de Crédito Consignado',
          title: 'Substituição de scorecard linear por Gradient Boosting calibrado',
          scenario:
            'A regressão logística tradicional não capturava interações não lineares entre histórico de pagamento e sazonalidade.',
          impact:
            'A migração para LightGBM elevou o KS de 34 para 42, reduzindo a inadimplência em 14% com o mesmo volume aprovado.'
        },
        professorNote:
          'Antes de passar dias tunando hiperparâmetros, invista 80% do tempo criando features de domínio melhores — o ganho quase sempre é 5x maior.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Aprendizado Não Supervisionado: Clusterização e Detecção de Anomalias',
        durationMinutes: 50,
        summary:
          'Segmentação de clientes e descoberta de padrões sem rótulos usando K-Means, HDBSCAN, PCA/UMAP e Isolation Forest.',
        content: [
          'Nem sempre temos uma variável-alvo rotulada. Na mineração de dados não supervisionada, buscamos estrutura latente: segmentar perfis de clientes, agrupar comportamentos de compra ou identificar transações anômalas.',
          'K-Means é rápido e interpretável, mas assume clusters esféricos e exige padronização prévia (StandardScaler) e escolha de K (Silhouette Score + utilidade de negócio). Já HDBSCAN descobre clusters de formatos arbitrários e identifica ruído/outliers automaticamente.',
          'Para detecção de anomalias em segurança, manutenção preditiva e fraude, Isolation Forest isola observações raras em poucas divisões aleatórias de árvore com excelente escalabilidade.'
        ],
        keyTakeaways: [
          'Sempre normalize variáveis numéricas antes de algoritmos baseados em distância (K-Means, DBSCAN, PCA).',
          'Cluster bom não é apenas o que tem maior Silhouette Score — é o que gera personas acionáveis pelo negócio.',
          'Isolation Forest funciona muito bem quando anomalias são raras e diferentes dos padrões normais.'
        ],
        practicalExample: {
          title: 'Detecção de anomalias operacionais com Isolation Forest',
          language: 'python',
          code: `from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline

detector = make_pipeline(
    StandardScaler(),
    IsolationForest(contamination=0.01, n_estimators=200, random_state=42),
)
# fit nos padrões normais; predict retorna -1 para anomalia e 1 para normal`,
          explanation:
            'O parâmetro contamination define a fração esperada de anomalias para calibrar o limiar de decisão.'
        },
        caseStudy: {
          company: 'Distribuidora de Energia',
          title: 'Descoberta de perdas não técnicas com clusterização de curvas de carga',
          scenario:
            'Inspeções aleatórias em medidores tinham baixa taxa de acerto e alto custo de deslocamento.',
          impact:
            'Clusterizar perfis de consumo + Isolation Forest triplicou a taxa de acerto das equipes em campo.'
        },
        professorNote:
          'Em clusterização, sempre valide os grupos encontrados com o time de negócios: se eles não conseguem nomear e agir diferente em cada cluster, refine as features.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Métricas em Classes Desbalanceadas, Calibração e Explicabilidade (SHAP)',
        durationMinutes: 50,
        summary:
          'Por que acurácia falha em dados desbalanceados, como calibrar probabilidades e como explicar previsões com valores de Shapley.',
        content: [
          'Em um problema com 1% de churn ou fraude, um modelo trivial que prevê sempre "não" atinge 99% de acurácia e zero utilidade. Use Precision, Recall, F1, PR-AUC (Precision-Recall AUC) e escolha o limiar de decisão otimizando o valor econômico (matriz de lucro/custo).',
          'Muitos classificadores entregam scores bem ordenados (bom AUC), mas probabilidades mal calibradas. CalibratedClassifierCV (Platt Scaling ou Isotonic Regression) garante que quando o modelo diz "30% de chance", cerca de 30% realmente ocorram — essencial em precificação de risco.',
          'Com SHAP (SHapley Additive exPlanations), decompomos cada predição individual na contribuição aditiva exata de cada feature, oferecendo transparência global (summary plot) e local (waterfall plot) para auditoria e LGPD.'
        ],
        keyTakeaways: [
          'Em classes raras, PR-AUC é muito mais informativo do que ROC-AUC e acurácia.',
          'Não use o limiar padrão 0,50 no piloto automático — ajuste o threshold ao custo real de FP vs. FN.',
          'TreeSHAP explica modelos XGBoost/LightGBM com rigor matemático de teoria dos jogos e alta velocidade.'
        ],
        practicalExample: {
          title: 'Otimização de limiar (threshold) pelo retorno financeiro',
          language: 'python',
          code: `import numpy as np

def melhor_limiar(y_true, y_prob, ganho_tp=500.0, custo_fp=40.0):
    melhor_t, melhor_lucro = 0.5, -float("inf")
    for t in np.linspace(0.05, 0.95, 91):
        pred = (y_prob >= t).astype(int)
        tp = np.sum((pred == 1) & (y_true == 1))
        fp = np.sum((pred == 1) & (y_true == 0))
        lucro = tp * ganho_tp - fp * custo_fp
        if lucro > melhor_lucro:
            melhor_t, melhor_lucro = float(t), float(lucro)
    return round(melhor_t, 2), melhor_lucro`,
          explanation:
            'Conecta diretamente a saída probabilística do modelo ao impacto em reais, em vez de depender de limiares arbitrários.'
        },
        caseStudy: {
          company: 'Banco de Varejo',
          title: 'Explicabilidade SHAP para revisão de crédito (Art. 20 LGPD)',
          scenario:
            'Clientes e reguladores exigiam explicações claras sobre recusas automatizadas de crédito.',
          impact:
            'Os valores SHAP locais passaram a gerar os 3 principais fatores determinantes em linguagem clara no atendimento.'
        },
        professorNote:
          'Modelo explicável e calibrado conquista a confiança de médicos, juízes, diretores financeiros e clientes.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Qual prática causa Data Leakage clássico em um pipeline de Machine Learning?',
        options: [
          'Usar StratifiedKFold em classificação',
          'Normalizar ou imputar valores usando a média do dataset completo ANTES de separar treino e teste',
          'Fixar random_state=42',
          'Avaliar o modelo usando PR-AUC'
        ],
        correctIndex: 1,
        explanation:
          'Estatísticas calculadas sobre todo o dataset vazam informações da distribuição de teste para o treino.'
      },
      {
        id: 'q2',
        question: 'Em um problema com apenas 0,5% de casos positivos (ex: fraude), qual métrica é MAIS adequada para comparar modelos?',
        options: [
          'Acurácia simples',
          'PR-AUC (Área sob a curva Precision-Recall) aliada ao custo financeiro de FP e FN',
          'R² (coeficiente de determinação)',
          'Erro Quadrático Médio (MSE)'
        ],
        correctIndex: 1,
        explanation:
          'PR-AUC foca diretamente no desempenho sobre a classe minoritária positiva, sem ser inflada pela massa de verdadeiros negativos.'
      },
      {
        id: 'q3',
        question: 'Como funciona o Gradient Boosting (XGBoost / LightGBM)?',
        options: [
          'Treina árvores independentes em paralelo e tira a média',
          'Treina árvores sequencialmente, onde cada nova árvore corrige os erros residuais das anteriores',
          'Apenas agrupa dados sem rótulos',
          'Remove todas as variáveis numéricas'
        ],
        correctIndex: 1,
        explanation:
          'No boosting, modelos fracos são adicionados em sequência seguindo o gradiente negativo da função de perda.'
      },
      {
        id: 'q4',
        question: 'O que os valores SHAP fornecem para um modelo de Machine Learning?',
        options: [
          'Compressão de imagens em disco',
          'A contribuição aditiva de cada feature para uma predição específica (local) e para o comportamento geral (global)',
          'Aumento automático da velocidade de rede',
          'Substituição do conjunto de teste'
        ],
        correctIndex: 1,
        explanation:
          'Baseado em valores de Shapley da teoria dos jogos, SHAP atribui de forma justa quanto cada variável empurrou a predição acima ou abaixo da média.'
      }
    ]
  },
  {
    id: 'redes-neurais-deep-learning',
    code: 'M1-05',
    order: 5,
    moduleId: 'fundamentacao',
    title: 'Redes Neurais Artificiais e Aprendizado Profundo (Deep Learning)',
    shortTitle: 'Deep Learning & Redes Neurais',
    hours: 30,
    professorId: 'prof-05',
    level: 'Essencial',
    summary:
      'Fundamentos matemáticos e práticos das redes neurais profundas com PyTorch: backpropagation, regularização moderna, CNNs, sequências, mecanismo de Atenção (Transformers) e Transfer Learning.',
    syllabus: [
      'Perceptron, MLPs, funções de ativação (ReLU, GELU), funções de perda e algoritmo de Backpropagation',
      'Otimização e regularização: AdamW, Learning Rate Schedules, Batch/LayerNorm, Dropout e Weight Decay',
      'Arquiteturas especializadas: Redes Convolucionais (CNNs), Conexões Residuais (ResNet) e Transfer Learning',
      'Mecanismo de Self-Attention, arquitetura Transformer e treinamento eficiente em GPU (Mixed Precision)'
    ],
    objectives: [
      'Implementar e depurar loops de treinamento completos em PyTorch',
      'Diagnosticar instabilidades de treino (vanishing gradients, overfitting, learning rate inadequado)',
      'Aplicar Transfer Learning e compreender o funcionamento interno dos Transformers modernos'
    ],
    competencies: [
      'PyTorch',
      'Backpropagation',
      'CNNs & ResNets',
      'Transformers & Attention',
      'Transfer Learning'
    ],
    bibliography: [
      'GOODFELLOW, Ian; BENGIO, Yoshua; COURVILLE, Aaron. Deep Learning. MIT Press, 2016.',
      'PRINCE, Simon J. D. Understanding Deep Learning. MIT Press, 2023.',
      'STEVENS, Eli; ANTIGA, Luca; VIEHMANN, Thomas. Deep Learning with PyTorch. Manning, 2020.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Do Neurônio Artificial ao Backpropagation em PyTorch',
        durationMinutes: 55,
        summary:
          'Como redes multicamadas aprendem representações não lineares usando diferenciação automática (autograd) e descida de gradiente.',
        content: [
          'Uma rede neural profunda é uma composição de transformações lineares (W·x + b) intercaladas por funções de ativação não lineares (ReLU, GELU, SiLU). Sem não-linearidade, empilhar 100 camadas equivaleria matematicamente a uma única regressão linear.',
          'O treinamento ocorre em 4 passos: 1) Forward pass (calcula predição); 2) Loss (mede o erro contra o alvo); 3) Backward pass (aplica a regra da cadeia para calcular gradientes de todos os pesos); 4) Step do otimizador (atualiza os pesos na direção que reduz o erro).',
          'No PyTorch, o motor Autograd constrói o grafo computacional dinamicamente, permitindo depurar formas de tensores com Python puro.'
        ],
        keyTakeaways: [
          'Sempre zere os gradientes (optimizer.zero_grad()) antes de cada passo backward no PyTorch.',
          'Use CrossEntropyLoss com logits crus (sem aplicar softmax manualmente antes) para estabilidade numérica.',
          'Sanity check de ouro: antes de treinar no dataset inteiro, verifique se a rede consegue dar overfitting perfeito em 1 único batch.'
        ],
        practicalExample: {
          title: 'Rede MLP limpa e passo de treino em PyTorch',
          language: 'python',
          code: `import torch
import torch.nn as nn

class MLPClassificador(nn.Module):
    def __init__(self, n_features: int, n_classes: int):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(n_features, 128),
            nn.LayerNorm(128),
            nn.GELU(),
            nn.Dropout(0.2),
            nn.Linear(128, n_classes),
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return self.net(x)`,
          explanation:
            'Combina normalização de camada, ativação GELU e Dropout — blocos modernos que estabilizam gradientes e previnem overfitting.'
        },
        caseStudy: {
          company: 'Laboratório de Pesquisa em Bioinformática',
          title: 'Classificação de expressão gênica com MLP regularizada',
          scenario:
            'Redes profundas iniciais divergiram com NaN na 3ª época devido a ativação saturada e learning rate alto.',
          impact:
            'A adoção de LayerNorm + AdamW + gradient clipping estabilizou o treino e elevou o F1 macro em 11 pontos.'
        },
        professorNote:
          'Se sua rede não consegue decorar 32 exemplos de treino com loss perto de zero, há um bug no código ou nos dados — não adianta rodar 100 épocas!'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Otimização Moderna, Regularização e Diagnóstico de Treino',
        durationMinutes: 50,
        summary:
          'AdamW, Cosine Annealing, BatchNorm vs. LayerNorm, Dropout, Data Augmentation e leitura precisa de curvas de aprendizado.',
        content: [
          'O hiperparâmetro mais influente do Deep Learning é o Learning Rate (taxa de aprendizado). Alto demais causa divergência; baixo demais prende o treino em platôs lentos. Combinar Warmup linear inicial com Cosine Decay + otimizador AdamW é o padrão moderno.',
          'Conexões residuais (y = x + F(x)), introduzidas pelas ResNets, criaram "autoestradas de gradiente" que permitiram treinar redes com dezenas ou centenas de camadas sem desaparecimento do gradiente.',
          'Quando o modelo decora o treino mas falha na validação, as melhores armas são: mais dados reais, Data Augmentation coerente com o domínio, Weight Decay, Dropout e Early Stopping.'
        ],
        keyTakeaways: [
          'AdamW desacopla weight decay da atualização adaptativa, generalizando melhor que o Adam clássico.',
          'Use model.train() durante treino e model.eval() + torch.no_grad() durante avaliação/inferência.',
          'Mixed Precision (FP16/BF16) acelera o treino em GPUs modernas em até 2x–3x com metade da VRAM.'
        ],
        practicalExample: {
          title: 'Configuração moderna de otimizador e scheduler (AdamW + Cosine)',
          language: 'python',
          code: `import torch

optimizer = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=1e-2)
scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=20)

# No loop de treino:
# loss.backward()
# torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
# optimizer.step(); scheduler.step()`,
          explanation:
            'Gradient clipping (max_norm=1.0) impede explosões súbitas de gradiente em batches ruidosos.'
        },
        caseStudy: {
          company: 'Startup de Agritech',
          title: 'Redução de tempo de treino em GPU de 14h para 4h',
          scenario:
            'Cada iteração de experimento demorava um dia inteiro em FP32 com DataLoader gargalado em CPU.',
          impact:
            'Ativar Automatic Mixed Precision (BF16) e num_workers otimizado acelerou os ciclos experimentais em 3,5x.'
        },
        professorNote:
          'Acompanhe sempre loss de treino, loss de validação e norma dos gradientes — eles são o eletrocardiograma da sua rede neural.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Redes Convolucionais (CNNs) e o Poder do Transfer Learning',
        durationMinutes: 50,
        summary:
          'Como filtros convolucionais aprendem hierarquias visuais e como reaproveitar modelos pré-treinados com poucos dados rotulados.',
        content: [
          'Redes Convolucionais exploram localidade espacial e compartilhamento de pesos: as primeiras camadas detectam bordas e texturas simples; camadas intermediárias reconhecem partes de objetos; camadas profundas capturam conceitos semânticos completos.',
          'Na prática corporativa, raramente treinamos uma rede profunda do zero. Com Transfer Learning, partimos de um backbone pré-treinado em milhões de imagens ou bilhões de textos, congelamos ou ajustamos com learning rate reduzido as camadas iniciais e treinamos a nova cabeça classificadora para o nosso domínio.',
          'Isso reduz drasticamente a necessidade de dados rotulados e de custo computacional, alcançando alta precisão mesmo com poucas centenas de exemplos.'
        ],
        keyTakeaways: [
          'Transfer Learning é o multiplicador de produtividade nº 1 do Deep Learning aplicado.',
          'Com poucos dados, comece congelando o backbone (linear probing) e depois faça fine-tuning suave com LR baixo.',
          'Respeite sempre a mesma normalização (média/desvio) usada no pré-treino do backbone.'
        ],
        practicalExample: {
          title: 'Transfer Learning em 2 estágios (Linear Probing -> Fine-Tuning)',
          language: 'framework',
          code: `ESTRATÉGIA DE TRANSFER LEARNING EM 2 FASES
==========================================
Fase 1 — Warm-up da Cabeça (3-5 épocas):
  - Congelar backbone pré-treinado (requires_grad = False)
  - Treinar apenas a camada final (LR = 1e-3) para alinhar pesos aleatórios

Fase 2 — Fine-Tuning Completo (10-15 épocas):
  - Descongelar últimas camadas ou todo o backbone
  - Usar LR diferencial (backbone: 1e-5 | cabeça: 1e-4) + Cosine Decay`,
          explanation:
            'Aquecer a cabeça antes de descongelar evita que gradientes grandes iniciais destruam representações valiosas do backbone pré-treinado.'
        },
        caseStudy: {
          company: 'Indústria Metalúrgica',
          title: 'Detecção de microfissuras em peças com apenas 600 imagens',
          scenario:
            'Uma CNN treinada do zero não passava de 68% de acurácia por falta de volume de dados.',
          impact:
            'Transfer Learning com ConvNeXt pré-treinado + data augmentation físico atingiu 96,4% de F1 na linha de produção.'
        },
        professorNote:
          'Antes de treinar uma arquitetura do zero, sempre verifique se já existe um foundation model ou backbone pré-treinado aberto no Hugging Face ou timm.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Self-Attention e a Arquitetura Transformer',
        durationMinutes: 55,
        summary:
          'Desvendando Queries, Keys, Values, Multi-Head Attention, Positional Encoding e por que o Transformer unificou texto, visão e áudio.',
        content: [
          'Antes de 2017, modelos recorrentes (RNNs/LSTMs) processavam sequências palavra por palavra, dificultando paralelismo e sofrendo com dependências longas. O artigo "Attention Is All You Need" mudou tudo com o mecanismo de Self-Attention.',
          'No Self-Attention, cada token projeta vetores Query (o que procuro), Key (o que ofereço) e Value (informação que carrego). O produto escalar Q·Kᵀ dividido por √d_k define dinamicamente quanto cada token deve "prestar atenção" a todos os outros na sequência.',
          'Empilhando Multi-Head Attention, redes Feed-Forward, conexões residuais e LayerNorm, nascem as três famílias de Transformers: Encoder-only (BERT, embeddings), Decoder-only (GPT/Llama/Gemini, geração) e Encoder-Decoder (tradução/sumarização).'
        ],
        keyTakeaways: [
          'Self-Attention permite paralelismo total na GPU e conexões diretas entre tokens distantes.',
          'Como a atenção é invariante à ordem, Positional Encodings (ex: RoPE) injetam noção de posição na sequência.',
          'O custo quadrático O(L²) em relação ao comprimento do contexto motivou inovações como FlashAttention.'
        ],
        practicalExample: {
          title: 'Fórmula executável de Scaled Dot-Product Attention em PyTorch',
          language: 'python',
          code: `import math
import torch
import torch.nn.functional as F

def scaled_dot_product_attention(Q: torch.Tensor, K: torch.Tensor, V: torch.Tensor):
    d_k = Q.size(-1)
    scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(d_k)
    pesos = F.softmax(scores, dim=-1)
    return torch.matmul(pesos, V), pesos`,
          explanation:
            'A divisão por √d_k evita que os produtos escalares fiquem grandes demais e saturem o softmax, preservando gradientes saudáveis.'
        },
        caseStudy: {
          company: 'Plataforma Jurídica Brasileira',
          title: 'Migração de BiLSTM para Transformer Encoder em classificação de petições',
          scenario:
            'Textos jurídicos longos perdiam contexto do pedido inicial nas arquiteturas recorrentes.',
          impact:
            'Um Transformer pré-treinado em português elevou o Macro-F1 de 0,74 para 0,89 com inferência paralela em lote.'
        },
        professorNote:
          'Entender Q, K, V e Attention é a chave mestra que abre todo o Módulo Avançado de LLMs, Visão Multimodal e Busca Vetorial.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Qual é o papel essencial das funções de ativação não lineares (como ReLU ou GELU) em uma rede neural profunda?',
        options: [
          'Converter texto em números inteiros',
          'Permitir que a rede aprenda fronteiras e representações não lineares complexas em vez de colapsar em uma única função linear',
          'Zerar os pesos da rede a cada época',
          'Substituir a função de perda'
        ],
        correctIndex: 1,
        explanation:
          'Sem não-linearidades entre camadas, qualquer empilhamento de multiplicações matriciais equivale a uma única transformação linear.'
      },
      {
        id: 'q2',
        question: 'Qual problema crítico as conexões residuais (skip connections das ResNets) ajudaram a resolver?',
        options: [
          'Falta de memória em disco rígido',
          'Degradação e desaparecimento de gradientes (vanishing gradients) ao treinar redes muito profundas',
          'Ausência de dados em formato CSV',
          'Excesso de consultas SQL'
        ],
        correctIndex: 1,
        explanation:
          'A soma da identidade (x + F(x)) cria caminhos diretos para o fluxo de gradientes durante o backpropagation.'
      },
      {
        id: 'q3',
        question: 'No mecanismo de Scaled Dot-Product Attention, por que dividimos Q·Kᵀ por √d_k antes do softmax?',
        options: [
          'Para aumentar o número de parâmetros do modelo',
          'Para evitar que valores extremos saturem a função softmax e causem gradientes minúsculos',
          'Para eliminar a necessidade de GPU',
          'Para remover palavras de parada (stopwords)'
        ],
        correctIndex: 1,
        explanation:
          'Quando a dimensão d_k é alta, a variância do produto escalar cresce; dividir por √d_k mantém a distribuição bem comportada para o softmax.'
      },
      {
        id: 'q4',
        question: 'Por que o Transfer Learning é amplamente adotado em projetos reais de Deep Learning?',
        options: [
          'Porque dispensa completamente conjunto de validação',
          'Porque reaproveita representações ricas aprendidas em grandes bases, atingindo alta performance com muito menos dados e custo computacional',
          'Porque transforma redes neurais em árvores de decisão',
          'Porque só funciona sem GPUs'
        ],
        correctIndex: 1,
        explanation:
          'Partir de pesos pré-treinados acelera convergência e melhora drasticamente a generalização em domínios com poucos dados rotulados.'
      }
    ]
  },
  {
    id: 'processamento-paralelo-big-data',
    code: 'M1-06',
    order: 6,
    moduleId: 'fundamentacao',
    title: 'Gerenciamento e Processamento Paralelo de Dados em Larga Escala',
    shortTitle: 'Big Data & Processamento Paralelo',
    hours: 30,
    professorId: 'prof-06',
    level: 'Essencial',
    summary:
      'Arquiteturas de computação distribuída para Big Data: do MapReduce ao Apache Spark, otimização de shuffle e particionamento, arquitetura Lakehouse (Delta/Iceberg) e streaming em tempo real com Kafka.',
    syllabus: [
      'Fundamentos de sistemas distribuídos: escalabilidade horizontal, Teorema CAP, particionamento e replicação',
      'Apache Spark em profundidade: arquitetura Driver/Executors, DAGs, transformações Narrow vs. Wide e Catalyst Optimizer',
      'Arquitetura Medallion e Data Lakehouse: Object Storage + formatos colunares abertos (Parquet, Delta Lake, Apache Iceberg)',
      'Processamento de fluxos em tempo real (Streaming): Apache Kafka, Spark Structured Streaming, janelas e watermarks'
    ],
    objectives: [
      'Projetar pipelines distribuídos em PySpark evitando gargalos de Shuffle e Data Skew',
      'Estruturar Data Lakes modernos com arquitetura Medallion (Bronze, Prata, Ouro) e transações ACID',
      'Escolher adequadamente entre processamento Batch, Micro-batch e Streaming em tempo real'
    ],
    competencies: [
      'Apache Spark / PySpark',
      'Lakehouse (Delta/Iceberg)',
      'Apache Kafka',
      'Otimização de Shuffle',
      'Arquitetura Medallion'
    ],
    bibliography: [
      'KLEPPMANN, Martin. Designing Data-Intensive Applications. O’Reilly Media, 2017.',
      'CHAMBERS, Bill; ZAHARIA, Matei. Spark: The Definitive Guide. O’Reilly Media, 2018.',
      'REIS, Joe; HOUSLEY, Matt. Fundamentos de Engenharia de Dados. Novatec, 2023.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Computação Distribuída, Particionamento e Modelo de Execução do Spark',
        durationMinutes: 55,
        summary:
          'Como o Apache Spark coordena centenas de nós, constrói DAGs com avaliação preguiçosa e otimiza planos lógicos via Catalyst.',
        content: [
          'Quando o volume de dados excede memória e disco de uma máquina (escala vertical), distribuímos dados e computação por um cluster de nós (escala horizontal). O grande desafio passa a ser minimizar tráfego de rede e tolerar falhas parciais de máquinas.',
          'No Apache Spark, o Driver traduz seu código PySpark em um DAG (Grafo Acíclico Dirigido) otimizado pelo Catalyst Optimizer e distribui tarefas para os Executors. Transformações (filter, select) são preguiçosas; apenas Ações (write, count, collect) disparam a execução.',
          'Entender transformações Narrow (sem troca de dados pela rede, ex: filter/map) versus Wide (exigem Shuffle pela rede, ex: groupBy/join) é fundamental para escrever jobs rápidos e baratos.'
        ],
        keyTakeaways: [
          'Prefira sempre a API de DataFrames/SQL do Spark ao invés de UDFs Python linha a linha, aproveitando otimização em JVM/Arrow.',
          'Nunca chame .collect() em tabelas gigantes no Driver — isso traz todo o cluster para uma única máquina e causa OutOfMemory.',
          'Filtre cedo (antes de joins) para reduzir drasticamente o volume trafegado no Shuffle.'
        ],
        practicalExample: {
          title: 'Join otimizado com Broadcast no PySpark',
          language: 'python',
          code: `from pyspark.sql import functions as F

# Tabela fato gigante (bilhões de linhas) + dimensão pequena (lojas < 50MB)
resultado = (
    df_transacoes
    .filter(F.col("ano") == 2026)
    .join(F.broadcast(df_lojas), on="loja_id", how="inner")
    .groupBy("regiao")
    .agg(F.sum("valor").alias("receita_total"))
)`,
          explanation:
            'F.broadcast envia a tabela pequena para todos os executors, eliminando completamente o shuffle custoso da tabela gigante.'
        },
        caseStudy: {
          company: 'Operadora de Meios de Pagamento',
          title: 'Redução de 75% no custo de cluster em fechamento diário',
          scenario:
            'Um job PySpark de 2 bilhões de transações levava 4h devido a Data Skew em um grande cliente varejista.',
          impact:
            'Ativar Adaptive Query Execution (AQE) + broadcast join reduziu o job para 38 minutos.'
        },
        professorNote:
          'Sempre abra a Spark UI e olhe a aba Stages: se 199 tarefas terminam em 5 segundos e 1 tarefa leva 40 minutos, você encontrou Data Skew.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Arquitetura Lakehouse: Parquet, Delta Lake, Iceberg e Camadas Medallion',
        durationMinutes: 50,
        summary:
          'Unindo o baixo custo do Data Lake com a confiabilidade ACID do Data Warehouse através de formatos de tabela abertos.',
        content: [
          'Os Data Lakes de primeira geração frequentemente viravam "Data Swamps": arquivos soltos sem controle de schema, atualizações difíceis e leituras inconsistentes durante escritas concorrentes.',
          'A arquitetura Lakehouse resolve isso adicionando uma camada de metadados transacionais (Delta Lake ou Apache Iceberg) sobre arquivos Parquet em Object Storage (S3, GCS, ADLS). Ganhamos transações ACID, Time Travel (consultar versões anteriores da tabela), Schema Enforcement e comandos MERGE/DELETE eficientes.',
          'A organização Medallion estrutura os dados em três camadas claras: Bronze (dado bruto fiel à origem), Prata (limpo, deduplicado, tipado e integrado) e Ouro (tabelas agregadas e ABTs prontas para BI e IA).'
        ],
        keyTakeaways: [
          'Bronze preserva histórico imutável para reprocessamento; Prata é a fonte confiável corporativa; Ouro serve consumo direto.',
          'Evite o "Small Files Problem" rodando compactação periódica (OPTIMIZE / Z-Order) no Lakehouse.',
          'Time Travel permite reproduzir exatamente o dataset usado para treinar um modelo meses atrás.'
        ],
        practicalExample: {
          title: 'Fluxo Medallion em Arquitetura Lakehouse',
          language: 'framework',
          code: `ARQUITETURA MEDALLION (DELTA / ICEBERG)
========================================
[Fontes: ERP, APIs, Kafka, Logs]
        |
        v
  [BRONZE] -> Ingestão bruta append-only (Parquet/Delta) + metadados de carga
        |
        v
  [PRATA]  -> Deduplicação, padronização, regras de qualidade, joins de domínio
        |
        v
  [OURO]   -> Data Marts de BI + Feature Store / ABTs para Machine Learning`,
          explanation:
            'Separar responsabilidades por camada evita retrabalho e isola usuários finais de instabilidades nas fontes.'
        },
        caseStudy: {
          company: 'Grupo de E-commerce Latino-Americano',
          title: 'Unificação de Data Lake e Data Warehouse em Lakehouse',
          scenario:
            'Dados eram duplicados entre S3 (para ML) e um Warehouse caro (para BI), gerando divergências de números.',
          impact:
            'A adoção do Lakehouse com tabelas Iceberg eliminou a duplicidade, reduziu custos em 40% e garantiu fonte única da verdade.'
        },
        professorNote:
          'Reprodutibilidade em IA depende de dados versionados: com Time Travel no Lakehouse, você nunca mais perde a versão exata da base de treino.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Streaming de Dados em Tempo Real: Kafka e Structured Streaming',
        durationMinutes: 50,
        summary:
          'Quando o valor do dado expira em segundos: tópicos particionados no Kafka, processamento contínuo, janelas temporais e tratamento de eventos atrasados.',
        content: [
          'Em detecção de fraude no Pix, precificação dinâmica ou telemetria industrial, esperar o processamento batch da madrugada é tarde demais. Arquiteturas orientadas a eventos usam um log distribuído durável como o Apache Kafka para desacoplar produtores e consumidores.',
          'No Kafka, mensagens são organizadas em tópicos divididos em partições; a ordem é garantida dentro de cada partição (ex: usando cliente_id como chave de partição).',
          'No processamento de streaming (Spark Structured Streaming ou Flink), lidamos com a diferença entre Event Time (quando o evento ocorreu) e Processing Time (quando chegou ao servidor) usando Watermarks para tolerar atrasos de rede sem reter estado infinito em memória.'
        ],
        keyTakeaways: [
          'Não use streaming se o negócio só consome o dado uma vez por dia — streaming adiciona complexidade operacional.',
          'Projete consumidores idempotentes: em redes distribuídas, entregas "at-least-once" podem duplicar mensagens.',
          'Watermarks equilibram precisão de eventos atrasados com controle de memória de estado.'
        ],
        practicalExample: {
          title: 'Agregação em janela deslizante com Watermark (PySpark)',
          language: 'python',
          code: `from pyspark.sql import functions as F

alertas_stream = (
    df_kafka_eventos
    .withWatermark("event_time", "2 minutes")
    .groupBy(
        F.window("event_time", "5 minutes", "1 minute"),
        F.col("conta_id"),
    )
    .agg(F.count("*").alias("qtd_tx"), F.sum("valor").alias("total_5m"))
    .filter("qtd_tx >= 10 or total_5m > 20000")
)`,
          explanation:
            'Detecta picos suspeitos de transações em janelas de 5 minutos atualizadas a cada minuto, aceitando até 2 minutos de atraso de rede.'
        },
        caseStudy: {
          company: 'Instituição de Pagamentos Instantâneos',
          title: 'Scoring antifraude em sub-200ms sobre eventos Kafka',
          scenario:
            'Regras em lote identificavam contas invadidas apenas horas após a saída dos recursos.',
          impact:
            'O pipeline de streaming com features em janela deslizante reduziu perdas por fraude em 62%.'
        },
        professorNote:
          'Escolha a latência mínima que o negócio realmente consegue aproveitar: às vezes micro-batch de 5 minutos entrega 95% do valor por 20% da complexidade.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Bancos NoSQL, Feature Stores e Escolha da Tecnologia Certa',
        durationMinutes: 45,
        summary:
          'Quando usar bancos chave-valor, documentais, colunares ou vetoriais, e como Feature Stores eliminam o training-serving skew.',
        content: [
          'Nenhuma tecnologia de banco de dados resolve todos os padrões de acesso. Relacionais (PostgreSQL) brilham em consistência transacional; Chave-Valor (Redis/DynamoDB) entregam latência de milissegundos em inferência online; Documentais (MongoDB) trazem flexibilidade de schema; Motores analíticos (BigQuery/Snowflake/ClickHouse) dominam agregações massivas.',
          'Em IA em produção, um problema recorrente é o Training-Serving Skew: a feature calculada em Python no treino difere sutilmente da feature calculada em Java/SQL na API online.',
          'Uma Feature Store (ex: Feast, Databricks Feature Store) resolve isso mantendo um registro centralizado com armazenamento offline (para treino histórico pontual sem leakage) e online (Redis/DynamoDB para inferência em tempo real).'
        ],
        keyTakeaways: [
          'Escolha o banco pelo padrão de leitura/escrita e SLA de latência, não por moda.',
          'Feature Stores promovem reuso de features entre times e garantem paridade entre treino e inferência.',
          'Point-in-time joins evitam vazamento temporal ao montar datasets históricos na Feature Store.'
        ],
        practicalExample: {
          title: 'Guia Rápido de Seleção de Armazenamento para IA & Big Data',
          language: 'framework',
          code: `SELEÇÃO DE ARMAZENAMENTO POR CASO DE USO
=========================================
- Transações críticas / ACID       -> PostgreSQL
- Inferência online (< 10ms)       -> Redis / DynamoDB (Online Feature Store)
- Data Lakehouse / Treino ML       -> Object Storage + Parquet / Delta / Iceberg
- Analytics ad-hoc ultrarrápido    -> ClickHouse / BigQuery / DuckDB
- Busca semântica / RAG            -> pgvector / Qdrant / Milvus`,
          explanation:
            'Arquiteturas maduras combinam poucos componentes bem escolhidos em vez de acumular dezenas de bancos redundantes.'
        },
        caseStudy: {
          company: 'App de Mobilidade Urbana',
          title: 'Eliminação de Training-Serving Skew em previsão de tempo de chegada (ETA)',
          scenario:
            'O modelo tinha erro de 1,8 min em validação, mas 4,5 min em produção por divergência no cálculo de tráfego recente.',
          impact:
            'Unificar o cálculo de features via Feature Store fechou a lacuna e reduziu cancelamentos de corridas em 9%.'
        },
        professorNote:
          'Complexidade tem juros compostos em engenharia de dados: comece com a arquitetura mais simples que atende seu volume atual e evolua por evidência.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'No Apache Spark, qual a diferença entre uma transformação Narrow (ex: filter) e uma Wide (ex: groupBy/join)?',
        options: [
          'Transformações Narrow exigem mais máquinas',
          'Transformações Narrow são executadas localmente em cada partição, enquanto Wide exigem Shuffle (redistribuição de dados pela rede)',
          'Transformações Wide não podem ser usadas em PySpark',
          'Não há diferença de desempenho entre elas'
        ],
        correctIndex: 1,
        explanation:
          'O Shuffle envolve serialização, disco e tráfego de rede entre executors, sendo o principal ponto de atenção em performance no Spark.'
      },
      {
        id: 'q2',
        question: 'Qual o objetivo das camadas Bronze, Prata e Ouro na arquitetura Medallion?',
        options: [
          'Separar clientes por faturamento',
          'Organizar progressivamente os dados: Bronze (bruto/histórico), Prata (limpo/integrado) e Ouro (agregado/pronto para consumo e ML)',
          'Definir níveis de criptografia de senha',
          'Substituir backups em nuvem'
        ],
        correctIndex: 1,
        explanation:
          'A progressão em camadas garante rastreabilidade, facilidade de reprocessamento e alta qualidade para analytics e IA.'
      },
      {
        id: 'q3',
        question: 'Para que serve o conceito de Watermark em pipelines de Streaming?',
        options: [
          'Inserir o logotipo da empresa nos gráficos',
          'Definir até quanto tempo de atraso de eventos o sistema tolera antes de fechar o estado de uma janela temporal',
          'Aumentar o tamanho dos arquivos CSV',
          'Bloquear acesso externo ao cluster'
        ],
        correctIndex: 1,
        explanation:
          'Watermarks permitem lidar com eventos atrasados na rede enquanto limitam o consumo de memória de estado.'
      },
      {
        id: 'q4',
        question: 'Que problema crítico de Machine Learning em produção uma Feature Store ajuda a eliminar?',
        options: [
          'Falta de monitores widescreen',
          'Training-Serving Skew (divergência entre como uma feature é calculada no treino offline e na inferência online)',
          'Erros de sintaxe em HTML',
          'Ausência de GPUs no notebook'
        ],
        correctIndex: 1,
        explanation:
          'Ao centralizar definições de features e servi-las tanto offline quanto online, a Feature Store garante consistência total.'
      }
    ]
  },
  {
    id: 'cloud-seguranca-engenharia-dados',
    code: 'M1-07',
    order: 7,
    moduleId: 'fundamentacao',
    title: 'Infraestrutura de Cloud, Segurança Computacional e Engenharia de Dados',
    shortTitle: 'Cloud, Segurança & MLOps',
    hours: 30,
    professorId: 'prof-07',
    level: 'Essencial',
    summary:
      'Engenharia de plataformas modernas em nuvem para IA: orquestração de pipelines (Airflow/dbt), containers Docker, MLOps (versionamento, CI/CD e monitoramento de drift), segurança Zero-Trust e FinOps.',
    syllabus: [
      'Arquitetura Cloud para Dados e IA (AWS/GCP/Azure): computação elástica, redes privadas, IAM e Infraestrutura como Código',
      'Engenharia de Dados moderna: orquestração com Apache Airflow, transformação modular com dbt e observabilidade de dados',
      'MLOps End-to-End: containers Docker, registro de modelos (MLflow), estratégias de deploy (Canary/Shadow) e detecção de Drift',
      'Segurança computacional em IA (OWASP LLM/ML, criptografia, gestão de segredos) e FinOps em nuvem'
    ],
    objectives: [
      'Arquitetar pipelines automatizados, idempotentes e observáveis em ambiente cloud',
      'Colocar modelos de IA em produção com reprodutibilidade, monitoramento de drift e rollback seguro',
      'Aplicar controles de segurança e governança financeira (FinOps) em infraestrutura de dados e GPUs'
    ],
    competencies: [
      'Cloud Architecture',
      'Airflow & dbt',
      'Docker & FastAPI',
      'MLOps & Drift',
      'Segurança & FinOps'
    ],
    bibliography: [
      'HUYEN, Chip. Designing Machine Learning Systems. O’Reilly Media, 2022.',
      'TREVEIL, Mark et al. Introducing MLOps. O’Reilly Media, 2020.',
      'STORMENT, J. R.; FULLER, Mike. Cloud FinOps. 2ª ed. O’Reilly Media, 2023.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Arquitetura Cloud, IAM e Infraestrutura como Código (IaC)',
        durationMinutes: 50,
        summary:
          'Pilares de nuvem para plataformas de dados: desacoplamento entre armazenamento e computação, menor privilégio e Terraform.',
        content: [
          'A maior revolução da nuvem para Big Data e IA é o desacoplamento entre armazenamento (Object Storage barato e elástico) e computação (clusters e GPUs ligados apenas quando necessários).',
          'Segurança em nuvem começa pelo princípio do menor privilégio no IAM: cada pipeline, container ou cientista recebe apenas as permissões mínimas necessárias, sem chaves fixas em código (use roles temporárias e Secret Managers).',
          'Com Infraestrutura como Código (Terraform/Pulumi), redes privadas (VPCs), buckets criptografados e clusters são versionados no Git, garantindo ambientes de desenvolvimento, homologação e produção idênticos.'
        ],
        keyTakeaways: [
          'Nunca faça commit de chaves de API, senhas ou credenciais em repositórios Git.',
          'Desacople storage e compute para escalar GPUs ou clusters sob demanda e desligá-los quando ociosos.',
          'Criptografia em trânsito (TLS) e em repouso (KMS) deve ser padrão desde o primeiro bucket.'
        ],
        practicalExample: {
          title: 'Checklist de Segurança Cloud para Plataforma de Dados',
          language: 'framework',
          code: `SEGURANÇA BY-DESIGN EM CLOUD PARA IA
======================================
1. Identidade (IAM): Roles temporárias com menor privilégio (zero chaves estáticas)
2. Rede: Bancos e clusters em sub-redes privadas (sem IP público exposto)
3. Criptografia: TLS 1.3 em trânsito + KMS em repouso para buckets e bancos
4. Segredos: Vault / Secrets Manager com rotação automática
5. Auditoria: Logs imutáveis de acesso a dados sensíveis (CloudTrail / Audit Logs)`,
          explanation:
            'Cinco controles estruturais que previnem a imensa maioria dos incidentes de vazamento em plataformas de dados.'
        },
        caseStudy: {
          company: 'Empresa de Logística',
          title: 'Prevenção de exposição de dados com Terraform e políticas automatizadas',
          scenario:
            'Configurações manuais no console cloud criavam risco de buckets públicos acidentais.',
          impact:
            'A adoção de módulos Terraform revisados em Pull Request padronizou segurança e reduziu o provisionamento de novos ambientes de 2 semanas para 20 minutos.'
        },
        professorNote:
          'Se você clicou no console da nuvem para criar infraestrutura de produção, ninguém conseguirá reproduzir isso com segurança em caso de incidente.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Orquestração de Pipelines (Airflow) e Transformação Modular (dbt)',
        durationMinutes: 50,
        summary:
          'Como coordenar dependências complexas de dados com tarefas idempotentes, retries inteligentes e linhagem automática.',
        content: [
          'Agendar scripts soltos no cron vira caos assim que existem 15 tabelas dependentes. Orquestradores como Apache Airflow, Prefect ou Dagster modelam pipelines como DAGs com gestão de dependências, alertas de falha, retries com backoff e histórico visual de execuções.',
          'Uma propriedade essencial de engenharia é a idempotência: reexecutar o pipeline do dia 10 de maio duas vezes deve produzir exatamente o mesmo resultado, sem duplicar registros (use sobrescrita por partição de data ou MERGE).',
          'O dbt (data build tool) trouxe engenharia de software para transformações SQL: modelos versionados, documentação automática, grafo de linhagem e testes de qualidade integrados ao CI/CD.'
        ],
        keyTakeaways: [
          'Projete toda tarefa de pipeline para ser idempotente e suportar backfill (reprocessamento histórico).',
          'Airflow orquestra (decide QUANDO rodar); Spark/dbt/Warehouse executam o trabalho pesado.',
          'Observabilidade de dados monitora frescor (freshness), volume e alterações de schema antes do usuário notar.'
        ],
        practicalExample: {
          title: 'Estrutura limpa de DAG conceitual de pipeline de ML',
          language: 'yaml',
          code: `pipeline: churn_scoring_diario
schedule: "0 5 * * *"
retries: 2
tasks:
  - id: ingestao_bronze       # Extrai fontes do dia D-1 (idempotente por partição)
  - id: transformacao_dbt     # Constrói Prata/Ouro + roda testes de qualidade
    depends_on: [ingestao_bronze]
  - id: inferencia_batch      # Carrega modelo registrado no MLflow e gera scores
    depends_on: [transformacao_dbt]
  - id: monitorar_drift       # Compara distribuição atual vs treino e alerta Slack
    depends_on: [inferencia_batch]`,
          explanation:
            'A separação clara em estágios com testes intermediários evita que dados corrompidos cheguem à etapa de inferência.'
        },
        caseStudy: {
          company: 'Varejo Alimentar',
          title: 'Substituição de 60 scripts cron por Airflow + dbt',
          scenario:
            'Falhas silenciosas faziam o time comercial tomar decisões com dados de 3 dias atrás sem perceber.',
          impact:
            'A orquestração com SLA e testes dbt elevou a confiabilidade dos painéis matinais para 99,5%.'
        },
        professorNote:
          'Um pipeline que falha rápido com alerta claro é mil vezes melhor do que um pipeline que "passa verde" gravando dados errados.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'MLOps End-to-End: Docker, Serving, Canary Deploy e Monitoramento de Drift',
        durationMinutes: 55,
        summary:
          'Levando modelos do notebook para APIs containerizadas seguras, testando em Shadow/Canary e detectando degradação em produção.',
        content: [
          'Modelos de IA degradam com o tempo porque o mundo muda! Chamamos de Data Drift quando a distribuição das variáveis de entrada muda (ex: novo perfil de clientes), e Concept Drift quando a relação entre entrada e saída muda (ex: mudança súbita de juros ou comportamento pós-pandemia).',
          'MLOps aplica disciplina de engenharia ao ciclo de vida do modelo: empacotamento em containers Docker (ex: FastAPI + ONNX/PyTorch), versionamento de experimentos e artefatos no Model Registry (MLflow) e deploy progressivo.',
          'Use Shadow Deploy (modelo novo roda em paralelo sem afetar o usuário) ou Canary Release (5% -> 25% -> 100% do tráfego) para validar latência e métricas reais com risco controlado.'
        ],
        keyTakeaways: [
          'Sempre versione juntos: código + versão do dataset + hiperparâmetros + artefato do modelo.',
          'Shadow Deploy permite validar um modelo em tráfego real com risco zero para o cliente.',
          'Monitore 3 camadas: saúde de infra (latência/erros), saúde estatística (drift) e métrica de negócio.'
        ],
        practicalExample: {
          title: 'API de inferência minimalista com contrato validado (FastAPI)',
          language: 'python',
          code: `from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="API de Risco MBA")

class PedidoScore(BaseModel):
    renda_mensal: float = Field(gt=0)
    score_externo: int = Field(ge=0, le=1000)

@app.post("/predict")
def predict(payload: PedidoScore):
    # Aqui entraria model.predict_proba(...)
    prob = 0.14 if payload.score_externo > 700 else 0.42
    return {"prob_inadimplencia": prob, "versao_modelo": "v2.4.1"}`,
          explanation:
            'Pydantic valida automaticamente o contrato de entrada e retorna erro 422 estruturado se um cliente enviar dados fora do esperado.'
        },
        caseStudy: {
          company: 'Fintech de Pagamentos',
          title: 'Detecção automática de Concept Drift durante Black Friday',
          scenario:
            'O perfil de ticket médio mudou bruscamente na semana promocional, degradando o modelo de fraude.',
          impact:
            'Alertas de PSI (Population Stability Index) acionaram ajuste preventivo de limiar em 2 horas, preservando R$ 3,2M em vendas legítimas.'
        },
        professorNote:
          'Deploy não é a linha de chegada — é o dia 1 da vida útil do modelo em produção.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Segurança em Aplicações de IA (OWASP) e FinOps em Nuvem',
        durationMinutes: 45,
        summary:
          'Protegendo sistemas de IA contra Prompt Injection, vazamento de dados e ataques adversariais, enquanto mantém custos de nuvem sob controle.',
        content: [
          'Sistemas de IA introduzem superfícies de ataque inéditas catalogadas no OWASP Top 10 for LLM & ML Applications: Prompt Injection (instruções maliciosas embutidas em documentos), vazamento de dados sensíveis em respostas ou RAG sem controle de permissão (ACL), e envenenamento de dados de treino.',
          'A defesa exige arquitetura em camadas: nunca confiar na saída crua de um LLM para executar SQL/comandos sem validação, respeitar permissões do usuário na busca vetorial (document-level security) e sanitizar dados pessoais (PII redaction) antes de enviar a APIs externas.',
          'No eixo de FinOps, etiquete (tagging) todos os recursos por projeto, configure alertas de orçamento, use instâncias Spot para treinos em lote e desligue ambientes de desenvolvimento automaticamente fora do expediente.'
        ],
        keyTakeaways: [
          'Em sistemas RAG, aplique controle de acesso (ACL) ANTES de enviar trechos ao LLM — nunca peça "por favor, não mostre dados sigilosos" apenas no prompt.',
          'Trate qualquer saída de modelo generativo como entrada não confiável antes de acionar APIs ou bancos.',
          'FinOps transforma custo de cloud em métrica de engenharia (custo por 1.000 inferências).'
        ],
        practicalExample: {
          title: 'Política FinOps & Segurança para Projetos de IA',
          language: 'framework',
          code: `GOVERNANÇA OPERACIONAL: SEGURANÇA + FINOPS
===========================================
Segurança:
- PII Redaction antes de chamadas externas
- Filtro de ACL por usuário na camada de busca vetorial (RAG)
- Rate limiting e validação estrita de parâmetros em Function Calling

FinOps:
- Tags obrigatórias (squad, projeto, ambiente) em 100% dos recursos
- Auto-shutdown de GPUs/notebooks após 30 min de ociosidade
- Alerta de budget em 50%, 80% e 100% do orçamento mensal`,
          explanation:
            'Combina proteção contra riscos modernos de IA com previsibilidade financeira para a diretoria.'
        },
        caseStudy: {
          company: 'Consultoria Multinacional',
          title: 'Auditoria de segurança em assistente interno de documentos',
          scenario:
            'Um protótipo RAG indexou pastas de RH junto com manuais gerais, permitindo que funcionários consultassem faixas salariais restritas.',
          impact:
            'A filtragem por metadados de permissão na camada vetorial corrigiu a brecha antes do lançamento corporativo.'
        },
        professorNote:
          'Segurança e custo não são problemas "depois que funcionar": projetá-los desde o dia 1 economiza retrabalho e protege a reputação da empresa.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'O que significa dizer que uma tarefa de pipeline de dados é "idempotente"?',
        options: [
          'Que ela só pode ser executada uma vez na história',
          'Que executá-la múltiplas vezes para a mesma entrada/data produz exatamente o mesmo resultado final, sem duplicar dados',
          'Que ela não precisa de internet',
          'Que ela roda exclusivamente em GPU'
        ],
        correctIndex: 1,
        explanation:
          'Idempotência permite reexecutar tarefas após falhas ou fazer backfills com segurança total contra duplicação.'
      },
      {
        id: 'q2',
        question: 'Qual a diferença entre Data Drift e Concept Drift em produção?',
        options: [
          'São sinônimos exatos',
          'Data Drift é a mudança na distribuição das entradas (X); Concept Drift é a mudança na relação entre entradas e o alvo (P(Y|X))',
          'Data Drift só ocorre em imagens e Concept Drift só em SQL',
          'Concept Drift é um erro de sintaxe no Docker'
        ],
        correctIndex: 1,
        explanation:
          'Ambos degradam modelos em produção, mas exigem diagnósticos e estratégias de retreinamento diferentes.'
      },
      {
        id: 'q3',
        question: 'Qual a forma segura de evitar que um assistente RAG revele documentos confidenciais a usuários sem permissão?',
        options: [
          'Escrever no prompt "por favor não mostre segredos"',
          'Aplicar filtros de controle de acesso (ACL) na consulta ao banco vetorial ANTES de injetar documentos no contexto do LLM',
          'Aumentar a temperatura do modelo',
          'Usar arquivos CSV em vez de PDF'
        ],
        correctIndex: 1,
        explanation:
          'Instruções de prompt podem ser contornadas via Prompt Injection; segurança real deve ser aplicada na camada de recuperação de dados.'
      },
      {
        id: 'q4',
        question: 'Qual a vantagem do Shadow Deploy antes de liberar um novo modelo de IA para 100% dos usuários?',
        options: [
          'Avaliar comportamento, latência e previsões do novo modelo em tráfego real sem impactar a decisão entregue ao cliente',
          'Desligar todos os logs de auditoria',
          'Reduzir pela metade o número de variáveis',
          'Evitar usar containers Docker'
        ],
        correctIndex: 0,
        explanation:
          'No Shadow Deploy, o modelo novo recebe uma cópia do tráfego real em paralelo, permitindo validação sem risco operacional.'
      }
    ]
  },
  {
    id: 'governanca-gestao-dados-etica',
    code: 'M1-08',
    order: 8,
    moduleId: 'fundamentacao',
    title: 'Governança, Gestão de Dados, Ética e LGPD',
    shortTitle: 'Governança, Ética & LGPD',
    hours: 30,
    professorId: 'prof-08',
    level: 'Essencial',
    summary:
      'Estruturas corporativas de gestão de dados (DAMA-DMBOK), catálogos e linhagem, conformidade prática à LGPD, regulação global de IA (EU AI Act / PL da IA no Brasil) e mitigação de vieses algorítmicos.',
    syllabus: [
      'Framework DAMA-DMBOK: papéis (Data Owners, Data Stewards), catálogo, dicionário de negócios e linhagem de dados',
      'LGPD na prática de Ciência de Dados: bases legais, minimização, anonimização vs. pseudonimização, RIPD e Art. 20',
      'Ética em IA e Fairness: origens do viés algorítmico, métricas de equidade e auditoria de modelos em subgrupos',
      'Regulação emergente (EU AI Act, marco legal brasileiro de IA) e criação de Comitês de IA Responsável'
    ],
    objectives: [
      'Estruturar práticas leves e eficazes de governança de dados sem burocratizar a inovação',
      'Avaliar conformidade legal (LGPD) de bases de dados e sistemas de decisão automatizada',
      'Auditar modelos quanto a vieses discriminatórios e implementar controles de IA Responsável'
    ],
    competencies: [
      'DAMA-DMBOK',
      'LGPD Aplicada',
      'IA Responsável',
      'Auditoria de Viés (Fairness)',
      'Catálogo & Linhagem'
    ],
    bibliography: [
      'DAMA INTERNATIONAL. DAMA-DMBOK: Guia para o Corpo de Conhecimento em Gerenciamento de Dados. 2ª ed. Technics, 2017.',
      'O’NEIL, Cathy. Algoritmos de Destruição em Massa. Editora Rua do Sabão, 2020.',
      'BRASIL. Lei nº 13.709/2018 — Lei Geral de Proteção de Dados Pessoais (LGPD).'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Governança de Dados Moderna: DAMA-DMBOK, Papéis e Linhagem',
        durationMinutes: 50,
        summary:
          'Como transformar dados em ativo confiável definindo Data Owners, Data Stewards, glossário de negócios e linhagem ponta a ponta.',
        content: [
          'Governança de dados não é um PDF guardado na gaveta — é o conjunto de decisões claras sobre quem responde pela qualidade, definição, acesso e ciclo de vida de cada dado estratégico da organização.',
          'Dois papéis fazem a engrenagem girar: o Data Owner (executivo da área de negócio que responde pela definição e política de acesso de um domínio, como "Clientes") e o Data Steward (especialista operacional que zela pela qualidade, glossário e correção de desvios no dia a dia).',
          'Ferramentas modernas de Catálogo e Linhagem (OpenMetadata, DataHub, Unity Catalog) respondem em segundos: "De onde vem este número do dashboard? Quais modelos de IA vão quebrar se eu alterar esta coluna?".'
        ],
        keyTakeaways: [
          'Comece a governança pelos 20% de dados críticos do negócio (Critical Data Elements), não tentando catalogar tudo de uma vez.',
          'Sem glossário único, "Cliente Ativo" tem 4 definições diferentes entre Marketing, Vendas e Financeiro.',
          'Linhagem automatizada reduz horas de investigação de incidentes para minutos.'
        ],
        practicalExample: {
          title: 'Matriz RACI simplificada de Governança de Dados',
          language: 'framework',
          code: `PAPÉIS ESSENCIAIS DE GOVERNANÇA
================================
- Data Owner (Negócio):   Define regras de negócio, classificação e aprova acessos
- Data Steward (Domínio): Garante qualidade, glossário e resolve exceções
- Data Engineer (TI):     Implementa pipelines, controles técnicos, linhagem e masking
- DPO / Jurídico:         Valida bases legais (LGPD), RIPD e atendimento a titulares`,
          explanation:
            'Clareza de responsabilidades elimina o "achei que era com a TI" quando surgem problemas de qualidade ou privacidade.'
        },
        caseStudy: {
          company: 'Grupo Varejista Multimarca',
          title: 'Unificação da definição de "Churn" e "Receita Líquida"',
          scenario:
            'Reuniões de diretoria gastavam 40 minutos discutindo qual planilha estava certa antes de decidir qualquer ação.',
          impact:
            'A implantação de glossário corporativo com Data Owners e linhagem certificada eliminou divergências executivas.'
        },
        professorNote:
          'A melhor governança é aquela invisível e automatizada na plataforma — facilitando fazer o certo e dificultando fazer o errado.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'LGPD na Prática de IA: Bases Legais, Anonimização e Art. 20',
        durationMinutes: 55,
        summary:
          'Traduzindo a Lei Geral de Proteção de Dados para decisões diárias de cientistas e engenheiros de dados.',
        content: [
          'A LGPD não proíbe o uso de Inteligência Artificial — ela exige transparência, finalidade legítima, adequação, necessidade (minimização) e segurança. Todo tratamento de dado pessoal precisa estar ancorado em uma das bases legais previstas (ex: execução de contrato, legítimo interesse com teste de balanceamento, consentimento ou proteção ao crédito).',
          'Atenção à diferença técnica e jurídica: dados pseudonimizados (ex: substituir CPF por um hash reversível ou mantido com tabela de-para) AINDA são dados pessoais sob a LGPD. Apenas dados efetivamente anonimizados — onde a reidentificação não é razoavelmente possível — saem do escopo da lei.',
          'O Artigo 20 garante ao titular o direito de solicitar revisão de decisões tomadas unicamente com base em tratamento automatizado que afetem seus interesses (como concessão de crédito, seguros ou triagem de currículos).'
        ],
        keyTakeaways: [
          'Aplique minimização: nunca carregue CPF, nome completo ou dados sensíveis de saúde em tabelas de treino se não forem estritamente necessários.',
          'Pseudonimização reduz risco de segurança, mas não isenta o cumprimento da LGPD.',
          'Documente modelos de alto impacto com Model Cards e Relatório de Impacto à Proteção de Dados (RIPD).'
        ],
        practicalExample: {
          title: 'Checklist LGPD antes de iniciar um projeto de IA',
          language: 'framework',
          code: `GATE DE PRIVACIDADE (PRIVACY BY DESIGN)
========================================
[ ] Qual a base legal que autoriza o uso destes dados para esta finalidade?
[ ] Existem dados pessoais sensíveis (saúde, biometria, origem racial, opinião)?
[ ] Os campos identificadores diretos (PII) foram removidos ou mascarados?
[ ] O modelo toma decisão automatizada relevante (Art. 20)? Há canal de revisão?
[ ] Qual o prazo de retenção e descarte seguro das bases de treino e logs?`,
          explanation:
            'Passar por estas cinco perguntas no início do projeto evita paralisar um modelo pronto às vésperas do lançamento.'
        },
        caseStudy: {
          company: 'Rede de Clínicas Diagnósticas',
          title: 'Pipeline de anonimização automática de laudos clínicos para IA',
          scenario:
            'Pesquisadores queriam treinar modelos de PLN sobre laudos médicos contendo nomes e CPFs no texto livre.',
          impact:
            'A criação de uma camada de NER + anonimização antes da camada Prata viabilizou a pesquisa em total conformidade com a LGPD.'
        },
        professorNote:
          'Privacidade por design é muito mais barata e elegante do que tentar "remendar" conformidade depois que o modelo já está em produção.'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Viés Algorítmico, Equidade (Fairness) e Auditoria de Modelos',
        durationMinutes: 50,
        summary:
          'Como vieses históricos, amostrais e de medição entram nos modelos e como medir e mitigar disparidades entre grupos.',
        content: [
          'Modelos de Machine Learning são espelhos amplificadores dos dados históricos. Mesmo removendo explicitamente atributos protegidos (gênero, raça, idade), variáveis correlacionadas (proxies, como CEP, faculdade ou histórico de compras) podem perpetuar discriminação indireta.',
          'Existem múltiplas definições matemáticas de equidade (Fairness) — como Paridade Demográfica (taxas de aprovação similares) e Igualdade de Oportunidades (taxas de verdadeiros positivos similares entre grupos) — e, matematicamente, nem sempre é possível satisfazer todas simultaneamente.',
          'A prática responsável exige fatiar métricas de desempenho (sliced evaluation) por subgrupos relevantes antes do deploy e aplicar técnicas de mitigação (rebalanceamento de dados, ajuste de limiares por contexto ou revisão humana).'
        ],
        keyTakeaways: [
          'Apenas remover a coluna de gênero ou raça ("fairness through unawareness") não elimina viés algorítmico.',
          'Avalie sempre falsos positivos e falsos negativos fatiados por subgrupos demográficos ou regionais.',
          'Equidade é uma decisão multidisciplinar que une estatística, domínio de negócio e valores éticos.'
        ],
        practicalExample: {
          title: 'Auditoria simples de taxa de aprovação por subgrupo',
          language: 'python',
          code: `import pandas as pd

def auditar_paridade(df_eval: pd.DataFrame, col_grupo: str, col_pred: str):
    taxas = df_eval.groupby(col_grupo)[col_pred].mean()
    ratio = taxas.min() / taxas.max() if taxas.max() > 0 else 1.0
    return {"taxas_por_grupo": taxas.round(3).to_dict(), "disparate_impact_ratio": round(float(ratio), 3)}

# Referência regulatória comum (regra dos 4/5): ratio >= 0.80`,
          explanation:
            'O Disparate Impact Ratio compara a menor e a maior taxa de desfecho favorável entre grupos, acendendo um alerta imediato quando cai abaixo de 0,80.'
        },
        caseStudy: {
          company: 'Plataforma de Recrutamento',
          title: 'Correção de viés histórico em triagem de currículos de tecnologia',
          scenario:
            'Treinado sobre contratações dos últimos 10 anos, o modelo penalizava candidatas mulheres por associação indireta com palavras-chave.',
          impact:
            'A auditoria pré-deploy identificou a disparidade, levou à reengenharia das features para foco estrito em competências técnicas e manteve decisão final humana.'
        },
        professorNote:
          'Um modelo com 92% de acurácia global pode ter 96% em um grupo e 65% em outro — médias globais escondem injustiças.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Regulação Global de IA (EU AI Act, Brasil) e Comitê de IA Responsável',
        durationMinutes: 45,
        summary:
          'Abordagem baseada em risco nas novas legislações de IA e como implementar governança prática de IA dentro das empresas.',
        content: [
          'Tanto o EU AI Act (União Europeia) quanto o debate regulatório brasileiro (Marco Legal da IA) adotam uma abordagem baseada em níveis de risco: sistemas de risco inaceitável (proibidos), alto risco (crédito, saúde, recrutamento, justiça — sujeitos a auditoria, documentação e supervisão humana) e risco baixo/mínimo (transparência básica).',
          'Organizações líderes instituem um fluxo leve de IA Responsável com 4 artefatos práticos: 1) Inventário central de sistemas de IA; 2) Classificação de nível de risco; 3) Model Cards / System Cards documentando uso pretendido e limitações; 4) Revisão multidisciplinar apenas para casos de alto risco.',
          'Em vez de frear entregas, essa clareza dá segurança jurídica aos executivos e acelera aprovações de clientes corporativos exigentes.'
        ],
        keyTakeaways: [
          'Classifique sistemas de IA por nível de risco para concentrar controles pesados onde o impacto humano é maior.',
          'Mantenha um inventário vivo de todos os modelos e integrações de IA generativa na empresa (evitando Shadow AI).',
          'Transparência sobre quando o usuário está falando com uma IA é requisito básico ético e regulatório.'
        ],
        practicalExample: {
          title: 'Estrutura de Model Card Executivo (1 Página)',
          language: 'framework',
          code: `MODEL CARD — DOCUMENTAÇÃO DE IA RESPONSÁVEL
============================================
1. Identificação: Nome, versão, owner, data de treino e nível de risco
2. Uso Pretendido vs. Fora de Escopo: Onde usar e onde NUNCA usar
3. Dados de Treino: Fontes, período, tratamento LGPD e limitações conhecidas
4. Desempenho & Equidade: Métricas globais + avaliação por subgrupos críticos
5. Supervisão & Contingência: Plano de rollback e canal de revisão humana`,
          explanation:
            'Um Model Card conciso serve como "bula técnica" do modelo para auditorias internas, clientes e reguladores.'
        },
        caseStudy: {
          company: 'Instituição Financeira de Médio Porte',
          title: 'Implantação de Política de IA Responsável em 60 dias',
          scenario:
            'Áreas de negócio estavam colando dados confidenciais em ferramentas públicas de IA sem controle (Shadow AI).',
          impact:
            'A empresa forneceu um ambiente corporativo seguro + política clara de risco em 3 níveis, reduzindo vazamentos e dobrando a adoção segura.'
        },
        professorNote:
          'Confiança é a moeda mais valiosa da era da Inteligência Artificial — governança bem feita é o que protege essa confiança.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Sob a LGPD, qual é a diferença entre dados pseudonimizados e dados anonimizados?',
        options: [
          'Não existe diferença jurídica entre ambos',
          'Dados pseudonimizados ainda permitem reidentificação via chave adicional e continuam sujeitos à LGPD; dados efetivamente anonimizados saem do escopo da lei',
          'Dados anonimizados são apenas criptografados com senha simples',
          'Pseudonimização é proibida pela LGPD'
        ],
        correctIndex: 1,
        explanation:
          'A LGPD define explicitamente que pseudonimização mantém o caráter de dado pessoal, pois o titular pode ser reidentificado com informação adicional.'
      },
      {
        id: 'q2',
        question: 'Por que simplesmente remover a coluna "gênero" ou "raça" do dataset não garante um modelo livre de viés discriminatório?',
        options: [
          'Porque o Python recoloca a coluna automaticamente',
          'Porque outras variáveis correlacionadas (proxies, como CEP ou histórico) podem reproduzir indiretamente o mesmo viés',
          'Porque modelos de ML não usam colunas categóricas',
          'Porque isso reduz o número de linhas do dataset'
        ],
        correctIndex: 1,
        explanation:
          'Variáveis proxy carregam forte correlação com atributos sensíveis; apenas auditorias por subgrupo detectam disparidades reais.'
      },
      {
        id: 'q3',
        question: 'Qual o principal foco da abordagem regulatória moderna de IA (como EU AI Act e propostas brasileiras)?',
        options: [
          'Proibir o uso comercial de qualquer algoritmo de Machine Learning',
          'Classificar sistemas por níveis de risco (inaceitável, alto, baixo), exigindo maior governança e supervisão humana nos casos de alto impacto',
          'Obrigar todas as empresas a usar apenas software de uma única fornecedora',
          'Substituir completamente a LGPD'
        ],
        correctIndex: 1,
        explanation:
          'A regulação baseada em risco equilibra proteção de direitos fundamentais com espaço para inovação tecnológica.'
      },
      {
        id: 'q4',
        question: 'Qual é o papel do Data Owner em um programa de Governança de Dados?',
        options: [
          'Escrever todo o código Spark da empresa',
          'Liderança de negócio responsável pelas definições, qualidade estratégica e aprovação de políticas de acesso de um domínio de dados',
          'Manter fisicamente os servidores de rede',
          'Substituir o time de segurança da informação'
        ],
        correctIndex: 1,
        explanation:
          'O Data Owner traz responsabilidade executiva do negócio sobre o ativo de dados, trabalhando em parceria com Data Stewards e Engenharia.'
      }
    ]
  }
];
