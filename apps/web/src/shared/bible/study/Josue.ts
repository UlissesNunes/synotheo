import { type BookStudy } from './BookStudy';

/**
 * Estudo de Josué. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const JOSUE_STUDY = {
  slug: 'josue',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Yehoshua, “o Senhor é salvação”',
      facts: [
        {
          label: 'Hebraico',
          text: 'יְהוֹשֻׁעַ (Yehoshua), “o Senhor é salvação”: o nome do personagem principal.',
          certainty: 'certain',
        },
        {
          label: 'Grego',
          text: 'Ἰησοῦς Ναυή (Iēsous Nauē), “Josué, filho de Num”: título dado pela Septuaginta.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Josué, pouco depois da conquista',
      facts: [
        {
          label: 'Autor',
          text: 'Josué, em grande parte: “Josué escreveu estas palavras no livro da lei de Deus”. A tradição judaica atribui o relato da sua morte a outros.',
          certainty: 'traditional',
          references: ['Js 24.26', 'Js 24.29–33'],
        },
        {
          label: 'Data',
          text: 'Pouco depois da conquista, c. 1400–1370 a.C., quando Raabe ainda vivia.',
          certainty: 'probable',
          references: ['Js 6.25'],
        },
      ],
    },
    audience: {
      summary: 'Israel já estabelecido na terra',
      facts: [
        {
          label: 'Para quem',
          text: 'Israel já na terra, para lembrar a fidelidade de Deus às promessas.',
        },
      ],
    },
    genre: {
      summary: 'Narrativa histórica e a divisão da terra',
      facts: [
        { label: 'Narrativa', text: 'A história da entrada e da conquista de Canaã.' },
        {
          label: 'Listas',
          text: 'As fronteiras e as cidades de cada tribo.',
          references: ['Js 13–21'],
        },
      ],
    },
    context: {
      summary: 'A entrada em Canaã, c. 1406 a.C.',
      facts: [
        { label: 'Período', text: 'A entrada em Canaã em c. 1406 a.C. e os anos da conquista.' },
        {
          label: 'Ambiente',
          text: 'Canaã era formada por cidades-estado com reis locais, que adoravam Baal; a iniquidade dos amorreus havia chegado ao limite.',
          references: ['Gn 15.16'],
        },
      ],
    },
    places: {
      summary: 'Jordão, Jericó, Ai, Gibeom, Siló e Siquém',
      facts: [
        { label: 'Jordão', text: 'A travessia em terra seca.', references: ['Js 3'] },
        { label: 'Gilgal', text: 'O primeiro acampamento em Canaã.', references: ['Js 4.19'] },
        { label: 'Jericó', text: 'Os muros que caíram.', references: ['Js 6'] },
        {
          label: 'Ai',
          text: 'A derrota pelo pecado de Acã e a vitória depois.',
          references: ['Js 7–8'],
        },
        {
          label: 'Ebal e Gerizim',
          text: 'A leitura da lei diante do povo.',
          references: ['Js 8.30–35'],
        },
        {
          label: 'Gibeom',
          text: 'A aliança com os gibeonitas e a batalha do dia prolongado.',
          references: ['Js 9–10'],
        },
        { label: 'Hazor', text: 'A principal cidade do norte.', references: ['Js 11.10'] },
        { label: 'Siló', text: 'Onde ficou o tabernáculo.', references: ['Js 18.1'] },
        { label: 'Siquém', text: 'A renovação da aliança.', references: ['Js 24.1'] },
      ],
    },
    structure: {
      summary: 'Entrada · conquista · divisão · despedida',
      facts: [
        { label: '1–5', text: 'A entrada na terra.' },
        { label: '6–12', text: 'A conquista.' },
        { label: '13–21', text: 'A divisão da terra entre as tribos.' },
        { label: '22–24', text: 'A despedida de Josué e a renovação da aliança.' },
      ],
    },
    keyWords: {
      summary: 'Chazaq, cherem, nachalah',
      facts: [
        { label: 'חָזַק · chazaq', text: '“Esforça-te, sê forte”.', references: ['Js 1.6–9'] },
        {
          label: 'חֵרֶם · cherem',
          text: 'O que é consagrado à destruição.',
          references: ['Js 6.17'],
        },
        { label: 'נַחֲלָה · nachalah', text: '“Herança”.', references: ['Js 11.23'] },
      ],
    },
    themes: {
      summary: 'As promessas cumpridas, coragem e fidelidade',
      facts: [
        {
          label: 'Promessas cumpridas',
          text: '“Nenhuma palavra falhou de todas as boas coisas que o Senhor falara.”',
          references: ['Js 21.43–45'],
        },
        {
          label: 'Coragem e Palavra',
          text: 'Meditar na lei e ser forte e corajoso.',
          references: ['Js 1.8–9'],
        },
        { label: 'Santidade', text: 'O pecado de um afeta o povo todo.', references: ['Js 7'] },
        {
          label: 'Escolha',
          text: '“Eu e a minha casa serviremos ao Senhor.”',
          references: ['Js 24.15'],
        },
        {
          label: 'Cristo no livro',
          text: 'Josué (Yehoshua, o mesmo nome de Jesus) como tipo; o Príncipe do exército do Senhor, Cristo antes da encarnação; Raabe, na genealogia de Cristo.',
          references: ['Hb 4.8', 'Js 5.13–15', 'Mt 1.5'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O livro não o menciona diretamente; Josué é apresentado em Números como “homem em quem há o Espírito”.',
          references: ['Nm 27.18'],
        },
      ],
    },
    interpretation: {
      summary: 'Os cananeus, o Príncipe do exército e o sol parado',
      facts: [
        {
          label: 'A destruição dos cananeus',
          text: 'Juízo de Deus sobre uma iniquidade que chegou ao limite.',
          references: ['Gn 15.16', 'Dt 9.5'],
        },
        {
          label: 'O Príncipe do exército',
          text: 'O SynoTheo adota a leitura de que é Cristo antes da encarnação (uma teofania): Josué o adora, e ele aceita a adoração.',
          references: ['Js 5.13–15'],
        },
        {
          label: 'O sol parado',
          text: 'O SynoTheo adota a leitura de um milagre literal: Deus prolongou o dia de forma sobrenatural.',
          references: ['Js 10.12–14'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
