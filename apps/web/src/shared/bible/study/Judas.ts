import { type BookStudy } from './BookStudy';

/**
 * Estudo de Judas. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const JUDAS_STUDY = {
  slug: 'judas',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Iouda, “de Judas”',
      facts: [
        {
          label: 'Grego',
          text: 'Ἰούδα (Iouda), “de Judas”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Judas, irmão de Tiago; c. 65–80 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Judas, “irmão de Tiago”, e portanto irmão do Senhor.',
          certainty: 'traditional',
          references: ['Jd 1', 'Mt 13.55'],
        },
        { label: 'Data', text: 'c. 65–80 d.C.', certainty: 'probable' },
      ],
    },
    audience: {
      summary: 'Os chamados, amados e guardados',
      facts: [
        {
          label: 'Para quem',
          text: 'Crentes ameaçados por homens ímpios infiltrados na igreja.',
          references: ['Jd 1', 'Jd 4'],
        },
      ],
    },
    genre: {
      summary: 'Carta de alerta',
      facts: [
        {
          label: 'Carta',
          text: 'Curta e intensa, cheia de exemplos do AT.',
          references: ['Jd 5–11'],
        },
      ],
    },
    context: {
      summary: 'Falsos mestres infiltrados',
      facts: [
        {
          label: 'Ambiente',
          text: 'Homens que transformavam a graça em libertinagem e negavam o Senhor.',
          references: ['Jd 4'],
        },
      ],
    },
    places: {
      summary: 'Exemplos do AT',
      facts: [
        {
          label: 'Egito e deserto',
          text: 'O povo salvo e depois destruído pela incredulidade.',
          references: ['Jd 5'],
        },
        { label: 'Sodoma e Gomorra', text: 'Exemplo de juízo.', references: ['Jd 7'] },
      ],
    },
    structure: {
      summary: 'O alerta · os exemplos · a exortação · a doxologia',
      facts: [
        { label: '1–4', text: 'Batalhar pela fé.' },
        { label: '5–16', text: 'Exemplos de juízo e o retrato dos falsos mestres.' },
        { label: '17–23', text: 'Edificai-vos e guardai-vos.' },
        { label: '24–25', text: 'A doxologia.' },
      ],
    },
    keyWords: {
      summary: 'Epagōnizomai, tēreō',
      facts: [
        { label: 'ἐπαγωνίζομαι · epagōnizomai', text: '“Batalhar”.', references: ['Jd 3'] },
        {
          label: 'τηρέω · tēreō',
          text: '“Guardar”: guardados por Jesus; guardai-vos no amor de Deus.',
          references: ['Jd 1', 'Jd 21'],
        },
      ],
    },
    themes: {
      summary: 'Batalhar pela fé e permanecer firme',
      facts: [
        {
          label: 'Batalhar',
          text: '“Batalhar pela fé que uma vez foi dada aos santos.”',
          references: ['Jd 3'],
        },
        { label: 'Juízo', text: 'Deus julga a impiedade.', references: ['Jd 5–7', 'Jd 14–15'] },
        {
          label: 'Edificar-se',
          text: 'Orar no Espírito Santo e guardar-se no amor de Deus.',
          references: ['Jd 20–21'],
        },
        {
          label: 'Cristo no livro',
          text: '“Àquele que é poderoso para vos guardar de tropeçar.”',
          references: ['Jd 24–25'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'Os falsos mestres não têm o Espírito; os crentes oram no Espírito Santo.',
          references: ['Jd 19', 'Jd 20'],
        },
      ],
    },
    interpretation: {
      summary: 'Enoque e Miguel',
      facts: [
        {
          label: 'As citações',
          text: 'Judas cita uma profecia de Enoque e a disputa de Miguel pelo corpo de Moisés. Ele usa fatos que os leitores conheciam, sem tornar os livros que os registram parte da Escritura.',
          references: ['Jd 9', 'Jd 14–15'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
