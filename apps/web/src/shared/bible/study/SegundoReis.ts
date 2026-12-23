import { type BookStudy } from './BookStudy';

/**
 * Estudo de 2 Reis. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const SEGUNDO_REIS_STUDY = {
  slug: '2-reis',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Melakhim (continuação de 1 Reis)',
      facts: [
        {
          label: 'Hebraico',
          text: 'מְלָכִים (Melakhim): a continuação de 1 Reis, que formava um só livro.',
          certainty: 'certain',
        },
        {
          label: 'Grego',
          text: 'Βασιλειῶν Δ (Basileiōn D), “4 Reinos” (Septuaginta).',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Jeremias, segundo a tradição; concluído no exílio',
      facts: [
        {
          label: 'Autor',
          text: 'Não identificado no texto; a tradição judaica atribui 1 e 2 Reis a Jeremias.',
          certainty: 'traditional',
        },
        {
          label: 'Data',
          text: 'Concluído no exílio, depois de c. 561 a.C.: o último fato narrado é a libertação do rei Joaquim.',
          certainty: 'probable',
          references: ['2Rs 25.27–30'],
        },
      ],
    },
    audience: {
      summary: 'Os exilados de Judá',
      facts: [
        {
          label: 'Para quem',
          text: 'O povo no exílio: por que Israel e Judá caíram, e a fidelidade de Deus à casa de Davi.',
        },
      ],
    },
    genre: {
      summary: 'Narrativa histórica que avalia cada rei',
      facts: [
        {
          label: 'Narrativa',
          text: 'História que avalia cada rei pela fidelidade ao Senhor.',
          references: ['2Rs 18.3', '2Rs 21.2'],
        },
        {
          label: 'Lugar na Bíblia hebraica',
          text: 'Faz parte dos Profetas Anteriores.',
          certainty: 'certain',
        },
      ],
    },
    context: {
      summary: 'Da queda de Samaria (722 a.C.) à de Jerusalém (586 a.C.)',
      facts: [
        {
          label: 'Período',
          text: 'De Acazias à queda de Jerusalém, c. 850–586 a.C.: Israel cai diante da Assíria, e Judá diante da Babilônia.',
          references: ['2Rs 17.6', '2Rs 25.8–10'],
        },
        {
          label: 'Ambiente',
          text: 'Os impérios assírio e babilônico; as reformas de Ezequias e Josias.',
          references: ['2Rs 18', '2Rs 22–23'],
        },
      ],
    },
    places: {
      summary: 'Jordão, Samaria, Damasco, Jerusalém, Nínive e Babilônia',
      facts: [
        {
          label: 'Jordão e Jericó',
          text: 'Elias é arrebatado; Eliseu recebe a porção dobrada.',
          references: ['2Rs 2'],
        },
        {
          label: 'Samaria',
          text: 'O cerco e a queda do reino do norte.',
          references: ['2Rs 6–7', '2Rs 17'],
        },
        { label: 'Damasco', text: 'Eliseu e o rei da Síria.', references: ['2Rs 8.7'] },
        {
          label: 'Jerusalém',
          text: 'O livramento de Ezequias e a destruição final.',
          references: ['2Rs 18–19', '2Rs 25'],
        },
        { label: 'Nínive', text: 'A capital da Assíria.', references: ['2Rs 19.36'] },
        { label: 'Babilônia', text: 'O exílio de Judá.', references: ['2Rs 24.15', '2Rs 25.7'] },
      ],
    },
    structure: {
      summary: 'Israel até a queda · Judá até o exílio',
      facts: [
        { label: '1–17', text: 'Israel e Judá até a queda de Samaria.' },
        { label: '18–25', text: 'Judá até o exílio na Babilônia.' },
      ],
    },
    keyWords: {
      summary: 'Shuv, galah, torah',
      facts: [
        {
          label: 'שׁוּב · shuv',
          text: '“Voltar, arrepender-se”.',
          references: ['2Rs 17.13', '2Rs 23.25'],
        },
        {
          label: 'גָּלָה · galah',
          text: '“Levar para o exílio”.',
          references: ['2Rs 17.6', '2Rs 25.21'],
        },
        {
          label: 'תּוֹרָה · torah',
          text: '“Lei”: o livro da lei reencontrado no templo.',
          references: ['2Rs 22.8'],
        },
      ],
    },
    themes: {
      summary: 'O juízo, a fidelidade de Deus, a reforma e a oração',
      facts: [
        { label: 'Juízo', text: 'A idolatria leva à queda.', references: ['2Rs 17.7–23'] },
        {
          label: 'Fidelidade de Deus',
          text: 'Deus guarda a promessa feita a Davi.',
          references: ['2Rs 8.19', '2Rs 25.27–30'],
        },
        {
          label: 'Reforma',
          text: 'A Palavra reencontrada traz arrependimento.',
          references: ['2Rs 22–23'],
        },
        {
          label: 'Oração',
          text: 'Deus ouve a oração de Ezequias.',
          references: ['2Rs 19.15–19', '2Rs 20.1–6'],
        },
        {
          label: 'Cristo no livro',
          text: 'Os milagres de Eliseu anunciam os de Jesus, como a multiplicação dos pães e a cura do leproso estrangeiro.',
          references: ['2Rs 4.42–44', '2Rs 5', 'Lc 4.27'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'Eliseu pede “porção dobrada” do espírito de Elias, e os profetas reconhecem: “O espírito de Elias repousa sobre Eliseu”.',
          references: ['2Rs 2.9–15'],
        },
      ],
    },
    interpretation: {
      summary: 'Os milagres de Eliseu e os rapazes de Betel',
      facts: [
        {
          label: 'Os milagres de Eliseu',
          text: 'O SynoTheo adota a leitura histórica e literal dos milagres.',
          references: ['2Rs 2.19–22', '2Rs 4', '2Rs 6.1–7'],
        },
        {
          label: 'Os “rapazes” de Betel',
          text: 'Não eram crianças pequenas, mas jovens que zombavam do profeta de Deus; o juízo foi contra o desprezo ao Senhor.',
          references: ['2Rs 2.23–24'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
