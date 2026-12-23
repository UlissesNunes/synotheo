import { type BookStudy } from './BookStudy';

/**
 * Estudo de Apocalipse. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const APOCALIPSE_STUDY = {
  slug: 'apocalipse',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Apokalypsis Iōannou, “Revelação”',
      facts: [
        {
          label: 'Grego',
          text: 'Ἀποκάλυψις (Apokalypsis), “revelação, desvendamento”: “Revelação de Jesus Cristo”.',
          certainty: 'certain',
          references: ['Ap 1.1'],
        },
      ],
    },
    authorship: {
      summary: 'João, o apóstolo, em Patmos; c. 95 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'João, exilado na ilha de Patmos por causa da Palavra de Deus.',
          certainty: 'traditional',
          references: ['Ap 1.1', 'Ap 1.9'],
        },
        {
          label: 'Data',
          text: 'c. 95 d.C., no tempo do imperador Domiciano.',
          certainty: 'probable',
        },
      ],
    },
    audience: {
      summary: 'As sete igrejas da Ásia e a Igreja de todos os tempos',
      facts: [
        {
          label: 'Para quem',
          text: 'Sete igrejas reais da Ásia, e por meio delas toda a Igreja: “quem tem ouvidos, ouça o que o Espírito diz às igrejas”.',
          references: ['Ap 1.4', 'Ap 1.11', 'Ap 2.7'],
        },
      ],
    },
    genre: {
      summary: 'Profecia apocalíptica em forma de carta',
      facts: [
        {
          label: 'Profecia',
          text: '“Bem-aventurado aquele que lê... as palavras desta profecia.”',
          references: ['Ap 1.3', 'Ap 22.7'],
        },
        {
          label: 'Símbolos',
          text: 'Visões com símbolos, muitos explicados no próprio livro.',
          references: ['Ap 1.20', 'Ap 17.9–18'],
        },
      ],
    },
    context: {
      summary: 'A Igreja perseguida por Roma',
      facts: [
        {
          label: 'Ambiente',
          text: 'O culto ao imperador e a perseguição aos cristãos.',
          references: ['Ap 2.13', 'Ap 13.4'],
        },
      ],
    },
    places: {
      summary: 'Patmos, as sete igrejas, o trono, o Armagedom e a nova Jerusalém',
      facts: [
        { label: 'Patmos', text: 'Onde João recebe a revelação.', references: ['Ap 1.9'] },
        {
          label: 'As sete igrejas',
          text: 'Éfeso, Esmirna, Pérgamo, Tiatira, Sardes, Filadélfia e Laodiceia.',
          references: ['Ap 1.11'],
        },
        { label: 'O trono no céu', text: 'O culto a Deus e ao Cordeiro.', references: ['Ap 4–5'] },
        { label: 'Armagedom', text: 'O lugar da batalha final.', references: ['Ap 16.16'] },
        {
          label: 'A nova Jerusalém',
          text: 'A cidade santa, que desce do céu.',
          references: ['Ap 21.2', 'Ap 21.10–27'],
        },
      ],
    },
    structure: {
      summary: 'O que viste · o que é · o que há de ser',
      facts: [
        { label: '1', text: 'O que viste: Cristo glorificado.', references: ['Ap 1.19'] },
        { label: '2–3', text: 'O que é: as cartas às sete igrejas.' },
        {
          label: '4–19',
          text: 'O que há de acontecer: o trono, os selos, as trombetas, as taças e a volta de Cristo.',
        },
        { label: '20–22', text: 'O Milênio, o juízo final e os novos céus e nova terra.' },
      ],
    },
    keyWords: {
      summary: 'Apokalypsis, arnion, nikaō',
      facts: [
        { label: 'ἀποκάλυψις · apokalypsis', text: '“Revelação”.', references: ['Ap 1.1'] },
        { label: 'ἀρνίον · arnion', text: '“Cordeiro”.', references: ['Ap 5.6', 'Ap 5.12'] },
        {
          label: 'νικάω · nikaō',
          text: '“Vencer”: “ao que vencer”.',
          references: ['Ap 2.7', 'Ap 3.21'],
        },
      ],
    },
    themes: {
      summary: 'A vitória de Cristo, o juízo e a esperança',
      facts: [
        {
          label: 'O Cordeiro vencedor',
          text: 'Digno é o Cordeiro que foi morto.',
          references: ['Ap 5.9–12'],
        },
        {
          label: 'Fidelidade',
          text: '“Sê fiel até à morte, e dar-te-ei a coroa da vida.”',
          references: ['Ap 2.10'],
        },
        { label: 'Juízo', text: 'Deus julga o mal e a Babilônia cai.', references: ['Ap 18'] },
        {
          label: 'A volta de Cristo',
          text: 'O Rei dos reis vem em glória.',
          references: ['Ap 19.11–16'],
        },
        { label: 'A esperança', text: 'Deus enxugará toda lágrima.', references: ['Ap 21.4'] },
        {
          label: 'Cristo no livro',
          text: 'O Alfa e o Ômega, o Leão de Judá, o Cordeiro e o Rei dos reis.',
          references: ['Ap 1.8', 'Ap 5.5–6', 'Ap 19.16'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'João “arrebatado em espírito”; o Espírito fala às igrejas; “o Espírito e a esposa dizem: Vem”.',
          references: ['Ap 1.10', 'Ap 2.7', 'Ap 22.17'],
        },
      ],
    },
    interpretation: {
      summary: 'A leitura futurista e pré-milenista',
      facts: [
        {
          label: 'Futurista',
          text: 'Os capítulos 4–19 descrevem acontecimentos futuros: a Grande Tribulação e a volta de Cristo.',
          references: ['Ap 1.19', 'Ap 4.1'],
        },
        {
          label: 'O arrebatamento',
          text: 'A Igreja será arrebatada antes da Tribulação.',
          references: ['Ap 3.10', '1Ts 4.16–17'],
        },
        {
          label: 'O Milênio',
          text: 'Um reino literal de mil anos de Cristo na terra, depois da sua volta.',
          references: ['Ap 20.1–6'],
        },
        {
          label: 'As sete igrejas',
          text: 'Igrejas reais, com mensagem para a Igreja de todas as épocas. Outra leitura vê nelas sete eras da história da Igreja.',
          certainty: 'debated',
          references: ['Ap 2–3'],
        },
        {
          label: 'Outras escolas',
          text: 'A preterista vê tudo cumprido no séc. I; a historicista, ao longo da história; a idealista, como símbolos da luta entre o bem e o mal.',
          certainty: 'debated',
        },
      ],
    },
  },
} as const satisfies BookStudy;
