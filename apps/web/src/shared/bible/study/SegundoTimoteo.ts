import { type BookStudy } from './BookStudy';

/**
 * Estudo de 2 Timóteo. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const SEGUNDO_TIMOTEO_STUDY = {
  slug: '2-timoteo',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Pros Timotheon B, “Segunda a Timóteo”',
      facts: [
        {
          label: 'Grego',
          text: 'Πρὸς Τιμόθεον Β (Pros Timotheon B), “Segunda a Timóteo”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Paulo, na última prisão; c. 66–67 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Paulo, preso em Roma, perto da morte.',
          certainty: 'traditional',
          references: ['2Tm 1.8', '2Tm 4.6'],
        },
        { label: 'Data', text: 'c. 66–67 d.C.: a última carta de Paulo.', certainty: 'probable' },
      ],
    },
    audience: {
      summary: 'Timóteo',
      facts: [
        {
          label: 'Para quem',
          text: 'Timóteo, chamado a vir depressa antes do inverno.',
          references: ['2Tm 4.9', '2Tm 4.21'],
        },
      ],
    },
    genre: {
      summary: 'Carta de despedida',
      facts: [
        {
          label: 'Testamento',
          text: 'As últimas palavras de Paulo ao seu filho na fé.',
          references: ['2Tm 4.6–8'],
        },
      ],
    },
    context: {
      summary: 'Abandono e perseguição',
      facts: [
        {
          label: 'Ambiente',
          text: 'Muitos abandonaram Paulo; só Lucas estava com ele.',
          references: ['2Tm 1.15', '2Tm 4.10–11'],
        },
      ],
    },
    places: {
      summary: 'Roma, Éfeso e Trôade',
      facts: [
        { label: 'Roma', text: 'A prisão final.', references: ['2Tm 1.17'] },
        {
          label: 'Trôade',
          text: 'A capa e os pergaminhos deixados com Carpo.',
          references: ['2Tm 4.13'],
        },
      ],
    },
    structure: {
      summary: 'Coragem · perseverança · a Palavra · a despedida',
      facts: [
        { label: '1', text: 'Não te envergonhes do evangelho.' },
        { label: '2', text: 'Sofre como bom soldado.' },
        { label: '3', text: 'Os últimos dias e as Escrituras.' },
        { label: '4', text: 'Prega a Palavra; a despedida.' },
      ],
    },
    keyWords: {
      summary: 'Theopneustos, parathēkē, kēryssō',
      facts: [
        {
          label: 'θεόπνευστος · theopneustos',
          text: '“Inspirada por Deus”.',
          references: ['2Tm 3.16'],
        },
        { label: 'παραθήκη · parathēkē', text: '“O bom depósito”.', references: ['2Tm 1.14'] },
        { label: 'κηρύσσω · kēryssō', text: '“Pregar, proclamar”.', references: ['2Tm 4.2'] },
      ],
    },
    themes: {
      summary: 'Fidelidade até o fim e a autoridade das Escrituras',
      facts: [
        {
          label: 'Coragem',
          text: '“Deus não nos deu o espírito de temor, mas de fortaleza, e de amor, e de moderação.”',
          references: ['2Tm 1.7'],
        },
        {
          label: 'Discipulado',
          text: 'Transmitir a homens fiéis que ensinem a outros.',
          references: ['2Tm 2.2'],
        },
        {
          label: 'A Escritura',
          text: '“Toda Escritura é divinamente inspirada.”',
          references: ['2Tm 3.16–17'],
        },
        {
          label: 'Pregação',
          text: '“Prega a palavra, insta a tempo e fora de tempo.”',
          references: ['2Tm 4.2'],
        },
        {
          label: 'Perseverança',
          text: '“Combati o bom combate, acabei a carreira, guardei a fé.”',
          references: ['2Tm 4.7'],
        },
        {
          label: 'Cristo no livro',
          text: 'O justo Juiz, que dará a coroa da justiça.',
          references: ['2Tm 4.8'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'Guardar o bom depósito pelo Espírito Santo que habita em nós.',
          references: ['2Tm 1.14'],
        },
      ],
    },
    interpretation: {
      summary: 'A inspiração das Escrituras',
      facts: [
        {
          label: '2 Timóteo 3.16',
          text: 'Toda a Escritura é soprada por Deus: inspirada, inerrante e suficiente para a fé e a prática.',
          references: ['2Tm 3.16–17', '2Pe 1.20–21'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
