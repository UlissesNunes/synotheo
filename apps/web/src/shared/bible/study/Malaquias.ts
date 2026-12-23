import { type BookStudy } from './BookStudy';

/**
 * Estudo de Malaquias. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const MALAQUIAS_STUDY = {
  slug: 'malaquias',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Mal’akhi, “meu mensageiro”',
      facts: [
        {
          label: 'Hebraico',
          text: 'מַלְאָכִי (Mal’akhi), “meu mensageiro”.',
          certainty: 'certain',
          references: ['Ml 3.1'],
        },
        { label: 'Grego', text: 'Μαλαχίας (Malachias) (Septuaginta).', certainty: 'certain' },
        {
          label: 'Os Doze',
          text: 'Na Bíblia hebraica, os 12 Profetas Menores formavam um só rolo, “os Doze”. “Menores” se refere ao tamanho, não à importância.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Malaquias, c. 430 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'O profeta Malaquias.',
          certainty: 'traditional',
          references: ['Ml 1.1'],
        },
        {
          label: 'Data',
          text: 'c. 430 a.C., no tempo de Neemias: o templo já funcionava, e os pecados são os mesmos que Neemias combateu.',
          certainty: 'probable',
          references: ['Ne 13'],
        },
      ],
    },
    audience: {
      summary: 'Os sacerdotes e o povo depois do exílio',
      facts: [
        {
          label: 'Para quem',
          text: 'Os sacerdotes e o povo, frios na fé.',
          references: ['Ml 1.6', 'Ml 2.1'],
        },
      ],
    },
    genre: {
      summary: 'Profecia em diálogos',
      facts: [
        {
          label: 'Diálogos',
          text: 'Deus afirma, o povo questiona “em que?”, e Deus responde.',
          references: ['Ml 1.2', 'Ml 3.7–8'],
        },
      ],
    },
    context: {
      summary: 'Fé fria depois do retorno',
      facts: [
        {
          label: 'Ambiente',
          text: 'Sacrifícios defeituosos, divórcios, casamentos com idólatras e dízimos retidos.',
          references: ['Ml 1.8', 'Ml 2.11–16', 'Ml 3.8'],
        },
      ],
    },
    places: {
      summary: 'Jerusalém, o templo e Edom',
      facts: [
        {
          label: 'O templo',
          text: 'A casa do tesouro e o altar.',
          references: ['Ml 1.7', 'Ml 3.10'],
        },
        { label: 'Edom', text: 'Contraste com o amor de Deus por Jacó.', references: ['Ml 1.2–4'] },
      ],
    },
    structure: {
      summary: 'Seis diálogos e a promessa final',
      facts: [
        { label: '1.1–5', text: 'O amor de Deus.' },
        { label: '1.6–2.9', text: 'Os sacerdotes.' },
        { label: '2.10–16', text: 'A infidelidade e o divórcio.' },
        { label: '2.17–3.6', text: 'O mensageiro e o Senhor que vem.' },
        { label: '3.7–12', text: 'Os dízimos.' },
        { label: '3.13–4.6', text: 'O livro de memória, o Sol da justiça e Elias.' },
      ],
    },
    keyWords: {
      summary: 'Mal’akh, ma’aser, berit',
      facts: [
        { label: 'מַלְאָךְ · mal’akh', text: '“Mensageiro”.', references: ['Ml 3.1'] },
        { label: 'מַעֲשֵׂר · ma’aser', text: '“Dízimo”.', references: ['Ml 3.8', 'Ml 3.10'] },
        { label: 'בְּרִית · berit', text: '“Aliança”.', references: ['Ml 2.4–5', 'Ml 3.1'] },
      ],
    },
    themes: {
      summary: 'O amor de Deus, a fidelidade e o Senhor que vem',
      facts: [
        { label: 'O amor de Deus', text: '“Eu vos amei, diz o Senhor.”', references: ['Ml 1.2'] },
        { label: 'O casamento', text: '“Eu odeio o repúdio.”', references: ['Ml 2.16'] },
        { label: 'Deus não muda', text: '“Eu, o Senhor, não mudo.”', references: ['Ml 3.6'] },
        {
          label: 'Fidelidade',
          text: '“Trazei todos os dízimos à casa do tesouro... e provai-me nisto.”',
          references: ['Ml 3.10'],
        },
        {
          label: 'Cristo no livro',
          text: 'O mensageiro que prepara o caminho, João Batista; o Senhor que vem ao seu templo; o Sol da justiça com salvação nas suas asas.',
          references: ['Ml 3.1', 'Mt 11.10', 'Ml 4.2'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O livro não fala diretamente do Espírito Santo.',
        },
      ],
    },
    interpretation: {
      summary: 'O dízimo hoje; Elias; o silêncio',
      facts: [
        {
          label: 'O dízimo',
          text: 'A ordem foi dada a Israel; o princípio vale para a Igreja: fidelidade nos dízimos e nas ofertas, com alegria, para sustentar a obra de Deus.',
          references: ['Ml 3.8–10', 'Mt 23.23', '1Co 9.13–14', '2Co 9.7'],
        },
        {
          label: 'Elias',
          text: 'Cumprido em João Batista, que veio no espírito e poder de Elias.',
          references: ['Ml 4.5–6', 'Mt 11.14', 'Lc 1.17'],
        },
        {
          label: 'O fim do AT',
          text: 'Depois de Malaquias, cerca de 400 anos sem profeta, até João Batista.',
          certainty: 'probable',
        },
      ],
    },
  },
} as const satisfies BookStudy;
