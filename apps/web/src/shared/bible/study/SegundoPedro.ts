import { type BookStudy } from './BookStudy';

/**
 * Estudo de 2 Pedro. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const SEGUNDO_PEDRO_STUDY = {
  slug: '2-pedro',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Petrou B, “Segunda de Pedro”',
      facts: [
        {
          label: 'Grego',
          text: 'Πέτρου Β (Petrou B), “Segunda de Pedro”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Pedro, perto da morte; c. 66–67 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'O apóstolo Pedro, testemunha da transfiguração.',
          certainty: 'traditional',
          references: ['2Pe 1.1', '2Pe 1.16–18'],
        },
        {
          label: 'Data',
          text: 'c. 66–67 d.C., pouco antes da sua morte.',
          certainty: 'probable',
          references: ['2Pe 1.14'],
        },
      ],
    },
    audience: {
      summary: 'Os mesmos leitores da primeira carta',
      facts: [
        {
          label: 'Para quem',
          text: '“Esta é já a segunda carta que vos escrevo.”',
          references: ['2Pe 3.1'],
        },
      ],
    },
    genre: {
      summary: 'Carta de despedida e advertência',
      facts: [
        {
          label: 'Testamento',
          text: 'Pedro deixa a sua última palavra antes de morrer.',
          references: ['2Pe 1.13–15'],
        },
      ],
    },
    context: {
      summary: 'Falsos mestres e zombadores',
      facts: [
        {
          label: 'Ambiente',
          text: 'Mestres imorais e gente que zombava da promessa da volta de Cristo.',
          references: ['2Pe 2.1', '2Pe 3.3–4'],
        },
      ],
    },
    places: {
      summary: 'O monte santo',
      facts: [
        {
          label: 'O monte santo',
          text: 'A transfiguração, que Pedro viu.',
          references: ['2Pe 1.18'],
        },
      ],
    },
    structure: {
      summary: 'O crescimento · os falsos mestres · o Dia do Senhor',
      facts: [
        { label: '1', text: 'Crescer na graça e a Palavra profética.' },
        { label: '2', text: 'Os falsos mestres.' },
        { label: '3', text: 'A volta do Senhor e os novos céus.' },
      ],
    },
    keyWords: {
      summary: 'Epignōsis, pseudodidaskaloi, parousia',
      facts: [
        {
          label: 'ἐπίγνωσις · epignōsis',
          text: '“Pleno conhecimento”.',
          references: ['2Pe 1.2–3'],
        },
        {
          label: 'ψευδοδιδάσκαλοι · pseudodidaskaloi',
          text: '“Falsos mestres”.',
          references: ['2Pe 2.1'],
        },
        { label: 'παρουσία · parousia', text: '“Vinda”.', references: ['2Pe 3.4'] },
      ],
    },
    themes: {
      summary: 'Crescimento, a Palavra profética e a volta de Cristo',
      facts: [
        {
          label: 'Crescer',
          text: 'Acrescentar à fé a virtude, a ciência, a temperança, a paciência, a piedade, o amor fraternal e o amor.',
          references: ['2Pe 1.5–7', '2Pe 3.18'],
        },
        {
          label: 'A Escritura',
          text: 'A profecia não veio por vontade humana; homens santos falaram inspirados pelo Espírito Santo.',
          references: ['2Pe 1.20–21'],
        },
        {
          label: 'A volta de Cristo',
          text: 'O Senhor não retarda a sua promessa; é paciente, não querendo que ninguém se perca.',
          references: ['2Pe 3.9–10'],
        },
        {
          label: 'Cristo no livro',
          text: 'O Senhor e Salvador, glorificado no monte.',
          references: ['2Pe 1.16–17'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'Os profetas falaram movidos pelo Espírito Santo.',
          references: ['2Pe 1.21'],
        },
      ],
    },
    interpretation: {
      summary: '“Mil anos como um dia”; Paulo como Escritura',
      facts: [
        {
          label: '2 Pedro 3.8',
          text: 'Mostra que Deus não está preso ao tempo e é paciente; não é uma fórmula para calcular datas.',
          references: ['2Pe 3.8–9', 'Sl 90.4'],
        },
        {
          label: 'As cartas de Paulo',
          text: 'Pedro coloca as cartas de Paulo ao lado das “outras Escrituras”.',
          references: ['2Pe 3.15–16'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
