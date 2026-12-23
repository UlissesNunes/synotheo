import { type BookStudy } from './BookStudy';

/**
 * Estudo de Ester. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const ESTER_STUDY = {
  slug: 'ester',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Ester; em hebraico, Hadassa',
      facts: [
        {
          label: 'Hebraico',
          text: 'אֶסְתֵּר (Ester), nome persa; o seu nome hebraico era Hadassa, “murta”.',
          certainty: 'certain',
          references: ['Et 2.7'],
        },
        { label: 'Sentido', text: '“Ester” é ligado a “estrela”.', certainty: 'probable' },
        { label: 'Grego', text: 'Ἐσθήρ (Esthēr) (Septuaginta).', certainty: 'certain' },
      ],
    },
    authorship: {
      summary: 'Autor não identificado; c. 460–400 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Não identificado no texto. A tradição judaica liga o livro aos homens da Grande Assembleia; outros sugerem Mordecai.',
          certainty: 'traditional',
          references: ['Et 9.20'],
        },
        {
          label: 'Data',
          text: 'Depois do reinado de Assuero (Xerxes I), c. 460–400 a.C.',
          certainty: 'probable',
        },
      ],
    },
    audience: {
      summary: 'Os judeus na Pérsia; a origem do Purim',
      facts: [
        {
          label: 'Para quem',
          text: 'Os judeus espalhados pelo império persa: a origem da festa de Purim.',
          references: ['Et 9.20–32'],
        },
      ],
    },
    genre: {
      summary: 'Narrativa histórica',
      facts: [
        {
          label: 'Narrativa',
          text: 'Uma história de reviravoltas, organizada em banquetes.',
          references: ['Et 1.3', 'Et 5.4'],
        },
      ],
    },
    context: {
      summary: 'O reinado de Assuero (Xerxes I)',
      facts: [
        {
          label: 'Período',
          text: 'O reinado de Assuero (Xerxes I), c. 483–473 a.C.',
          references: ['Et 1.3', 'Et 3.7'],
        },
        {
          label: 'Ambiente',
          text: 'Os judeus que ficaram na Pérsia, ameaçados pelo decreto de Hamã.',
          references: ['Et 3.8–13'],
        },
      ],
    },
    places: {
      summary: 'Susã e as províncias do império',
      facts: [
        { label: 'Susã', text: 'A cidadela e o palácio.', references: ['Et 1.2'] },
        {
          label: 'As províncias',
          text: 'O império de 127 províncias, da Índia à Etiópia.',
          references: ['Et 1.1', 'Et 8.9'],
        },
      ],
    },
    structure: {
      summary: 'Rainha · conspiração · reviravolta · Purim',
      facts: [
        { label: '1–2', text: 'Ester se torna rainha.' },
        { label: '3–5', text: 'A conspiração de Hamã.' },
        { label: '6–8', text: 'A reviravolta.' },
        { label: '9–10', text: 'O livramento e o Purim.' },
      ],
    },
    keyWords: {
      summary: 'Pur, mishteh',
      facts: [
        {
          label: 'פּוּר · pur',
          text: '“Sorte”: daí o nome da festa, Purim.',
          references: ['Et 3.7', 'Et 9.24–26'],
        },
        { label: 'מִשְׁתֶּה · mishteh', text: '“Banquete”.', references: ['Et 1.3', 'Et 5.4'] },
      ],
    },
    themes: {
      summary: 'A providência oculta, coragem e livramento',
      facts: [
        {
          label: 'Providência',
          text: '“Quem sabe se para tal tempo como este chegaste a este reino?”',
          references: ['Et 4.14'],
        },
        { label: 'Coragem e jejum', text: '“Se perecer, pereci.”', references: ['Et 4.16'] },
        {
          label: 'Justiça',
          text: 'A reviravolta: o mal cai sobre quem o planejou.',
          references: ['Et 7.10', 'Et 9.1'],
        },
        { label: 'Preservação', text: 'Deus preserva o povo da promessa.' },
        {
          label: 'Cristo no livro',
          text: 'Deus preserva a linhagem pela qual viria o Messias; Ester intercede pelo seu povo.',
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O livro não menciona Deus nem o Espírito pelo nome; a mão de Deus aparece na providência.',
        },
      ],
    },
    interpretation: {
      summary: 'O nome de Deus ausente',
      facts: [
        {
          label: 'O nome de Deus',
          text: 'O nome de Deus não aparece no livro; a ausência destaca a providência que age por trás dos acontecimentos.',
          references: ['Et 4.14'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
