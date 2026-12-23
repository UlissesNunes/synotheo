import { type BookStudy } from './BookStudy';

/**
 * Estudo de 2 Tessalonicenses. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const SEGUNDO_TESSALONICENSES_STUDY = {
  slug: '2-tessalonicenses',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Pros Thessalonikeis B, “Segunda aos Tessalonicenses”',
      facts: [
        {
          label: 'Grego',
          text: 'Πρὸς Θεσσαλονικεῖς Β (Pros Thessalonikeis B), “Segunda aos Tessalonicenses”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Paulo; c. 51 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Paulo, com Silvano e Timóteo, com a assinatura de próprio punho.',
          certainty: 'traditional',
          references: ['2Ts 1.1', '2Ts 3.17'],
        },
        {
          label: 'Data',
          text: 'c. 51 d.C., pouco depois da primeira carta.',
          certainty: 'probable',
        },
      ],
    },
    audience: {
      summary: 'A igreja de Tessalônica',
      facts: [
        {
          label: 'Para quem',
          text: 'Uma igreja perseguida e confusa sobre o Dia do Senhor.',
          references: ['2Ts 1.4', '2Ts 2.2'],
        },
      ],
    },
    genre: {
      summary: 'Carta de correção',
      facts: [
        {
          label: 'Carta',
          text: 'Corrige a ideia de que o Dia do Senhor já tinha chegado.',
          references: ['2Ts 2.2'],
        },
      ],
    },
    context: {
      summary: 'Medo e ociosidade',
      facts: [
        {
          label: 'Ambiente',
          text: 'Uma carta falsa em nome de Paulo, e irmãos que deixaram de trabalhar.',
          references: ['2Ts 2.2', '2Ts 3.11'],
        },
      ],
    },
    places: {
      summary: 'Tessalônica',
      facts: [
        {
          label: 'Tessalônica',
          text: 'A mesma igreja da primeira carta.',
          references: ['2Ts 1.1'],
        },
      ],
    },
    structure: {
      summary: 'Consolo · o homem do pecado · o trabalho',
      facts: [
        { label: '1', text: 'Consolo na perseguição e o juízo na volta de Cristo.' },
        { label: '2', text: 'O Dia do Senhor e o homem do pecado.' },
        { label: '3', text: 'Oração e trabalho.' },
      ],
    },
    keyWords: {
      summary: 'Apostasia, anomia, katechō',
      facts: [
        { label: 'ἀποστασία · apostasia', text: '“Apostasia”.', references: ['2Ts 2.3'] },
        {
          label: 'ἀνομία · anomia',
          text: '“Iniquidade”: o homem da iniquidade.',
          references: ['2Ts 2.3', '2Ts 2.7'],
        },
        { label: 'κατέχω · katechō', text: '“Deter”.', references: ['2Ts 2.6–7'] },
      ],
    },
    themes: {
      summary: 'O Dia do Senhor, a firmeza e o trabalho',
      facts: [
        {
          label: 'O juízo',
          text: 'O Senhor se manifestará com os anjos do seu poder.',
          references: ['2Ts 1.7–8'],
        },
        {
          label: 'O homem do pecado',
          text: 'O Anticristo virá antes do Dia do Senhor.',
          references: ['2Ts 2.3–4', '2Ts 2.8'],
        },
        {
          label: 'Firmeza',
          text: '“Estai firmes e retende as tradições que vos foram ensinadas.”',
          references: ['2Ts 2.15'],
        },
        {
          label: 'Trabalho',
          text: '“Se alguém não quiser trabalhar, não coma também.”',
          references: ['2Ts 3.10'],
        },
        {
          label: 'Cristo no livro',
          text: 'O Senhor que desfará o iníquo pelo sopro da sua boca.',
          references: ['2Ts 2.8'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'Escolhidos para a salvação, em santificação do Espírito.',
          references: ['2Ts 2.13'],
        },
      ],
    },
    interpretation: {
      summary: '“O que detém”',
      facts: [
        {
          label: '2 Tessalonicenses 2.6–7',
          text: 'O Espírito Santo, agindo pela Igreja, detém a iniquidade; com o arrebatamento da Igreja, ele é tirado do meio, e o iníquo se manifesta.',
          references: ['2Ts 2.6–7'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
