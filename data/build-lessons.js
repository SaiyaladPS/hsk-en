const fs = require('node:fs');
const path = require('node:path');

const unitsA1 = require('./curriculum-a1');
const unitsA2 = require('./curriculum-a2');
const unitsB1 = require('./curriculum-b1');
const conversationsA1 = require('./conversations-a1');
const conversationsA2 = require('./conversations-a2');
const conversationsB1 = require('./conversations-b1');

const lessonConversations = {
  ...conversationsA1,
  ...conversationsA2,
  ...conversationsB1
};

const sources = [
  {
    title: 'Oxford 3000™ Core Word List by CEFR Level (A1–B2), Oxford University Press',
    url: 'https://www.oxfordlearnersdictionaries.com/wordlists/oxford3000-5000',
    use: 'Core high-frequency A1, A2, and B1 vocabulary progression without filler repetition.'
  },
  {
    title: 'British Council – EAQUALS Core Inventory for General English (CEFR A1–C1)',
    url: 'https://www.teachingenglish.org.uk/publications/resource-books/british-council-eaquals-core-inventory-general-english',
    use: 'Topic progression, communicative functions, discourse markers, and grammar scope across A1, A2, and B1.'
  },
  {
    title: 'Cambridge English Vocabulary Lists (A1 Movers, A2 Key, B1 Preliminary)',
    url: 'https://www.cambridgeenglish.org/exams-and-tests/',
    use: 'Standardized thematic categories (home, food, travel, health, tech, work, media, environment, culture) and phrasal verb progression.'
  },
  {
    title: 'Council of Europe, CEFR Companion Volume (2020)',
    url: 'https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume-and-its-language-versions',
    use: 'Level progression and practical can-do outcomes for reception, interaction, and production.'
  },
  {
    title: 'Paul Nation, The Four Strands of a Language Course',
    url: 'https://www.wgtn.ac.nz/lals/resources/paul-nations-resources/paul-nations-publications/publications/documents/2007-Four-strands.pdf',
    use: 'Balanced meaning-focused input, language-focused learning, meaning-focused output, and fluency practice.'
  },
  {
    title: 'Raymond Murphy, Essential Grammar in Use',
    url: 'https://www.cambridge.org/elt',
    use: 'Clear A1–B1 grammar scope with short, practical explanations written independently for Thai and Lao learners.'
  }
];

const units = [...unitsA1, ...unitsA2, ...unitsB1];
const strands = [
  'meaning-focused-input',
  'language-focused-learning',
  'meaning-focused-output',
  'fluency-development'
];

const lessons = [];
const vocabSeen = new Map();
const phraseSeen = new Map();
const titleSeen = new Map();
const promptSeen = new Map();
const conversationSeen = new Map();
const errors = [];

const normalizeWord = (s) => s.toLowerCase().replace(/[^a-z0-9'\-]+/g, ' ').trim();
const hasThai = (s) => /[\u0E00-\u0E7F]/.test(s);
const hasLao = (s) => /[\u0E80-\u0EFF]/.test(s);

function checkScript(label, th, lo) {
  if (hasLao(th)) errors.push(`[Script] Lao char leaked into Thai in ${label}: "${th}"`);
  if (hasThai(lo)) errors.push(`[Script] Thai char leaked into Lao in ${label}: "${lo}"`);
}

units.forEach((unit, unitIndex) => {
  const unitId = `unit-${String(unitIndex + 1).padStart(2, '0')}`;
  checkScript(`${unitId} title`, unit.title[0], unit.title[1]);
  checkScript(`${unitId} canDo`, unit.canDo[0], unit.canDo[1]);

  unit.lessons.forEach((row) => {
    const number = lessons.length + 1;
    const id = `lesson-${String(number).padStart(3, '0')}`;
    const [titleTh, titleLo] = row.title;
    const [phraseEn, meaningTh, meaningLo] = row.phrase;
    const [grammarTitle, grammarTh, grammarLo] = row.grammar;

    checkScript(`${id} title`, titleTh, titleLo);
    checkScript(`${id} phrase`, meaningTh, meaningLo);
    checkScript(`${id} grammar`, grammarTh, grammarLo);

    const phraseKey = phraseEn.trim().toLowerCase();
    if (phraseSeen.has(phraseKey)) {
      errors.push(`[Dup Phrase] "${phraseEn}" in ${id} duplicates ${phraseSeen.get(phraseKey)}`);
    } else {
      phraseSeen.set(phraseKey, id);
    }

    if (titleSeen.has(titleTh)) {
      errors.push(`[Dup Title] "${titleTh}" in ${id} duplicates ${titleSeen.get(titleTh)}`);
    } else {
      titleSeen.set(titleTh, id);
    }

    const vocabulary = row.words.map(([en, th, lo]) => {
      checkScript(`${id} word "${en}"`, th, lo);
      const key = normalizeWord(en);
      if (vocabSeen.has(key)) {
        errors.push(`[Dup Vocab] "${en}" in ${id} (${unit.level}) duplicates ${vocabSeen.get(key)}`);
      } else {
        vocabSeen.set(key, `${id} (${unit.level})`);
      }
      return { en, th, lo };
    });

    const normalizedPhrase = ` ${phraseEn.toLowerCase().replace(/[^a-z0-9']+/g, ' ').trim()} `;
    const matchesPhrase = vocabulary.some((w) => {
      const nw = w.en.toLowerCase().replace(/[^a-z0-9']+/g, ' ').trim();
      return nw && normalizedPhrase.includes(` ${nw} `);
    });
    if (!matchesPhrase) {
      errors.push(`[Phrase Match] ${id} "${phraseEn}" contains none of its vocabulary: ${vocabulary.map((w) => w.en).join(', ')}`);
    }

    const conversation = lessonConversations[id];
    if (!Array.isArray(conversation) || conversation.length !== 3) {
      errors.push(`[Conversation] ${id} must have a dedicated 3-turn conversation.`);
    } else {
      const convSig = JSON.stringify(conversation.map((t) => (t.prompt || '').trim().toLowerCase()));
      if (conversationSeen.has(convSig)) {
        errors.push(`[Dup Conversation] ${id} duplicates ${conversationSeen.get(convSig)}`);
      } else {
        conversationSeen.set(convSig, id);
      }

      let convTextBag = '';
      conversation.forEach((turn, ti) => {
        if (!turn || !turn.prompt || !turn.th || !turn.lo || !Array.isArray(turn.options) || turn.options.length !== 3) {
          errors.push(`[Conversation Shape] ${id} chat[${ti}] must have prompt, th, lo, and 3 options.`);
          return;
        }
        checkScript(`${id} chat[${ti}] prompt`, turn.th, turn.lo);
        const promptKey = turn.prompt.trim().toLowerCase();
        if (promptSeen.has(promptKey)) {
          errors.push(`[Dup Prompt] "${turn.prompt}" in ${id}[${ti}] duplicates ${promptSeen.get(promptKey)}`);
        } else {
          promptSeen.set(promptKey, `${id}[${ti}]`);
        }

        convTextBag += ` ${turn.prompt}`;
        const trueCount = turn.options.filter((opt) => opt[3] === true).length;
        if (trueCount !== 1) {
          errors.push(`[Conversation Options] ${id} chat[${ti}] has ${trueCount} true option(s); expected 1.`);
        }
        const optSeen = new Set();
        turn.options.forEach((opt, oi) => {
          if (!Array.isArray(opt) || opt.length !== 4 || !opt[0] || !opt[1] || !opt[2] || typeof opt[3] !== 'boolean') {
            errors.push(`[Conversation Option Shape] ${id} chat[${ti}] opt[${oi}] invalid.`);
            return;
          }
          checkScript(`${id} chat[${ti}] opt[${oi}]`, opt[1], opt[2]);
          const optKey = opt[0].trim().toLowerCase();
          if (optSeen.has(optKey)) {
            errors.push(`[Dup Option] ${id} chat[${ti}] has duplicate option "${opt[0]}"`);
          } else {
            optSeen.add(optKey);
          }
          if (opt[3]) convTextBag += ` ${opt[0]}`;
        });
      });

      const normalizedConv = ` ${convTextBag.toLowerCase().replace(/[^a-z0-9']+/g, ' ').trim()} `;
      const matchesConvVocab = vocabulary.some((w) => {
        const nw = w.en.toLowerCase().replace(/[^a-z0-9']+/g, ' ').trim();
        return nw && normalizedConv.includes(` ${nw} `);
      });
      if (!matchesConvVocab) {
        errors.push(`[Conversation Match] ${id} conversation does not practice any of its lesson vocabulary: ${vocabulary.map((w) => w.en).join(', ')}`);
      }
    }

    lessons.push({
      id,
      number,
      level: unit.level,
      unitId,
      unitTitle: { th: unit.title[0], lo: unit.title[1] },
      icon: unit.icon,
      title: { th: titleTh, lo: titleLo },
      goal: {
        th: `${unit.canDo[0]} · ${titleTh}`,
        lo: `${unit.canDo[1]} · ${titleLo}`
      },
      canDo: { th: unit.canDo[0], lo: unit.canDo[1] },
      mainPhrase: { en: phraseEn, th: meaningTh, lo: meaningLo },
      grammar: { title: grammarTitle, th: grammarTh, lo: grammarLo },
      vocabulary,
      conversation,
      order: phraseEn.split(/\s+/),
      sample: phraseEn,
      minutes: unit.level === 'A1' ? 3 : unit.level === 'A2' ? 4 : 5,
      strand: strands[(number - 1) % strands.length],
      practice: {
        steps: ['vocabulary-preview', 'listen-and-understand', 'build-the-sentence', 'speak-aloud', 'guided-conversation']
      }
    });
  });
});

if (errors.length) {
  console.error(`Validation failed with ${errors.length} issue(s):`);
  errors.forEach((e) => console.error(' -', e));
  process.exit(1);
}

const countByLevel = (level) => lessons.filter((l) => l.level === level).length;
const vocabByLevel = (level) => lessons
  .filter((l) => l.level === level)
  .reduce((sum, l) => sum + l.vocabulary.length, 0);

const course = {
  schemaVersion: 4,
  language: 'English',
  audiences: ['Thai speakers', 'Lao speakers'],
  title: {
    th: `English Quest · ${lessons.length} บทเรียน (${vocabSeen.size} คำศัพท์ไม่ซ้ำ)`,
    lo: `English Quest · ${lessons.length} ບົດຮຽນ (${vocabSeen.size} ຄຳສັບບໍ່ຊ້ຳ)`
  },
  description: 'CEFR A1–B1 curriculum built around Oxford 3000, British Council–EAQUALS Core Inventory, and Cambridge A1/A2/B1 topic syllabi. Every lesson has unique vocabulary, an original sentence, focused grammar notes, and its own dedicated 3-turn bilingual conversation practice.',
  designPrinciples: [
    'Zero cloned lessons and zero duplicate vocabulary across all A1, A2, and B1 levels.',
    'Balanced progression: 10 thematic units and 60 unique lessons per CEFR level (A1, A2, B1).',
    'Every lesson introduces 6 targeted words that connect directly to the lesson sentence, grammar point, and mini-games.',
    'Every single lesson includes its own unique 3-turn contextual bilingual chat tailored to that exact lesson topic, grammar, and vocabulary.'
  ],
  sources,
  levels: [
    {
      id: 'A1',
      lessonCount: countByLevel('A1'),
      vocabCount: vocabByLevel('A1'),
      canDo: 'Handle everyday greetings, family, time, routines, home, food, shopping, directions, weather, and hobbies.'
    },
    {
      id: 'A2',
      lessonCount: countByLevel('A2'),
      vocabCount: vocabByLevel('A2'),
      canDo: 'Narrate past events, travel smoothly, talk about health, services, tech, office schedules, study, entertainment, feelings, and cooking.'
    },
    {
      id: 'B1',
      lessonCount: countByLevel('B1'),
      vocabCount: vocabByLevel('B1'),
      canDo: 'Discuss experiences, justify opinions, handle job interviews, sustainability, media, cross-cultural communication, wellbeing, community, finance, and presentations.'
    }
  ],
  units: units.map((u, i) => {
    const unitId = `unit-${String(i + 1).padStart(2, '0')}`;
    return {
      id: unitId,
      level: u.level,
      icon: u.icon,
      title: { th: u.title[0], lo: u.title[1] },
      lessonIds: lessons.filter((l) => l.unitId === unitId).map((l) => l.id)
    };
  }),
  lessons
};

const outPath = path.join(__dirname, 'lessons.json');
fs.writeFileSync(outPath, JSON.stringify(course, null, 2) + '\n', 'utf8');
console.log(`Built ${lessons.length} unique lessons across ${units.length} units with ${vocabSeen.size} unique vocabulary words and ${promptSeen.size} unique conversation turns (A1: ${countByLevel('A1')}, A2: ${countByLevel('A2')}, B1: ${countByLevel('B1')}).`);
