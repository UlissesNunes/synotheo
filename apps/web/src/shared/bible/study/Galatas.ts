import { type BookStudy } from './BookStudy';

/**
 * Estudo de Gálatas. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const GALATAS_STUDY = {
  slug: 'galatas',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Pros Galatas, “Aos Gálatas”',
      facts: [
        {
          label: 'Grego',
          text: 'Πρὸς Γαλάτας (Pros Galatas), “Aos Gálatas”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Paulo; c. 49 ou c. 55 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Paulo, “apóstolo, não da parte dos homens”.',
          certainty: 'certain',
          references: ['Gl 1.1'],
        },
        {
          label: 'Data',
          text: 'c. 49 d.C., se escrita às igrejas do sul da Galácia antes do concílio de Jerusalém; ou c. 55 d.C., se ao norte.',
          certainty: 'debated',
          references: ['At 15'],
        },
      ],
    },
    audience: {
      summary: 'As igrejas da Galácia',
      facts: [
        {
          label: 'Para quem',
          text: 'Igrejas tentadas a acrescentar a circuncisão e a lei à fé em Cristo.',
          references: ['Gl 1.2', 'Gl 1.6–7', 'Gl 5.2'],
        },
      ],
    },
    genre: {
      summary: 'Carta de defesa do evangelho',
      facts: [
        {
          label: 'Carta',
          text: 'A mais enérgica de Paulo: começa sem os agradecimentos de costume.',
          references: ['Gl 1.6'],
        },
      ],
    },
    context: {
      summary: 'Os judaizantes',
      facts: [
        {
          label: 'Ambiente',
          text: 'Mestres que exigiam a circuncisão dos gentios.',
          references: ['Gl 2.3–5', 'Gl 6.12'],
        },
      ],
    },
    places: {
      summary: 'Galácia, Jerusalém, Arábia e Antioquia',
      facts: [
        { label: 'Arábia e Damasco', text: 'Paulo depois da conversão.', references: ['Gl 1.17'] },
        {
          label: 'Jerusalém',
          text: 'O encontro com Pedro e Tiago.',
          references: ['Gl 1.18–19', 'Gl 2.1–10'],
        },
        { label: 'Antioquia', text: 'Paulo repreende Pedro.', references: ['Gl 2.11–14'] },
      ],
    },
    structure: {
      summary: 'O evangelho de Paulo · a fé e a lei · a liberdade',
      facts: [
        { label: '1–2', text: 'A defesa do evangelho e do apostolado.' },
        { label: '3–4', text: 'A justificação pela fé, não pela lei.' },
        { label: '5–6', text: 'A liberdade e a vida no Espírito.' },
      ],
    },
    keyWords: {
      summary: 'Eleutheria, nomos, karpos tou pneumatos',
      facts: [
        { label: 'ἐλευθερία · eleutheria', text: '“Liberdade”.', references: ['Gl 5.1'] },
        { label: 'νόμος · nomos', text: '“Lei”.', references: ['Gl 2.16'] },
        {
          label: 'καρπὸς τοῦ πνεύματος · karpos tou pneumatos',
          text: '“O fruto do Espírito”.',
          references: ['Gl 5.22'],
        },
      ],
    },
    themes: {
      summary: 'A fé, a liberdade e o fruto do Espírito',
      facts: [
        {
          label: 'Justificação pela fé',
          text: '“O homem não é justificado pelas obras da lei, mas pela fé em Jesus Cristo.”',
          references: ['Gl 2.16'],
        },
        {
          label: 'Crucificado com Cristo',
          text: '“Já não sou eu quem vive, mas Cristo vive em mim.”',
          references: ['Gl 2.20'],
        },
        {
          label: 'Filhos de Deus',
          text: 'Herdeiros pela fé, todos um em Cristo.',
          references: ['Gl 3.26–29', 'Gl 4.4–7'],
        },
        {
          label: 'Liberdade',
          text: '“Estai firmes na liberdade com que Cristo nos libertou.”',
          references: ['Gl 5.1', 'Gl 5.13'],
        },
        {
          label: 'Cristo no livro',
          text: 'O descendente de Abraão, que nos resgatou da maldição da lei.',
          references: ['Gl 3.13', 'Gl 3.16'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'Recebemos o Espírito pela fé; o Espírito clama “Aba, Pai”; andar no Espírito; o fruto do Espírito.',
          references: ['Gl 3.2–5', 'Gl 4.6', 'Gl 5.16', 'Gl 5.22–23'],
        },
      ],
    },
    interpretation: {
      summary: 'A lei e a graça',
      facts: [
        {
          label: 'A função da lei',
          text: 'A lei foi o aio que nos conduziu a Cristo; não salva, mas revela o pecado.',
          references: ['Gl 3.19', 'Gl 3.24'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
