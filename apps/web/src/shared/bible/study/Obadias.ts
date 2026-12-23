import { type BookStudy } from './BookStudy';

/**
 * Estudo de Obadias. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const OBADIAS_STUDY = {
  slug: 'obadias',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Ovadyah, “servo do Senhor”',
      facts: [
        {
          label: 'Hebraico',
          text: 'עֹבַדְיָה (Ovadyah), “servo do Senhor”.',
          certainty: 'certain',
        },
        { label: 'Grego', text: 'Ἀβδιού (Abdiou) (Septuaginta).', certainty: 'certain' },
        {
          label: 'Os Doze',
          text: 'Na Bíblia hebraica, os 12 Profetas Menores formavam um só rolo, “os Doze”. “Menores” se refere ao tamanho, não à importância.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Obadias; provavelmente depois de 586 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Obadias; nada mais se sabe dele.',
          certainty: 'certain',
          references: ['Ob 1'],
        },
        {
          label: 'Data',
          text: 'Provavelmente logo depois de 586 a.C., quando Edom se alegrou com a queda de Jerusalém.',
          certainty: 'debated',
          references: ['Ob 11–14', 'Sl 137.7'],
        },
      ],
    },
    audience: {
      summary: 'Judá; uma palavra contra Edom',
      facts: [{ label: 'Para quem', text: 'Judá, consolado com o juízo sobre Edom.' }],
    },
    genre: {
      summary: 'Profecia contra uma nação',
      facts: [
        {
          label: 'Oráculo',
          text: 'O livro mais curto do AT, com 21 versos.',
          certainty: 'certain',
        },
      ],
    },
    context: {
      summary: 'Edom contra Judá',
      facts: [
        {
          label: 'Ambiente',
          text: 'Edom, descendente de Esaú, irmão de Jacó, se alegrou e ajudou na queda de Jerusalém.',
          references: ['Ob 10–14', 'Gn 25.30'],
        },
        {
          label: 'A rivalidade',
          text: 'A rivalidade entre Esaú e Jacó, que vinha desde o ventre.',
          references: ['Gn 25.22–23'],
        },
      ],
    },
    places: {
      summary: 'Edom, Temã e o monte Sião',
      facts: [
        { label: 'Edom', text: 'Habitava “nas fendas das rochas”.', references: ['Ob 3'] },
        { label: 'O monte de Esaú', text: 'O orgulho de Edom.', references: ['Ob 8–9'] },
        { label: 'O monte Sião', text: 'O lugar do livramento.', references: ['Ob 17', 'Ob 21'] },
      ],
    },
    structure: {
      summary: 'O juízo de Edom · o Dia do Senhor',
      facts: [
        { label: '1–14', text: 'O orgulho e o pecado de Edom.' },
        { label: '15–21', text: 'O Dia do Senhor e o reino.' },
      ],
    },
    keyWords: {
      summary: 'Zadon, ach',
      facts: [
        { label: 'זָדוֹן · zadon', text: '“Soberba”.', references: ['Ob 3'] },
        { label: 'אָח · ach', text: '“Irmão”.', references: ['Ob 10', 'Ob 12'] },
      ],
    },
    themes: {
      summary: 'O orgulho cai; o reino é do Senhor',
      facts: [
        {
          label: 'Orgulho',
          text: '“A soberba do teu coração te enganou.”',
          references: ['Ob 3–4'],
        },
        {
          label: 'Colheita',
          text: '“Como tu fizeste, assim se fará contigo.”',
          references: ['Ob 15'],
        },
        {
          label: 'Cristo no livro',
          text: '“O reino será do Senhor.”',
          references: ['Ob 21', 'Ap 11.15'],
        },
        { label: 'O Espírito Santo no livro', text: 'O livro não fala do Espírito Santo.' },
      ],
    },
    interpretation: {
      summary: 'Edom e o povo de Deus',
      facts: [
        {
          label: 'Cumprimento',
          text: 'Os edomitas desapareceram como povo depois do séc. I d.C.',
          certainty: 'probable',
        },
      ],
    },
  },
} as const satisfies BookStudy;
