import { type BookStudy } from './BookStudy';

/**
 * Estudo de 3 João. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const TERCEIRO_JOAO_STUDY = {
  slug: '3-joao',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Iōannou G, “Terceira de João”',
      facts: [
        {
          label: 'Grego',
          text: 'Ἰωάννου Γ (Iōannou G), “Terceira de João”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: '“O presbítero”, João; c. 85–95 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'João, “o presbítero”.',
          certainty: 'traditional',
          references: ['3Jo 1'],
        },
        { label: 'Data', text: 'c. 85–95 d.C.', certainty: 'probable' },
      ],
    },
    audience: {
      summary: 'Gaio',
      facts: [
        {
          label: 'Para quem',
          text: 'Gaio, irmão amado que acolhia os missionários.',
          references: ['3Jo 1', '3Jo 5'],
        },
      ],
    },
    genre: {
      summary: 'Carta pessoal',
      facts: [
        {
          label: 'Bilhete',
          text: 'O livro mais curto do NT em palavras no grego.',
          certainty: 'certain',
        },
      ],
    },
    context: {
      summary: 'Hospitalidade e um líder autoritário',
      facts: [
        {
          label: 'Ambiente',
          text: 'Diótrefes recusava receber os irmãos e expulsava quem os recebia.',
          references: ['3Jo 9–10'],
        },
      ],
    },
    places: {
      summary: 'Uma igreja da Ásia',
      facts: [
        {
          label: 'A igreja de Gaio',
          text: 'Onde Diótrefes queria ter a primazia.',
          references: ['3Jo 9'],
        },
      ],
    },
    structure: {
      summary: 'Gaio · Diótrefes · Demétrio',
      facts: [
        { label: '1–8', text: 'O elogio a Gaio.' },
        { label: '9–10', text: 'A repreensão a Diótrefes.' },
        { label: '11–15', text: 'O testemunho de Demétrio e a despedida.' },
      ],
    },
    keyWords: {
      summary: 'Philoprōteuō, synergos',
      facts: [
        {
          label: 'φιλοπρωτεύω · philoprōteuō',
          text: '“Gostar de ter a primazia”.',
          references: ['3Jo 9'],
        },
        {
          label: 'συνεργός · synergos',
          text: '“Cooperador”: “para que sejamos cooperadores da verdade”.',
          references: ['3Jo 8'],
        },
      ],
    },
    themes: {
      summary: 'Hospitalidade, humildade e bom testemunho',
      facts: [
        {
          label: 'Prosperidade e saúde',
          text: '“Desejo que te vá bem em todas as coisas e que tenhas saúde, assim como bem vai a tua alma.”',
          references: ['3Jo 2'],
        },
        {
          label: 'Hospitalidade',
          text: 'Apoiar os que saem pelo nome do Senhor.',
          references: ['3Jo 5–8'],
        },
        {
          label: 'Contra o orgulho',
          text: 'O exemplo negativo de Diótrefes.',
          references: ['3Jo 9–11'],
        },
        {
          label: 'Cristo no livro',
          text: '“O Nome”, por amor do qual os missionários saíram.',
          references: ['3Jo 7'],
        },
        { label: 'O Espírito Santo no livro', text: 'A carta não menciona o Espírito Santo.' },
      ],
    },
    interpretation: {
      summary: '3 João 2',
      facts: [
        {
          label: '“Que te vá bem”',
          text: 'Uma saudação comum de cartas da época, com um desejo sincero; o versículo não é base para uma teologia da prosperidade.',
          references: ['3Jo 2'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
