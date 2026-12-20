import { Course, Lesson, LessonExpansionMode, Professor } from '../types/mba';

interface AskProfessorParams {
  professor: Professor;
  course: Course;
  activeLesson?: Lesson;
  question: string;
  apiKey?: string;
}

export interface ConnectionTestResult {
  ok: boolean;
  message: string;
}

const GEMINI_MODEL = 'gemini-3.5-flash-lite';

export async function testGeminiConnection(apiKey: string): Promise<ConnectionTestResult> {
  const trimmedKey = apiKey.trim();
  if (!trimmedKey) {
    return { ok: false, message: 'Cole uma chave da Gemini API antes de testar.' };
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(
        trimmedKey
      )}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: 'Responda apenas: OK' }] }],
          generationConfig: { maxOutputTokens: 10, temperature: 0 },
        }),
      }
    );

    if (response.ok) {
      return {
        ok: true,
        message: `Conexão confirmada com o ${GEMINI_MODEL}! Seus 18 professores estão ao vivo.`,
      };
    }

    const errBody = await response.json().catch(() => null);
    const apiMsg = errBody?.error?.message;
    if (response.status === 400 || response.status === 403) {
      return {
        ok: false,
        message: apiMsg
          ? `Chave inválida ou sem permissão: ${apiMsg}`
          : 'Chave inválida ou sem permissão. Verifique se copiou a chave completa do AI Studio.',
      };
    }
    if (response.status === 429) {
      return {
        ok: false,
        message: 'Chave válida, mas o limite momentâneo de requisições (cota) foi atingido. Tente novamente em instantes.',
      };
    }
    return {
      ok: false,
      message: `Erro HTTP ${response.status}${apiMsg ? `: ${apiMsg}` : ''}`,
    };
  } catch {
    return {
      ok: false,
      message: 'Não foi possível conectar à API do Google. Verifique sua conexão com a internet.',
    };
  }
}

export async function askProfessor({
  professor,
  course,
  activeLesson,
  question,
  apiKey,
}: AskProfessorParams): Promise<{ text: string; mode: 'gemini' | 'offline' }> {
  const trimmedKey = apiKey?.trim();

  if (trimmedKey) {
    try {
      const lessonContext = activeLesson
        ? `\nContexto da aula atual: Aula ${activeLesson.number} — "${activeLesson.title}". Resumo: ${activeLesson.summary}. Pontos-chave: ${activeLesson.keyTakeaways.join(' | ')}.`
        : '';

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(
          trimmedKey
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: {
              parts: [
                {
                  text: `${professor.systemPrompt}\n\nVocê está atendendo um aluno do MBA na cadeira "${course.title}" (${course.hours}h). Responda em português do Brasil, de forma clara, estruturada, prática e objetiva.${lessonContext}`,
                },
              ],
            },
            contents: [
              {
                role: 'user',
                parts: [{ text: question }],
              },
            ],
            generationConfig: {
              temperature: 0.4,
              maxOutputTokens: 900,
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
        return { text, mode: 'gemini' };
      }
    } catch {
      // Fall back gracefully to offline guided tutor if API call fails
    }
  }

  // Offline contextual tutor mode (always works without API key)
  const normalizedQ = question.toLowerCase();
  const matchedFaq = professor.suggestedQuestions.find((sq) => {
    const words = sq.question
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 4);
    const hits = words.filter((w) => normalizedQ.includes(w)).length;
    return hits >= 2 || normalizedQ === sq.question.toLowerCase();
  });

  if (matchedFaq) {
    return {
      text: `${matchedFaq.answer}\n\n— ${professor.name} (Modo Estudo Guiado Offline)`,
      mode: 'offline',
    };
  }

  const lessonHint = activeLesson
    ? `Na Aula ${activeLesson.number} ("${activeLesson.title}"), recomendo focar nestes pontos centrais:\n• ${activeLesson.keyTakeaways.join(
        '\n• '
      )}\n\nNota prática: ${activeLesson.professorNote}`
    : `Nesta cadeira ("${course.title}"), os pilares da ementa são:\n• ${course.syllabus.join(
        '\n• '
      )}`;

  return {
    text: `Excelente pergunta sobre "${question}"!\n\n${lessonHint}\n\n💡 Dica: você está no **Modo Estudo Guiado Offline**. Para conversar livremente comigo em tempo real sobre qualquer caso da sua empresa ou código, adicione sua chave da **Gemini API** na aba *Certificado & Configurações* (ou clique em "Copiar System Prompt" acima para me usar diretamente no Gemini/ChatGPT).`,
    mode: 'offline',
  };
}

interface GenerateExpansionParams {
  professor: Professor;
  course: Course;
  lesson: Lesson;
  mode: LessonExpansionMode;
  apiKey?: string;
}

export async function generateLessonExpansion({
  professor,
  course,
  lesson,
  mode,
  apiKey,
}: GenerateExpansionParams): Promise<{ ok: boolean; content: string }> {
  const trimmedKey = apiKey?.trim();
  if (!trimmedKey) {
    return {
      ok: false,
      content:
        'Para gerar aulas aprofundadas, explicações do zero e exercícios guiados sob demanda, configure sua chave da Gemini API em **Certificado & Config**.',
    };
  }

  const modeInstructions: Record<LessonExpansionMode, string> = {
    masterclass: `Crie uma AULA MASTERCLASS COMPLETA DE MBA (nível pós-graduação ICMC-USP, leitura aprofundada de ~20-30 min) sobre esta aula.
Estruture exatamente com estas seções usando títulos com "## ":
## 1. Contexto e Por Que Isso Importa no Mercado
## 2. Explicação Aprofundada Passo a Passo
## 3. Anatomia Técnica e Exemplo Comentado Linha a Linha
## 4. Erros e Armadilhas Mais Comuns na Prática
## 5. Aplicação Executiva e Síntese Final

Use linguagem clara, envolvente, analogias ricas, listas com "- " e blocos de código bem comentados quando fizer sentido.`,

    iniciante: `Crie um GUIA "EXPLICADO DO ZERO" (Modo Didático para Iniciantes) sobre esta aula.
Imagine que o aluno nunca estudou esse tema técnico antes e quer entender tudo sem jargão intimidador.
Estruture exatamente com estas seções usando títulos com "## ":
## 1. A Ideia Central em 1 Analogia do Dia a Dia
## 2. Glossário Descomplicado dos Termos desta Aula
## 3. Passo a Passo Sem Medo (do Simples ao Prático)
## 4. Como Explicar Isso em Uma Reunião de Negócios

Traduza cada sigla ou termo técnico mencionado na aula de forma cristalina e acolhedora.`,

    exercicio: `Crie um EXERCÍCIO PRÁTICO GUIADO completo sobre esta aula para o aluno treinar na prática.
Estruture exatamente com estas seções usando títulos com "## ":
## 1. Cenário Real de Negócio / Dados
## 2. Seu Desafio (O que você deve construir ou decidir)
## 3. Dicas Progressivas (se travar)
## 4. Critérios de Autoavaliação
## 5. Gabarito Comentado pelo Professor

Inclua um desafio realista, concreto e diretamente aplicável ao tema da aula.`,
  };

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(
        trimmedKey
      )}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: {
            parts: [
              {
                text: `${professor.systemPrompt}\n\nVocê está preparando material didático completo em português do Brasil para a cadeira "${course.title}" (${course.code}), especificamente para a Aula ${lesson.number}: "${lesson.title}".`,
              },
            ],
          },
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `Resumo base da aula: ${lesson.summary}
Conteúdo base: ${lesson.content.join('\n')}
Pontos-chave: ${lesson.keyTakeaways.join(' | ')}
Exemplo base (${lesson.practicalExample.title}):\n${lesson.practicalExample.code}

Tarefa solicitada pelo aluno:
${modeInstructions[mode]}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.45,
            maxOutputTokens: 2800,
          },
        }),
      }
    );

    if (!response.ok) {
      const errBody = await response.json().catch(() => null);
      const apiMsg = errBody?.error?.message;
      return {
        ok: false,
        content: `Não foi possível gerar o conteúdo agora (HTTP ${response.status}${
          apiMsg ? `: ${apiMsg}` : ''
        }). Tente novamente em instantes.`,
      };
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      return { ok: false, content: 'A API retornou uma resposta vazia. Tente novamente.' };
    }
    return { ok: true, content: text };
  } catch {
    return {
      ok: false,
      content: 'Falha de conexão com a Gemini API. Verifique sua internet e tente novamente.',
    };
  }
}
