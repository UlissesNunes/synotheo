import { type BookStudy } from './BookStudy';

/**
 * Estudo de Ezequiel. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const EZEQUIEL_STUDY = {
  slug: 'ezequiel',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Yechezqel, “Deus fortalece”',
      facts: [
        {
          label: 'Hebraico',
          text: 'יְחֶזְקֵאל (Yechezqel), “Deus fortalece”.',
          certainty: 'certain',
        },
        { label: 'Grego', text: 'Ἰεζεκιήλ (Iezekiēl) (Septuaginta).', certainty: 'certain' },
      ],
    },
    authorship: {
      summary: 'Ezequiel, sacerdote no exílio; 593–571 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Ezequiel, filho de Buzi, sacerdote levado para a Babilônia; escreve em primeira pessoa.',
          certainty: 'certain',
          references: ['Ez 1.3'],
        },
        {
          label: 'Data',
          text: 'Profecias datadas de 593 a 571 a.C.',
          references: ['Ez 1.2', 'Ez 29.17'],
        },
      ],
    },
    audience: {
      summary: 'Os exilados na Babilônia',
      facts: [
        {
          label: 'Para quem',
          text: 'Os judeus no exílio, junto ao rio Quebar.',
          references: ['Ez 3.15'],
        },
      ],
    },
    genre: {
      summary: 'Profecia com visões, sinais e alegorias',
      facts: [
        {
          label: 'Visões',
          text: 'A glória de Deus, os ossos secos e o templo.',
          references: ['Ez 1', 'Ez 37', 'Ez 40–48'],
        },
        {
          label: 'Atos simbólicos',
          text: 'O profeta encena as mensagens.',
          references: ['Ez 4–5'],
        },
      ],
    },
    context: {
      summary: 'O exílio, antes e depois da queda de Jerusalém',
      facts: [
        {
          label: 'Período',
          text: 'Levado no exílio de 597 a.C. com o rei Joaquim; a queda de Jerusalém em 586 a.C. divide o livro.',
          references: ['Ez 1.2', 'Ez 33.21'],
        },
        { label: 'Ambiente', text: 'Exilados que esperavam uma volta rápida.' },
      ],
    },
    places: {
      summary: 'O rio Quebar, Jerusalém em visão, Tiro e o vale de ossos',
      facts: [
        {
          label: 'O rio Quebar',
          text: 'Onde Ezequiel vê a glória de Deus.',
          references: ['Ez 1.1'],
        },
        {
          label: 'Jerusalém',
          text: 'O templo visto em visão; a glória sai do templo.',
          references: ['Ez 8–11'],
        },
        { label: 'Tiro', text: 'O juízo sobre a cidade e o seu rei.', references: ['Ez 26–28'] },
        {
          label: 'O vale de ossos secos',
          text: 'A visão da restauração.',
          references: ['Ez 37.1–14'],
        },
      ],
    },
    structure: {
      summary: 'Chamado · juízo sobre Judá · as nações · restauração · o templo',
      facts: [
        { label: '1–3', text: 'O chamado e a visão da glória.' },
        { label: '4–24', text: 'O juízo sobre Judá.' },
        { label: '25–32', text: 'Oráculos contra as nações.' },
        { label: '33–39', text: 'A restauração.' },
        { label: '40–48', text: 'O novo templo.' },
      ],
    },
    keyWords: {
      summary: 'Kavod, ben-adam, ruach',
      facts: [
        { label: 'כָּבוֹד · kavod', text: '“Glória”.', references: ['Ez 1.28', 'Ez 43.2'] },
        {
          label: 'בֶּן־אָדָם · ben-adam',
          text: '“Filho do homem”: como Deus chama o profeta.',
          references: ['Ez 2.1'],
        },
        { label: 'רוּחַ · ruach', text: '“Espírito, vento, fôlego”.', references: ['Ez 37.9–14'] },
      ],
    },
    themes: {
      summary: 'A glória de Deus, a responsabilidade e o Espírito que dá vida',
      facts: [
        {
          label: 'A glória',
          text: 'A glória sai do templo e volta.',
          references: ['Ez 10.18', 'Ez 43.4–5'],
        },
        {
          label: 'O atalaia',
          text: 'O profeta como sentinela.',
          references: ['Ez 3.17', 'Ez 33.7'],
        },
        {
          label: 'Responsabilidade',
          text: '“A alma que pecar, essa morrerá.”',
          references: ['Ez 18.20'],
        },
        { label: 'Novo coração', text: '“Dar-vos-ei um coração novo.”', references: ['Ez 36.26'] },
        {
          label: 'Cristo no livro',
          text: 'O Bom Pastor, o renovo de Davi.',
          references: ['Ez 34.23–24', 'Jo 10.11'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O Espírito levanta o profeta; “porei dentro de vós o meu Espírito”; os ossos secos vivem pelo sopro do Espírito; o rio que sai do templo.',
          references: ['Ez 2.2', 'Ez 36.27', 'Ez 37.14', 'Ez 47.1–12'],
        },
      ],
    },
    interpretation: {
      summary: 'O rei de Tiro, Gogue e o templo',
      facts: [
        {
          label: '“Querubim ungido” (Ez 28)',
          text: 'A profecia contra o rei de Tiro retrata também a queda de Satanás, que estava no Éden e caiu pelo orgulho.',
          references: ['Ez 28.12–19', '1Tm 3.6'],
        },
        {
          label: 'Ossos secos',
          text: 'A restauração nacional de Israel.',
          references: ['Ez 37.11–14', 'Ez 37.21–22'],
        },
        {
          label: 'Gogue e Magogue',
          text: 'Um ataque futuro contra Israel.',
          references: ['Ez 38–39'],
        },
        {
          label: 'O templo de Ez 40–48',
          text: 'Duas leituras: um templo literal no milênio, ou uma figura da presença de Deus com o seu povo. O SynoTheo apresenta as duas.',
          certainty: 'debated',
          references: ['Ez 40–48'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
