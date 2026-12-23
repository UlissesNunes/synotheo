import { type BookStudy } from './BookStudy';

/**
 * Estudo de Números. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-20 (Regra 3).
 */
export const NUMEROS_STUDY = {
  slug: 'numeros',
  status: 'approved',
  approvedOn: '2026-12-20',
  sections: {
    originalName: {
      summary: 'Bemidbar, “No deserto”',
      facts: [
        {
          label: 'Hebraico',
          text: 'בְּמִדְבַּר (Bemidbar), “No deserto”.',
          certainty: 'certain',
          references: ['Nm 1.1'],
        },
        {
          label: 'Grego',
          text: 'Ἀριθμοί (Arithmoí), “números”, por causa dos dois censos.',
          certainty: 'certain',
          references: ['Nm 1', 'Nm 26'],
        },
      ],
    },
    authorship: {
      summary: 'Moisés, nas planícies de Moabe',
      facts: [
        {
          label: 'Autor',
          text: 'Moisés: “Escreveu Moisés as suas saídas”.',
          certainty: 'traditional',
          references: ['Nm 33.2'],
        },
        {
          label: 'Data',
          text: 'c. 1406 a.C., nas planícies de Moabe.',
          certainty: 'probable',
          references: ['Nm 36.13'],
        },
      ],
    },
    audience: {
      summary: 'A nova geração, diante de Canaã',
      facts: [{ label: 'Para quem', text: 'A nova geração de Israel, prestes a entrar em Canaã.' }],
    },
    genre: {
      summary: 'Narrativa, censos, leis e poesia',
      facts: [
        { label: 'Narrativa', text: 'A história da peregrinação, com censos, leis e listas.' },
        { label: 'Poesia', text: 'Os oráculos de Balaão.', references: ['Nm 23–24'] },
      ],
    },
    context: {
      summary: 'Cerca de 38 anos, do Sinai a Moabe',
      facts: [
        {
          label: 'Período',
          text: 'Cerca de 38 anos de peregrinação, do Sinai às planícies de Moabe.',
          references: ['Nm 10.11', 'Nm 36.13'],
        },
        {
          label: 'Ambiente',
          text: 'Por causa da incredulidade, a geração que saiu do Egito morre no deserto.',
          references: ['Nm 14.29–35'],
        },
      ],
    },
    places: {
      summary: 'Sinai, Parã, Cades-Barneia e Moabe',
      facts: [
        {
          label: 'Deserto do Sinai',
          text: 'O primeiro censo e a organização do acampamento.',
          references: ['Nm 1.1'],
        },
        { label: 'Deserto de Parã', text: 'O início da caminhada.', references: ['Nm 10.12'] },
        { label: 'Quibrote-Hataavá', text: 'A cobiça por carne.', references: ['Nm 11.34'] },
        {
          label: 'Cades-Barneia',
          text: 'O relatório dos espias e a incredulidade.',
          references: ['Nm 13.26'],
        },
        { label: 'Edom', text: 'A passagem negada.', references: ['Nm 20.14–21'] },
        { label: 'Monte Hor', text: 'A morte de Arão.', references: ['Nm 20.22–28'] },
        {
          label: 'Planícies de Moabe',
          text: 'Defronte de Jericó, junto ao Jordão.',
          references: ['Nm 22.1'],
        },
      ],
    },
    structure: {
      summary: 'Sinai · a caminhada · Moabe',
      facts: [
        { label: '1.1–10.10', text: 'A preparação no Sinai.' },
        { label: '10.11–21.35', text: 'Do Sinai a Moabe, com a incredulidade em Cades (13–14).' },
        { label: '22–36', text: 'Nas planícies de Moabe: Balaão e o segundo censo (26).' },
      ],
    },
    keyWords: {
      summary: 'Midbar, nazir, barak',
      facts: [
        { label: 'מִדְבָּר · midbar', text: '“Deserto”.', references: ['Nm 1.1'] },
        {
          label: 'נָזִיר · nazir',
          text: '“Nazireu”, o separado para Deus.',
          references: ['Nm 6.2'],
        },
        { label: 'בָּרַךְ · barakh', text: '“Abençoar”.', references: ['Nm 6.23–24', 'Nm 23.20'] },
      ],
    },
    themes: {
      summary: 'A fidelidade de Deus e o preço da incredulidade',
      facts: [
        {
          label: 'Fidelidade de Deus',
          text: 'Deus permanece fiel diante da infidelidade do povo.',
        },
        {
          label: 'Incredulidade',
          text: 'O preço de não crer na promessa.',
          references: ['Nm 14', 'Hb 3.16–19'],
        },
        {
          label: 'Bênção sacerdotal',
          text: '“O Senhor te abençoe e te guarde.”',
          references: ['Nm 6.24–26'],
        },
        { label: 'Direção', text: 'Deus guia o povo pela nuvem.', references: ['Nm 9.15–23'] },
        {
          label: 'Cristo no livro',
          text: 'A serpente de bronze levantada, a estrela de Jacó e a rocha.',
          references: ['Nm 21.8–9', 'Jo 3.14–15', 'Nm 24.17', 'Nm 20.11', '1Co 10.4'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O Espírito sobre os setenta anciãos, que profetizam, e o desejo de Moisés: “Oxalá todo o povo do Senhor fosse profeta, que o Senhor lhes desse o seu Espírito!”, cumprido no Pentecostes.',
          references: ['Nm 11.25', 'Nm 11.29', 'Jl 2.28', 'At 2.17'],
        },
      ],
    },
    interpretation: {
      summary: 'Balaão e os números dos censos',
      facts: [
        {
          label: 'Balaão',
          text: 'Deus o usou para abençoar Israel, mas o Novo Testamento condena a sua ganância.',
          references: ['Nm 23–24', '2Pe 2.15', 'Jd 11'],
        },
        {
          label: 'Os números',
          text: 'O SynoTheo adota a leitura literal dos censos: 603.550 homens no primeiro e 601.730 no segundo.',
          references: ['Nm 1.46', 'Nm 26.51'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
