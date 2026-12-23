import { type BookStudy } from './BookStudy';

/**
 * Estudo de Provérbios. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const PROVERBIOS_STUDY = {
  slug: 'proverbios',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Mishlei, “provérbios”',
      facts: [
        {
          label: 'Hebraico',
          text: 'מִשְׁלֵי (Mishlei), “provérbios de”, da palavra mashal: ditado, comparação.',
          certainty: 'certain',
          references: ['Pv 1.1'],
        },
        { label: 'Grego', text: 'Παροιμίαι (Paroimiai) (Septuaginta).', certainty: 'certain' },
      ],
    },
    authorship: {
      summary: 'Salomão, com Agur e Lemuel',
      facts: [
        {
          label: 'Autores',
          text: 'Salomão, em sua maior parte; também “os sábios”, Agur e o rei Lemuel.',
          certainty: 'certain',
          references: ['Pv 1.1', 'Pv 22.17', 'Pv 30.1', 'Pv 31.1'],
        },
        {
          label: 'Data',
          text: 'c. 950 a.C.; parte foi copiada pelos homens de Ezequias, c. 700 a.C.',
          certainty: 'certain',
          references: ['Pv 25.1'],
        },
      ],
    },
    audience: {
      summary: 'O filho, o jovem e todo o povo',
      facts: [
        {
          label: 'Para quem',
          text: '“Filho meu”: os jovens, e todos os que buscam sabedoria.',
          references: ['Pv 1.4', 'Pv 1.8'],
        },
      ],
    },
    genre: {
      summary: 'Literatura sapiencial: ditados e poemas',
      facts: [
        { label: 'Sabedoria', text: 'Ditados curtos, discursos e poemas.' },
        {
          label: 'Provérbios, não promessas',
          text: 'Princípios gerais de como a vida funciona, não garantias para cada caso.',
          references: ['Pv 22.6'],
        },
      ],
    },
    context: {
      summary: 'A corte de Salomão e a de Ezequias',
      facts: [
        {
          label: 'Período',
          text: 'O reinado de Salomão (c. 970–930 a.C.) e o de Ezequias.',
          references: ['Pv 25.1'],
        },
        { label: 'Ambiente', text: 'A educação dos jovens e a sabedoria do dia a dia.' },
      ],
    },
    places: {
      summary: 'A casa, a rua, a porta da cidade',
      facts: [
        {
          label: 'A rua e a praça',
          text: 'A Sabedoria clama em público.',
          references: ['Pv 1.20–21'],
        },
        {
          label: 'A porta da cidade',
          text: 'O lugar dos juízes e anciãos.',
          references: ['Pv 31.23'],
        },
        {
          label: 'A casa',
          text: 'A casa edificada pela sabedoria.',
          references: ['Pv 9.1', 'Pv 14.1'],
        },
      ],
    },
    structure: {
      summary: 'Discursos · provérbios de Salomão · os sábios · Agur e Lemuel',
      facts: [
        { label: '1–9', text: 'Discursos sobre a sabedoria.' },
        { label: '10–22.16', text: 'Provérbios de Salomão.' },
        { label: '22.17–24', text: 'Palavras dos sábios.' },
        { label: '25–29', text: 'Provérbios copiados pelos homens de Ezequias.' },
        { label: '30–31', text: 'Agur, Lemuel e a mulher virtuosa.' },
      ],
    },
    keyWords: {
      summary: 'Chokhmah, yir’at YHWH, kesil',
      facts: [
        {
          label: 'חָכְמָה · chokhmah',
          text: '“Sabedoria”: habilidade para viver.',
          references: ['Pv 4.7'],
        },
        {
          label: 'יִרְאַת יְהוָה · yir’at YHWH',
          text: '“O temor do Senhor”.',
          references: ['Pv 1.7', 'Pv 9.10'],
        },
        { label: 'כְּסִיל · kesil', text: '“Insensato”.', references: ['Pv 26.11'] },
      ],
    },
    themes: {
      summary: 'O temor do Senhor, as palavras, o trabalho e a família',
      facts: [
        { label: 'O temor do Senhor', text: 'O princípio da sabedoria.', references: ['Pv 1.7'] },
        {
          label: 'Confiança',
          text: '“Confia no Senhor de todo o teu coração.”',
          references: ['Pv 3.5–6'],
        },
        {
          label: 'As palavras',
          text: 'A língua tem poder sobre a vida e a morte.',
          references: ['Pv 18.21'],
        },
        { label: 'Trabalho', text: 'O diligente e o preguiçoso.', references: ['Pv 6.6–11'] },
        {
          label: 'Família e pureza',
          text: 'O casamento, os filhos e a fuga da imoralidade.',
          references: ['Pv 5', 'Pv 31.10–31'],
        },
        {
          label: 'Cristo no livro',
          text: 'Cristo é a sabedoria de Deus, “em quem estão escondidos todos os tesouros da sabedoria”.',
          references: ['Pv 8.22–31', '1Co 1.24', 'Cl 2.3'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: '“Derramarei abundantemente sobre vós o meu espírito.”',
          references: ['Pv 1.23'],
        },
      ],
    },
    interpretation: {
      summary: 'A Sabedoria personificada',
      facts: [
        {
          label: 'Provérbios 8',
          text: 'A Sabedoria personificada, que estava com Deus na criação, aponta para Cristo, a sabedoria de Deus; o texto não ensina que o Filho foi criado.',
          references: ['Pv 8.22–31', 'Jo 1.1–3', '1Co 1.24'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
