import { type BookStudy } from './BookStudy';

/**
 * Estudo de Gênesis. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-20 (Regra 3).
 */
export const GENESIS_STUDY = {
  slug: 'genesis',
  status: 'approved',
  approvedOn: '2026-12-20',
  sections: {
    originalName: {
      summary: 'Bereshit, “No princípio”',
      facts: [
        {
          label: 'Hebraico',
          text: 'בְּרֵאשִׁית (Bereshit), “No princípio”: a primeira palavra do livro.',
          certainty: 'certain',
          references: ['Gn 1.1'],
        },
        {
          label: 'Grego',
          text: 'Γένεσις (Génesis), “origem”: título dado pela Septuaginta, a tradução grega do Antigo Testamento.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Moisés, durante a peregrinação no deserto',
      facts: [
        {
          label: 'Autor',
          text: 'Moisés. O livro não traz o nome do autor; a autoria mosaica é a posição da tradição judaica e cristã, apoiada pelas referências de Jesus aos escritos de Moisés.',
          certainty: 'traditional',
          references: ['Lc 24.44', 'Jo 5.46–47'],
        },
        {
          label: 'Data',
          text: 'Entre c. 1446 e 1406 a.C., durante os 40 anos no deserto, tomando o Êxodo em c. 1446 a.C.',
          certainty: 'probable',
          references: ['1Rs 6.1'],
        },
        {
          label: 'Fontes',
          text: 'Moisés pode ter usado registros mais antigos, como as “gerações”, escrevendo sob a inspiração do Espírito Santo.',
          references: ['2Tm 3.16', '2Pe 1.21'],
        },
      ],
    },
    audience: {
      summary: 'Israel liberto do Egito, a caminho de Canaã',
      facts: [
        {
          label: 'Para quem',
          text: 'O povo que saía de 430 anos no Egito precisava conhecer sua origem, o Deus que o chamou e as promessas feitas aos patriarcas.',
          references: ['Êx 12.40'],
        },
      ],
    },
    genre: {
      summary: 'Narrativa histórica, organizada pelas “gerações”',
      facts: [
        {
          label: 'Narrativa',
          text: 'Narrativa histórica dividida em seções que começam com “estas são as gerações” (toledot).',
          references: [
            'Gn 2.4',
            'Gn 5.1',
            'Gn 6.9',
            'Gn 10.1',
            'Gn 11.10',
            'Gn 11.27',
            'Gn 25.12',
            'Gn 25.19',
            'Gn 36.1',
            'Gn 36.9',
            'Gn 37.2',
          ],
        },
        {
          label: 'Outras formas',
          text: 'Inclui genealogias e trechos poéticos.',
          references: ['Gn 4.23–24', 'Gn 49'],
        },
      ],
    },
    context: {
      summary: 'Da criação à morte de José no Egito',
      facts: [
        {
          label: 'Período',
          text: 'Da criação até a morte de José. Os patriarcas viveram por volta do início do 2º milênio a.C.',
          references: ['Gn 50.26'],
        },
        {
          label: 'Ambiente',
          text: 'O Oriente Médio antigo (Mesopotâmia, Canaã e Egito), cercado de religiões politeístas. Gênesis afirma um só Deus, Criador de todas as coisas.',
        },
      ],
    },
    places: {
      summary: 'Éden, Ur, Harã, Canaã e Egito',
      facts: [
        {
          label: 'Éden',
          text: 'O jardim da criação, junto aos rios Tigre e Eufrates.',
          references: ['Gn 2.8–14'],
        },
        { label: 'Ararate', text: 'Os montes onde a arca repousou.', references: ['Gn 8.4'] },
        {
          label: 'Babel / Sinear',
          text: 'A torre e a confusão das línguas.',
          references: ['Gn 11.2–9'],
        },
        {
          label: 'Ur dos caldeus',
          text: 'A cidade de onde saiu a família de Abraão.',
          references: ['Gn 11.31'],
        },
        {
          label: 'Harã',
          text: 'Onde Abraão recebeu a ordem de partir.',
          references: ['Gn 11.31', 'Gn 12.4'],
        },
        {
          label: 'Siquém e Betel',
          text: 'Os primeiros altares de Abraão em Canaã; em Betel, o sonho de Jacó.',
          references: ['Gn 12.6–8', 'Gn 28.19'],
        },
        {
          label: 'Hebrom / Manre',
          text: 'Onde Abraão habitou e foi sepultado.',
          references: ['Gn 13.18', 'Gn 23.19'],
        },
        { label: 'Sodoma', text: 'A cidade destruída pelo juízo de Deus.', references: ['Gn 19'] },
        {
          label: 'Berseba',
          text: 'O poço da aliança de Abraão com Abimeleque.',
          references: ['Gn 21.31'],
        },
        { label: 'Moriá', text: 'O monte onde Abraão ofereceu Isaque.', references: ['Gn 22.2'] },
        {
          label: 'Egito e Gósen',
          text: 'O destino de José e de toda a família de Jacó.',
          references: ['Gn 12.10', 'Gn 47.27'],
        },
      ],
    },
    structure: {
      summary: '1–11 história primeva · 12–50 patriarcas',
      facts: [
        { label: '1–11', text: 'Criação, queda, dilúvio e Babel.' },
        { label: '11.27–25.11', text: 'Abraão.' },
        { label: '25.19–36.43', text: 'Isaque e Jacó.' },
        { label: '37–50', text: 'José.' },
      ],
    },
    keyWords: {
      summary: 'Bara, berit, toledot, ruach',
      facts: [
        {
          label: 'בָּרָא · bara',
          text: '“Criar”. Na Bíblia, tem sempre Deus como sujeito.',
          references: ['Gn 1.1', 'Gn 1.27'],
        },
        {
          label: 'בְּרִית · berit',
          text: '“Aliança”.',
          references: ['Gn 6.18', 'Gn 9.9', 'Gn 15.18', 'Gn 17.7'],
        },
        { label: 'תּוֹלְדוֹת · toledot', text: '“Gerações, história”.', references: ['Gn 2.4'] },
        { label: 'רוּחַ · ruach', text: '“Espírito, vento, sopro”.', references: ['Gn 1.2'] },
      ],
    },
    themes: {
      summary: 'O Deus Criador, a queda, a promessa e a aliança',
      facts: [
        {
          label: 'Criação',
          text: 'Um Deus soberano cria todas as coisas.',
          references: ['Gn 1–2'],
        },
        { label: 'Queda', text: 'A desobediência e a entrada do pecado.', references: ['Gn 3'] },
        {
          label: 'Protoevangelho',
          text: 'A primeira promessa de redenção.',
          references: ['Gn 3.15'],
        },
        {
          label: 'Aliança com Abraão',
          text: 'Terra, descendência e bênção a todas as nações.',
          references: ['Gn 12.1–3', 'Gl 3.8'],
        },
        {
          label: 'Justificação pela fé',
          text: 'Abraão creu, e isso lhe foi imputado como justiça.',
          references: ['Gn 15.6', 'Rm 4.3'],
        },
        { label: 'Providência', text: 'Deus transforma o mal em bem.', references: ['Gn 50.20'] },
        {
          label: 'Cristo no livro',
          text: 'A semente da mulher, o descendente de Abraão, o cetro de Judá e Melquisedeque como tipo.',
          references: ['Gn 3.15', 'Gn 22.18', 'Gl 3.16', 'Gn 49.10', 'Gn 14.18', 'Hb 7'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O Espírito de Deus atuando na criação; José reconhecido como homem “em quem há o Espírito de Deus”.',
          references: ['Gn 1.2', 'Gn 41.38'],
        },
      ],
    },
    interpretation: {
      summary: 'Os dias da criação e os “filhos de Deus” (6.2)',
      facts: [
        {
          label: 'Dias da criação',
          text: 'O SynoTheo adota a leitura de dias literais de 24 horas, indicada pela expressão “houve tarde e manhã” com número ordinal e pela referência de Êxodo 20.11. Outros estudiosos conservadores propõem leituras diferentes, como a de longos períodos.',
          certainty: 'debated',
          references: ['Gn 1.5', 'Gn 1.31', 'Êx 20.11'],
        },
        {
          label: 'Os “filhos de Deus”',
          text: 'O SynoTheo adota a leitura de que eram os descendentes de Sete, a linhagem que invocava o nome do Senhor, unindo-se às descendentes da linhagem de Caim. Outra leitura os entende como seres angelicais, com base em Judas 6 e 2 Pedro 2.4.',
          certainty: 'debated',
          references: ['Gn 6.2', 'Gn 4.26'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
