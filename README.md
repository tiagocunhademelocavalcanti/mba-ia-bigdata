# Instituto TIAG · MBA em Inteligência Artificial e Big Data

Plataforma Web interativa (LMS / Portal do Aluno) para o **MBA Online em Inteligência Artificial e Big Data**, com grade curricular e ementa espelhadas no programa do **ICMC-USP** (450h · 4 módulos · 18 cadeiras · 72 aulas).

## Principais Recursos
- **Guia Diário Inteligente ("Sua Missão de Hoje"):** identifica automaticamente a próxima aula ou quiz pendente e estima prazo de conclusão pelo ritmo escolhido (30–90 min/dia).
- **Grade Curricular Completa (18 Cadeiras):** Nivelamento (M0), Fundamentação (M1), Avançado (M2 · 8 eletivas) e Soluções & TCC (M3).
- **Corpo Docente Exclusivo:** 18 professores titulares com biografia, estilo didático, retratos e **Tutor IA** integrado (Modo Estudo Guiado Offline + Gemini API ao vivo via `gemini-3.5-flash-lite`).
- **Avaliação & Progresso Local:** quizzes avaliativos por cadeira (mínimo 70%), caderno de anotações, Central do TCC com checklist interativo, backup/restore em JSON e **Certificado Digital imprimível em PDF**.

## Como Rodar Localmente
```bash
npm install
npm run dev
```
Acesse `http://localhost:5173/` no navegador.
