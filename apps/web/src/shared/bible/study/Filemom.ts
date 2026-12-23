import { type BookStudy } from './BookStudy';

/**
 * Estudo de Filemom. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const FILEMOM_STUDY = {
  slug: 'filemom',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Pros Philēmona, “A Filemom”',
      facts: [
        {
          label: 'Grego',
          text: 'Πρὸς Φιλήμονα (Pros Philēmona), “A Filemom”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Paulo, preso; c. 60–62 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Paulo, com Timóteo, escrita de próprio punho.',
          certainty: 'certain',
          references: ['Fm 1', 'Fm 19'],
        },
        {
          label: 'Data',
          text: 'c. 60–62 d.C., junto com Colossenses.',
          certainty: 'probable',
          references: ['Cl 4.9'],
        },
      ],
    },
    audience: {
      summary: 'Filemom e a igreja em sua casa',
      facts: [
        {
          label: 'Para quem',
          text: 'Filemom, cristão de Colossos, Áfia, Arquipo e a igreja que se reunia na casa dele.',
          references: ['Fm 1–2'],
        },
      ],
    },
    genre: {
      summary: 'Carta pessoal',
      facts: [{ label: 'Carta', text: 'O menor livro de Paulo: um pedido de reconciliação.' }],
    },
    context: {
      summary: 'Onésimo, o escravo fugido',
      facts: [
        {
          label: 'Ocasião',
          text: 'Onésimo fugiu de Filemom, encontrou Paulo e se converteu.',
          references: ['Fm 10–16'],
        },
      ],
    },
    places: {
      summary: 'Colossos e a prisão de Paulo',
      facts: [
        { label: 'Colossos', text: 'A casa de Filemom.', references: ['Cl 4.9'] },
        { label: 'A prisão', text: 'Onde Onésimo foi gerado na fé.', references: ['Fm 10'] },
      ],
    },
    structure: {
      summary: 'Saudação · o pedido · a despedida',
      facts: [
        { label: '1–7', text: 'Gratidão pelo amor de Filemom.' },
        { label: '8–21', text: 'O pedido por Onésimo.' },
        { label: '22–25', text: 'A despedida.' },
      ],
    },
    keyWords: {
      summary: 'Achrēstos e euchrēstos, adelphos',
      facts: [
        {
          label: 'ἄχρηστος / εὔχρηστος · achrēstos / euchrēstos',
          text: '“Inútil” e “útil”: um jogo com o nome Onésimo, que significa “útil”.',
          references: ['Fm 11'],
        },
        {
          label: 'ἀδελφός · adelphos',
          text: '“Irmão”: “não já como escravo, mas como irmão amado”.',
          references: ['Fm 16'],
        },
      ],
    },
    themes: {
      summary: 'Perdão, reconciliação e a nova família em Cristo',
      facts: [
        { label: 'Perdão', text: 'Receber de volta quem errou.', references: ['Fm 17'] },
        {
          label: 'Irmãos em Cristo',
          text: 'O evangelho muda a relação entre senhor e escravo.',
          references: ['Fm 16', 'Gl 3.28'],
        },
        {
          label: 'Cristo no livro',
          text: 'Paulo intercede e se oferece para pagar a dívida, como Cristo por nós: “põe isso na minha conta”.',
          references: ['Fm 18'],
        },
        { label: 'O Espírito Santo no livro', text: 'A carta não menciona o Espírito Santo.' },
      ],
    },
    interpretation: {
      summary: 'O evangelho e a escravidão',
      facts: [
        {
          label: 'Filemom e a escravidão',
          text: 'Paulo não organiza uma revolta, mas o evangelho que ele anuncia faz do escravo um irmão; esse princípio minou a escravidão ao longo da história.',
          references: ['Fm 16', '1Co 7.21'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
