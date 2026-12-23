import { type BookStudy } from './BookStudy';

/**
 * Estudo de Filipenses. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const FILIPENSES_STUDY = {
  slug: 'filipenses',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Pros Philippēsious, “Aos Filipenses”',
      facts: [
        {
          label: 'Grego',
          text: 'Πρὸς Φιλιππησίους (Pros Philippēsious), “Aos Filipenses”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Paulo, preso; c. 61 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Paulo, com Timóteo.',
          certainty: 'certain',
          references: ['Fp 1.1'],
        },
        {
          label: 'Data',
          text: 'c. 61 d.C., na prisão, provavelmente em Roma.',
          certainty: 'probable',
          references: ['Fp 1.13', 'Fp 4.22'],
        },
      ],
    },
    audience: {
      summary: 'A igreja de Filipos',
      facts: [
        {
          label: 'Para quem',
          text: 'A primeira igreja da Europa, parceira fiel de Paulo.',
          references: ['Fp 1.5', 'Fp 4.15–16', 'At 16.12–40'],
        },
      ],
    },
    genre: {
      summary: 'Carta de amizade e gratidão',
      facts: [
        {
          label: 'Carta',
          text: 'Paulo agradece a oferta trazida por Epafrodito.',
          references: ['Fp 4.10–18'],
        },
      ],
    },
    context: {
      summary: 'Alegria na prisão',
      facts: [
        {
          label: 'Ambiente',
          text: 'Paulo preso, sem saber se viveria ou morreria.',
          references: ['Fp 1.20–24'],
        },
      ],
    },
    places: {
      summary: 'Filipos e Roma',
      facts: [
        {
          label: 'Filipos',
          text: 'Colônia romana; a igreja nasceu com Lídia e o carcereiro.',
          references: ['At 16.12–34'],
        },
        {
          label: 'A guarda pretoriana',
          text: 'O evangelho chegou a ela pela prisão de Paulo.',
          references: ['Fp 1.13'],
        },
      ],
    },
    structure: {
      summary: 'A situação de Paulo · a humildade de Cristo · o alvo · a alegria',
      facts: [
        { label: '1', text: 'Paulo na prisão: viver é Cristo.' },
        { label: '2', text: 'A humildade de Cristo.' },
        { label: '3', text: 'O alvo: conhecer a Cristo.' },
        { label: '4', text: 'Alegria, paz e contentamento.' },
      ],
    },
    keyWords: {
      summary: 'Chara, koinōnia, phroneō',
      facts: [
        { label: 'χαρά · chara', text: '“Alegria”.', references: ['Fp 4.4'] },
        { label: 'κοινωνία · koinōnia', text: '“Comunhão, parceria”.', references: ['Fp 1.5'] },
        { label: 'φρονέω · phroneō', text: '“Ter o mesmo sentimento”.', references: ['Fp 2.5'] },
      ],
    },
    themes: {
      summary: 'Alegria, humildade e contentamento em Cristo',
      facts: [
        {
          label: 'Viver é Cristo',
          text: '“Para mim o viver é Cristo, e o morrer é ganho.”',
          references: ['Fp 1.21'],
        },
        {
          label: 'Humildade',
          text: '“De sorte que haja em vós o mesmo sentimento que houve também em Cristo Jesus.”',
          references: ['Fp 2.3–5'],
        },
        { label: 'O alvo', text: '“Prossigo para o alvo.”', references: ['Fp 3.13–14'] },
        {
          label: 'Alegria e paz',
          text: '“Regozijai-vos sempre no Senhor”; a paz que excede todo o entendimento.',
          references: ['Fp 4.4–7'],
        },
        {
          label: 'Contentamento',
          text: '“Posso todas as coisas naquele que me fortalece.”',
          references: ['Fp 4.11–13'],
        },
        {
          label: 'Cristo no livro',
          text: 'Aquele que, sendo Deus, se esvaziou, se humilhou até a cruz e foi exaltado.',
          references: ['Fp 2.6–11'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O socorro do Espírito de Jesus Cristo; a comunhão do Espírito; servimos a Deus em espírito.',
          references: ['Fp 1.19', 'Fp 2.1', 'Fp 3.3'],
        },
      ],
    },
    interpretation: {
      summary: '“Esvaziou-se a si mesmo”',
      facts: [
        {
          label: 'Filipenses 2.7',
          text: 'Cristo não deixou de ser Deus; tomou a forma de servo e se tornou homem.',
          references: ['Fp 2.6–7', 'Jo 1.14'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
