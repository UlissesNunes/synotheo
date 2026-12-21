import { type BookStudy } from './BookStudy';

/**
 * Estudo de Isaías. Linha doutrinária: Declaração de Fé da CGADB.
 * RASCUNHO: aguardando autorização de Ulisses (Regra 3).
 */
export const ISAIAS_STUDY = {
  slug: 'isaias',
  status: 'draft',
  sections: {
    originalName: {
      summary: 'Yesha’yahu, “o Senhor é salvação”',
      facts: [
        {
          label: 'Hebraico',
          text: 'יְשַׁעְיָהוּ (Yesha’yahu), “o Senhor é salvação”.',
          certainty: 'certain',
        },
        { label: 'Grego', text: 'Ἠσαΐας (Ēsaias) (Septuaginta).', certainty: 'certain' },
      ],
    },
    authorship: {
      summary: 'Isaías, filho de Amoz, c. 740–680 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Isaías, filho de Amoz, autor do livro inteiro. O NT cita as duas partes como sendo do profeta Isaías.',
          certainty: 'traditional',
          references: ['Is 1.1', 'Jo 12.38–41'],
        },
        {
          label: 'Data',
          text: 'O ministério durou de c. 740 a.C. (morte de Uzias) a c. 680 a.C.',
          references: ['Is 6.1'],
        },
        {
          label: 'Outra leitura',
          text: 'A crítica moderna divide o livro em dois ou três autores; o SynoTheo segue a autoria única.',
          certainty: 'debated',
        },
      ],
    },
    audience: {
      summary: 'Judá e Jerusalém; os futuros exilados',
      facts: [
        {
          label: 'Para quem',
          text: 'Judá e Jerusalém; os capítulos 40–66 consolam os exilados que viriam.',
          references: ['Is 1.1', 'Is 40.1'],
        },
      ],
    },
    genre: {
      summary: 'Profecia em poesia, com narrativa histórica',
      facts: [
        { label: 'Profecia', text: 'Oráculos de juízo e de consolo, quase todos em poesia.' },
        { label: 'Narrativa', text: 'A história de Ezequias.', references: ['Is 36–39'] },
      ],
    },
    context: {
      summary: 'Os reis de Judá diante da Assíria',
      facts: [
        { label: 'Reis', text: 'Uzias, Jotão, Acaz e Ezequias.', references: ['Is 1.1'] },
        {
          label: 'Ambiente',
          text: 'A ameaça da Assíria, a queda de Samaria (722 a.C.) e o cerco de Senaqueribe a Jerusalém (701 a.C.).',
          references: ['Is 36–37'],
        },
      ],
    },
    places: {
      summary: 'Jerusalém, o templo, a Babilônia e as nações',
      facts: [
        { label: 'O templo', text: 'A visão do Senhor no alto trono.', references: ['Is 6.1'] },
        { label: 'Jerusalém', text: 'Sião, o centro da esperança.', references: ['Is 2.2–3'] },
        {
          label: 'Babilônia',
          text: 'Juízo e libertação do cativeiro.',
          references: ['Is 13', 'Is 47'],
        },
        {
          label: 'As nações',
          text: 'Oráculos contra os povos vizinhos.',
          references: ['Is 13–23'],
        },
      ],
    },
    structure: {
      summary: 'Juízo · interlúdio de Ezequias · consolo',
      facts: [
        { label: '1–35', text: 'Juízo e esperança.' },
        { label: '36–39', text: 'O interlúdio histórico de Ezequias.' },
        { label: '40–66', text: 'O consolo: o Servo do Senhor e a nova criação.' },
      ],
    },
    keyWords: {
      summary: 'Qadosh, yeshu’ah, ‘eved',
      facts: [
        {
          label: 'קָדוֹשׁ · qadosh',
          text: '“Santo”: “o Santo de Israel”.',
          references: ['Is 6.3', 'Is 1.4'],
        },
        { label: 'יְשׁוּעָה · yeshu’ah', text: '“Salvação”.', references: ['Is 12.2'] },
        {
          label: 'עֶבֶד · ‘eved',
          text: '“Servo”: o Servo do Senhor.',
          references: ['Is 42.1', 'Is 52.13'],
        },
      ],
    },
    themes: {
      summary: 'A santidade de Deus, o Messias e a salvação',
      facts: [
        {
          label: 'Santidade',
          text: '“Santo, Santo, Santo é o Senhor dos Exércitos.”',
          references: ['Is 6.3'],
        },
        { label: 'O chamado', text: '“Eis-me aqui, envia-me a mim.”', references: ['Is 6.8'] },
        {
          label: 'Consolo',
          text: '“Os que esperam no Senhor renovarão as forças.”',
          references: ['Is 40.31'],
        },
        {
          label: 'Cristo no livro',
          text: 'O nascimento virginal, o Deus Forte, o Rebento de Jessé e o Servo Sofredor, que levou as nossas dores e foi ferido pelas nossas transgressões.',
          references: ['Is 7.14', 'Is 9.6', 'Is 11.1–2', 'Is 53.4–5', 'Mt 1.22–23'],
        },
        {
          label: 'Cura divina',
          text: '“Pelas suas pisaduras fomos sarados”: base bíblica para a cura divina.',
          references: ['Is 53.4–5', 'Mt 8.16–17'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: '“O Espírito do Senhor Deus está sobre mim”: Jesus lê este texto em Nazaré; e a promessa: “derramarei o meu Espírito sobre a tua posteridade”.',
          references: ['Is 61.1', 'Lc 4.18–21', 'Is 44.3', 'Is 11.2'],
        },
      ],
    },
    interpretation: {
      summary: 'A queda de Satanás; Isaías 53; o reino futuro',
      facts: [
        {
          label: '“Ó estrela da manhã” (Is 14)',
          text: 'A profecia contra o rei da Babilônia retrata também a queda de Satanás, que quis ser semelhante ao Altíssimo.',
          references: ['Is 14.12–15', 'Lc 10.18'],
        },
        {
          label: 'O Servo Sofredor',
          text: 'Isaías 53 fala de Cristo, como o NT confirma.',
          references: ['At 8.32–35'],
        },
        {
          label: 'Novos céus e nova terra',
          text: 'O reino de paz e os novos céus e nova terra.',
          references: ['Is 11.6–9', 'Is 65.17', 'Ap 21.1'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
