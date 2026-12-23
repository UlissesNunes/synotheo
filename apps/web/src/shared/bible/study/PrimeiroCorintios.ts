import { type BookStudy } from './BookStudy';

/**
 * Estudo de 1 Coríntios. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const PRIMEIRO_CORINTIOS_STUDY = {
  slug: '1-corintios',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Pros Korinthious A, “Primeira aos Coríntios”',
      facts: [
        {
          label: 'Grego',
          text: 'Πρὸς Κορινθίους Α (Pros Korinthious A), “Primeira aos Coríntios”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Paulo, de Éfeso; c. 55 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Paulo, com Sóstenes.',
          certainty: 'certain',
          references: ['1Co 1.1'],
        },
        {
          label: 'Data',
          text: 'c. 55 d.C., em Éfeso.',
          certainty: 'probable',
          references: ['1Co 16.8'],
        },
      ],
    },
    audience: {
      summary: 'A igreja de Corinto',
      facts: [
        {
          label: 'Para quem',
          text: 'A igreja que Paulo fundou em Corinto, cheia de dons e de problemas.',
          references: ['1Co 1.2', '1Co 1.7', 'At 18.1–11'],
        },
      ],
    },
    genre: {
      summary: 'Carta pastoral que responde a perguntas',
      facts: [
        {
          label: 'Carta',
          text: 'Paulo trata de problemas relatados e responde a perguntas da igreja: “quanto ao que me escrevestes”.',
          references: ['1Co 1.11', '1Co 7.1'],
        },
      ],
    },
    context: {
      summary: 'Uma cidade rica, portuária e imoral',
      facts: [
        {
          label: 'Ambiente',
          text: 'Corinto era um grande centro comercial, conhecido pela imoralidade e pela idolatria.',
          references: ['1Co 6.9–11'],
        },
        {
          label: 'Problemas',
          text: 'Divisões, imoralidade, processos entre irmãos e desordem no culto.',
          references: ['1Co 1.10–12', '1Co 5.1', '1Co 6.1'],
        },
      ],
    },
    places: {
      summary: 'Corinto e Éfeso',
      facts: [
        { label: 'Corinto', text: 'A igreja destinatária.', references: ['1Co 1.2'] },
        {
          label: 'Éfeso',
          text: 'Onde Paulo escreve, com “uma porta grande e eficaz”.',
          references: ['1Co 16.8–9'],
        },
      ],
    },
    structure: {
      summary: 'Divisões · problemas morais · perguntas · culto e dons · ressurreição',
      facts: [
        { label: '1–4', text: 'As divisões e a sabedoria da cruz.' },
        { label: '5–6', text: 'Problemas morais.' },
        { label: '7–11', text: 'Casamento, liberdade e o culto.' },
        { label: '12–14', text: 'Os dons espirituais e o amor.' },
        { label: '15–16', text: 'A ressurreição e as instruções finais.' },
      ],
    },
    keyWords: {
      summary: 'Charisma, agapē, anastasis',
      facts: [
        { label: 'χάρισμα · charisma', text: '“Dom da graça”.', references: ['1Co 12.4'] },
        { label: 'ἀγάπη · agapē', text: '“Amor”.', references: ['1Co 13'] },
        { label: 'ἀνάστασις · anastasis', text: '“Ressurreição”.', references: ['1Co 15.12–13'] },
      ],
    },
    themes: {
      summary: 'A cruz, a santidade, os dons e a ressurreição',
      facts: [
        { label: 'A cruz', text: '“Nós pregamos a Cristo crucificado.”', references: ['1Co 1.23'] },
        {
          label: 'Santidade',
          text: 'O corpo é templo do Espírito Santo.',
          references: ['1Co 6.19–20'],
        },
        { label: 'O amor', text: '“O amor é sofredor, é benigno.”', references: ['1Co 13'] },
        {
          label: 'A ressurreição',
          text: '“Se Cristo não ressuscitou, é vã a vossa fé.”',
          references: ['1Co 15.17', '1Co 15.20'],
        },
        {
          label: 'A Ceia',
          text: 'Ordenança deixada pelo Senhor, em memória dele, até que venha.',
          references: ['1Co 11.23–26'],
        },
        {
          label: 'Cristo no livro',
          text: 'O fundamento da Igreja, as primícias da ressurreição.',
          references: ['1Co 3.11', '1Co 15.20'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O Espírito revela as coisas de Deus, habita no crente e distribui os dons a cada um como quer.',
          references: ['1Co 2.10–14', '1Co 3.16', '1Co 12.4–11'],
        },
      ],
    },
    interpretation: {
      summary: 'Os dons, as mulheres no culto, o véu e o batismo pelos mortos',
      facts: [
        {
          label: 'Os dons hoje',
          text: 'Os dons espirituais continuam na Igreja até a volta de Cristo; o que é perfeito ainda não veio.',
          references: ['1Co 1.7', '1Co 13.8–12', '1Co 14.1'],
        },
        {
          label: 'Línguas e profecia',
          text: 'Devem ser exercidas com ordem e edificação, com interpretação.',
          references: ['1Co 14.26–33', '1Co 14.39–40'],
        },
        {
          label: '“As mulheres estejam caladas”',
          text: 'Uma instrução sobre ordem no culto daquela igreja; a mesma carta mostra mulheres orando e profetizando. O texto não afirma o pastorado feminino.',
          references: ['1Co 14.34–35', '1Co 11.5'],
        },
        {
          label: 'O véu',
          text: 'Era costume da época; o princípio é a ordem e o respeito no culto.',
          references: ['1Co 11.2–16'],
        },
        {
          label: 'O batismo pelos mortos',
          text: 'Texto difícil, com várias leituras; Paulo apenas cita a prática para provar a ressurreição, sem aprová-la.',
          certainty: 'debated',
          references: ['1Co 15.29'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
