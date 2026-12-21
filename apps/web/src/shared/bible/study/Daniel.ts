import { type BookStudy } from './BookStudy';

/**
 * Estudo de Daniel. Linha doutrinária: Declaração de Fé da CGADB.
 * RASCUNHO: aguardando autorização de Ulisses (Regra 3).
 */
export const DANIEL_STUDY = {
  slug: 'daniel',
  status: 'draft',
  sections: {
    originalName: {
      summary: 'Daniyyel, “Deus é meu juiz”',
      facts: [
        {
          label: 'Hebraico',
          text: 'דָּנִיֵּאל (Daniyyel), “Deus é meu juiz”.',
          certainty: 'certain',
        },
        { label: 'Grego', text: 'Δανιήλ (Daniēl) (Septuaginta).', certainty: 'certain' },
      ],
    },
    authorship: {
      summary: 'Daniel, no século VI a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Daniel, levado jovem para a Babilônia; Jesus o chama “o profeta Daniel”.',
          certainty: 'traditional',
          references: ['Dn 7.1', 'Dn 12.4', 'Mt 24.15'],
        },
        {
          label: 'Data',
          text: 'c. 530 a.C., depois do reinado de Ciro começar.',
          certainty: 'probable',
          references: ['Dn 10.1'],
        },
        {
          label: 'Outra leitura',
          text: 'A crítica moderna data o livro no séc. II a.C.; o SynoTheo segue a autoria de Daniel no séc. VI a.C.',
          certainty: 'debated',
        },
      ],
    },
    audience: {
      summary: 'Os exilados e o povo de Deus no fim',
      facts: [
        {
          label: 'Para quem',
          text: 'Os judeus no exílio, e o povo de Deus nos últimos dias.',
          references: ['Dn 12.4'],
        },
      ],
    },
    genre: {
      summary: 'Narrativa e profecia apocalíptica',
      facts: [
        {
          label: 'Narrativa',
          text: 'As histórias de fidelidade na corte.',
          references: ['Dn 1–6'],
        },
        {
          label: 'Apocalíptica',
          text: 'Visões dos reinos do mundo e do fim.',
          references: ['Dn 7–12'],
        },
        {
          label: 'Aramaico',
          text: 'Escrito parte em hebraico, parte em aramaico.',
          certainty: 'certain',
          references: ['Dn 2.4–7.28'],
        },
      ],
    },
    context: {
      summary: 'Da Babilônia à Pérsia, 605–536 a.C.',
      facts: [
        {
          label: 'Período',
          text: 'De 605 a.C., quando Daniel foi levado, até o terceiro ano de Ciro.',
          references: ['Dn 1.1', 'Dn 10.1'],
        },
        {
          label: 'Ambiente',
          text: 'A corte de Nabucodonosor, a queda da Babilônia e o domínio persa.',
          references: ['Dn 5.30–31'],
        },
      ],
    },
    places: {
      summary: 'Babilônia, a fornalha, a cova dos leões e o rio Tigre',
      facts: [
        { label: 'Babilônia', text: 'A corte do rei.', references: ['Dn 1.1–4'] },
        {
          label: 'Campo de Dura',
          text: 'A estátua de ouro e a fornalha.',
          references: ['Dn 3.1', 'Dn 3.19–27'],
        },
        {
          label: 'A cova dos leões',
          text: 'Deus fecha a boca dos leões.',
          references: ['Dn 6.16–22'],
        },
        { label: 'Rio Tigre', text: 'A visão final.', references: ['Dn 10.4'] },
      ],
    },
    structure: {
      summary: 'Histórias da corte · visões',
      facts: [
        { label: '1–6', text: 'Histórias de fidelidade.' },
        { label: '7–12', text: 'As visões dos reinos e do fim.' },
      ],
    },
    keyWords: {
      summary: 'Malkhu, bar enash, shavu’im',
      facts: [
        {
          label: 'מַלְכוּ · malkhu',
          text: '“Reino” (aramaico): o reino eterno de Deus.',
          references: ['Dn 2.44', 'Dn 7.14'],
        },
        {
          label: 'בַּר אֱנָשׁ · bar enash',
          text: '“Filho do homem” (aramaico).',
          references: ['Dn 7.13'],
        },
        {
          label: 'שָׁבֻעִים · shavu’im',
          text: '“Semanas”: as setenta semanas.',
          references: ['Dn 9.24'],
        },
      ],
    },
    themes: {
      summary: 'A soberania de Deus sobre os reinos e a fidelidade',
      facts: [
        {
          label: 'Soberania',
          text: 'O Altíssimo tem domínio sobre o reino dos homens.',
          references: ['Dn 4.17'],
        },
        {
          label: 'Fidelidade',
          text: 'Daniel decide não se contaminar; os três jovens não se dobram.',
          references: ['Dn 1.8', 'Dn 3.17–18'],
        },
        {
          label: 'Oração',
          text: 'Daniel orava três vezes por dia.',
          references: ['Dn 6.10', 'Dn 9'],
        },
        {
          label: 'Ressurreição',
          text: 'Uns para a vida eterna, outros para a vergonha eterna.',
          references: ['Dn 12.2'],
        },
        {
          label: 'Cristo no livro',
          text: 'O quarto homem na fornalha; a pedra que esmiúça os reinos; o Filho do homem nas nuvens, título que Jesus usou para si.',
          references: ['Dn 3.25', 'Dn 2.34–35', 'Dn 7.13–14', 'Mc 14.62'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'Os reis reconhecem que em Daniel há “o espírito dos deuses santos”.',
          references: ['Dn 4.8', 'Dn 5.11–14'],
        },
      ],
    },
    interpretation: {
      summary: 'As 70 semanas e os reinos',
      facts: [
        {
          label: 'As 70 semanas',
          text: '69 semanas até o Messias, que é morto; a 70ª semana é futura: a Grande Tribulação. Leitura pré-milenista e pré-tribulacionista.',
          references: ['Dn 9.24–27', 'Mt 24.15–21', '1Ts 4.16–17'],
        },
        {
          label: 'Os quatro reinos',
          text: 'Babilônia, Medo-Pérsia, Grécia e Roma; depois, o reino de Deus que não será destruído.',
          references: ['Dn 2.36–45', 'Dn 7'],
        },
        {
          label: 'O chifre pequeno',
          text: 'Figura do Anticristo nos últimos dias.',
          references: ['Dn 7.8', 'Dn 7.24–25', '2Ts 2.3–4'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
