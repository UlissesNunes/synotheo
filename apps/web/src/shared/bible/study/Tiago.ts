import { type BookStudy } from './BookStudy';

/**
 * Estudo de Tiago. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const TIAGO_STUDY = {
  slug: 'tiago',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Iakōbou Epistolē, “Carta de Tiago”',
      facts: [
        {
          label: 'Grego',
          text: 'Ἰακώβου Ἐπιστολή (Iakōbou Epistolē), “Carta de Tiago”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
        {
          label: 'O nome',
          text: 'Tiago é a forma portuguesa de Iakōbos, que vem do hebraico Ya’akov, Jacó.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Tiago, irmão do Senhor; c. 45–49 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Tiago, irmão do Senhor e líder da igreja de Jerusalém.',
          certainty: 'traditional',
          references: ['Tg 1.1', 'Gl 1.19', 'At 15.13'],
        },
        {
          label: 'Data',
          text: 'c. 45–49 d.C.: provavelmente o primeiro livro do NT a ser escrito. Logo depois vêm as primeiras cartas de Paulo, Gálatas (c. 49) e 1 Tessalonicenses (c. 50–51).',
          certainty: 'probable',
        },
      ],
    },
    audience: {
      summary: 'As doze tribos na dispersão',
      facts: [
        {
          label: 'Para quem',
          text: 'Cristãos judeus espalhados fora da terra de Israel.',
          references: ['Tg 1.1'],
        },
      ],
    },
    genre: {
      summary: 'Carta de sabedoria prática',
      facts: [
        {
          label: 'Sabedoria',
          text: 'Ensinos curtos e diretos, parecidos com Provérbios e com o Sermão do Monte.',
          references: ['Tg 1.5', 'Tg 5.12'],
        },
      ],
    },
    context: {
      summary: 'Provações e desigualdade',
      facts: [
        {
          label: 'Ambiente',
          text: 'Cristãos pobres, oprimidos por ricos, e uma fé sem prática.',
          references: ['Tg 2.1–7', 'Tg 5.1–6'],
        },
      ],
    },
    places: {
      summary: 'A dispersão',
      facts: [
        {
          label: 'A dispersão',
          text: 'As comunidades judaicas fora da terra de Israel.',
          references: ['Tg 1.1'],
        },
      ],
    },
    structure: {
      summary: 'Provações · fé e obras · a língua · humildade · oração',
      facts: [
        { label: '1', text: 'Provações e a Palavra praticada.' },
        { label: '2', text: 'Sem acepção de pessoas; fé e obras.' },
        { label: '3', text: 'A língua e a sabedoria do alto.' },
        { label: '4–5', text: 'Humildade, paciência e oração.' },
      ],
    },
    keyWords: {
      summary: 'Peirasmos, erga, sophia',
      facts: [
        {
          label: 'πειρασμός · peirasmos',
          text: '“Provação, tentação”.',
          references: ['Tg 1.2', 'Tg 1.12'],
        },
        { label: 'ἔργα · erga', text: '“Obras”.', references: ['Tg 2.17'] },
        { label: 'σοφία · sophia', text: '“Sabedoria”.', references: ['Tg 1.5', 'Tg 3.17'] },
      ],
    },
    themes: {
      summary: 'A fé que se vê na prática',
      facts: [
        {
          label: 'Provações',
          text: '“Tende grande gozo quando cairdes em várias tentações.”',
          references: ['Tg 1.2–4'],
        },
        {
          label: 'Praticar a Palavra',
          text: '“Sede cumpridores da palavra, e não somente ouvintes.”',
          references: ['Tg 1.22'],
        },
        { label: 'Fé viva', text: '“A fé sem obras é morta.”', references: ['Tg 2.17', 'Tg 2.26'] },
        {
          label: 'A língua',
          text: 'Pequeno membro que se gaba de grandes coisas.',
          references: ['Tg 3.5–10'],
        },
        {
          label: 'Oração',
          text: '“A oração feita por um justo pode muito.”',
          references: ['Tg 5.16–18'],
        },
        {
          label: 'Cristo no livro',
          text: '“Nosso Senhor Jesus Cristo, Senhor da glória”, cuja vinda está próxima.',
          references: ['Tg 2.1', 'Tg 5.8'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'A carta quase não fala do Espírito; o sentido de 4.5 é debatido.',
          certainty: 'debated',
          references: ['Tg 4.5'],
        },
      ],
    },
    interpretation: {
      summary: 'Tiago e Paulo; a cura divina',
      facts: [
        {
          label: 'Tiago e Paulo',
          text: 'Não se contradizem: Paulo combate as obras como meio de salvação, e Tiago, a fé que não produz obras. A fé que salva produz obras.',
          references: ['Tg 2.24', 'Rm 3.28', 'Ef 2.8–10'],
        },
        {
          label: 'A cura divina',
          text: '“Está alguém entre vós doente? Chame os presbíteros da igreja”: a unção com óleo e a oração da fé continuam hoje.',
          references: ['Tg 5.14–15'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
