import { readFileSync, writeFileSync } from 'node:fs';

const source = readFileSync(
  '/home/nayaratorrhes/.cursor/projects/home-nayaratorrhes-development-personal-arcana/uploads/Untitled-1-L1-L1128-0.txt',
  'utf8'
);

const images = [
  'RWS_Tarot_01_Magician.jpg',
  'RWS_Tarot_02_High_Priestess.jpg',
  'RWS_Tarot_03_Empress.jpg',
  'RWS_Tarot_04_Emperor.jpg',
  'RWS_Tarot_05_Hierophant.jpg',
  'TheLovers.jpg',
  'RWS_Tarot_07_Chariot.jpg',
  'RWS_Tarot_08_Strength.jpg',
  'RWS_Tarot_09_Hermit.jpg',
  'RWS_Tarot_10_Wheel_of_Fortune.jpg',
  'RWS_Tarot_11_Justice.jpg',
  'RWS_Tarot_12_Hanged_Man.jpg',
  'RWS_Tarot_13_Death.jpg',
  'RWS_Tarot_14_Temperance.jpg',
  'RWS_Tarot_15_Devil.jpg',
  'RWS_Tarot_16_Tower.jpg',
  'RWS_Tarot_17_Star.jpg',
  'RWS_Tarot_18_Moon.jpg',
  'RWS_Tarot_19_Sun.jpg',
  'RWS_Tarot_20_Judgement.jpg',
  'RWS_Tarot_21_World.jpg',
  'RWS_Tarot_00_Fool.jpg'
];

const symbols = [
  '☿',
  '☾',
  '♀',
  '♃',
  '♉',
  '♊',
  '☄',
  '⚖',
  '♍',
  '⊕',
  '♌',
  '♆',
  '♏',
  '♐',
  '♑',
  '♂',
  '✦',
  '☽',
  '☉',
  '♇',
  '⊙',
  '∞'
];

function stripMarkdown(text) {
  return text.replace(/\*\*/g, '').trim();
}

function formatName(name) {
  return name
    .toLowerCase()
    .replace(/(?:^|\s|—|-)\S/g, (char) => char.toUpperCase());
}

function parseSection(text, locale) {
  const isPt = locale === 'pt';
  const keywordLabel = isPt ? 'Palavras-Chave:' : 'Keywords:';
  const contextHeader = isPt ? '### Contexto Pessoal' : '### Personal Context';
  const profileHeader = isPt
    ? '### Perfil e Características'
    : '### Profile and Characteristics';
  const cautionsHeader = isPt
    ? '### Atenções e Cuidados'
    : '### Cautions and Considerations';

  const headerMatch = text.match(/^##\s+(\d+)\s+—\s+(.+)$/m);
  if (!headerMatch) return null;

  const docNum = Number(headerMatch[1]);
  const name = formatName(headerMatch[2].trim());

  const keywordMatch = text.match(
    new RegExp(`\\*\\*${keywordLabel}\\*\\*\\s*(.+)$`, 'm')
  );
  const keywords = keywordMatch ? stripMarkdown(keywordMatch[1]) : '';

  const afterKeywords =
    text.split(/\*\*Palavras-Chave:\*\*|\*\*Keywords:\*\*/)[1] ?? '';
  const beforeContext = afterKeywords.split(contextHeader)[0] ?? '';
  const introLines = beforeContext
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && line !== '---' && !line.startsWith('**'));
  let intro = stripMarkdown(introLines.join(' '));
  if (intro.startsWith(keywords)) {
    intro = intro.slice(keywords.length).trim();
  }

  const contextBlock =
    text.split(contextHeader)[1]?.split(profileHeader)[0] ?? '';
  const context = stripMarkdown(
    contextBlock.replace(/^[\s\S]*?\n\n/m, '').trim() || contextBlock.trim()
  );

  function parseGroups(block) {
    if (!block) return [];
    return block
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.startsWith('- **'))
      .map((line) => {
        const match = line.match(/^- \*\*(.+?):\*\*\s*(.+)$/);
        if (!match) return null;
        return { label: match[1].trim(), items: [stripMarkdown(match[2])] };
      })
      .filter(Boolean);
  }

  const profileBlock =
    text.split(profileHeader)[1]?.split(cautionsHeader)[0] ?? '';
  const cautionsBlock = text.split(cautionsHeader)[1]?.split('---')[0] ?? '';

  return {
    docNum,
    name,
    keywords,
    intro,
    context,
    profile: parseGroups(profileBlock),
    cautions: parseGroups(cautionsBlock)
  };
}

function splitArcanaBlocks(section) {
  return section
    .split(/\n(?=## \d+ —)/)
    .map((block) => block.trim())
    .filter((block) => /^## \d+ —/.test(block));
}

const ptStart = source.indexOf('## 0 — O LOUCO');
const enMarker = 'essa é a versao em ingles dos arcanos';
const enStart = source.indexOf('## 0 — THE FOOL');
const homeStart = source.indexOf('esse texto deve ir pra home');

const ptSection = source.slice(ptStart, source.indexOf(enMarker));
const enSection = source.slice(enStart, homeStart);

const ptBlocks = splitArcanaBlocks(ptSection);
const enBlocks = splitArcanaBlocks(enSection);

const ptByDoc = Object.fromEntries(
  ptBlocks.map((block) => {
    const parsed = parseSection(block, 'pt');
    return [parsed.docNum, parsed];
  })
);

const enByDoc = Object.fromEntries(
  enBlocks.map((block) => {
    const parsed = parseSection(block, 'en');
    return [parsed.docNum, parsed];
  })
);

function docToId(docNum) {
  return docNum === 0 ? 22 : docNum;
}

function imageIndexForId(id) {
  return id === 22 ? 21 : id - 1;
}

const arcana = Array.from({ length: 22 }, (_, index) => {
  const id = index + 1;
  const docNum = id === 22 ? 0 : id;
  const pt = ptByDoc[docNum];
  const en = enByDoc[docNum];
  const imageIdx = imageIndexForId(id);

  return {
    id,
    number: id === 22 ? '22 / 0' : String(id),
    symbol: symbols[imageIdx],
    image: `/assets/img/${String(fileNumber).padStart(2, '0')}.jpg`,
    pt: {
      name: pt.name,
      keywords: pt.keywords,
      intro: pt.intro,
      context: pt.context,
      profile: pt.profile,
      cautions: pt.cautions
    },
    en: {
      name: en.name,
      keywords: en.keywords,
      intro: en.intro,
      context: en.context,
      profile: en.profile,
      cautions: en.cautions
    }
  };
});

const output = `import type { ArcanumId } from "../lib/arcanum";

export type Locale = "pt" | "en";

export type DetailGroup = { label: string; items: string[] };

export type Copy = {
  name: string;
  keywords: string;
  intro: string;
  context: string;
  profile: DetailGroup[];
  cautions: DetailGroup[];
};

export type Arcanum = {
  id: ArcanumId;
  number: string;
  symbol: string;
  image: string;
  pt: Copy;
  en: Copy;
};

export const arcana: Arcanum[] = ${JSON.stringify(arcana, null, 2)} as Arcanum[];

export const getArcanum = (id: number) => arcana.find((card) => card.id === id);
`;

writeFileSync(
  '/home/nayaratorrhes/development/personal-arcana/src/data/arcana.ts',
  output
);

console.log('Generated arcana.ts');
