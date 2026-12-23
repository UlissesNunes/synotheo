import { type BookStudy } from './BookStudy';

/**
 * Estudo de Oseias. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const OSEIAS_STUDY = {
  slug: 'oseias',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Hoshea, “salvação”',
      facts: [
        {
          label: 'Hebraico',
          text: 'הוֹשֵׁעַ (Hoshea), “salvação”: a mesma raiz de Josué e Jesus.',
          certainty: 'certain',
        },
        { label: 'Grego', text: 'Ὡσηέ (Hōsēe) (Septuaginta).', certainty: 'certain' },
        {
          label: 'Os Doze',
          text: 'Na Bíblia hebraica, os 12 Profetas Menores formavam um só rolo, “os Doze”. “Menores” se refere ao tamanho, não à importância.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Oseias, filho de Beeri, c. 755–715 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Oseias, filho de Beeri.',
          certainty: 'certain',
          references: ['Os 1.1'],
        },
        {
          label: 'Data',
          text: 'De Jeroboão II até Ezequias, c. 755–715 a.C.',
          references: ['Os 1.1'],
        },
      ],
    },
    audience: {
      summary: 'Israel, o reino do norte',
      facts: [
        {
          label: 'Para quem',
          text: 'Israel, chamado também Efraim, pouco antes da queda de Samaria.',
          references: ['Os 5.3'],
        },
      ],
    },
    genre: {
      summary: 'Profecia com uma história de vida',
      facts: [
        { label: 'Profecia', text: 'Oráculos de juízo e de amor.' },
        {
          label: 'Ação simbólica',
          text: 'O casamento do profeta como sinal.',
          references: ['Os 1–3'],
        },
      ],
    },
    context: {
      summary: 'Os últimos anos do reino do norte',
      facts: [
        { label: 'Período', text: 'Da prosperidade de Jeroboão II ao caos antes de 722 a.C.' },
        {
          label: 'Ambiente',
          text: 'A idolatria de Baal e as alianças com a Assíria e o Egito.',
          references: ['Os 2.8', 'Os 7.11'],
        },
      ],
    },
    places: {
      summary: 'Samaria, Betel e Jezreel',
      facts: [
        { label: 'Samaria', text: 'A capital, o bezerro de Samaria.', references: ['Os 8.5–6'] },
        {
          label: 'Betel (“Bete-Áven”)',
          text: 'A “casa de Deus” virou “casa da iniquidade”.',
          references: ['Os 4.15', 'Os 10.5'],
        },
        {
          label: 'Jezreel',
          text: 'O nome do primeiro filho: juízo e semeadura.',
          references: ['Os 1.4', 'Os 2.22'],
        },
      ],
    },
    structure: {
      summary: 'O casamento de Oseias · Israel infiel e o amor de Deus',
      facts: [
        { label: '1–3', text: 'O casamento de Oseias e Gômer.' },
        { label: '4–14', text: 'A infidelidade de Israel e o amor de Deus.' },
      ],
    },
    keyWords: {
      summary: 'Chesed, da’at, zanah',
      facts: [
        {
          label: 'חֶסֶד · chesed',
          text: '“Misericórdia, amor leal”: “misericórdia quero, e não sacrifício”.',
          references: ['Os 6.6'],
        },
        { label: 'דַּעַת · da’at', text: '“Conhecimento” de Deus.', references: ['Os 4.6'] },
        {
          label: 'זָנָה · zanah',
          text: '“Prostituir-se”: figura da idolatria.',
          references: ['Os 1.2'],
        },
      ],
    },
    themes: {
      summary: 'O amor fiel de Deus por um povo infiel',
      facts: [
        {
          label: 'Amor fiel',
          text: 'Deus ama e busca o povo infiel.',
          references: ['Os 3.1', 'Os 11.8'],
        },
        {
          label: 'Conhecimento de Deus',
          text: '“O meu povo foi destruído, porque lhe faltou o conhecimento.”',
          references: ['Os 4.6'],
        },
        {
          label: 'Arrependimento',
          text: '“Vinde, e tornemos para o Senhor.”',
          references: ['Os 6.1–3', 'Os 14.1–2'],
        },
        {
          label: 'Cristo no livro',
          text: '“Do Egito chamei o meu filho”, cumprido em Jesus.',
          references: ['Os 11.1', 'Mt 2.15'],
        },
        {
          label: 'Ressurreição',
          text: '“Ó morte, onde estão as tuas pragas?”',
          references: ['Os 13.14', '1Co 15.55'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O livro não fala diretamente do Espírito Santo.',
        },
      ],
    },
    interpretation: {
      summary: 'O casamento de Oseias',
      facts: [
        {
          label: 'O casamento',
          text: 'Um casamento real, com Gômer, usado por Deus como sinal do seu amor por Israel.',
          references: ['Os 1.2–3', 'Os 3.1'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
