import { type BookStudy } from './BookStudy';

/**
 * Estudo de Levítico. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-20 (Regra 3).
 */
export const LEVITICO_STUDY = {
  slug: 'levitico',
  status: 'approved',
  approvedOn: '2026-12-20',
  sections: {
    originalName: {
      summary: 'Vayikra, “E chamou”',
      facts: [
        {
          label: 'Hebraico',
          text: 'וַיִּקְרָא (Vayikra), “E chamou”: a primeira palavra do livro.',
          certainty: 'certain',
          references: ['Lv 1.1'],
        },
        {
          label: 'Grego',
          text: 'Λευιτικόν (Leuitikón), “dos levitas”: título dado pela Septuaginta.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Moisés; leis dadas no Sinai',
      facts: [
        {
          label: 'Autor',
          text: 'Moisés. O livro se apresenta como palavras de Deus a Moisés: “Falou o Senhor a Moisés”.',
          certainty: 'traditional',
          references: ['Lv 1.1', 'Lv 4.1'],
        },
        {
          label: 'Data',
          text: 'As leis foram dadas no Sinai em c. 1445 a.C., e o livro foi escrito durante a peregrinação.',
          certainty: 'probable',
        },
      ],
    },
    audience: {
      summary: 'Os sacerdotes e o povo, no Sinai',
      facts: [
        { label: 'Para quem', text: 'Os sacerdotes e o povo de Israel, acampados ao pé do Sinai.' },
      ],
    },
    genre: {
      summary: 'Instruções legais e rituais',
      facts: [
        { label: 'Lei e ritual', text: 'Instruções sobre ofertas, sacerdócio, pureza e festas.' },
        {
          label: 'Narrativa',
          text: 'Poucos trechos narrativos.',
          references: ['Lv 8–10', 'Lv 24.10–23'],
        },
      ],
    },
    context: {
      summary: 'Um mês no Sinai, com o tabernáculo erguido',
      facts: [
        {
          label: 'Período',
          text: 'Cerca de um mês no Sinai, entre o tabernáculo erguido e a partida do povo.',
          references: ['Êx 40.17', 'Nm 1.1'],
        },
        {
          label: 'Ambiente',
          text: 'Os povos vizinhos sacrificavam a muitos deuses; Levítico ordena o culto ao único Deus santo.',
        },
      ],
    },
    places: {
      summary: 'O Sinai, o tabernáculo e o acampamento',
      facts: [
        {
          label: 'Monte Sinai',
          text: 'Onde as leis foram dadas.',
          references: ['Lv 7.38', 'Lv 27.34'],
        },
        {
          label: 'Tabernáculo',
          text: 'O lugar das ofertas e do serviço sacerdotal.',
          references: ['Lv 1.1'],
        },
      ],
    },
    structure: {
      summary: 'Ofertas, sacerdócio, pureza, expiação e santidade',
      facts: [
        { label: '1–7', text: 'As ofertas.' },
        { label: '8–10', text: 'A consagração dos sacerdotes.' },
        { label: '11–15', text: 'Puro e impuro.' },
        { label: '16', text: 'O Dia da Expiação.' },
        { label: '17–27', text: 'A santidade do povo, com as festas (23) e o jubileu (25).' },
      ],
    },
    keyWords: {
      summary: 'Qadosh, kafar, qorban',
      facts: [
        { label: 'קָדוֹשׁ · qadosh', text: '“Santo”.', references: ['Lv 11.44', 'Lv 19.2'] },
        {
          label: 'כָּפַר · kafar',
          text: '“Fazer expiação”.',
          references: ['Lv 16.30', 'Lv 17.11'],
        },
        {
          label: 'קָרְבָּן · qorban',
          text: '“Oferta”, o que se aproxima de Deus.',
          references: ['Lv 1.2'],
        },
      ],
    },
    themes: {
      summary: 'Santidade, expiação e acesso a Deus',
      facts: [
        {
          label: 'Santidade',
          text: '“Sede santos, porque eu sou santo.”',
          references: ['Lv 11.44', '1Pe 1.16'],
        },
        {
          label: 'Expiação',
          text: 'A vida está no sangue, que faz expiação.',
          references: ['Lv 17.11', 'Hb 9.22'],
        },
        { label: 'Acesso a Deus', text: 'O sacerdócio aproxima o povo do Deus santo.' },
        {
          label: 'Amor ao próximo',
          text: '“Amarás o teu próximo como a ti mesmo.”',
          references: ['Lv 19.18', 'Mt 22.39'],
        },
        {
          label: 'Cristo no livro',
          text: 'O Sumo Sacerdote e o sacrifício definitivo; o bode emissário que leva os pecados.',
          references: ['Hb 9.11–14', 'Hb 10.10', 'Lv 16.21–22'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O óleo da unção, que consagrava os sacerdotes, é visto como figura do Espírito Santo, que unge e capacita (leitura tipológica).',
          references: ['Lv 8.12', 'At 10.38', '1Jo 2.20'],
        },
      ],
    },
    interpretation: {
      summary: 'As leis hoje e o “fogo estranho”',
      facts: [
        {
          label: 'As leis hoje',
          text: 'As leis cerimoniais se cumprem em Cristo; os princípios morais permanecem.',
          references: ['Hb 10.1', 'Cl 2.16–17'],
        },
        {
          label: 'O “fogo estranho”',
          text: 'Nadabe e Abiú ofereceram “fogo que ele não lhes ordenara”: desobediência ao modo que Deus estabeleceu para o culto.',
          references: ['Lv 10.1–3'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
