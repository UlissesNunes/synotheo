import { type BookStudy } from './BookStudy';

/**
 * Estudo de 1 João. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const PRIMEIRO_JOAO_STUDY = {
  slug: '1-joao',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Iōannou A, “Primeira de João”',
      facts: [
        {
          label: 'Grego',
          text: 'Ἰωάννου Α (Iōannou A), “Primeira de João”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'João, o apóstolo; c. 85–95 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'O apóstolo João, testemunha que viu e tocou o Verbo da vida.',
          certainty: 'traditional',
          references: ['1Jo 1.1–3'],
        },
        { label: 'Data', text: 'c. 85–95 d.C., em Éfeso.', certainty: 'probable' },
      ],
    },
    audience: {
      summary: '“Filhinhos”: as igrejas da Ásia',
      facts: [
        {
          label: 'Para quem',
          text: 'Crentes abalados por falsos mestres que tinham saído da igreja.',
          references: ['1Jo 2.1', '1Jo 2.19'],
        },
      ],
    },
    genre: {
      summary: 'Carta, ou sermão pastoral',
      facts: [
        {
          label: 'Carta',
          text: 'Sem saudação nem despedida: um texto pastoral sobre a certeza da salvação.',
          references: ['1Jo 5.13'],
        },
      ],
    },
    context: {
      summary: 'Os que negavam a encarnação',
      facts: [
        {
          label: 'Ambiente',
          text: 'Mestres que negavam que Jesus veio em carne e diziam não ter pecado.',
          references: ['1Jo 4.2–3', '1Jo 1.8'],
        },
      ],
    },
    places: {
      summary: 'As igrejas da Ásia',
      facts: [
        {
          label: 'Éfeso e região',
          text: 'Onde João viveu no fim da vida, segundo a tradição.',
          certainty: 'traditional',
        },
      ],
    },
    structure: {
      summary: 'Luz · verdade · amor · certeza',
      facts: [
        { label: '1–2', text: 'Deus é luz: andar na luz.' },
        { label: '3–4', text: 'Filhos de Deus e o amor.' },
        { label: '5', text: 'A fé que vence e a certeza da vida eterna.' },
      ],
    },
    keyWords: {
      summary: 'Koinōnia, agapē, oida',
      facts: [
        { label: 'κοινωνία · koinōnia', text: '“Comunhão”.', references: ['1Jo 1.3'] },
        { label: 'ἀγάπη · agapē', text: '“Amor”: “Deus é amor”.', references: ['1Jo 4.8'] },
        {
          label: 'οἶδα · oida',
          text: '“Saber”: “para que saibais que tendes a vida eterna”.',
          references: ['1Jo 5.13'],
        },
      ],
    },
    themes: {
      summary: 'Comunhão, amor e certeza da salvação',
      facts: [
        {
          label: 'Luz',
          text: '“Deus é luz, e não há nele trevas nenhumas.”',
          references: ['1Jo 1.5–7'],
        },
        {
          label: 'Confissão',
          text: '“Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.”',
          references: ['1Jo 1.9'],
        },
        { label: 'Amor', text: '“Deus é amor.”', references: ['1Jo 4.7–8', '1Jo 4.19'] },
        { label: 'Certeza', text: 'Saber que se tem a vida eterna.', references: ['1Jo 5.11–13'] },
        {
          label: 'Cristo no livro',
          text: 'O Advogado junto ao Pai e a propiciação pelos nossos pecados; o que veio em carne.',
          references: ['1Jo 2.1–2', '1Jo 4.2'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'A unção que ensina; provar os espíritos; o Espírito que testifica.',
          references: ['1Jo 2.20', '1Jo 2.27', '1Jo 4.1–2', '1Jo 5.6'],
        },
      ],
    },
    interpretation: {
      summary: '1 João 5.7 e o crente que “não peca”',
      facts: [
        {
          label: '1 João 5.7–8',
          text: 'O trecho trinitário presente em algumas traduções antigas não aparece nos manuscritos gregos antigos. A Trindade se firma em muitos outros textos.',
          certainty: 'debated',
          references: ['1Jo 5.7–8', 'Mt 28.19', '2Co 13.13'],
        },
        {
          label: '“Não peca” (1Jo 3.9)',
          text: 'O nascido de Deus não vive na prática do pecado; não significa que nunca peque.',
          references: ['1Jo 3.9', '1Jo 1.8–2.1'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
