#!/usr/bin/env node
/**
 * Builds www/assets/data/curriculum.json from content/levels/*.mjs.
 *
 * Every level has 5 modules. Each module becomes two lessons per area:
 *   1. the core lesson (rule, PT-BR contrast, chunks, exercises; shared by all areas,
 *      with the area's own context when the module gives one), and
 *   2. a practice lesson with the area's scenario, vocabulary and exercises, and
 *   3. "Leitura & Conversa" from content/readings/<level>.mjs when present: a short
 *      original text, words, listening, comprehension, a discussion question and
 *      a cultural note (shared by all areas).
 * Lessons in the step format (v2) also carry `scene` ({ setting, lines: [{speaker, en, pt}] },
 * the "Contexto Real" dialogue) and exercises with `stage` (see steps() in content/lib.mjs).
 * Every lesson exercise gets `topic` = its module code (e.g. "B1.1"); the app
 * names topics in www/assets/js/services/topics.js ("Seus Pontos Fracos").
 * All study modes (speaking, reading, writing, listening, full) use the same
 * track ("core"); custom areas use "business" (see curriculum.js).
 *
 * Usage: node scripts/build-curriculum.mjs          write the JSON
 *        node scripts/build-curriculum.mjs --check  exit 1 if the JSON is out of date
 */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const DOMAINS = {
  tech: 'Tecnologia & Desenvolvimento',
  business: 'Negócios & Corporativo',
  travel: 'Turismo & Hospitalidade',
  academic: 'Acadêmico & Pesquisa',
  pop: 'Cultura Pop & Cotidiano'
};

/** Core scene: one scene for all areas, or { default, tech, ... } per area. */
import { withTr } from './translations.mjs';

function pickScene(sc, id) {
  if (!sc) return null;
  if (Array.isArray(sc.lines)) return sc;
  return sc[id] || sc.default || null;
}

export async function buildCurriculum() {
  const out = { version: '2.0', levels: LEVELS, domains: {} };
  for (const [id, name] of Object.entries(DOMAINS)) out.domains[id] = { name, core: {} };

  for (const level of LEVELS) {
    const file = join(root, 'content/levels', `${level}.mjs`);
    if (!existsSync(file)) { console.warn(`aviso: ${level}.mjs não existe`); continue; }
    const src = (await import(pathToFileURL(file))).default;
    if (src.level !== level) throw new Error(`${level}.mjs: level = ${src.level}`);
    const readingFile = join(root, 'content/readings', `${level}.mjs`);
    const readings = existsSync(readingFile) ? (await import(pathToFileURL(readingFile))).default : [];
    if (readings.length && readings.length !== src.modules.length) throw new Error(`readings/${level}.mjs: ${readings.length} leituras para ${src.modules.length} módulos`);
    for (const id of Object.keys(DOMAINS)) {
      const tag = (list, code, scene, chunks) => withTr((list || []).map(ex => ({ ...ex, topic: code })), { lines: scene?.lines || [], chunks });
      const modules = src.modules.map((m, mi) => {
        const p = m.practice?.[id];
        if (!p) throw new Error(`${level} ${m.code}: falta prática para ${id}`);
        const coreContext = typeof m.core.context === 'object' ? (m.core.context[id] || m.core.context.default) : m.core.context;
        const coreExtra = m.core.extra?.[id] || [];
        const coreScene = pickScene(m.core.scene, id);
        return {
          id: mi,
          code: m.code,
          title: m.title,
          lessons: [
            {
              id: 0,
              title: m.core.title,
              context: coreContext,
              ...(coreScene ? { scene: coreScene } : {}),
              contrast: m.core.contrast,
              chunks: m.core.chunks,
              exercises: tag([...m.core.exercises, ...coreExtra], m.code, coreScene, m.core.chunks)
            },
            {
              id: 1,
              title: p.title,
              context: p.context,
              ...(p.scene ? { scene: p.scene } : {}),
              contrast: p.contrast || m.recap,
              chunks: p.chunks,
              exercises: tag(p.exercises, m.code, p.scene, p.chunks)
            },
            ...(readings[mi] ? [{
              id: 2,
              title: readings[mi].title,
              context: readings[mi].context,
              ...(readings[mi].scene ? { scene: readings[mi].scene } : {}),
              contrast: readings[mi].contrast,
              chunks: readings[mi].chunks,
              exercises: tag(readings[mi].exercises, m.code, readings[mi].scene, readings[mi].chunks)
            }] : [])
          ]
        };
      });
      // Exam: the hint may come from any dialogue or chunk of the level.
      const levelLessons = modules.flatMap(m => m.lessons);
      const examCtx = { lines: levelLessons.flatMap(l => l.scene?.lines || []), chunks: levelLessons.flatMap(l => l.chunks || []), minScore: 2 };
      const exam = { passScore: src.exam.passScore, questions: withTr([...src.exam.questions, ...(src.exam.extra?.[id] || [])], examCtx) };
      out.domains[id].core[level] = { title: src.title, modules, exam };
    }
  }
  return out;
}

/**
 * Story Mode (content/stories/*.mjs) -> stories.json. Each challenge question
 * gets the chapter's grammar topic (module code), like lesson exercises.
 */
export async function buildStories() {
  const dir = join(root, 'content/stories');
  const files = existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.mjs')).sort() : [];
  const stories = [];
  for (const f of files) {
    const story = (await import(pathToFileURL(join(dir, f)))).default;
    const ids = new Set();
    story.chapters.forEach(c => {
      if (ids.has(c.id)) throw new Error(`stories/${f}: capítulo repetido ${c.id}`);
      ids.add(c.id);
    });
    stories.push({
      ...story,
      chapters: story.chapters.map(c => ({ ...c, challenge: c.challenge.map(q => ({ ...q, topic: c.topic })) }))
    });
  }
  return { version: 1, stories };
}

/**
 * Falar / Fonética (content/speaking/*.mjs) -> speaking.json.
 * Frases e textos por área (tech, business, travel, academic, pop) e faixa
 * (basic A1-A2, mid B1-B2, adv C1-C2), roleplays e guia fonético.
 */
export const SPEAK_AREAS = ['tech', 'business', 'travel', 'academic', 'pop'];
export const SPEAK_BANDS = ['basic', 'mid', 'adv'];
export async function buildSpeaking() {
  const dir = join(root, 'content/speaking');
  const load = async (f) => (await import(pathToFileURL(join(dir, f)))).default;
  const phrases = await load('phrases.mjs');
  const texts = await load('texts.mjs');
  const roleplays = await load('roleplays.mjs');
  const phonetics = await load('phonetics.mjs');
  const out = { version: 1, phrases: {}, texts: {}, roleplays, phonetics };
  for (const area of SPEAK_AREAS) {
    out.phrases[area] = {};
    out.texts[area] = {};
    for (const band of SPEAK_BANDS) {
      const list = phrases[area]?.[band];
      if (!list?.length) throw new Error(`speaking/phrases: falta ${area}.${band}`);
      out.phrases[area][band] = list.map(([en, pt], i) => ({ id: `${area}-${band}-${i}`, en, pt }));
      const t = texts[area]?.[band];
      if (!t?.dialogue?.length || !t?.read?.length) throw new Error(`speaking/texts: falta ${area}.${band}`);
      out.texts[area][band] = {
        id: `${area}-${band}`,
        title: t.title,
        dialogue: t.dialogue.map(([speaker, en, pt]) => ({ speaker, en, pt })),
        read: t.read.join(' ')
      };
    }
  }
  const ids = new Set();
  roleplays.forEach(r => {
    if (ids.has(r.id)) throw new Error(`speaking/roleplays: id repetido ${r.id}`);
    ids.add(r.id);
    if (!SPEAK_AREAS.includes(r.area) || !SPEAK_BANDS.includes(r.band)) throw new Error(`speaking/roleplays: área/faixa inválida em ${r.id}`);
  });
  return out;
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const outputs = [
    ['curriculum.json', await buildCurriculum()],
    ['stories.json', await buildStories()],
    ['speaking.json', await buildSpeaking()]
  ];
  let stale = false;
  for (const [name, data] of outputs) {
    const target = join(root, 'www/assets/data', name);
    const json = JSON.stringify(data) + '\n';
    if (process.argv.includes('--check')) {
      if (!existsSync(target) || readFileSync(target, 'utf8') !== json) {
        console.error(`${name} está desatualizado: rode node scripts/build-curriculum.mjs`);
        stale = true;
      }
    } else {
      writeFileSync(target, json);
      console.log(`${name} gerado (${(json.length / 1024).toFixed(0)} KB).`);
    }
  }
  if (stale) process.exit(1);
  if (process.argv.includes('--check')) console.log('curriculum.json, stories.json e speaking.json em dia com content/.');
}
