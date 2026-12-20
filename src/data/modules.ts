import { ModuleInfo } from '../types/mba';

export const MODULES: ModuleInfo[] = [
  {
    id: 'nivelamento',
    code: 'M0',
    title: 'Módulo de Nivelamento',
    subtitle: 'Base Computacional & Python',
    hoursLabel: '20h · 1 cadeira',
    description:
      'Disciplina opcional de nivelamento espelhada no ICMC-USP, projetada para alinhar lógica computacional e programação em Python para profissionais de negócios, engenharias e ciências exatas.',
    badgeColor: 'emerald',
  },
  {
    id: 'fundamentacao',
    code: 'M1',
    title: 'Módulo de Fundamentação',
    subtitle: 'Núcleo Científico, ML, Deep Learning & Big Data',
    hoursLabel: '210h · 7 cadeiras',
    description:
      'Concentra o alicerce técnico e metodológico do MBA: Python/SQL em escala, estatística experimental, Machine Learning, Deep Learning, processamento distribuído, Cloud/MLOps e governança de dados.',
    badgeColor: 'amber',
  },
  {
    id: 'avancado',
    code: 'M2',
    title: 'Módulo Avançado',
    subtitle: 'Fronteiras da IA, LLMs, Multimídia & Decisão',
    hoursLabel: '100h mín. (160h disp.) · 8 cadeiras',
    description:
      'Disciplinas especializadas de fronteira tecnológica. Na estrutura original do ICMC-USP o aluno escolhe 5 de 8 eletivas (100h); neste portal todas as 8 cadeiras ficam liberadas para formação completa.',
    badgeColor: 'sky',
  },
  {
    id: 'solucoes',
    code: 'M3',
    title: 'Módulo de Soluções & TCC',
    subtitle: 'Mercado, Estratégia e Projeto Aplicado',
    hoursLabel: '120h · 2 cadeiras',
    description:
      'Integração com desafios reais da indústria, estratégia executiva em IA e desenvolvimento da monografia / projeto aplicado (TCC) com orientação metodológica estruturada.',
    badgeColor: 'purple',
  },
];

export const MODULE_MAP: Record<string, ModuleInfo> = Object.fromEntries(
  MODULES.map((m) => [m.id, m])
);
