import { type BookStudy } from './BookStudy';

/**
 * Estudo de Neemias. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const NEEMIAS_STUDY = {
  slug: 'neemias',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Nechemyah, “o Senhor consola”',
      facts: [
        {
          label: 'Hebraico',
          text: 'נְחֶמְיָה (Nechemyah), “o Senhor consola”. Formava um só livro com Esdras.',
          certainty: 'certain',
        },
        {
          label: 'Grego',
          text: 'Parte de Ἔσδρας Β (Esdras B) na Septuaginta.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Neemias, c. 430 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Neemias: o livro começa “Palavras de Neemias” e é escrito em primeira pessoa.',
          certainty: 'traditional',
          references: ['Ne 1.1'],
        },
        { label: 'Data', text: 'c. 430 a.C.', certainty: 'probable' },
      ],
    },
    audience: {
      summary: 'A comunidade de Jerusalém',
      facts: [{ label: 'Para quem', text: 'A comunidade de Jerusalém depois do exílio.' }],
    },
    genre: {
      summary: 'Memórias em primeira pessoa',
      facts: [{ label: 'Memórias', text: 'O relato do próprio Neemias, com listas e orações.' }],
    },
    context: {
      summary: '445 a.C.: o muro reconstruído em 52 dias',
      facts: [
        {
          label: 'Período',
          text: 'Em 445 a.C., no 20º ano de Artaxerxes, Neemias volta e o muro é reconstruído em 52 dias.',
          references: ['Ne 2.1', 'Ne 6.15'],
        },
        {
          label: 'Ambiente',
          text: 'Neemias era copeiro do rei persa; enfrentou a oposição de Sambalate e Tobias.',
          references: ['Ne 1.11', 'Ne 4'],
        },
      ],
    },
    places: {
      summary: 'Susã e os muros de Jerusalém',
      facts: [
        { label: 'Susã', text: 'A capital persa, onde Neemias servia.', references: ['Ne 1.1'] },
        {
          label: 'Jerusalém',
          text: 'Os muros e as portas reconstruídos.',
          references: ['Ne 2–6', 'Ne 3'],
        },
      ],
    },
    structure: {
      summary: 'O muro · o avivamento · as reformas',
      facts: [
        { label: '1–7', text: 'A reconstrução do muro.' },
        { label: '8–10', text: 'O avivamento pela Palavra e a aliança.' },
        { label: '11–13', text: 'O povoamento e as reformas finais.' },
      ],
    },
    keyWords: {
      summary: 'Chomah, banah, chedvah',
      facts: [
        { label: 'חוֹמָה · chomah', text: '“Muro”.', references: ['Ne 2.17'] },
        { label: 'בָּנָה · banah', text: '“Edificar”.', references: ['Ne 2.18', 'Ne 2.20'] },
        {
          label: 'חֶדְוָה · chedvah',
          text: '“Alegria”: “a alegria do Senhor é a vossa força”.',
          references: ['Ne 8.10'],
        },
      ],
    },
    themes: {
      summary: 'Oração e ação, perseverança e a Palavra',
      facts: [
        {
          label: 'Oração e ação',
          text: 'Neemias ora e trabalha.',
          references: ['Ne 1.4–11', 'Ne 4.9'],
        },
        {
          label: 'Perseverança',
          text: 'Liderança firme diante da oposição.',
          references: ['Ne 4', 'Ne 6'],
        },
        {
          label: 'A Palavra',
          text: 'A leitura da lei traz arrependimento e alegria.',
          references: ['Ne 8.1–12'],
        },
        { label: 'Santidade', text: 'O sábado e a separação do pecado.', references: ['Ne 13'] },
        { label: 'Cristo no livro', text: 'O Restaurador que reconstrói o que estava em ruínas.' },
        {
          label: 'O Espírito Santo no livro',
          text: '“Deste o teu bom Espírito para os ensinar” e testificaste “pelo teu Espírito, por meio dos profetas”.',
          references: ['Ne 9.20', 'Ne 9.30'],
        },
      ],
    },
    interpretation: {
      summary: 'Neemias 8: um modelo de pregação',
      facts: [
        {
          label: 'Ler e explicar',
          text: 'Leram a lei “e explicavam o sentido”: um modelo de pregação expositiva.',
          references: ['Ne 8.8'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
