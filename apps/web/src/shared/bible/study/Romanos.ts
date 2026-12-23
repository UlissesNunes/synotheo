import { type BookStudy } from './BookStudy';

/**
 * Estudo de Romanos. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const ROMANOS_STUDY = {
  slug: 'romanos',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Pros Rhōmaious, “Aos Romanos”',
      facts: [
        {
          label: 'Grego',
          text: 'Πρὸς Ῥωμαίους (Pros Rhōmaious), “Aos Romanos”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Paulo, de Corinto; c. 57 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Paulo, escrevendo por meio de Tércio.',
          certainty: 'certain',
          references: ['Rm 1.1', 'Rm 16.22'],
        },
        {
          label: 'Data',
          text: 'c. 57 d.C., em Corinto, antes de levar a oferta a Jerusalém.',
          certainty: 'probable',
          references: ['Rm 15.25–26'],
        },
      ],
    },
    audience: {
      summary: 'A igreja de Roma, de judeus e gentios',
      facts: [
        {
          label: 'Para quem',
          text: 'Os cristãos de Roma, uma igreja que Paulo ainda não conhecia.',
          references: ['Rm 1.7', 'Rm 1.13'],
        },
      ],
    },
    genre: {
      summary: 'Carta doutrinária',
      facts: [
        {
          label: 'Carta',
          text: 'A exposição mais completa do evangelho no NT.',
          references: ['Rm 1.16–17'],
        },
      ],
    },
    context: {
      summary: 'Paulo planeja ir a Roma e à Espanha',
      facts: [
        {
          label: 'Ocasião',
          text: 'Paulo apresenta o evangelho à igreja que o apoiaria na missão à Espanha.',
          references: ['Rm 15.23–24'],
        },
        {
          label: 'Ambiente',
          text: 'Tensões entre cristãos judeus e gentios em Roma.',
          references: ['Rm 14.1'],
        },
      ],
    },
    places: {
      summary: 'Roma, Corinto, Jerusalém e Espanha',
      facts: [
        { label: 'Roma', text: 'A capital do império.', references: ['Rm 1.15'] },
        {
          label: 'Corinto e Cencreia',
          text: 'Onde Paulo escreve; Febe, serva da igreja de Cencreia.',
          references: ['Rm 16.1'],
        },
        { label: 'Jerusalém', text: 'O destino da oferta.', references: ['Rm 15.25'] },
        { label: 'Espanha', text: 'O plano missionário.', references: ['Rm 15.28'] },
      ],
    },
    structure: {
      summary: 'O pecado · a justificação · a vida no Espírito · Israel · a prática',
      facts: [
        { label: '1–3', text: 'Todos pecaram.' },
        { label: '3.21–5', text: 'A justificação pela fé.' },
        { label: '6–8', text: 'A santificação e a vida no Espírito.' },
        { label: '9–11', text: 'Israel no plano de Deus.' },
        { label: '12–16', text: 'A vida cristã na prática.' },
      ],
    },
    keyWords: {
      summary: 'Dikaioō, pistis, charis',
      facts: [
        {
          label: 'δικαιόω · dikaioō',
          text: '“Justificar”: declarar justo.',
          references: ['Rm 3.24', 'Rm 5.1'],
        },
        { label: 'πίστις · pistis', text: '“Fé”.', references: ['Rm 1.17'] },
        { label: 'χάρις · charis', text: '“Graça”.', references: ['Rm 3.24', 'Rm 5.20'] },
      ],
    },
    themes: {
      summary: 'A justificação pela fé e a vida no Espírito',
      facts: [
        {
          label: 'O pecado',
          text: '“Todos pecaram e destituídos estão da glória de Deus.”',
          references: ['Rm 3.23'],
        },
        {
          label: 'Justificação',
          text: '“Justificados pela fé, temos paz com Deus.”',
          references: ['Rm 5.1'],
        },
        {
          label: 'Nenhuma condenação',
          text: '“Nenhuma condenação há para os que estão em Cristo Jesus.”',
          references: ['Rm 8.1'],
        },
        {
          label: 'Vida transformada',
          text: '“Apresenteis o vosso corpo em sacrifício vivo.”',
          references: ['Rm 12.1–2'],
        },
        {
          label: 'Cristo no livro',
          text: 'O último Adão, cuja obediência traz justiça e vida.',
          references: ['Rm 5.12–21'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O Espírito dá vida, testifica que somos filhos, ajuda na fraqueza e intercede por nós.',
          references: ['Rm 8.2', 'Rm 8.11', 'Rm 8.16', 'Rm 8.26'],
        },
      ],
    },
    interpretation: {
      summary: 'Eleição, Romanos 7 e o futuro de Israel',
      facts: [
        {
          label: 'A eleição (Rm 9)',
          text: 'Leitura arminiana: Deus elege em Cristo, segundo a sua presciência; a graça é oferecida a todos e pode ser aceita ou rejeitada.',
          references: ['Rm 8.29', 'Rm 9–11', 'Rm 10.13'],
        },
        {
          label: 'Romanos 7',
          text: 'Paulo descreve a luta do crente entre a carne e o Espírito; Romanos 8 mostra a vitória pelo Espírito.',
          references: ['Rm 7.14–25', 'Rm 8.1–4'],
        },
        {
          label: 'Israel',
          text: 'Deus não rejeitou o seu povo; “todo o Israel será salvo”.',
          references: ['Rm 11.1', 'Rm 11.26'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
