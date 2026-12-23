import { type BookStudy } from './BookStudy';

/**
 * Estudo de Jeremias. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const JEREMIAS_STUDY = {
  slug: 'jeremias',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Yirmeyahu, “o Senhor exalta”',
      facts: [
        {
          label: 'Hebraico',
          text: 'יִרְמְיָהוּ (Yirmeyahu), “o Senhor exalta” ou “o Senhor estabelece”.',
          certainty: 'probable',
        },
        {
          label: 'Grego',
          text: 'Ἰερεμίας (Ieremias) (Septuaginta), que tem uma ordem diferente nos capítulos.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Jeremias, com o escriba Baruque',
      facts: [
        {
          label: 'Autor',
          text: 'Jeremias, filho de Hilquias, sacerdote de Anatote. Ditou as profecias ao escriba Baruque.',
          certainty: 'certain',
          references: ['Jr 1.1', 'Jr 36.4', 'Jr 36.32'],
        },
        {
          label: 'Data',
          text: 'O ministério durou de 627 a.C. até depois de 586 a.C.',
          references: ['Jr 1.2–3'],
        },
      ],
    },
    audience: {
      summary: 'Judá antes e depois da queda',
      facts: [
        {
          label: 'Para quem',
          text: 'Judá, chamado ao arrependimento antes da queda; e os exilados.',
          references: ['Jr 29.1'],
        },
      ],
    },
    genre: {
      summary: 'Profecia, narrativa e lamento',
      facts: [
        { label: 'Profecia', text: 'Oráculos em poesia e prosa.' },
        { label: 'Biografia', text: 'A história da vida do profeta.', references: ['Jr 36–45'] },
        {
          label: 'As “confissões”',
          text: 'Orações e lamentos pessoais.',
          references: ['Jr 20.7–18'],
        },
      ],
    },
    context: {
      summary: 'Os últimos reis de Judá e a queda de Jerusalém',
      facts: [
        { label: 'Reis', text: 'De Josias a Zedequias.', references: ['Jr 1.2–3'] },
        {
          label: 'Ambiente',
          text: 'A Babilônia toma o lugar da Assíria; Jerusalém é destruída em 586 a.C.',
          references: ['Jr 39', 'Jr 52'],
        },
      ],
    },
    places: {
      summary: 'Anatote, Jerusalém, o vale de Hinom e o Egito',
      facts: [
        {
          label: 'Anatote',
          text: 'A cidade natal; o campo comprado como sinal de esperança.',
          references: ['Jr 1.1', 'Jr 32.6–15'],
        },
        { label: 'A casa do oleiro', text: 'A parábola do barro.', references: ['Jr 18.1–6'] },
        {
          label: 'O vale de Hinom',
          text: 'O lugar dos sacrifícios a ídolos.',
          references: ['Jr 7.31', 'Jr 19'],
        },
        {
          label: 'Egito',
          text: 'Jeremias é levado para lá contra a vontade.',
          references: ['Jr 43.6–7'],
        },
      ],
    },
    structure: {
      summary: 'Chamado · profecias a Judá · consolo · a queda · as nações',
      facts: [
        { label: '1', text: 'O chamado.' },
        { label: '2–29', text: 'Profecias a Judá.' },
        { label: '30–33', text: 'O livro da consolação e a nova aliança.' },
        { label: '34–45', text: 'A queda de Jerusalém e o que veio depois.' },
        { label: '46–52', text: 'As nações e o apêndice histórico.' },
      ],
    },
    keyWords: {
      summary: 'Shuv, berit chadashah',
      facts: [
        {
          label: 'שׁוּב · shuv',
          text: '“Voltar, converter-se”: a palavra-chave do livro.',
          references: ['Jr 3.12–14'],
        },
        {
          label: 'בְּרִית חֲדָשָׁה · berit chadashah',
          text: '“Nova aliança”.',
          references: ['Jr 31.31'],
        },
      ],
    },
    themes: {
      summary: 'O chamado, a nova aliança e a fidelidade do profeta',
      facts: [
        {
          label: 'O chamado',
          text: '“Antes que te formasses no ventre, eu te conheci.”',
          references: ['Jr 1.5'],
        },
        {
          label: 'Arrependimento',
          text: 'Deus chama o povo a voltar.',
          references: ['Jr 3.12–14'],
        },
        {
          label: 'Esperança',
          text: '“Pensamentos de paz, e não de mal, para vos dar o fim que esperais.”',
          references: ['Jr 29.11'],
        },
        { label: 'Fidelidade', text: 'A Palavra como fogo nos ossos.', references: ['Jr 20.9'] },
        {
          label: 'Cristo no livro',
          text: 'O Renovo justo de Davi, “o Senhor Justiça Nossa”, e a nova aliança selada no sangue de Cristo.',
          references: ['Jr 23.5–6', 'Jr 31.31–34', 'Lc 22.20', 'Hb 8.8–12'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'A nova aliança escreve a lei no coração, obra que o NT liga ao Espírito.',
          references: ['Jr 31.33', '2Co 3.3', 'Ez 36.27'],
        },
      ],
    },
    interpretation: {
      summary: 'Os 70 anos e a nova aliança',
      facts: [
        {
          label: 'Os 70 anos',
          text: 'O exílio duraria 70 anos, e Daniel entendeu a profecia pelos livros.',
          references: ['Jr 25.11–12', 'Jr 29.10', 'Dn 9.2'],
        },
        {
          label: 'A nova aliança',
          text: 'Cumprida em Cristo para a Igreja, e com cumprimento futuro para Israel.',
          references: ['Hb 8.8–13', 'Rm 11.26–27'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
