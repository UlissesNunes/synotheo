import { type BookStudy } from './BookStudy';

/**
 * Estudo de 2 Crônicas. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const SEGUNDO_CRONICAS_STUDY = {
  slug: '2-cronicas',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Divrei Hayamim (continuação de 1 Crônicas)',
      facts: [
        {
          label: 'Hebraico',
          text: 'דִּבְרֵי הַיָּמִים (Divrei Hayamim): a continuação de 1 Crônicas, que formava um só livro.',
          certainty: 'certain',
        },
        {
          label: 'Grego',
          text: 'Παραλειπομένων Β (Paraleipomenōn B) (Septuaginta).',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Esdras, segundo a tradição; depois do exílio',
      facts: [
        {
          label: 'Autor',
          text: 'Não identificado no texto; a tradição judaica o atribui a Esdras.',
          certainty: 'traditional',
        },
        {
          label: 'Data',
          text: 'Depois do exílio, c. 450–400 a.C.; termina com o decreto de Ciro.',
          certainty: 'probable',
          references: ['2Cr 36.22–23'],
        },
      ],
    },
    audience: {
      summary: 'Os que voltaram do exílio',
      facts: [
        {
          label: 'Para quem',
          text: 'Os judeus que voltaram do exílio: o templo, o arrependimento e a esperança.',
        },
      ],
    },
    genre: {
      summary: 'Narrativa histórica do reino de Judá',
      facts: [
        { label: 'Narrativa', text: 'A história de Judá, com foco no templo e nas reformas.' },
      ],
    },
    context: {
      summary: 'De Salomão ao decreto de Ciro, c. 970–538 a.C.',
      facts: [
        {
          label: 'Período',
          text: 'De Salomão ao decreto de Ciro, c. 970–538 a.C. O reino do norte aparece pouco.',
          references: ['2Cr 36.22–23'],
        },
        { label: 'Ambiente da escrita', text: 'A comunidade restaurada sob a Pérsia.' },
      ],
    },
    places: {
      summary: 'Gibeom, Jerusalém, o monte Moriá, Babilônia e Pérsia',
      facts: [
        { label: 'Gibeom', text: 'Salomão pede sabedoria.', references: ['2Cr 1.3'] },
        { label: 'Monte Moriá', text: 'Onde o templo foi construído.', references: ['2Cr 3.1'] },
        { label: 'Babilônia', text: 'O exílio.', references: ['2Cr 36.20'] },
        { label: 'Pérsia', text: 'O decreto de Ciro e o retorno.', references: ['2Cr 36.22'] },
      ],
    },
    structure: {
      summary: 'Salomão e o templo · os reis de Judá',
      facts: [
        { label: '1–9', text: 'Salomão e o templo.' },
        {
          label: '10–36',
          text: 'Os reis de Judá, do reino dividido ao exílio e ao decreto de Ciro.',
        },
      ],
    },
    keyWords: {
      summary: 'Darash, kana’',
      facts: [
        {
          label: 'דָּרַשׁ · darash',
          text: '“Buscar” ao Senhor.',
          references: ['2Cr 15.2', '2Cr 15.12'],
        },
        { label: 'כָּנַע · kana’', text: '“Humilhar-se”.', references: ['2Cr 7.14', '2Cr 33.12'] },
      ],
    },
    themes: {
      summary: 'Humilhar-se, buscar a Deus e o avivamento',
      facts: [
        {
          label: 'Humilhar-se e buscar',
          text: '“Se o meu povo, que se chama pelo meu nome, se humilhar, e orar, e buscar a minha face...”',
          references: ['2Cr 7.14'],
        },
        {
          label: 'Avivamento',
          text: 'As reformas de Josafá, Ezequias e Josias.',
          references: ['2Cr 20', '2Cr 29–31', '2Cr 34–35'],
        },
        {
          label: 'A glória',
          text: 'A glória do Senhor enche o templo.',
          references: ['2Cr 5.13–14', '2Cr 7.1–3'],
        },
        {
          label: 'Cristo no livro',
          text: 'O templo como figura do corpo de Cristo.',
          references: ['Jo 2.19–21'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O Espírito de Deus vem sobre Azarias, Jaaziel e Zacarias, que profetizam.',
          references: ['2Cr 15.1', '2Cr 20.14', '2Cr 24.20'],
        },
      ],
    },
    interpretation: {
      summary: '2 Crônicas 7.14 hoje',
      facts: [
        {
          label: '2 Crônicas 7.14',
          text: 'A promessa foi feita a Israel; o princípio vale para o povo de Deus: humilhar-se, orar e abandonar o pecado.',
          references: ['2Cr 7.14'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
