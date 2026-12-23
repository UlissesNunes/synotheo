import { type BookStudy } from './BookStudy';

/**
 * Estudo de Marcos. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const MARCOS_STUDY = {
  slug: 'marcos',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Kata Markon, “Segundo Marcos”',
      facts: [
        {
          label: 'Grego',
          text: 'Κατὰ Μᾶρκον (Kata Markon), “Segundo Marcos”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
        {
          label: 'O nome',
          text: 'Marcos (Markos) era o nome romano de João Marcos.',
          certainty: 'certain',
          references: ['At 12.12'],
        },
      ],
    },
    authorship: {
      summary: 'João Marcos, a partir da pregação de Pedro; c. 55–65 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'João Marcos, companheiro de Paulo e Barnabé e depois de Pedro. Papias, no séc. II, diz que ele registrou a pregação de Pedro.',
          certainty: 'traditional',
          references: ['At 12.25', '1Pe 5.13', '2Tm 4.11'],
        },
        {
          label: 'Data',
          text: 'c. 55–65 d.C.: o primeiro dos Evangelhos a ser escrito.',
          certainty: 'probable',
        },
        {
          label: 'A ordem dos Evangelhos',
          text: 'Marcos foi escrito primeiro, e Mateus e Lucas o usaram. A tradição antiga punha Mateus em primeiro lugar.',
          certainty: 'debated',
        },
      ],
    },
    audience: {
      summary: 'Cristãos gentios, provavelmente em Roma',
      facts: [
        {
          label: 'Para quem',
          text: 'Leitores gentios: Marcos explica os costumes judaicos e traduz palavras em aramaico.',
          references: ['Mc 7.3–4', 'Mc 5.41'],
        },
      ],
    },
    genre: {
      summary: 'Evangelho rápido, centrado na ação',
      facts: [
        {
          label: 'Evangelho',
          text: 'Um relato curto e cheio de ação; a palavra “logo” aparece dezenas de vezes.',
          references: ['Mc 1.12', 'Mc 1.21'],
        },
      ],
    },
    context: {
      summary: 'A Igreja sob pressão em Roma',
      facts: [
        {
          label: 'Período narrado',
          text: 'Do ministério de João Batista à ressurreição.',
          references: ['Mc 1.4'],
        },
        {
          label: 'Ambiente da escrita',
          text: 'Os cristãos de Roma perto da perseguição de Nero.',
          certainty: 'probable',
        },
      ],
    },
    places: {
      summary: 'Jordão, Cafarnaum, o mar da Galileia, Cesareia de Filipe e Jerusalém',
      facts: [
        { label: 'Jordão', text: 'O batismo de Jesus.', references: ['Mc 1.9'] },
        { label: 'Cafarnaum', text: 'O começo do ministério.', references: ['Mc 1.21'] },
        { label: 'O mar da Galileia', text: 'A tempestade acalmada.', references: ['Mc 4.35–41'] },
        { label: 'Decápolis', text: 'O endemoninhado gadareno.', references: ['Mc 5.1–20'] },
        {
          label: 'Cesareia de Filipe',
          text: 'A confissão de Pedro e o anúncio da cruz.',
          references: ['Mc 8.27–31'],
        },
        { label: 'Jerusalém', text: 'A paixão e a ressurreição.', references: ['Mc 11–16'] },
      ],
    },
    structure: {
      summary: 'Galileia · o caminho · Jerusalém',
      facts: [
        { label: '1.1–13', text: 'A preparação.' },
        { label: '1.14–8.26', text: 'O ministério na Galileia.' },
        { label: '8.27–10.52', text: 'O caminho para Jerusalém e o ensino sobre a cruz.' },
        { label: '11–16', text: 'A última semana, a morte e a ressurreição.' },
      ],
    },
    keyWords: {
      summary: 'Euthys, euangelion, diakoneō',
      facts: [
        { label: 'εὐθύς · euthys', text: '“Logo, imediatamente”.', references: ['Mc 1.10'] },
        {
          label: 'εὐαγγέλιον · euangelion',
          text: '“Evangelho, boa notícia”.',
          references: ['Mc 1.1', 'Mc 1.15'],
        },
        { label: 'διακονέω · diakoneō', text: '“Servir”.', references: ['Mc 10.45'] },
      ],
    },
    themes: {
      summary: 'Jesus, o Servo e o Filho de Deus',
      facts: [
        {
          label: 'O Servo',
          text: '“O Filho do homem não veio para ser servido, mas para servir e dar a sua vida em resgate de muitos.”',
          references: ['Mc 10.45'],
        },
        {
          label: 'O Filho de Deus',
          text: 'Do primeiro verso à confissão do centurião.',
          references: ['Mc 1.1', 'Mc 15.39'],
        },
        {
          label: 'Discipulado',
          text: 'Negar a si mesmo, tomar a cruz e seguir a Jesus.',
          references: ['Mc 8.34'],
        },
        {
          label: 'Autoridade',
          text: 'Sobre a doença, os demônios, a natureza e o pecado.',
          references: ['Mc 2.10', 'Mc 4.41'],
        },
        {
          label: 'Cristo no livro',
          text: 'O Servo sofredor de Isaías, que dá a vida em resgate.',
          references: ['Mc 10.45', 'Is 53'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: '“Ele vos batizará com o Espírito Santo”; a blasfêmia contra o Espírito; o Espírito fala pelos discípulos diante das autoridades.',
          references: ['Mc 1.8', 'Mc 3.29', 'Mc 13.11'],
        },
      ],
    },
    interpretation: {
      summary: 'O final de Marcos',
      facts: [
        {
          label: 'Marcos 16.9–20',
          text: 'O SynoTheo trata o trecho como Escritura. Ele falta nos dois manuscritos gregos mais antigos, mas está na grande maioria das cópias.',
          certainty: 'debated',
          references: ['Mc 16.9–20'],
        },
        {
          label: 'Os sinais (Mc 16.17–18)',
          text: 'Os sinais que acompanham os que creem, como falar novas línguas e curar enfermos, se cumprem em Atos e continuam hoje.',
          references: ['Mc 16.17–18', 'At 2.4', 'At 28.8'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
