import { type BookStudy } from './BookStudy';

/**
 * Estudo de 1 Reis. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const PRIMEIRO_REIS_STUDY = {
  slug: '1-reis',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Melakhim, “Reis”',
      facts: [
        {
          label: 'Hebraico',
          text: 'מְלָכִים (Melakhim), “Reis”. Na Bíblia hebraica, 1 e 2 Reis eram um só livro.',
          certainty: 'certain',
        },
        {
          label: 'Grego',
          text: 'Βασιλειῶν Γ (Basileiōn G), “3 Reinos” (Septuaginta).',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Jeremias, segundo a tradição; concluído no exílio',
      facts: [
        {
          label: 'Autor',
          text: 'Não identificado no texto; a tradição judaica atribui 1 e 2 Reis a Jeremias. O autor cita registros oficiais, como o “livro da história de Salomão”.',
          certainty: 'traditional',
          references: ['1Rs 11.41'],
        },
        {
          label: 'Data',
          text: 'A forma final é do exílio babilônico, depois de c. 561 a.C.',
          certainty: 'probable',
          references: ['2Rs 25.27–30'],
        },
      ],
    },
    audience: {
      summary: 'Os exilados de Judá',
      facts: [
        {
          label: 'Para quem',
          text: 'O povo no exílio: por que o reino caiu e a esperança na promessa a Davi.',
        },
      ],
    },
    genre: {
      summary: 'Narrativa histórica que avalia cada rei',
      facts: [
        {
          label: 'Narrativa',
          text: 'História que avalia cada rei pela fidelidade ao Senhor.',
          references: ['1Rs 15.11', '1Rs 15.26'],
        },
        {
          label: 'Lugar na Bíblia hebraica',
          text: 'Faz parte dos Profetas Anteriores.',
          certainty: 'certain',
        },
      ],
    },
    context: {
      summary: 'De Salomão a Acazias, c. 970–850 a.C.',
      facts: [
        {
          label: 'Período',
          text: 'Do fim de Davi e do reinado de Salomão à divisão do reino (c. 930 a.C.) e aos reis de Israel e Judá até Acazias.',
          references: ['1Rs 12', '1Rs 22.51'],
        },
        {
          label: 'Ambiente',
          text: 'A idolatria de Baal, promovida por Acabe e Jezabel, e o ministério de Elias.',
          references: ['1Rs 16.31–33'],
        },
      ],
    },
    places: {
      summary: 'Jerusalém, Siquém, Samaria, Carmelo e Horebe',
      facts: [
        { label: 'Gibeom', text: 'Salomão pede sabedoria.', references: ['1Rs 3.4–5'] },
        { label: 'Jerusalém', text: 'O templo construído e dedicado.', references: ['1Rs 6–8'] },
        { label: 'Siquém', text: 'A divisão do reino.', references: ['1Rs 12.1'] },
        {
          label: 'Betel e Dã',
          text: 'Os bezerros de ouro de Jeroboão.',
          references: ['1Rs 12.29'],
        },
        { label: 'Samaria', text: 'A nova capital do reino do norte.', references: ['1Rs 16.24'] },
        {
          label: 'Monte Carmelo',
          text: 'Elias diante dos profetas de Baal.',
          references: ['1Rs 18.19–40'],
        },
        {
          label: 'Horebe',
          text: 'Elias ouve a voz mansa e delicada.',
          references: ['1Rs 19.8–12'],
        },
        { label: 'Jezreel', text: 'A vinha de Nabote.', references: ['1Rs 21'] },
      ],
    },
    structure: {
      summary: 'Salomão · o reino dividido · Elias e Acabe',
      facts: [
        { label: '1–11', text: 'O reinado de Salomão e o templo.' },
        { label: '12–16', text: 'O reino dividido.' },
        { label: '17–22', text: 'Elias e Acabe.' },
      ],
    },
    keyWords: {
      summary: 'Chokhmah, bayit, navi',
      facts: [
        { label: 'חָכְמָה · chokhmah', text: '“Sabedoria”.', references: ['1Rs 3.28', '1Rs 4.29'] },
        { label: 'בַּיִת · bayit', text: '“Casa”: o templo do Senhor.', references: ['1Rs 6.1'] },
        { label: 'נָבִיא · navi', text: '“Profeta”.', references: ['1Rs 18.22'] },
      ],
    },
    themes: {
      summary: 'Sabedoria, o templo, a divisão e o Deus que responde',
      facts: [
        {
          label: 'Sabedoria',
          text: 'A sabedoria vem de Deus a quem a pede.',
          references: ['1Rs 3.9–12'],
        },
        { label: 'O templo', text: 'A oração de dedicação de Salomão.', references: ['1Rs 8'] },
        {
          label: 'A divisão',
          text: 'Consequência da idolatria de Salomão.',
          references: ['1Rs 11.11'],
        },
        {
          label: 'O Deus que responde',
          text: '“O Deus que responder por fogo, esse é Deus.”',
          references: ['1Rs 18.24', '1Rs 18.38–39'],
        },
        {
          label: 'Cristo no livro',
          text: 'Alguém maior do que Salomão; Elias, que aponta para João Batista e para a vinda do Senhor.',
          references: ['Mt 12.42', 'Ml 4.5', 'Mt 11.14'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: '“O Espírito do Senhor te levará”: Obadias reconhece o Espírito agindo sobre Elias.',
          references: ['1Rs 18.12'],
        },
      ],
    },
    interpretation: {
      summary: 'Os milagres de Elias',
      facts: [
        {
          label: 'Os milagres de Elias',
          text: 'O SynoTheo adota a leitura histórica e literal dos milagres.',
          references: ['1Rs 17', '1Rs 18'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
