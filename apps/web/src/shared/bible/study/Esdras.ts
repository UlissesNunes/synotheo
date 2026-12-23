import { type BookStudy } from './BookStudy';

/**
 * Estudo de Esdras. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const ESDRAS_STUDY = {
  slug: 'esdras',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Ezra; com Neemias, um só livro',
      facts: [
        {
          label: 'Hebraico',
          text: 'עֶזְרָא (Ezra). Esdras e Neemias formavam um só livro.',
          certainty: 'certain',
        },
        {
          label: 'Grego',
          text: 'Ἔσδρας Β (Esdras B) (Septuaginta), que inclui Neemias.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Esdras, c. 450–440 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Esdras, segundo a tradição; há trechos em primeira pessoa.',
          certainty: 'traditional',
          references: ['Ed 7.27–9.15'],
        },
        { label: 'Data', text: 'c. 450–440 a.C.', certainty: 'probable' },
      ],
    },
    audience: {
      summary: 'A comunidade que voltou do exílio',
      facts: [
        {
          label: 'Para quem',
          text: 'A comunidade que voltou do exílio, reconstruindo o templo e a vida com Deus.',
        },
      ],
    },
    genre: {
      summary: 'Narrativa com documentos oficiais',
      facts: [
        { label: 'Narrativa', text: 'História com documentos oficiais e listas.' },
        {
          label: 'Aramaico',
          text: 'Partes escritas em aramaico, a língua oficial do império.',
          certainty: 'certain',
          references: ['Ed 4.8–6.18', 'Ed 7.12–26'],
        },
      ],
    },
    context: {
      summary: 'Dois retornos sob a Pérsia: 538 e 458 a.C.',
      facts: [
        {
          label: 'Período',
          text: 'O primeiro retorno com Zorobabel (538 a.C.), pelo decreto de Ciro, e o retorno de Esdras (458 a.C.).',
          references: ['Ed 1.1–4', 'Ed 7.7'],
        },
        {
          label: 'Ambiente',
          text: 'A oposição dos povos vizinhos à reconstrução.',
          references: ['Ed 4'],
        },
      ],
    },
    places: {
      summary: 'Babilônia, Jerusalém e o rio Aava',
      facts: [
        {
          label: 'Babilônia',
          text: 'De onde os exilados voltaram.',
          references: ['Ed 1.11', 'Ed 7.6'],
        },
        { label: 'Jerusalém', text: 'O templo reconstruído.', references: ['Ed 3–6'] },
        { label: 'Rio Aava', text: 'O jejum antes da viagem.', references: ['Ed 8.15', 'Ed 8.21'] },
      ],
    },
    structure: {
      summary: 'O templo reconstruído · a reforma de Esdras',
      facts: [
        { label: '1–6', text: 'O retorno com Zorobabel e a reconstrução do templo.' },
        { label: '7–10', text: 'O retorno de Esdras e a reforma.' },
      ],
    },
    keyWords: {
      summary: 'Alah, sofer, darash',
      facts: [
        { label: 'עָלָה · alah', text: '“Subir” a Jerusalém.', references: ['Ed 1.3', 'Ed 7.6'] },
        { label: 'סֹפֵר · sofer', text: '“Escriba”.', references: ['Ed 7.6'] },
        { label: 'דָּרַשׁ · darash', text: '“Buscar, estudar” a lei.', references: ['Ed 7.10'] },
      ],
    },
    themes: {
      summary: 'A soberania de Deus, a Palavra e a santidade',
      facts: [
        {
          label: 'Soberania',
          text: 'Deus move o coração dos reis.',
          references: ['Ed 1.1', 'Ed 7.27'],
        },
        {
          label: 'A Palavra',
          text: 'Esdras dispôs o coração para buscar a lei, cumpri-la e ensiná-la.',
          references: ['Ed 7.10'],
        },
        {
          label: 'Santidade',
          text: 'Arrependimento e separação do pecado.',
          references: ['Ed 9–10'],
        },
        {
          label: 'Profecia cumprida',
          text: 'O retorno cumpre a palavra de Jeremias.',
          references: ['Ed 1.1', 'Jr 29.10'],
        },
        {
          label: 'Cristo no livro',
          text: 'A restauração prepara a vinda do Messias ao segundo templo.',
          references: ['Ag 2.7–9'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O livro não o menciona diretamente; Deus “despertou o espírito” de Ciro e do povo.',
          references: ['Ed 1.1', 'Ed 1.5'],
        },
      ],
    },
    interpretation: {
      summary: 'Os casamentos mistos',
      facts: [
        {
          label: 'Os casamentos mistos',
          text: 'O problema era a idolatria que vinha com esses casamentos, não a origem das pessoas.',
          references: ['Ed 9.1–2', 'Dt 7.3–4'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
