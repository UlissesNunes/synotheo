import { type BookStudy } from './BookStudy';

/**
 * Estudo de Cantares. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const CANTARES_STUDY = {
  slug: 'cantares',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Shir Hashirim, “o Cântico dos cânticos”',
      facts: [
        {
          label: 'Hebraico',
          text: 'שִׁיר הַשִּׁירִים (Shir Hashirim), “o Cântico dos cânticos”: o mais excelente cântico.',
          certainty: 'certain',
          references: ['Ct 1.1'],
        },
        {
          label: 'Grego',
          text: 'ᾎσμα ᾀσμάτων (Asma asmatōn) (Septuaginta).',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Salomão',
      facts: [
        {
          label: 'Autor',
          text: 'Salomão, que compôs 1.005 cânticos.',
          certainty: 'traditional',
          references: ['Ct 1.1', '1Rs 4.32'],
        },
        { label: 'Data', text: 'c. 965 a.C., no começo do seu reinado.', certainty: 'probable' },
      ],
    },
    audience: {
      summary: 'Israel; os casais',
      facts: [
        {
          label: 'Para quem',
          text: 'Israel; lido na Páscoa pelos judeus. Fala aos casais sobre o amor conjugal.',
        },
      ],
    },
    genre: {
      summary: 'Poesia de amor',
      facts: [
        {
          label: 'Poesia lírica',
          text: 'Cânticos de amor entre o amado e a amada, com o coro das filhas de Jerusalém.',
          references: ['Ct 2.7'],
        },
      ],
    },
    context: {
      summary: 'O reinado de Salomão',
      facts: [
        { label: 'Período', text: 'O reinado de Salomão, c. 970–930 a.C.' },
        { label: 'Ambiente', text: 'A natureza, as vinhas e a corte.' },
      ],
    },
    places: {
      summary: 'Jerusalém, Líbano, Sarom, En-Gedi',
      facts: [
        { label: 'Jerusalém', text: 'As filhas de Jerusalém.', references: ['Ct 1.5'] },
        { label: 'Líbano', text: 'Os cedros e a fragrância.', references: ['Ct 4.8', 'Ct 4.11'] },
        { label: 'Sarom', text: '“Eu sou a rosa de Sarom.”', references: ['Ct 2.1'] },
        { label: 'En-Gedi', text: 'As vinhas de En-Gedi.', references: ['Ct 1.14'] },
      ],
    },
    structure: {
      summary: 'O namoro · o casamento · o amor que amadurece',
      facts: [
        { label: '1–3.5', text: 'O namoro.' },
        { label: '3.6–5.1', text: 'O casamento.' },
        { label: '5.2–8.14', text: 'O amor que amadurece.' },
      ],
    },
    keyWords: {
      summary: 'Dod, ahavah, ra’yah',
      facts: [
        { label: 'דּוֹד · dod', text: '“Amado”.', references: ['Ct 2.16'] },
        {
          label: 'אַהֲבָה · ahavah',
          text: '“Amor”: “forte como a morte”.',
          references: ['Ct 8.6–7'],
        },
        { label: 'רַעְיָה · ra’yah', text: '“Querida, amiga”.', references: ['Ct 1.9'] },
      ],
    },
    themes: {
      summary: 'O amor conjugal e o amor de Cristo pela Igreja',
      facts: [
        {
          label: 'Amor conjugal',
          text: 'O amor entre marido e mulher, puro e dado por Deus.',
          references: ['Ct 2.16', 'Ct 8.6–7'],
        },
        {
          label: 'Pureza',
          text: '“Não desperteis o amor, até que ele o queira.”',
          references: ['Ct 2.7', 'Ct 3.5'],
        },
        {
          label: 'Cristo no livro',
          text: 'Figura de Cristo, o noivo, e da Igreja, a noiva.',
          references: ['Ef 5.25–32', 'Ap 19.7'],
        },
        { label: 'O Espírito Santo no livro', text: 'O livro não fala do Espírito Santo.' },
      ],
    },
    interpretation: {
      summary: 'Duas camadas: o casamento e Cristo',
      facts: [
        {
          label: 'Duas camadas',
          text: 'O SynoTheo lê Cantares no seu sentido primeiro, o amor conjugal, e como figura do amor de Cristo pela Igreja.',
          references: ['Ef 5.31–32'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
