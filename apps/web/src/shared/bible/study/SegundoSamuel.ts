import { type BookStudy } from './BookStudy';

/**
 * Estudo de 2 Samuel. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const SEGUNDO_SAMUEL_STUDY = {
  slug: '2-samuel',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Shemuel (continuação de 1 Samuel)',
      facts: [
        {
          label: 'Hebraico',
          text: 'שְׁמוּאֵל (Shemuel): a continuação de 1 Samuel, que formava um só livro.',
          certainty: 'certain',
        },
        {
          label: 'Grego',
          text: 'Βασιλειῶν Β (Basileiōn B), “2 Reinos” (Septuaginta).',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Natã e Gade, segundo a tradição',
      facts: [
        {
          label: 'Autor',
          text: 'Não identificado no texto; a tradição liga o livro a Natã e Gade.',
          certainty: 'traditional',
          references: ['1Cr 29.29'],
        },
        {
          label: 'Data',
          text: 'A mesma de 1 Samuel: a forma final é posterior à divisão do reino (c. 930 a.C.).',
          certainty: 'probable',
        },
      ],
    },
    audience: {
      summary: 'Israel: o reino de Davi e a promessa',
      facts: [
        { label: 'Para quem', text: 'Israel: o reino de Davi e a promessa de Deus à sua casa.' },
      ],
    },
    genre: {
      summary: 'Narrativa histórica com poesia de Davi',
      facts: [
        { label: 'Narrativa', text: 'A história do reinado de Davi.' },
        {
          label: 'Poesia',
          text: 'O lamento por Saul e Jônatas, o cântico de Davi (o mesmo do Salmo 18) e as suas últimas palavras.',
          references: ['2Sm 1.19–27', '2Sm 22', '2Sm 23.1–7'],
        },
      ],
    },
    context: {
      summary: 'O reinado de Davi, c. 1010–970 a.C.',
      facts: [
        {
          label: 'Período',
          text: 'O reinado de Davi, c. 1010–970 a.C.: 7 anos e meio em Hebrom e 33 em Jerusalém.',
          references: ['2Sm 5.4–5'],
        },
        {
          label: 'Ambiente',
          text: 'Israel unificado se firma entre os povos vizinhos.',
          references: ['2Sm 8'],
        },
      ],
    },
    places: {
      summary: 'Hebrom, Jerusalém, Gibeom, Rabá e Maanaim',
      facts: [
        {
          label: 'Hebrom',
          text: 'Davi ungido rei sobre Judá e depois sobre Israel.',
          references: ['2Sm 2.1–4', '2Sm 5.1–5'],
        },
        {
          label: 'Jerusalém',
          text: 'A fortaleza de Sião, cidade de Davi.',
          references: ['2Sm 5.6–9'],
        },
        {
          label: 'Gibeom',
          text: 'O confronto entre os homens de Davi e os de Isbosete.',
          references: ['2Sm 2.12–17'],
        },
        {
          label: 'Rabá dos amonitas',
          text: 'O cerco no tempo do pecado com Bate-Seba.',
          references: ['2Sm 11–12'],
        },
        {
          label: 'Maanaim',
          text: 'O refúgio de Davi na revolta de Absalão.',
          references: ['2Sm 17.24'],
        },
      ],
    },
    structure: {
      summary: 'O reino firmado · o pecado · as consequências',
      facts: [
        { label: '1–5', text: 'Davi rei de Judá e depois de todo Israel.' },
        { label: '6–10', text: 'O reino firmado: a arca e a aliança.' },
        {
          label: '11–20',
          text: 'O pecado com Bate-Seba e as consequências, com a revolta de Absalão.',
        },
        { label: '21–24', text: 'Apêndices.' },
      ],
    },
    keyWords: {
      summary: 'Bayit, olam, chesed',
      facts: [
        {
          label: 'בַּיִת · bayit',
          text: '“Casa”: Davi quer construir uma casa para Deus, e Deus promete construir uma casa, uma dinastia, para Davi.',
          references: ['2Sm 7.11–16'],
        },
        { label: 'עוֹלָם · olam', text: '“Para sempre”.', references: ['2Sm 7.13', '2Sm 7.16'] },
        {
          label: 'חֶסֶד · chesed',
          text: '“Bondade leal”, a de Davi para com Mefibosete.',
          references: ['2Sm 9.1', '2Sm 9.7'],
        },
      ],
    },
    themes: {
      summary: 'A aliança davídica, o arrependimento e o perdão',
      facts: [
        {
          label: 'Aliança davídica',
          text: 'Deus promete a Davi um reino estabelecido para sempre.',
          references: ['2Sm 7.12–16'],
        },
        {
          label: 'Arrependimento e perdão',
          text: '“Pequei contra o Senhor.”',
          references: ['2Sm 12.13', 'Sl 51'],
        },
        {
          label: 'Consequências',
          text: 'O perdão não apaga as consequências do pecado.',
          references: ['2Sm 12.10–12'],
        },
        {
          label: 'Cristo no livro',
          text: 'O Filho de Davi, cujo reino não terá fim.',
          references: ['2Sm 7.12–16', 'Lc 1.32–33'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: '“O Espírito do Senhor fala por mim, e a sua palavra está na minha boca.”',
          references: ['2Sm 23.2'],
        },
      ],
    },
    interpretation: {
      summary: 'A morte de Uzá',
      facts: [
        {
          label: 'A morte de Uzá',
          text: 'A santidade de Deus e o modo que Ele ordenou para carregar a arca: nos ombros dos levitas, sem tocá-la.',
          references: ['2Sm 6.6–7', 'Nm 4.15', '1Cr 15.13'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
