import { type BookStudy } from './BookStudy';

/**
 * Estudo de Lamentações. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const LAMENTACOES_STUDY = {
  slug: 'lamentacoes',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Eikhah, “Como!”',
      facts: [
        {
          label: 'Hebraico',
          text: 'אֵיכָה (Eikhah), “Como!”, a primeira palavra; os rabinos também o chamam Qinot, “lamentos”.',
          certainty: 'certain',
          references: ['Lm 1.1'],
        },
        {
          label: 'Grego',
          text: 'Θρῆνοι (Thrēnoi), “lamentos” (Septuaginta).',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Jeremias, segundo a tradição; c. 586 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Não identificado no texto; a tradição judaica e a Septuaginta atribuem o livro a Jeremias.',
          certainty: 'traditional',
          references: ['2Cr 35.25'],
        },
        {
          label: 'Data',
          text: 'Logo depois da destruição de Jerusalém, em 586 a.C.',
          certainty: 'probable',
        },
      ],
    },
    audience: {
      summary: 'Os sobreviventes de Jerusalém',
      facts: [
        {
          label: 'Para quem',
          text: 'Os que viram a cidade destruída; lido pelos judeus no luto de 9 de Av.',
        },
      ],
    },
    genre: {
      summary: 'Cinco poemas de lamento',
      facts: [
        {
          label: 'Acróstico',
          text: 'Os capítulos 1, 2 e 4 têm 22 versos, um para cada letra do alfabeto hebraico; o 3 tem 66, três por letra.',
          certainty: 'certain',
        },
        { label: 'Lamento', text: 'A elegia fúnebre de uma cidade.' },
      ],
    },
    context: {
      summary: '586 a.C.: Jerusalém e o templo destruídos',
      facts: [
        {
          label: 'Período',
          text: '586 a.C.: os babilônios destroem Jerusalém e o templo.',
          references: ['2Rs 25.8–10'],
        },
        { label: 'Ambiente', text: 'Fome, morte e exílio.', references: ['Lm 2.11–12', 'Lm 4.10'] },
      ],
    },
    places: {
      summary: 'Jerusalém em ruínas',
      facts: [
        {
          label: 'Jerusalém',
          text: 'A cidade que era grande entre as nações ficou como viúva.',
          references: ['Lm 1.1'],
        },
        { label: 'Sião', text: 'O monte assolado.', references: ['Lm 5.18'] },
      ],
    },
    structure: {
      summary: 'Cinco poemas; o centro é a esperança',
      facts: [
        { label: '1–2', text: 'A cidade destruída.' },
        { label: '3', text: 'O centro: a esperança.', references: ['Lm 3.21–24'] },
        { label: '4–5', text: 'A lembrança e a oração.' },
      ],
    },
    keyWords: {
      summary: 'Eikhah, chesed, emunah',
      facts: [
        { label: 'אֵיכָה · eikhah', text: '“Como!”: o grito de lamento.', references: ['Lm 1.1'] },
        { label: 'חֶסֶד · chesed', text: '“Misericórdia”.', references: ['Lm 3.22'] },
        {
          label: 'אֱמוּנָה · emunah',
          text: '“Fidelidade”: “grande é a tua fidelidade”.',
          references: ['Lm 3.23'],
        },
      ],
    },
    themes: {
      summary: 'O peso do pecado e as misericórdias que se renovam',
      facts: [
        { label: 'Juízo', text: 'O pecado tem consequências reais.', references: ['Lm 1.8'] },
        {
          label: 'Misericórdia',
          text: '“As misericórdias do Senhor são a causa de não sermos consumidos.”',
          references: ['Lm 3.22–23'],
        },
        {
          label: 'Esperar no Senhor',
          text: '“Bom é aguardar a salvação do Senhor, e isso em silêncio.”',
          references: ['Lm 3.25–26'],
        },
        {
          label: 'Cristo no livro',
          text: '“Não vos comove isto, a todos vós que passais pelo caminho?”: aplicado ao sofrimento de Cristo pela devoção cristã.',
          references: ['Lm 1.12'],
        },
        { label: 'O Espírito Santo no livro', text: 'O livro não fala do Espírito Santo.' },
      ],
    },
    interpretation: {
      summary: 'Lamentar diante de Deus',
      facts: [
        {
          label: 'Lamentar com fé',
          text: 'O livro ensina a levar a dor a Deus sem perder a esperança.',
          references: ['Lm 3.21', 'Lm 5.21'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
