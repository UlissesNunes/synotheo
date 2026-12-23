import { type BookStudy } from './BookStudy';

/**
 * Estudo de Ageu. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const AGEU_STUDY = {
  slug: 'ageu',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Chaggai, “festivo”',
      facts: [
        {
          label: 'Hebraico',
          text: 'חַגַּי (Chaggai), “festivo”, de chag, “festa”.',
          certainty: 'certain',
        },
        { label: 'Grego', text: 'Ἀγγαῖος (Angaios) (Septuaginta).', certainty: 'certain' },
        {
          label: 'Os Doze',
          text: 'Na Bíblia hebraica, os 12 Profetas Menores formavam um só rolo, “os Doze”. “Menores” se refere ao tamanho, não à importância.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Ageu, em 520 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'O profeta Ageu, contemporâneo de Zacarias.',
          certainty: 'certain',
          references: ['Ag 1.1', 'Ed 5.1'],
        },
        {
          label: 'Data',
          text: 'Quatro mensagens datadas no 2º ano de Dario, 520 a.C.',
          references: ['Ag 1.1', 'Ag 2.10'],
        },
      ],
    },
    audience: {
      summary: 'Zorobabel, Josué e o povo',
      facts: [
        {
          label: 'Para quem',
          text: 'Zorobabel, o governador; Josué, o sumo sacerdote; e o remanescente.',
          references: ['Ag 1.1', 'Ag 2.2'],
        },
      ],
    },
    genre: {
      summary: 'Quatro mensagens datadas',
      facts: [{ label: 'Profecia', text: 'Mensagens curtas e práticas.' }],
    },
    context: {
      summary: 'O templo parado havia 16 anos',
      facts: [
        {
          label: 'Ambiente',
          text: 'A obra do templo parou por oposição; o povo cuidava das próprias casas.',
          references: ['Ag 1.4', 'Ed 4.24'],
        },
      ],
    },
    places: {
      summary: 'Jerusalém e o templo',
      facts: [
        { label: 'O templo', text: 'A casa do Senhor deserta.', references: ['Ag 1.4', 'Ag 1.9'] },
      ],
    },
    structure: {
      summary: 'Quatro mensagens',
      facts: [
        { label: '1.1–15', text: 'Edificai a casa.' },
        { label: '2.1–9', text: 'A glória maior.' },
        { label: '2.10–19', text: 'Pureza e bênção.' },
        { label: '2.20–23', text: 'Zorobabel, o anel de selar.' },
      ],
    },
    keyWords: {
      summary: 'Bayit, kavod',
      facts: [
        { label: 'בַּיִת · bayit', text: '“Casa”.', references: ['Ag 1.4'] },
        { label: 'כָּבוֹד · kavod', text: '“Glória”.', references: ['Ag 2.9'] },
      ],
    },
    themes: {
      summary: 'Prioridades: a casa de Deus primeiro',
      facts: [
        {
          label: 'Prioridades',
          text: '“Considerai os vossos caminhos.”',
          references: ['Ag 1.5', 'Ag 1.7'],
        },
        {
          label: 'Ânimo',
          text: '“Esforçai-vos... e trabalhai, porque eu sou convosco.”',
          references: ['Ag 2.4'],
        },
        {
          label: 'Cristo no livro',
          text: '“O Desejado de todas as nações”, e a glória da última casa maior que a da primeira: Cristo entrou nesse templo.',
          references: ['Ag 2.7–9'],
        },
        {
          label: 'Zorobabel',
          text: 'O anel de selar, da linhagem de Davi e antepassado de Jesus.',
          references: ['Ag 2.23', 'Mt 1.12'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: '“O meu Espírito habita no meio de vós; não temais.”',
          references: ['Ag 2.5'],
        },
      ],
    },
    interpretation: {
      summary: '“O Desejado de todas as nações”',
      facts: [
        {
          label: 'Ageu 2.7',
          text: 'Na tradução tradicional, uma profecia de Cristo; outras traduções leem “as coisas preciosas das nações”.',
          certainty: 'debated',
          references: ['Ag 2.7'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
