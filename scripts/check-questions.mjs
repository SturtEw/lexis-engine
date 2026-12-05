#!/usr/bin/env node
/**
 * Checks that every question the app can show renders and can be graded:
 * all lesson exercises and exams in www/assets/data/curriculum.json and the
 * level bank in www/assets/js/features/question-bank.js.
 * Also checks that every screen that shows questions uses question-kit.js.
 *
 * Usage: node scripts/check-questions.mjs   (exit code 1 on any problem)
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'www');
const kit = await import(pathToFileURL(join(root, 'assets/js/features/question-kit.js')));
const { QUESTION_BANK } = await import(pathToFileURL(join(root, 'assets/js/features/question-bank.js')));

const problems = [];
const counts = {};
let total = 0;

function check(q, where) {
  total++;
  counts[q?.type] = (counts[q?.type] || 0) + 1;
  const issues = kit.validateQuestion(q);
  if (issues.length) {
    problems.push(`${where}: ${issues.join('; ')}\n    ${JSON.stringify(q?.prompt)}`);
    return;
  }
  const html = kit.renderQuestion({ ...q });
  if (!html.trim() || html.includes('qk-invalid')) problems.push(`${where}: não renderiza`);
  // The expected answer must grade as correct.
  const right = {
    mcq: { index: q.answer },
    fill: { text: q.answer },
    listen: { text: q.audioText || q.answer },
    order: { words: q.answer },
    correct: { wordIndex: q.errorIndex ?? 0, text: q.answer }
  }[q.type];
  if (!kit.isCorrect(q, right)) problems.push(`${where}: a resposta certa não é aceita`);
}

// Curriculum
const curriculum = JSON.parse(readFileSync(join(root, 'assets/data/curriculum.json'), 'utf8'));
for (const [domainId, domain] of Object.entries(curriculum.domains || {})) {
  for (const [mode, levels] of Object.entries(domain)) {
    if (typeof levels !== 'object' || levels === null) continue;
    for (const [level, levelData] of Object.entries(levels)) {
      levelData?.modules?.forEach((mod, mi) => {
        mod.lessons?.forEach((lesson, li) => {
          lesson.exercises?.forEach((ex, ei) => check(ex, `curriculum ${domainId}/${mode}/${level} módulo ${mi + 1} lição ${li + 1} (${lesson.title || lesson.id || ''}) exercício ${ei + 1}`));
        });
      });
      levelData?.exam?.questions?.forEach((q, qi) => check(q, `curriculum ${domainId}/${mode}/${level} prova questão ${qi + 1}`));
    }
  }
}

// Bank: every level needs enough questions for the placement test and exams.
for (const level of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) {
  const list = QUESTION_BANK[level] || [];
  if (list.length < 6) problems.push(`banco ${level}: só ${list.length} questões (mínimo 6)`);
  list.forEach((q, i) => check(q, `banco ${level} questão ${i + 1}`));
}

// Every screen that shows questions must go through question-kit.js.
for (const file of ['placement.js', 'exam.js', 'exercise-engine.js']) {
  const src = readFileSync(join(root, 'assets/js/features', file), 'utf8');
  if (!src.includes("from './question-kit.js'")) problems.push(`${file} não usa question-kit.js`);
  if (/não suportado|desconhecido/i.test(src)) problems.push(`${file} ainda tem um caminho "tipo não suportado"`);
}

console.log(`Questões verificadas: ${total} ${JSON.stringify(counts)}`);
if (problems.length) {
  console.error(`\n${problems.length} problema(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('OK: todas as questões renderizam e a resposta certa é aceita.');
