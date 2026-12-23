import { type BookStudy } from './BookStudy';

/**
 * Estudo de Amós. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const AMOS_STUDY = {
  slug: 'amos',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Amos, “carregado” ou “carregador”',
      facts: [
        { label: 'Hebraico', text: 'עָמוֹס (Amos), da raiz “carregar”.', certainty: 'probable' },
        { label: 'Grego', text: 'Ἀμώς (Amōs) (Septuaginta).', certainty: 'certain' },
        {
          label: 'Os Doze',
          text: 'Na Bíblia hebraica, os 12 Profetas Menores formavam um só rolo, “os Doze”. “Menores” se refere ao tamanho, não à importância.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Amós, pastor de Tecoa, c. 760 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Amós, pastor e cultivador de sicômoros, de Tecoa, em Judá.',
          certainty: 'certain',
          references: ['Am 1.1', 'Am 7.14–15'],
        },
        {
          label: 'Data',
          text: '“Dois anos antes do terremoto”, c. 760 a.C., nos dias de Uzias e Jeroboão II.',
          references: ['Am 1.1'],
        },
      ],
    },
    audience: {
      summary: 'Israel, o reino do norte',
      facts: [
        {
          label: 'Para quem',
          text: 'Israel, o reino do norte, em tempo de riqueza e injustiça.',
          references: ['Am 7.15'],
        },
      ],
    },
    genre: {
      summary: 'Profecia: oráculos e visões',
      facts: [
        {
          label: 'Oráculos',
          text: '“Por três transgressões... e por quatro.”',
          references: ['Am 1.3'],
        },
        {
          label: 'Visões',
          text: 'Gafanhotos, fogo, o prumo e o cesto de frutos.',
          references: ['Am 7–9'],
        },
      ],
    },
    context: {
      summary: 'A prosperidade de Jeroboão II',
      facts: [
        { label: 'Período', text: 'O reinado de Jeroboão II, c. 793–753 a.C.' },
        {
          label: 'Ambiente',
          text: 'Riqueza, luxo, opressão dos pobres e culto sem justiça.',
          references: ['Am 4.1', 'Am 6.4–6'],
        },
      ],
    },
    places: {
      summary: 'Tecoa, Betel e Samaria',
      facts: [
        { label: 'Tecoa', text: 'A cidade natal do profeta.', references: ['Am 1.1'] },
        {
          label: 'Betel',
          text: 'O santuário do rei; Amós é expulso por Amazias.',
          references: ['Am 7.10–13'],
        },
        { label: 'Samaria', text: 'As “vacas de Basã”.', references: ['Am 4.1'] },
      ],
    },
    structure: {
      summary: 'As nações · Israel · as visões · a restauração',
      facts: [
        { label: '1–2', text: 'Oráculos contra as nações e contra Israel.' },
        { label: '3–6', text: 'As mensagens contra Israel.' },
        { label: '7–9.10', text: 'As cinco visões.' },
        { label: '9.11–15', text: 'A restauração do tabernáculo de Davi.' },
      ],
    },
    keyWords: {
      summary: 'Mishpat, tsedaqah',
      facts: [
        { label: 'מִשְׁפָּט · mishpat', text: '“Juízo, justiça”.', references: ['Am 5.24'] },
        { label: 'צְדָקָה · tsedaqah', text: '“Justiça”.', references: ['Am 5.24'] },
      ],
    },
    themes: {
      summary: 'A justiça, a falsa religião e a restauração',
      facts: [
        {
          label: 'Justiça',
          text: '“Corra o juízo como as águas, e a justiça como ribeiro impetuoso.”',
          references: ['Am 5.24'],
        },
        {
          label: 'Culto sem vida',
          text: 'Deus rejeita as festas sem justiça.',
          references: ['Am 5.21–23'],
        },
        { label: 'Buscar a Deus', text: '“Buscai-me, e vivei.”', references: ['Am 5.4'] },
        {
          label: 'A Palavra',
          text: 'A fome de ouvir as palavras do Senhor.',
          references: ['Am 8.11'],
        },
        {
          label: 'Cristo no livro',
          text: 'O tabernáculo de Davi levantado, aplicado à salvação dos gentios em Atos.',
          references: ['Am 9.11–12', 'At 15.15–17'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O livro não fala diretamente do Espírito Santo.',
        },
      ],
    },
    interpretation: {
      summary: 'O chamado de um leigo; a restauração',
      facts: [
        {
          label: 'O chamado',
          text: 'Amós não era profeta de profissão: Deus o tirou de trás do gado.',
          references: ['Am 7.14–15'],
        },
        {
          label: 'A restauração',
          text: 'A promessa final inclui a volta de Israel à terra.',
          references: ['Am 9.14–15'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
