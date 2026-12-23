import { type BookStudy } from './BookStudy';

/**
 * Estudo de Tito. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const TITO_STUDY = {
  slug: 'tito',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Pros Titon, “A Tito”',
      facts: [
        {
          label: 'Grego',
          text: 'Πρὸς Τίτον (Pros Titon), “A Tito”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Paulo; c. 63–65 d.C.',
      facts: [
        { label: 'Autor', text: 'Paulo.', certainty: 'traditional', references: ['Tt 1.1'] },
        {
          label: 'Data',
          text: 'c. 63–65 d.C., entre as duas prisões.',
          certainty: 'probable',
          references: ['Tt 3.12'],
        },
      ],
    },
    audience: {
      summary: 'Tito, em Creta',
      facts: [
        {
          label: 'Para quem',
          text: 'Tito, deixado em Creta para pôr em ordem as igrejas e estabelecer presbíteros.',
          references: ['Tt 1.4–5'],
        },
      ],
    },
    genre: {
      summary: 'Carta pastoral',
      facts: [{ label: 'Carta', text: 'Liderança, sã doutrina e boas obras.' }],
    },
    context: {
      summary: 'As igrejas de Creta',
      facts: [
        {
          label: 'Ambiente',
          text: 'Falsos mestres e uma cultura conhecida pela mentira.',
          references: ['Tt 1.10–12'],
        },
      ],
    },
    places: {
      summary: 'Creta e Nicópolis',
      facts: [
        { label: 'Creta', text: 'A ilha onde Tito ficou.', references: ['Tt 1.5'] },
        { label: 'Nicópolis', text: 'Onde Paulo passaria o inverno.', references: ['Tt 3.12'] },
      ],
    },
    structure: {
      summary: 'Os presbíteros · a vida da igreja · as boas obras',
      facts: [
        { label: '1', text: 'Os presbíteros e os falsos mestres.' },
        { label: '2', text: 'A sã doutrina para cada grupo.' },
        { label: '3', text: 'As boas obras e a graça.' },
      ],
    },
    keyWords: {
      summary: 'Presbyteros, kala erga, charis',
      facts: [
        {
          label: 'πρεσβύτερος · presbyteros',
          text: '“Presbítero, ancião”.',
          references: ['Tt 1.5'],
        },
        {
          label: 'καλὰ ἔργα · kala erga',
          text: '“Boas obras”.',
          references: ['Tt 2.14', 'Tt 3.8'],
        },
        { label: 'χάρις · charis', text: '“Graça”.', references: ['Tt 2.11'] },
      ],
    },
    themes: {
      summary: 'A graça que ensina e as boas obras',
      facts: [
        {
          label: 'A graça',
          text: '“A graça de Deus se manifestou, trazendo salvação a todos os homens.”',
          references: ['Tt 2.11–12'],
        },
        {
          label: 'A bendita esperança',
          text: 'A manifestação da glória do nosso grande Deus e Salvador Jesus Cristo.',
          references: ['Tt 2.13'],
        },
        {
          label: 'Boas obras',
          text: 'Fruto da salvação, não causa dela.',
          references: ['Tt 3.5', 'Tt 3.8'],
        },
        {
          label: 'Cristo no livro',
          text: 'O nosso grande Deus e Salvador, que se deu por nós.',
          references: ['Tt 2.13–14'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'A lavagem da regeneração e a renovação do Espírito Santo, derramado abundantemente sobre nós.',
          references: ['Tt 3.5–6'],
        },
      ],
    },
    interpretation: {
      summary: 'A divindade de Cristo',
      facts: [
        {
          label: 'Tito 2.13',
          text: 'Jesus Cristo é chamado “nosso grande Deus e Salvador”.',
          references: ['Tt 2.13', 'Jo 20.28'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
