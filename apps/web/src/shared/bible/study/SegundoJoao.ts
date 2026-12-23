import { type BookStudy } from './BookStudy';

/**
 * Estudo de 2 João. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const SEGUNDO_JOAO_STUDY = {
  slug: '2-joao',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Iōannou B, “Segunda de João”',
      facts: [
        {
          label: 'Grego',
          text: 'Ἰωάννου Β (Iōannou B), “Segunda de João”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: '“O presbítero”, João; c. 85–95 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'João, que se apresenta como “o presbítero”.',
          certainty: 'traditional',
          references: ['2Jo 1'],
        },
        { label: 'Data', text: 'c. 85–95 d.C., perto de 1 João.', certainty: 'probable' },
      ],
    },
    audience: {
      summary: '“A senhora eleita e seus filhos”',
      facts: [
        {
          label: 'Para quem',
          text: 'Uma igreja local e os seus membros, ou uma irmã e os filhos dela.',
          certainty: 'debated',
          references: ['2Jo 1', '2Jo 13'],
        },
      ],
    },
    genre: {
      summary: 'Carta curta',
      facts: [
        { label: 'Bilhete', text: 'Cabia numa única folha de papiro.', references: ['2Jo 12'] },
      ],
    },
    context: {
      summary: 'Mestres itinerantes',
      facts: [
        {
          label: 'Ambiente',
          text: 'Pregadores viajantes que negavam a encarnação de Cristo.',
          references: ['2Jo 7'],
        },
      ],
    },
    places: {
      summary: 'Uma igreja da Ásia',
      facts: [
        { label: 'A casa', text: 'Onde a igreja recebia os pregadores.', references: ['2Jo 10'] },
      ],
    },
    structure: {
      summary: 'Verdade e amor · advertência · despedida',
      facts: [
        { label: '1–6', text: 'Andar na verdade e no amor.' },
        { label: '7–11', text: 'Não receber os enganadores.' },
        { label: '12–13', text: 'A despedida.' },
      ],
    },
    keyWords: {
      summary: 'Alētheia, agapē',
      facts: [
        { label: 'ἀλήθεια · alētheia', text: '“Verdade”.', references: ['2Jo 1–4'] },
        { label: 'ἀγάπη · agapē', text: '“Amor”.', references: ['2Jo 5–6'] },
      ],
    },
    themes: {
      summary: 'Verdade e amor juntos',
      facts: [
        {
          label: 'Andar na verdade',
          text: '“Muito me alegro por achar alguns de teus filhos andando na verdade.”',
          references: ['2Jo 4'],
        },
        {
          label: 'Amor obediente',
          text: '“O amor é este: que andemos segundo os seus mandamentos.”',
          references: ['2Jo 6'],
        },
        {
          label: 'Discernimento',
          text: 'Não dar apoio a quem nega Cristo.',
          references: ['2Jo 10–11'],
        },
        {
          label: 'Cristo no livro',
          text: 'Jesus Cristo, que veio em carne.',
          references: ['2Jo 7'],
        },
        { label: 'O Espírito Santo no livro', text: 'A carta não menciona o Espírito Santo.' },
      ],
    },
    interpretation: {
      summary: 'A “senhora eleita”',
      facts: [
        {
          label: 'Quem é',
          text: 'Pode ser uma igreja local, chamada de senhora e mãe, ou uma irmã de verdade; o texto permite as duas leituras.',
          certainty: 'debated',
          references: ['2Jo 1', '2Jo 13'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
