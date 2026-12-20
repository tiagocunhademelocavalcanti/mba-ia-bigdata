import { Course } from '../../types/mba';

export const MODULE_0_COURSES: Course[] = [
  {
    id: 'intro-computacao-python',
    code: 'M0-01',
    order: 1,
    moduleId: 'nivelamento',
    title: 'Introdução à Computação e Programação em Python',
    shortTitle: 'Computação e Python',
    hours: 20,
    professorId: 'prof-01',
    level: 'Nivelamento',
    summary:
      'Nivelamento prático em pensamento computacional, lógica de programação, estruturas de dados fundamentais e escrita de código limpo em Python 3 para Ciência de Dados e IA.',
    syllabus: [
      'Pensamento computacional, representação de dados e arquitetura básica de execução',
      'Variáveis, tipos primitivos, operadores, controle de fluxo e funções modulares em Python',
      'Estruturas de dados essenciais: listas, tuplas, conjuntos (sets) e dicionários (hash maps)',
      'Manipulação de arquivos (CSV/JSON), tratamento de exceções e introdução à complexidade Big-O'
    ],
    objectives: [
      'Traduzir problemas analíticos e de negócio em algoritmos claros e executáveis em Python',
      'Escolher a estrutura de dados mais adequada considerando legibilidade e desempenho',
      'Ler, transformar e validar arquivos estruturados sem depender de planilhas manuais'
    ],
    competencies: [
      'Python 3',
      'Pensamento Algorítmico',
      'Estruturas de Dados',
      'Complexidade Big-O',
      'Automação de Arquivos'
    ],
    bibliography: [
      'MENEZES, Nilo Ney Coutinho. Introdução à Programação com Python. 4ª ed. Novatec, 2024.',
      'DOWNEY, Allen B. Pense em Python: Pense como um Cientista da Computação. Novatec, 2016.',
      'RAMALHO, Luciano. Python Fluente: Programação Clara, Concisa e Eficaz. 2ª ed. Novatec, 2023.'
    ],
    lessons: [
      {
        id: 'aula-1',
        number: 1,
        title: 'Pensamento Computacional e Anatomia de um Programa Python',
        durationMinutes: 45,
        summary:
          'Como decompor problemas complexos em passos executáveis, entender variáveis, tipagem dinâmica e o ciclo de execução do interpretador Python.',
        content: [
          'Antes de escrever código, todo cientista de dados ou arquiteto de IA pratica o pensamento computacional: decompor um desafio amplo em subproblemas menores, reconhecer padrões recorrentes, abstrair detalhes irrelevantes e desenhar um algoritmo determinístico.',
          'Em Python, cada valor em memória é um objeto com tipo e identidade. Variáveis funcionam como rótulos que apontam para esses objetos. Dominar tipos primitivos (int, float, str, bool, None) e operadores lógicos evita bugs silenciosos que comprometem cálculos financeiros e métricas de modelos.',
          'Estruturas de controle (if/elif/else, for e while) permitem expressar regras de negócio e iterar sobre grandes coleções de registros. Em Python idiomático, priorizamos clareza (PEP 8), nomes descritivos e funções pequenas com responsabilidade única.'
        ],
        keyTakeaways: [
          'Decomposição e abstração vêm antes da sintaxe: desenhe a entrada, o processamento e a saída.',
          'Tipagem dinâmica oferece agilidade, mas type hints (ex: def calcular(x: float) -> float) previnem erros em produção.',
          'Funções puras (que não alteram estado global inesperadamente) tornam pipelines de dados testáveis.'
        ],
        practicalExample: {
          title: 'Classificador simples de risco de crédito por regras de negócio',
          language: 'python',
          code: `def avaliar_proposta(renda_mensal: float, parcela: float, score: int) -> dict:
    """Avalia viabilidade básica de crédito usando regras explícitas."""
    comprometimento = parcela / renda_mensal if renda_mensal > 0 else 1.0

    if score >= 700 and comprometimento <= 0.30:
        status = "APROVADO"
    elif score >= 550 and comprometimento <= 0.25:
        status = "ANALISE_MANUAL"
    else:
        status = "RECUSADO"

    return {
        "status": status,
        "comprometimento_pct": round(comprometimento * 100, 2),
        "score": score,
    }

print(avaliar_proposta(8500.0, 2100.0, 740))
# {'status': 'APROVADO', 'comprometimento_pct': 24.71, 'score': 740}`,
          explanation:
            'Observe o uso de type hints, proteção contra divisão por zero e retorno estruturado em dicionário — padrão comum em APIs de decisão.'
        },
        caseStudy: {
          company: 'Fintech Brasileira de Crédito PME',
          title: 'Automatização de triagem de propostas em planilhas',
          scenario:
            'Uma equipe de 6 analistas gastava 14 horas semanais aplicando regras manuais em planilhas Excel com frequentes erros de fórmula.',
          impact:
            'A migração para um script Python modular reduziu o tempo de triagem para 12 segundos por lote e zerou divergências de auditoria.'
        },
        professorNote:
          'Dica da Profa. Helena: não tente memorizar toda a biblioteca padrão. Aprenda a ler mensagens de erro (tracebacks) de baixo para cima — elas quase sempre dizem exatamente a linha e o motivo da falha.'
      },
      {
        id: 'aula-2',
        number: 2,
        title: 'Estruturas de Dados Essenciais: Listas, Tuplas, Sets e Dicionários',
        durationMinutes: 50,
        summary:
          'Domínio das quatro estruturas nativas do Python, compreensões (list/dict comprehensions) e impacto direto na clareza e velocidade de pipelines.',
        content: [
          'A escolha correta da estrutura de dados determina tanto a elegância quanto a eficiência do seu programa. Listas mantêm ordem e permitem mutação; tuplas são imutáveis e ideais para registros fixos; conjuntos (sets) eliminam duplicatas automaticamente e oferecem testes de pertinência instantâneos.',
          'Dicionários (dict) implementam tabelas hash que mapeiam chaves únicas a valores. Na prática de IA e Big Data, praticamente toda configuração de experimento, resposta de API REST (JSON) e vocabulário de tokenização é representada por dicionários.',
          'List comprehensions e dict comprehensions permitem transformar e filtrar dados em uma única expressão legível, frequentemente mais rápida que laços for tradicionais com append.'
        ],
        keyTakeaways: [
          'Use sets para deduplicação e checagem rápida ("id in ids_autorizados" é O(1)).',
          'Use tuplas para proteger dados que não devem mudar acidentalmente (ex: coordenadas ou dimensões de imagem).',
          'Evite comprehensions aninhadas demais: se passar de duas linhas, prefira uma função nomeada.'
        ],
        practicalExample: {
          title: 'Agregação de vendas por categoria e deduplicação de clientes',
          language: 'python',
          code: `transacoes = [
    {"cliente": "C01", "categoria": "IA", "valor": 1200.0},
    {"cliente": "C02", "categoria": "Cloud", "valor": 850.0},
    {"cliente": "C01", "categoria": "IA", "valor": 600.0},
]

clientes_unicos = {t["cliente"] for t in transacoes}
totais_por_cat: dict[str, float] = {}

for t in transacoes:
    cat = t["categoria"]
    totais_por_cat[cat] = totais_por_cat.get(cat, 0.0) + t["valor"]

print(f"Clientes únicos: {len(clientes_unicos)}")
print("Receita por categoria:", totais_por_cat)`,
          explanation:
            'O método .get(chave, 0.0) evita KeyError ao acumular valores, enquanto a set comprehension identifica clientes únicos em uma passada linear.'
        },
        caseStudy: {
          company: 'E-commerce Omnichannel',
          title: 'Conciliação de catálogo de 250 mil SKUs',
          scenario:
            'Um script comparava listas de SKUs usando "sku in lista_ativa", levando 42 minutos por execução devido à busca linear repetida.',
          impact:
            'Apenas converter lista_ativa para set() reduziu o tempo total de 42 minutos para 0,4 segundo.'
        },
        professorNote:
          'Sempre que você se pegar escrevendo um "for" dentro de outro "for" só para procurar correspondências, pare e pergunte: um dicionário ou um set não resolveria isso instantaneamente?'
      },
      {
        id: 'aula-3',
        number: 3,
        title: 'Funções, Modularização, Arquivos (CSV/JSON) e Tratamento de Erros',
        durationMinutes: 50,
        summary:
          'Boas práticas de leitura e escrita de arquivos com context managers, tratamento resiliente de exceções e organização de código em módulos.',
        content: [
          'No mundo real, dados raramente chegam perfeitos: arquivos possuem campos nulos, separadores inconsistentes, caracteres mal codificados (UTF-8 vs Latin-1) ou números formatados com vírgula.',
          'Usar gerenciadores de contexto (with open(...) as f) garante o fechamento seguro de arquivos mesmo diante de falhas. Os módulos nativos csv, json e pathlib tornam scripts portáveis entre Windows, Linux e containers Docker.',
          'O tratamento explícito de exceções (try/except/else/finally) impede que um único registro corrompido derrube um processamento inteiro, permitindo registrar o erro em log e seguir com os registros válidos.'
        ],
        keyTakeaways: [
          'Use sempre pathlib.Path em vez de concatenar caminhos com barras manuais.',
          'Capture exceções específicas (ValueError, FileNotFoundError) e nunca use "except:" genérico que esconde bugs.',
          'Separe funções de I/O (leitura de disco) da lógica de transformação pura para facilitar testes.'
        ],
        practicalExample: {
          title: 'Leitura resiliente de CSV com saneamento de registros',
          language: 'python',
          code: `import csv
from pathlib import Path

def carregar_receitas(caminho: Path) -> tuple[list[float], int]:
    validos: list[float] = []
    erros = 0
    with caminho.open("r", encoding="utf-8") as arquivo:
        for linha in csv.DictReader(arquivo):
            try:
                valor = float(linha["valor"].replace(",", "."))
                validos.append(valor)
            except (ValueError, KeyError):
                erros += 1
    return validos, erros`,
          explanation:
            'A função tolera valores malformados contabilizando-os separadamente, preservando a continuidade do pipeline e a rastreabilidade de qualidade.'
        },
        caseStudy: {
          company: 'Rede Hospitalar Privada',
          title: 'Ingestão diária de lotes de exames de 18 laboratórios parceiros',
          scenario:
            'Pequenas variações de formatação numérica faziam a rotina noturna falhar inteira, atrasando painéis matinais.',
          impact:
            'A adoção de parsing defensivo com quarentena de linhas inválidas atingiu 99,8% de disponibilidade na ingestão.'
        },
        professorNote:
          'Dados sujos são a regra, não a exceção. Um bom engenheiro projeta o código assumindo que o arquivo de amanhã virá com alguma surpresa.'
      },
      {
        id: 'aula-4',
        number: 4,
        title: 'Introdução à Orientação a Objetos e Complexidade Algorítmica (Big-O)',
        durationMinutes: 55,
        summary:
          'Compreendendo classes/objetos para usar bibliotecas como scikit-learn e PyTorch, além de analisar custo de tempo e memória com notação Big-O.',
        content: [
          'Mesmo que você não escreva grandes sistemas orientados a objetos do zero, praticamente todo o ecossistema de IA em Python (Pandas DataFrame, scikit-learn Estimator, PyTorch nn.Module) é construído sobre classes, métodos e herança.',
          'Entender atributos de instância, método construtor (__init__) e dataclasses permite encapsular configurações de modelos, métricas e estados de pipelines de maneira organizada e legível.',
          'Por fim, a notação Big-O — O(1), O(log n), O(n), O(n log n) e O(n²) — fornece um vocabulário universal para prever como seu algoritmo se comportará quando o volume de dados crescer 100x.'
        ],
        keyTakeaways: [
          'Dataclasses (@dataclass) reduzem código repetitivo ao modelar entidades de negócio e configurações de treino.',
          'Saber ler assinaturas de classes acelera drasticamente o domínio de scikit-learn e PyTorch.',
          'Big-O guia decisões arquiteturais: trocar O(n²) por O(n log n) ou O(n) é muitas vezes melhor que comprar uma máquina maior.'
        ],
        practicalExample: {
          title: 'Modelagem limpa de experimento com @dataclass',
          language: 'python',
          code: `from dataclasses import dataclass, field

@dataclass
class ExperimentoML:
    nome: str
    algoritmo: str
    hiperparametros: dict = field(default_factory=dict)
    f1_validacao: float = 0.0

    def superou_baseline(self, baseline: float) -> bool:
        return self.f1_validacao > baseline

exp = ExperimentoML("churn_v1", "LightGBM", {"max_depth": 6}, 0.84)
print(exp.superou_baseline(0.79))  # True`,
          explanation:
            'O decorador @dataclass gera automaticamente __init__, __repr__ e comparações, mantendo objetos de experimento limpos e autodocumentados.'
        },
        caseStudy: {
          company: 'Plataforma de Logística Urbana',
          title: 'Otimização de pareamento entre entregadores e pedidos',
          scenario:
            'O algoritmo original comparava todos os entregadores com todos os pedidos a cada minuto (O(n²)), causando lentidão em horários de pico.',
          impact:
            'A indexação espacial por grade reduziu as comparações locais, derrubando a latência de 18 segundos para 350 milissegundos.'
        },
        professorNote:
          'Parabéns por concluir o nivelamento! Você agora domina a linguagem comum que usaremos em todo o Módulo de Fundamentação e nas cadeiras avançadas.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Qual estrutura nativa do Python oferece busca por pertinência ("x in estrutura") em tempo médio O(1)?',
        options: [
          'Lista (list)',
          'Tupla (tuple)',
          'Conjunto (set) ou Dicionário (dict)',
          'String (str)'
        ],
        correctIndex: 2,
        explanation:
          'Sets e dicionários utilizam tabelas hash internamente, permitindo verificar existência de elementos em tempo médio constante O(1), enquanto listas e tuplas exigem varredura linear O(n).'
      },
      {
        id: 'q2',
        question: 'Por que o uso do bloco "with open(...) as f:" é considerado boa prática na leitura de arquivos?',
        options: [
          'Porque dobra a velocidade do disco SSD',
          'Porque garante o fechamento automático do arquivo mesmo se ocorrer uma exceção',
          'Porque converte CSV automaticamente em DataFrame',
          'Porque dispensa especificar codificação UTF-8'
        ],
        correctIndex: 1,
        explanation:
          'O context manager executa automaticamente o fechamento do descritor de arquivo ao sair do bloco, evitando vazamento de recursos mesmo em caso de erro.'
      },
      {
        id: 'q3',
        question: 'Em um algoritmo com complexidade O(n²), o que acontece aproximadamente com o número de operações quando o volume de dados dobra (2n)?',
        options: [
          'Permanece igual',
          'Aumenta 2 vezes',
          'Aumenta 4 vezes',
          'Aumenta 10 vezes'
        ],
        correctIndex: 2,
        explanation:
          'Como (2n)² = 4n², dobrar a entrada quadruplica o esforço computacional — razão pela qual algoritmos quadráticos não escalam bem em Big Data.'
      },
      {
        id: 'q4',
        question: 'Qual a principal vantagem de usar funções puras e type hints em scripts analíticos?',
        options: [
          'Compilam Python diretamente para linguagem de máquina',
          'Aumentam a previsibilidade, facilitam testes automatizados e previnem erros de tipo antes da execução',
          'Eliminam a necessidade de tratar dados ausentes',
          'Substituem completamente bancos de dados SQL'
        ],
        correctIndex: 1,
        explanation:
          'Funções puras isolam efeitos colaterais e type hints documentam contratos claros entre funções, melhorando manutenção e qualidade de código.'
      }
    ]
  }
];
