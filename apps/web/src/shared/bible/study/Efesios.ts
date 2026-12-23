import { type BookStudy } from './BookStudy';

/**
 * Estudo de Efésios. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const EFESIOS_STUDY = {
  slug: 'efesios',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Pros Ephesious, “Aos Efésios”',
      facts: [
        {
          label: 'Grego',
          text: 'Πρὸς Ἐφεσίους (Pros Ephesious), “Aos Efésios”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Paulo, preso; c. 60–62 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Paulo, “prisioneiro de Cristo Jesus”.',
          certainty: 'traditional',
          references: ['Ef 1.1', 'Ef 3.1', 'Ef 4.1'],
        },
        {
          label: 'Data',
          text: 'c. 60–62 d.C., na prisão em Roma.',
          certainty: 'probable',
          references: ['Ef 6.20'],
        },
      ],
    },
    audience: {
      summary: 'Os santos em Éfeso e região',
      facts: [
        {
          label: 'Para quem',
          text: 'A igreja de Éfeso; as palavras “em Éfeso” faltam em alguns manuscritos antigos, e a carta pode ter circulado por várias igrejas da Ásia.',
          certainty: 'probable',
          references: ['Ef 1.1'],
        },
      ],
    },
    genre: {
      summary: 'Carta doutrinária e prática',
      facts: [
        {
          label: 'Carta',
          text: 'Três capítulos de doutrina e três de prática.',
          references: ['Ef 4.1'],
        },
      ],
    },
    context: {
      summary: 'Paulo na prisão',
      facts: [
        {
          label: 'Ambiente',
          text: 'Éfeso, centro do culto a Diana e da magia.',
          references: ['At 19.19', 'At 19.27'],
        },
      ],
    },
    places: {
      summary: 'Éfeso e os lugares celestiais',
      facts: [
        { label: 'Éfeso', text: 'Onde Paulo trabalhou três anos.', references: ['At 20.31'] },
        {
          label: 'Os lugares celestiais',
          text: 'Onde o crente já está assentado com Cristo.',
          references: ['Ef 1.3', 'Ef 2.6'],
        },
      ],
    },
    structure: {
      summary: 'A riqueza em Cristo · o andar digno',
      facts: [
        { label: '1–3', text: 'As bênçãos em Cristo e a Igreja.' },
        { label: '4–6', text: 'A unidade, a nova vida, a família e a armadura de Deus.' },
      ],
    },
    keyWords: {
      summary: 'En Christō, ekklēsia, peripateō',
      facts: [
        { label: 'ἐν Χριστῷ · en Christō', text: '“Em Cristo”.', references: ['Ef 1.3'] },
        {
          label: 'ἐκκλησία · ekklēsia',
          text: '“Igreja”: o corpo de Cristo.',
          references: ['Ef 1.22–23'],
        },
        {
          label: 'περιπατέω · peripateō',
          text: '“Andar”: viver.',
          references: ['Ef 4.1', 'Ef 5.2'],
        },
      ],
    },
    themes: {
      summary: 'A graça, a Igreja, a família e a batalha espiritual',
      facts: [
        {
          label: 'Pela graça',
          text: '“Pela graça sois salvos, por meio da fé.”',
          references: ['Ef 2.8–9'],
        },
        {
          label: 'Um só corpo',
          text: 'Judeus e gentios em um só corpo.',
          references: ['Ef 2.14–16', 'Ef 4.4–6'],
        },
        {
          label: 'A família',
          text: 'Marido e mulher como Cristo e a Igreja; pais e filhos.',
          references: ['Ef 5.22–6.4'],
        },
        {
          label: 'A armadura de Deus',
          text: 'A batalha contra as forças espirituais do mal.',
          references: ['Ef 6.10–18'],
        },
        {
          label: 'Cristo no livro',
          text: 'A cabeça da Igreja, que encheu tudo.',
          references: ['Ef 1.22–23', 'Ef 4.15'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'Selados com o Espírito; não entristecer o Espírito; “enchei-vos do Espírito”.',
          references: ['Ef 1.13–14', 'Ef 4.30', 'Ef 5.18'],
        },
      ],
    },
    interpretation: {
      summary: 'A eleição e os dons ministeriais',
      facts: [
        {
          label: '“Nos elegeu nele” (Ef 1.4)',
          text: 'Leitura arminiana: a eleição é em Cristo; quem está em Cristo pela fé é eleito.',
          references: ['Ef 1.4–5', 'Ef 1.13'],
        },
        {
          label: 'Os ministérios (Ef 4.11)',
          text: 'Cristo deu à Igreja apóstolos, profetas, evangelistas, pastores e mestres para a edificação do corpo.',
          references: ['Ef 4.11–13'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
