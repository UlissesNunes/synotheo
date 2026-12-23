import { type BookStudy } from './BookStudy';

/**
 * Estudo de Colossenses. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const COLOSSENSES_STUDY = {
  slug: 'colossenses',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Pros Kolossaeis, “Aos Colossenses”',
      facts: [
        {
          label: 'Grego',
          text: 'Πρὸς Κολοσσαεῖς (Pros Kolossaeis), “Aos Colossenses”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Paulo, preso; c. 60–62 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Paulo, com Timóteo.',
          certainty: 'traditional',
          references: ['Cl 1.1', 'Cl 4.18'],
        },
        {
          label: 'Data',
          text: 'c. 60–62 d.C., na prisão; enviada com Efésios e Filemom.',
          certainty: 'probable',
          references: ['Cl 4.7–9'],
        },
      ],
    },
    audience: {
      summary: 'A igreja de Colossos',
      facts: [
        {
          label: 'Para quem',
          text: 'Uma igreja fundada por Epafras, que Paulo não conhecia pessoalmente.',
          references: ['Cl 1.7', 'Cl 2.1'],
        },
      ],
    },
    genre: {
      summary: 'Carta contra o falso ensino',
      facts: [
        {
          label: 'Carta',
          text: 'Afirma a supremacia de Cristo contra uma “filosofia” enganosa.',
          references: ['Cl 2.8'],
        },
      ],
    },
    context: {
      summary: 'Uma heresia misturada',
      facts: [
        {
          label: 'Ambiente',
          text: 'Filosofia, regras de comida e dias, culto aos anjos e ascetismo.',
          references: ['Cl 2.16–23'],
        },
      ],
    },
    places: {
      summary: 'Colossos e Laodiceia',
      facts: [
        { label: 'Colossos', text: 'Cidade do vale do Lico, na Ásia.', references: ['Cl 1.2'] },
        { label: 'Laodiceia', text: 'A carta devia ser lida também lá.', references: ['Cl 4.16'] },
      ],
    },
    structure: {
      summary: 'A supremacia de Cristo · o falso ensino · a nova vida',
      facts: [
        { label: '1', text: 'A supremacia de Cristo.' },
        { label: '2', text: 'A plenitude em Cristo contra o falso ensino.' },
        { label: '3–4', text: 'A nova vida, a família e as saudações.' },
      ],
    },
    keyWords: {
      summary: 'Plērōma, eikōn, prōtotokos',
      facts: [
        { label: 'πλήρωμα · plērōma', text: '“Plenitude”.', references: ['Cl 1.19', 'Cl 2.9'] },
        { label: 'εἰκών · eikōn', text: '“Imagem”.', references: ['Cl 1.15'] },
        {
          label: 'πρωτότοκος · prōtotokos',
          text: '“Primogênito”: o primeiro em posição.',
          references: ['Cl 1.15', 'Cl 1.18'],
        },
      ],
    },
    themes: {
      summary: 'Cristo acima de tudo',
      facts: [
        {
          label: 'A supremacia de Cristo',
          text: 'Criador, sustentador e cabeça da Igreja.',
          references: ['Cl 1.15–18'],
        },
        {
          label: 'Completos em Cristo',
          text: '“Nele habita corporalmente toda a plenitude da divindade.”',
          references: ['Cl 2.9–10'],
        },
        {
          label: 'Buscar as coisas do alto',
          text: '“Pensai nas coisas que são de cima.”',
          references: ['Cl 3.1–2'],
        },
        {
          label: 'A nova vida',
          text: 'Despir o velho homem e revestir-se do novo.',
          references: ['Cl 3.9–17'],
        },
        {
          label: 'Cristo no livro',
          text: 'A imagem do Deus invisível, em quem tudo foi criado.',
          references: ['Cl 1.15–17'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O amor no Espírito; a carta quase não menciona o Espírito diretamente.',
          references: ['Cl 1.8'],
        },
      ],
    },
    interpretation: {
      summary: '“Primogênito de toda a criação”',
      facts: [
        {
          label: 'Colossenses 1.15',
          text: '“Primogênito” indica primazia e herança, não que Cristo tenha sido criado: “nele foram criadas todas as coisas”.',
          references: ['Cl 1.15–17', 'Sl 89.27'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
