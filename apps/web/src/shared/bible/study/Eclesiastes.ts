import { type BookStudy } from './BookStudy';

/**
 * Estudo de Eclesiastes. Linha doutrinária: Declaração de Fé da CGADB.
 * RASCUNHO: aguardando autorização de Ulisses (Regra 3).
 */
export const ECLESIASTES_STUDY = {
  slug: 'eclesiastes',
  status: 'draft',
  sections: {
    originalName: {
      summary: 'Qohelet, “o Pregador”',
      facts: [
        {
          label: 'Hebraico',
          text: 'קֹהֶלֶת (Qohelet), “o Pregador”, aquele que reúne a assembleia.',
          certainty: 'certain',
          references: ['Ec 1.1'],
        },
        {
          label: 'Grego',
          text: 'Ἐκκλησιαστής (Ekklēsiastēs), da palavra ekklēsia, “assembleia” (Septuaginta).',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Salomão, na velhice',
      facts: [
        {
          label: 'Autor',
          text: 'Salomão: “filho de Davi, rei em Jerusalém”, o mais sábio e rico de todos.',
          certainty: 'traditional',
          references: ['Ec 1.1', 'Ec 1.12–16', 'Ec 2.4–9'],
        },
        { label: 'Data', text: 'c. 935 a.C., no fim da vida de Salomão.', certainty: 'probable' },
        {
          label: 'Outra leitura',
          text: 'Alguns estudiosos datam o livro depois do exílio, pela linguagem.',
          certainty: 'debated',
        },
      ],
    },
    audience: {
      summary: 'Todo o que busca sentido debaixo do sol',
      facts: [{ label: 'Para quem', text: 'Quem busca sentido na vida longe de Deus.' }],
    },
    genre: {
      summary: 'Literatura sapiencial reflexiva',
      facts: [
        {
          label: 'Reflexão',
          text: 'Um relato pessoal de busca, com poemas e provérbios.',
          references: ['Ec 3.1–8'],
        },
      ],
    },
    context: {
      summary: 'Salomão olhando para trás',
      facts: [
        {
          label: 'Período',
          text: 'O fim do reinado de Salomão, c. 935 a.C.',
          certainty: 'probable',
        },
        {
          label: 'Ambiente',
          text: 'Depois de experimentar riqueza, prazer, obras e sabedoria.',
          references: ['Ec 2.1–11'],
        },
      ],
    },
    places: {
      summary: 'Jerusalém, “debaixo do sol”',
      facts: [
        { label: 'Jerusalém', text: 'O rei em Jerusalém.', references: ['Ec 1.12'] },
        {
          label: 'Debaixo do sol',
          text: 'A vida vista só a partir da terra.',
          references: ['Ec 1.3', 'Ec 1.9'],
        },
      ],
    },
    structure: {
      summary: 'A busca · as reflexões · a conclusão',
      facts: [
        { label: '1–2', text: 'A busca do sentido.' },
        { label: '3–11', text: 'Reflexões: o tempo, a injustiça, a morte e o gozo.' },
        { label: '12', text: 'A conclusão: teme a Deus.' },
      ],
    },
    keyWords: {
      summary: 'Hevel, tachat hashemesh, yitron',
      facts: [
        {
          label: 'הֶבֶל · hevel',
          text: '“Vaidade”: vapor, sopro passageiro.',
          references: ['Ec 1.2'],
        },
        {
          label: 'תַּחַת הַשָּׁמֶשׁ · tachat hashemesh',
          text: '“Debaixo do sol”.',
          references: ['Ec 1.3'],
        },
        { label: 'יִתְרוֹן · yitron', text: '“Proveito, lucro”.', references: ['Ec 1.3'] },
      ],
    },
    themes: {
      summary: 'A vida sem Deus é vaidade; teme a Deus',
      facts: [
        { label: 'Vaidade', text: 'Tudo debaixo do sol é passageiro.', references: ['Ec 1.2'] },
        {
          label: 'Tempo para tudo',
          text: 'Deus tudo fez formoso no seu tempo.',
          references: ['Ec 3.1–11'],
        },
        {
          label: 'A eternidade',
          text: 'Deus pôs a eternidade no coração do homem.',
          references: ['Ec 3.11'],
        },
        {
          label: 'A conclusão',
          text: '“Teme a Deus e guarda os seus mandamentos.”',
          references: ['Ec 12.13–14'],
        },
        {
          label: 'Juventude',
          text: '“Lembra-te do teu Criador nos dias da tua mocidade.”',
          references: ['Ec 12.1'],
        },
        {
          label: 'Cristo no livro',
          text: 'O sentido que falta “debaixo do sol” se encontra em Cristo, que dá vida abundante.',
          references: ['Jo 10.10'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O livro não fala do Espírito Santo; fala do espírito que volta a Deus.',
          references: ['Ec 12.7'],
        },
      ],
    },
    interpretation: {
      summary: 'Pessimismo? A morte e o além',
      facts: [
        {
          label: 'Pessimismo?',
          text: 'O livro descreve a vida sem Deus para levar a temer a Deus; a conclusão dá o sentido do todo.',
          references: ['Ec 12.13'],
        },
        {
          label: 'A morte e o além',
          text: '“Os mortos não sabem coisa nenhuma” fala da vida debaixo do sol; não nega a vida depois da morte, pois o espírito volta a Deus.',
          references: ['Ec 9.5', 'Ec 12.7'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
