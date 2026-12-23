import { type BookStudy } from './BookStudy';

/**
 * Estudo de Miqueias. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const MIQUEIAS_STUDY = {
  slug: 'miqueias',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Mikhah, “quem é como o Senhor?”',
      facts: [
        {
          label: 'Hebraico',
          text: 'מִיכָה (Mikhah), forma curta de “quem é como o Senhor?”.',
          certainty: 'certain',
          references: ['Mq 7.18'],
        },
        { label: 'Grego', text: 'Μιχαίας (Michaias) (Septuaginta).', certainty: 'certain' },
        {
          label: 'Os Doze',
          text: 'Na Bíblia hebraica, os 12 Profetas Menores formavam um só rolo, “os Doze”. “Menores” se refere ao tamanho, não à importância.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Miqueias, de Moresete, c. 735–700 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Miqueias, morastita, do interior de Judá.',
          certainty: 'certain',
          references: ['Mq 1.1'],
        },
        {
          label: 'Data',
          text: 'Nos dias de Jotão, Acaz e Ezequias, c. 735–700 a.C.',
          references: ['Mq 1.1', 'Jr 26.18'],
        },
      ],
    },
    audience: {
      summary: 'Samaria e Jerusalém',
      facts: [
        {
          label: 'Para quem',
          text: 'Os dois reinos: Samaria e Jerusalém.',
          references: ['Mq 1.1'],
        },
      ],
    },
    genre: {
      summary: 'Profecia: juízo e esperança alternados',
      facts: [
        {
          label: 'Profecia',
          text: 'Três ciclos que começam com “Ouvi”.',
          references: ['Mq 1.2', 'Mq 3.1', 'Mq 6.1'],
        },
      ],
    },
    context: {
      summary: 'Contemporâneo de Isaías',
      facts: [
        { label: 'Período', text: 'O mesmo tempo de Isaías, com a ameaça assíria.' },
        {
          label: 'Ambiente',
          text: 'Corrupção de líderes, juízes e profetas; opressão dos pobres.',
          references: ['Mq 2.1–2', 'Mq 3.11'],
        },
      ],
    },
    places: {
      summary: 'Moresete, Samaria, Jerusalém e Belém',
      facts: [
        { label: 'Samaria', text: 'O juízo sobre a capital do norte.', references: ['Mq 1.6'] },
        { label: 'Jerusalém', text: '“Sião será lavrada como um campo.”', references: ['Mq 3.12'] },
        {
          label: 'Belém Efrata',
          text: 'O lugar de nascimento do Messias.',
          references: ['Mq 5.2'],
        },
      ],
    },
    structure: {
      summary: 'Três ciclos de juízo e esperança',
      facts: [
        { label: '1–2', text: 'Juízo e o remanescente.' },
        { label: '3–5', text: 'Os líderes condenados e o Messias.' },
        { label: '6–7', text: 'O processo de Deus e a sua misericórdia.' },
      ],
    },
    keyWords: {
      summary: 'Mishpat, chesed',
      facts: [
        { label: 'מִשְׁפָּט · mishpat', text: '“Justiça”.', references: ['Mq 6.8'] },
        { label: 'חֶסֶד · chesed', text: '“Misericórdia”.', references: ['Mq 6.8', 'Mq 7.18'] },
      ],
    },
    themes: {
      summary: 'Justiça, misericórdia e o Messias de Belém',
      facts: [
        {
          label: 'O que Deus pede',
          text: '“Pratiques a justiça, ames a misericórdia e andes humildemente com o teu Deus.”',
          references: ['Mq 6.8'],
        },
        {
          label: 'Perdão',
          text: 'Deus lança os pecados nas profundezas do mar.',
          references: ['Mq 7.18–19'],
        },
        {
          label: 'O reino',
          text: 'As nações subirão ao monte do Senhor.',
          references: ['Mq 4.1–3'],
        },
        {
          label: 'Cristo no livro',
          text: 'O Messias nasce em Belém, e as suas origens são “desde os dias da eternidade”.',
          references: ['Mq 5.2', 'Mt 2.5–6'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: '“Eu estou cheio do poder do Espírito do Senhor.”',
          references: ['Mq 3.8'],
        },
      ],
    },
    interpretation: {
      summary: 'Belém e a eternidade do Messias',
      facts: [
        {
          label: 'Miqueias 5.2',
          text: 'Os escribas de Herodes usaram este texto para indicar Belém; ele afirma a origem eterna do Messias.',
          references: ['Mt 2.4–6', 'Jo 1.1'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
