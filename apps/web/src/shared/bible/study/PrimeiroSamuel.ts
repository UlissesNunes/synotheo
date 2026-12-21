import { type BookStudy } from './BookStudy';

/**
 * Estudo de 1 Samuel. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const PRIMEIRO_SAMUEL_STUDY = {
  slug: '1-samuel',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Shemuel; com 2 Samuel, um só livro',
      facts: [
        {
          label: 'Hebraico',
          text: 'שְׁמוּאֵל (Shemuel), o nome do profeta. Ana explica: “porque o pedi ao Senhor”. Na Bíblia hebraica, 1 e 2 Samuel eram um só livro.',
          certainty: 'certain',
          references: ['1Sm 1.20'],
        },
        {
          label: 'Grego',
          text: 'Βασιλειῶν Α (Basileiōn A), “1 Reinos” (Septuaginta).',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Samuel, Natã e Gade, segundo a tradição',
      facts: [
        {
          label: 'Autor',
          text: 'Não identificado no texto; a tradição liga o livro a Samuel, Natã e Gade.',
          certainty: 'traditional',
          references: ['1Cr 29.29'],
        },
        {
          label: 'Data',
          text: 'A forma final é posterior à divisão do reino (c. 930 a.C.), pela menção aos “reis de Judá”.',
          certainty: 'probable',
          references: ['1Sm 27.6'],
        },
      ],
    },
    audience: {
      summary: 'Israel: a origem do reino de Davi',
      facts: [{ label: 'Para quem', text: 'Israel: a origem e a legitimidade do reino de Davi.' }],
    },
    genre: {
      summary: 'Narrativa histórica com o cântico de Ana',
      facts: [
        { label: 'Narrativa', text: 'A história de Samuel, Saul e Davi.' },
        { label: 'Poesia', text: 'O cântico de Ana.', references: ['1Sm 2.1–10'] },
      ],
    },
    context: {
      summary: 'Dos juízes à monarquia, c. 1100–1010 a.C.',
      facts: [
        { label: 'Período', text: 'A passagem dos juízes à monarquia, c. 1100–1010 a.C.' },
        {
          label: 'Ambiente',
          text: 'Os filisteus dominavam o ferro, e a arca chegou a ser capturada.',
          references: ['1Sm 13.19–22', '1Sm 4'],
        },
      ],
    },
    places: {
      summary: 'Siló, Ramá, Gibeá, Elá, En-Gedi e Gilboa',
      facts: [
        { label: 'Siló', text: 'O tabernáculo e o chamado de Samuel.', references: ['1Sm 1–4'] },
        { label: 'Ebenézer e Afeque', text: 'A derrota e a perda da arca.', references: ['1Sm 4'] },
        { label: 'Mispa', text: 'O arrependimento e a vitória.', references: ['1Sm 7'] },
        { label: 'Ramá', text: 'A casa de Samuel.', references: ['1Sm 7.17'] },
        { label: 'Gibeá', text: 'A cidade de Saul.', references: ['1Sm 10.26'] },
        {
          label: 'Gilgal',
          text: 'A confirmação de Saul e a sua desobediência.',
          references: ['1Sm 11.15', '1Sm 13'],
        },
        { label: 'Vale de Elá', text: 'Davi e Golias.', references: ['1Sm 17'] },
        { label: 'En-Gedi', text: 'Davi poupa a vida de Saul.', references: ['1Sm 24'] },
        {
          label: 'Ziclague',
          text: 'O refúgio de Davi entre os filisteus.',
          references: ['1Sm 27.6'],
        },
        { label: 'Monte Gilboa', text: 'A morte de Saul.', references: ['1Sm 31'] },
      ],
    },
    structure: {
      summary: 'Samuel · Saul · Davi e Saul',
      facts: [
        { label: '1–7', text: 'Samuel.' },
        { label: '8–15', text: 'Saul.' },
        { label: '16–31', text: 'Davi e Saul.' },
      ],
    },
    keyWords: {
      summary: 'Mashiach, melekh, kavod',
      facts: [
        {
          label: 'מָשִׁיחַ · mashiach',
          text: '“Ungido”.',
          references: ['1Sm 2.10', '1Sm 16.6', '1Sm 24.6'],
        },
        { label: 'מֶלֶךְ · melekh', text: '“Rei”.', references: ['1Sm 8.5'] },
        {
          label: 'כָּבוֹד · kavod',
          text: '“Glória”: Icabode, “foi-se a glória”.',
          references: ['1Sm 4.21'],
        },
      ],
    },
    themes: {
      summary: 'Soberania, obediência e o coração',
      facts: [
        { label: 'Soberania', text: 'O Senhor exalta e abate.', references: ['1Sm 2.7'] },
        {
          label: 'Obediência',
          text: '“Obedecer é melhor do que sacrificar.”',
          references: ['1Sm 15.22'],
        },
        { label: 'O coração', text: '“O Senhor olha para o coração.”', references: ['1Sm 16.7'] },
        { label: 'Oração', text: 'A oração de Ana e a resposta de Deus.', references: ['1Sm 1'] },
        {
          label: 'Cristo no livro',
          text: '“O seu ungido”; Davi como tipo do Rei.',
          references: ['1Sm 2.10'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O Espírito vem sobre Saul, que profetiza, e depois se retira dele; “o Espírito do Senhor se apoderou de Davi” desde a unção.',
          references: ['1Sm 10.6', '1Sm 10.10', '1Sm 16.13', '1Sm 16.14'],
        },
      ],
    },
    interpretation: {
      summary: 'A médium de En-Dor',
      facts: [
        {
          label: 'A médium de En-Dor',
          text: 'Há duas leituras. Uma entende que Deus permitiu que Samuel aparecesse para anunciar o juízo sobre Saul; a própria médium se assusta. Outra entende que foi um espírito enganador que se passou pelo profeta. Em qualquer leitura, a consulta aos mortos é proibida por Deus.',
          certainty: 'debated',
          references: ['1Sm 28.7–19', '1Sm 28.12', 'Dt 18.10–12', '1Cr 10.13'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
