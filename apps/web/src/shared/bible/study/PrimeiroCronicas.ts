import { type BookStudy } from './BookStudy';

/**
 * Estudo de 1 Crônicas. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const PRIMEIRO_CRONICAS_STUDY = {
  slug: '1-cronicas',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Divrei Hayamim, “os acontecimentos dos dias”',
      facts: [
        {
          label: 'Hebraico',
          text: 'דִּבְרֵי הַיָּמִים (Divrei Hayamim), “os acontecimentos dos dias”. 1 e 2 Crônicas eram um só livro, o último da Bíblia hebraica.',
          certainty: 'certain',
        },
        {
          label: 'Grego',
          text: 'Παραλειπομένων Α (Paraleipomenōn A), “as coisas omitidas” (Septuaginta).',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Esdras, segundo a tradição; depois do exílio',
      facts: [
        {
          label: 'Autor',
          text: 'Não identificado no texto; a tradição judaica o atribui a Esdras.',
          certainty: 'traditional',
        },
        {
          label: 'Data',
          text: 'Depois do exílio, c. 450–400 a.C.: a genealogia de Davi alcança várias gerações depois de Zorobabel.',
          certainty: 'probable',
          references: ['1Cr 3.19–24'],
        },
      ],
    },
    audience: {
      summary: 'Os que voltaram do exílio',
      facts: [
        {
          label: 'Para quem',
          text: 'Os judeus que voltaram do exílio: a sua identidade, o culto e a linhagem de Davi.',
        },
      ],
    },
    genre: {
      summary: 'Genealogias e narrativa histórica',
      facts: [
        {
          label: 'Genealogias',
          text: 'De Adão aos que voltaram do exílio.',
          references: ['1Cr 1–9'],
        },
        {
          label: 'Narrativa',
          text: 'A história de Davi, com foco no culto e na arca.',
          references: ['1Cr 10–29'],
        },
      ],
    },
    context: {
      summary: 'Escrito sob a Pérsia; narra até o fim de Davi',
      facts: [
        {
          label: 'Período narrado',
          text: 'Das genealogias desde Adão até o fim do reinado de Davi.',
          references: ['1Cr 29.26–30'],
        },
        {
          label: 'Ambiente da escrita',
          text: 'A comunidade restaurada em Jerusalém, sob o domínio persa.',
        },
      ],
    },
    places: {
      summary: 'Hebrom, Jerusalém e a eira de Ornã',
      facts: [
        { label: 'Hebrom', text: 'Davi ungido rei sobre todo Israel.', references: ['1Cr 11.1–3'] },
        { label: 'Jerusalém', text: 'A fortaleza de Sião.', references: ['1Cr 11.4–9'] },
        {
          label: 'Gibeom',
          text: 'Onde estava o tabernáculo.',
          references: ['1Cr 16.39', '1Cr 21.29'],
        },
        {
          label: 'A eira de Ornã',
          text: 'O lugar escolhido para o templo.',
          references: ['1Cr 21.18–22.1'],
        },
      ],
    },
    structure: {
      summary: 'Genealogias · Davi · a arca · o templo preparado',
      facts: [
        { label: '1–9', text: 'As genealogias.' },
        { label: '10–12', text: 'De Saul a Davi.' },
        { label: '13–16', text: 'A arca levada a Jerusalém.' },
        { label: '17–29', text: 'A aliança e os preparativos do templo.' },
      ],
    },
    keyWords: {
      summary: 'Yachas, bachar, olam',
      facts: [
        {
          label: 'יַחַשׂ · yachas',
          text: '“Registro genealógico”.',
          references: ['1Cr 5.1', '1Cr 9.1'],
        },
        { label: 'בָּחַר · bachar', text: '“Escolher”.', references: ['1Cr 28.4–6'] },
        { label: 'עוֹלָם · olam', text: '“Para sempre”.', references: ['1Cr 17.12', '1Cr 17.14'] },
      ],
    },
    themes: {
      summary: 'A linhagem de Davi, o culto e a oração',
      facts: [
        {
          label: 'Aliança davídica',
          text: 'O trono do Filho de Davi estabelecido para sempre.',
          references: ['1Cr 17.11–14'],
        },
        {
          label: 'Culto',
          text: 'A música e o serviço dos levitas.',
          references: ['1Cr 15–16', '1Cr 25'],
        },
        {
          label: 'Preparar a obra',
          text: 'Davi prepara tudo para o templo.',
          references: ['1Cr 22', '1Cr 29'],
        },
        { label: 'Oração', text: 'A oração de Jabez.', references: ['1Cr 4.10'] },
        {
          label: 'Cristo no livro',
          text: 'O Filho de Davi, cujo trono é eterno.',
          references: ['1Cr 17.11–14', 'Lc 1.32–33'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: '“O Espírito veio sobre Amasai”, que declarou paz e apoio a Davi.',
          references: ['1Cr 12.18'],
        },
      ],
    },
    interpretation: {
      summary: 'Crônicas e Reis; o recenseamento de Davi',
      facts: [
        {
          label: 'Crônicas e Reis',
          text: 'Crônicas reconta a história com outro foco, o culto e a linhagem de Davi, para os que voltaram do exílio.',
        },
        {
          label: 'O recenseamento',
          text: 'Satanás incitou Davi, e Deus o permitiu como juízo: os dois textos se completam.',
          references: ['1Cr 21.1', '2Sm 24.1'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
