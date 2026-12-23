import { type BookStudy } from './BookStudy';

/**
 * Estudo de 1 Tessalonicenses. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const PRIMEIRO_TESSALONICENSES_STUDY = {
  slug: '1-tessalonicenses',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Pros Thessalonikeis A, “Primeira aos Tessalonicenses”',
      facts: [
        {
          label: 'Grego',
          text: 'Πρὸς Θεσσαλονικεῖς Α (Pros Thessalonikeis A), “Primeira aos Tessalonicenses”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Paulo, de Corinto; c. 50–51 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Paulo, com Silvano e Timóteo.',
          certainty: 'certain',
          references: ['1Ts 1.1'],
        },
        {
          label: 'Data',
          text: 'c. 50–51 d.C., em Corinto: uma das primeiras cartas de Paulo.',
          certainty: 'probable',
          references: ['At 18.5', '1Ts 3.6'],
        },
      ],
    },
    audience: {
      summary: 'Uma igreja nova, perseguida',
      facts: [
        {
          label: 'Para quem',
          text: 'A igreja de Tessalônica, fundada poucas semanas antes de Paulo ser expulso.',
          references: ['At 17.1–10', '1Ts 2.14'],
        },
      ],
    },
    genre: {
      summary: 'Carta de encorajamento',
      facts: [
        { label: 'Carta', text: 'Ação de graças, ensino sobre a volta de Cristo e santificação.' },
      ],
    },
    context: {
      summary: 'Dúvidas sobre os que morreram',
      facts: [
        {
          label: 'Ocasião',
          text: 'Timóteo trouxe boas notícias e perguntas sobre os crentes que já tinham morrido.',
          references: ['1Ts 3.6', '1Ts 4.13'],
        },
      ],
    },
    places: {
      summary: 'Tessalônica, Filipos e Atenas',
      facts: [
        { label: 'Tessalônica', text: 'Capital da Macedônia.', references: ['1Ts 1.1'] },
        { label: 'Filipos', text: 'Onde Paulo havia sofrido.', references: ['1Ts 2.2'] },
        { label: 'Atenas', text: 'De onde Paulo enviou Timóteo.', references: ['1Ts 3.1–2'] },
      ],
    },
    structure: {
      summary: 'Gratidão · o ministério de Paulo · a santidade · a volta de Cristo',
      facts: [
        { label: '1–3', text: 'Gratidão e o ministério de Paulo.' },
        { label: '4.1–12', text: 'A santificação.' },
        { label: '4.13–5.11', text: 'A volta de Cristo.' },
        { label: '5.12–28', text: 'As exortações finais.' },
      ],
    },
    keyWords: {
      summary: 'Parousia, harpazō, hagiasmos',
      facts: [
        { label: 'παρουσία · parousia', text: '“Vinda”.', references: ['1Ts 4.15'] },
        { label: 'ἁρπάζω · harpazō', text: '“Arrebatar”.', references: ['1Ts 4.17'] },
        { label: 'ἁγιασμός · hagiasmos', text: '“Santificação”.', references: ['1Ts 4.3'] },
      ],
    },
    themes: {
      summary: 'A volta de Cristo e a santificação',
      facts: [
        {
          label: 'O arrebatamento',
          text: 'Os mortos em Cristo ressuscitarão, e os vivos serão arrebatados para encontrar o Senhor nos ares.',
          references: ['1Ts 4.16–17'],
        },
        {
          label: 'Vigilância',
          text: 'O Dia do Senhor vem como ladrão de noite.',
          references: ['1Ts 5.2–6'],
        },
        {
          label: 'Santificação',
          text: '“Esta é a vontade de Deus: a vossa santificação.”',
          references: ['1Ts 4.3'],
        },
        { label: 'Oração', text: '“Orai sem cessar.”', references: ['1Ts 5.17'] },
        {
          label: 'Cristo no livro',
          text: 'O Senhor que desce do céu para buscar a sua Igreja.',
          references: ['1Ts 4.16'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O evangelho veio em poder e no Espírito Santo; “não extingais o Espírito; não desprezeis as profecias”.',
          references: ['1Ts 1.5', '1Ts 5.19–20'],
        },
      ],
    },
    interpretation: {
      summary: 'O arrebatamento',
      facts: [
        {
          label: 'Antes da Tribulação',
          text: 'O SynoTheo segue a leitura pré-tribulacionista: a Igreja será arrebatada antes da Grande Tribulação, porque “Deus não nos destinou para a ira”.',
          references: ['1Ts 4.16–17', '1Ts 1.10', '1Ts 5.9'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
