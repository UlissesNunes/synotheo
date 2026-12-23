import { type BookStudy } from './BookStudy';

/**
 * Estudo de Naum. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const NAUM_STUDY = {
  slug: 'naum',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Nachum, “consolo”',
      facts: [
        { label: 'Hebraico', text: 'נַחוּם (Nachum), “consolo”.', certainty: 'certain' },
        { label: 'Grego', text: 'Ναούμ (Naoum) (Septuaginta).', certainty: 'certain' },
        {
          label: 'Os Doze',
          text: 'Na Bíblia hebraica, os 12 Profetas Menores formavam um só rolo, “os Doze”. “Menores” se refere ao tamanho, não à importância.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Naum, o elcosita, entre 663 e 612 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Naum, de Elcós, lugar não identificado.',
          certainty: 'certain',
          references: ['Na 1.1'],
        },
        {
          label: 'Data',
          text: 'Depois da queda de Tebas (Nô-Amom, 663 a.C.) e antes da queda de Nínive (612 a.C.).',
          references: ['Na 3.8'],
        },
      ],
    },
    audience: {
      summary: 'Judá, oprimido pela Assíria',
      facts: [
        {
          label: 'Para quem',
          text: 'Judá, consolado com o fim do opressor.',
          references: ['Na 1.15'],
        },
      ],
    },
    genre: {
      summary: 'Profecia em poesia vívida',
      facts: [
        {
          label: 'Oráculo',
          text: 'Uma “sentença” contra Nínive, em poesia viva.',
          references: ['Na 1.1'],
        },
      ],
    },
    context: {
      summary: 'Cerca de 100 anos depois de Jonas',
      facts: [
        {
          label: 'Período',
          text: 'Cerca de um século depois do arrependimento de Nínive no tempo de Jonas, a cidade voltou à crueldade.',
        },
        { label: 'Cumprimento', text: 'Nínive caiu em 612 a.C.', certainty: 'certain' },
      ],
    },
    places: {
      summary: 'Nínive e Tebas',
      facts: [
        { label: 'Nínive', text: 'A “cidade ensanguentada”.', references: ['Na 3.1'] },
        {
          label: 'Tebas (Nô-Amom)',
          text: 'O exemplo de cidade forte que caiu.',
          references: ['Na 3.8–10'],
        },
      ],
    },
    structure: {
      summary: 'Quem é Deus · a queda · o porquê',
      facts: [
        { label: '1', text: 'O Deus zeloso e bom.' },
        { label: '2', text: 'A queda de Nínive.' },
        { label: '3', text: 'A razão do juízo.' },
      ],
    },
    keyWords: {
      summary: 'Massa, naqam',
      facts: [
        { label: 'מַשָּׂא · massa', text: '“Sentença, peso”.', references: ['Na 1.1'] },
        { label: 'נָקַם · naqam', text: '“Vingar”: a justiça de Deus.', references: ['Na 1.2'] },
      ],
    },
    themes: {
      summary: 'A justiça de Deus e a sua bondade',
      facts: [
        {
          label: 'Justiça',
          text: 'O Senhor não tem o culpado por inocente.',
          references: ['Na 1.3'],
        },
        {
          label: 'Bondade',
          text: '“O Senhor é bom, uma fortaleza no dia da angústia.”',
          references: ['Na 1.7'],
        },
        {
          label: 'Cristo no livro',
          text: '“Os pés do que traz boas novas”, aplicado à pregação do evangelho.',
          references: ['Na 1.15', 'Rm 10.15'],
        },
        { label: 'O Espírito Santo no livro', text: 'O livro não fala do Espírito Santo.' },
      ],
    },
    interpretation: {
      summary: 'Jonas e Naum',
      facts: [
        {
          label: 'Jonas e Naum',
          text: 'Juntos mostram a misericórdia de Deus para quem se arrepende e o juízo para quem volta ao pecado.',
          references: ['Jn 3.10', 'Na 1.3'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
