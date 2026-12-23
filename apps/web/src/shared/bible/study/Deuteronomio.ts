import { type BookStudy } from './BookStudy';

/**
 * Estudo de Deuteronômio. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-20 (Regra 3).
 */
export const DEUTERONOMIO_STUDY = {
  slug: 'deuteronomio',
  status: 'approved',
  approvedOn: '2026-12-20',
  sections: {
    originalName: {
      summary: 'Devarim, “Palavras”',
      facts: [
        {
          label: 'Hebraico',
          text: 'דְּבָרִים (Devarim), “Palavras”, de “Estas são as palavras”.',
          certainty: 'certain',
          references: ['Dt 1.1'],
        },
        {
          label: 'Grego',
          text: 'Δευτερονόμιον (Deuteronómion), “segunda lei”, da tradução grega de 17.18.',
          certainty: 'certain',
          references: ['Dt 17.18'],
        },
      ],
    },
    authorship: {
      summary: 'Moisés, no 40º ano, em Moabe',
      facts: [
        {
          label: 'Autor',
          text: 'Moisés. O relato da sua morte (cap. 34) foi acrescentado depois, por Josué, segundo a tradição judaica.',
          certainty: 'traditional',
          references: ['Dt 31.9', 'Dt 31.24'],
        },
        {
          label: 'Data',
          text: 'c. 1406 a.C., no 40º ano, nas planícies de Moabe.',
          certainty: 'probable',
          references: ['Dt 1.3'],
        },
      ],
    },
    audience: {
      summary: 'A nova geração, antes de atravessar o Jordão',
      facts: [
        { label: 'Para quem', text: 'A nova geração de Israel, prestes a atravessar o Jordão.' },
      ],
    },
    genre: {
      summary: 'Três discursos de Moisés, em forma de aliança',
      facts: [
        {
          label: 'Discursos',
          text: 'Três discursos de Moisés.',
          references: ['Dt 1–4', 'Dt 5–26', 'Dt 27–30'],
        },
        {
          label: 'Aliança',
          text: 'Segue o formato dos tratados de aliança do Oriente antigo: histórico, leis, bênçãos e maldições.',
          certainty: 'probable',
        },
        {
          label: 'Poesia',
          text: 'O cântico e a bênção de Moisés.',
          references: ['Dt 32', 'Dt 33'],
        },
      ],
    },
    context: {
      summary: 'O fim dos 40 anos, diante de Canaã',
      facts: [
        {
          label: 'Período',
          text: 'O fim dos 40 anos no deserto. Moisés não entraria em Canaã.',
          references: ['Dt 3.23–27'],
        },
        {
          label: 'Ambiente',
          text: 'Canaã adorava Baal e Aserá; por isso as advertências contra a idolatria.',
          references: ['Dt 7.1–5', 'Dt 12.2–3'],
        },
      ],
    },
    places: {
      summary: 'Moabe, Horebe, Gerizim e Ebal, Nebo',
      facts: [
        {
          label: 'Planícies de Moabe',
          text: 'Além do Jordão, onde Moisés discursou.',
          references: ['Dt 1.1–5'],
        },
        {
          label: 'Horebe',
          text: 'Recordado como o lugar da aliança.',
          references: ['Dt 1.6', 'Dt 5.2'],
        },
        {
          label: 'Cades-Barneia',
          text: 'Recordada como o lugar da incredulidade.',
          references: ['Dt 1.19'],
        },
        {
          label: 'Gerizim e Ebal',
          text: 'Os montes da bênção e da maldição.',
          references: ['Dt 11.29', 'Dt 27.12–13'],
        },
        {
          label: 'Monte Nebo / Pisga',
          text: 'De onde Moisés viu a terra prometida.',
          references: ['Dt 34.1'],
        },
      ],
    },
    structure: {
      summary: '1–4 · 5–26 · 27–30 · 31–34',
      facts: [
        { label: '1–4', text: 'O caminho percorrido até ali.' },
        { label: '5–26', text: 'A lei: os Dez Mandamentos (5) e o Shemá (6.4–9).' },
        { label: '27–30', text: 'Bênçãos, maldições e renovação da aliança.' },
        { label: '31–34', text: 'As últimas palavras e a morte de Moisés.' },
      ],
    },
    keyWords: {
      summary: 'Shema, ahav, torah, zakhar',
      facts: [
        { label: 'שְׁמַע · shema', text: '“Ouve”.', references: ['Dt 6.4'] },
        { label: 'אָהַב · ahav', text: '“Amar”.', references: ['Dt 6.5', 'Dt 7.8'] },
        { label: 'תּוֹרָה · torah', text: '“Lei, instrução”.', references: ['Dt 1.5', 'Dt 31.9'] },
        { label: 'זָכַר · zakhar', text: '“Lembrar”.', references: ['Dt 8.2', 'Dt 8.18'] },
      ],
    },
    themes: {
      summary: 'Um só Deus, amor, obediência e lembrança',
      facts: [
        {
          label: 'Um só Deus',
          text: '“O Senhor, nosso Deus, é o único Senhor.”',
          references: ['Dt 6.4'],
        },
        {
          label: 'Amor a Deus',
          text: 'Amar a Deus de todo o coração.',
          references: ['Dt 6.5', 'Mt 22.37'],
        },
        { label: 'Obediência e bênção', text: 'A obediência traz bênção.', references: ['Dt 28'] },
        { label: 'Lembrança', text: 'Lembrar o que Deus fez.', references: ['Dt 8'] },
        { label: 'Escolha', text: '“Escolhe, pois, a vida.”', references: ['Dt 30.19'] },
        {
          label: 'Cristo no livro',
          text: 'O profeta semelhante a Moisés; Jesus vence a tentação citando Deuteronômio.',
          references: ['Dt 18.15', 'At 3.22', 'Mt 4.4', 'Mt 4.7', 'Mt 4.10'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'Josué, “cheio do espírito de sabedoria, porquanto Moisés havia posto sobre ele as suas mãos”.',
          references: ['Dt 34.9'],
        },
      ],
    },
    interpretation: {
      summary: 'O sentido de “segunda lei”',
      facts: [
        {
          label: '“Segunda lei”',
          text: 'Não é uma lei nova, mas a renovação da aliança para a nova geração.',
          references: ['Dt 29.1'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
