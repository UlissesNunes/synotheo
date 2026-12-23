import { type BookStudy } from './BookStudy';

/**
 * Estudo de 1 Pedro. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const PRIMEIRO_PEDRO_STUDY = {
  slug: '1-pedro',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Petrou A, “Primeira de Pedro”',
      facts: [
        {
          label: 'Grego',
          text: 'Πέτρου Α (Petrou A), “Primeira de Pedro”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
        {
          label: 'O nome',
          text: 'Pedro (Petros) significa “pedra”: o nome que Jesus deu a Simão, em aramaico Cefas.',
          certainty: 'certain',
          references: ['Jo 1.42'],
        },
      ],
    },
    authorship: {
      summary: 'Pedro, por meio de Silvano; c. 62–64 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'O apóstolo Pedro, com a ajuda de Silvano.',
          certainty: 'traditional',
          references: ['1Pe 1.1', '1Pe 5.12'],
        },
        {
          label: 'Data',
          text: 'c. 62–64 d.C., pouco antes da perseguição de Nero.',
          certainty: 'probable',
        },
      ],
    },
    audience: {
      summary: 'Os eleitos dispersos na Ásia Menor',
      facts: [
        {
          label: 'Para quem',
          text: 'Cristãos do Ponto, Galácia, Capadócia, Ásia e Bitínia, que sofriam por causa da fé.',
          references: ['1Pe 1.1', '1Pe 4.12'],
        },
      ],
    },
    genre: {
      summary: 'Carta de esperança no sofrimento',
      facts: [
        {
          label: 'Carta',
          text: 'Consolo e exortação para quem sofre injustamente.',
          references: ['1Pe 5.12'],
        },
      ],
    },
    context: {
      summary: 'Hostilidade contra os cristãos',
      facts: [
        {
          label: 'Ambiente',
          text: 'Calúnias e perseguição por viverem de forma diferente.',
          references: ['1Pe 2.12', '1Pe 4.4'],
        },
      ],
    },
    places: {
      summary: 'A Ásia Menor e “Babilônia”',
      facts: [
        {
          label: 'Ponto, Galácia, Capadócia, Ásia e Bitínia',
          text: 'As províncias dos destinatários.',
          references: ['1Pe 1.1'],
        },
        {
          label: '“Babilônia”',
          text: 'De onde Pedro escreve: provavelmente Roma.',
          certainty: 'probable',
          references: ['1Pe 5.13'],
        },
      ],
    },
    structure: {
      summary: 'A salvação · a vida santa · o sofrimento',
      facts: [
        { label: '1.1–2.10', text: 'A esperança viva e o povo de Deus.' },
        { label: '2.11–4.11', text: 'A vida santa no meio dos gentios.' },
        { label: '4.12–5.14', text: 'O sofrimento e a glória.' },
      ],
    },
    keyWords: {
      summary: 'Elpis, paschō, hagios',
      facts: [
        { label: 'ἐλπίς · elpis', text: '“Esperança”: a esperança viva.', references: ['1Pe 1.3'] },
        { label: 'πάσχω · paschō', text: '“Sofrer”.', references: ['1Pe 2.21', '1Pe 4.13'] },
        {
          label: 'ἅγιος · hagios',
          text: '“Santo”: “sede santos, porque eu sou santo”.',
          references: ['1Pe 1.15–16'],
        },
      ],
    },
    themes: {
      summary: 'Esperança viva, santidade e sofrimento',
      facts: [
        {
          label: 'Esperança viva',
          text: 'Pela ressurreição de Jesus, uma herança que não se corrompe.',
          references: ['1Pe 1.3–4'],
        },
        {
          label: 'Povo de Deus',
          text: '“Vós sois a geração eleita, o sacerdócio real, a nação santa.”',
          references: ['1Pe 2.9'],
        },
        {
          label: 'Sofrer como Cristo',
          text: 'Cristo sofreu por nós, deixando-nos o exemplo.',
          references: ['1Pe 2.21–24'],
        },
        {
          label: 'Humildade',
          text: '“Lançando sobre ele toda a vossa ansiedade.”',
          references: ['1Pe 5.6–7'],
        },
        {
          label: 'Cristo no livro',
          text: 'A pedra viva, o Cordeiro imaculado e o supremo Pastor.',
          references: ['1Pe 1.19', '1Pe 2.4', '1Pe 5.4'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'A santificação do Espírito; o Espírito de Cristo nos profetas; o Espírito da glória repousa sobre os que sofrem.',
          references: ['1Pe 1.2', '1Pe 1.11–12', '1Pe 4.14'],
        },
      ],
    },
    interpretation: {
      summary: 'Os espíritos em prisão',
      facts: [
        {
          label: '1 Pedro 3.19',
          text: 'Texto difícil, com várias leituras: Cristo anunciou a sua vitória a espíritos rebeldes, ou pregou por meio de Noé à geração do dilúvio.',
          certainty: 'debated',
          references: ['1Pe 3.18–20', '1Pe 4.6'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
