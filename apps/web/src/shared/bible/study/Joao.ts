import { type BookStudy } from './BookStudy';

/**
 * Estudo de João. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const JOAO_STUDY = {
  slug: 'joao',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Kata Iōannēn, “Segundo João”',
      facts: [
        {
          label: 'Grego',
          text: 'Κατὰ Ἰωάννην (Kata Iōannēn), “Segundo João”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
        {
          label: 'O nome',
          text: 'João vem do hebraico Yochanan, “o Senhor é gracioso”.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'João, o discípulo amado; c. 85–95 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'João, filho de Zebedeu, “o discípulo a quem Jesus amava”, testemunha ocular.',
          certainty: 'traditional',
          references: ['Jo 21.20', 'Jo 21.24', 'Jo 19.35'],
        },
        {
          label: 'Data',
          text: 'c. 85–95 d.C., em Éfeso, segundo a tradição.',
          certainty: 'probable',
        },
      ],
    },
    audience: {
      summary: 'Crentes e não crentes',
      facts: [
        {
          label: 'Para quem',
          text: '“Para que creiais que Jesus é o Cristo, o Filho de Deus, e para que, crendo, tenhais vida em seu nome.”',
          references: ['Jo 20.31'],
        },
      ],
    },
    genre: {
      summary: 'Evangelho de sinais e discursos',
      facts: [
        {
          label: 'Os sinais',
          text: 'Sete sinais escolhidos, da água transformada em vinho à ressurreição de Lázaro.',
          references: ['Jo 2.11', 'Jo 11.43–44'],
        },
        {
          label: 'Os discursos',
          text: 'Longas conversas e ensinos, como o discurso do cenáculo.',
          references: ['Jo 13–17'],
        },
      ],
    },
    context: {
      summary: 'O fim do séc. I',
      facts: [
        {
          label: 'Período narrado',
          text: 'Do testemunho de João Batista às aparições do ressurreto, com três Páscoas no ministério.',
          references: ['Jo 2.13', 'Jo 6.4', 'Jo 11.55'],
        },
        {
          label: 'Ambiente da escrita',
          text: 'Igrejas da Ásia; ideias que negavam a encarnação de Cristo.',
          certainty: 'probable',
        },
      ],
    },
    places: {
      summary: 'Caná, o templo, Samaria, Betânia, o cenáculo e o mar de Tiberíades',
      facts: [
        { label: 'Caná', text: 'O primeiro sinal.', references: ['Jo 2.1–11'] },
        {
          label: 'O templo',
          text: 'A purificação e as festas.',
          references: ['Jo 2.13–22', 'Jo 7.14'],
        },
        { label: 'O poço de Jacó', text: 'A mulher samaritana.', references: ['Jo 4.5–26'] },
        { label: 'Betesda', text: 'A cura do paralítico.', references: ['Jo 5.2–9'] },
        { label: 'Betânia', text: 'A ressurreição de Lázaro.', references: ['Jo 11'] },
        {
          label: 'O cenáculo',
          text: 'O lava-pés e o discurso de despedida.',
          references: ['Jo 13–17'],
        },
        { label: 'O mar de Tiberíades', text: 'A restauração de Pedro.', references: ['Jo 21'] },
      ],
    },
    structure: {
      summary: 'Prólogo · os sinais · a glória · epílogo',
      facts: [
        { label: '1.1–18', text: 'O prólogo: o Verbo se fez carne.' },
        { label: '1.19–12.50', text: 'O livro dos sinais.' },
        { label: '13–20', text: 'O livro da glória: o cenáculo, a cruz e a ressurreição.' },
        { label: '21', text: 'O epílogo.' },
      ],
    },
    keyWords: {
      summary: 'Logos, pisteuō, zōē aiōnios, egō eimi',
      facts: [
        { label: 'λόγος · logos', text: '“Verbo, Palavra”.', references: ['Jo 1.1', 'Jo 1.14'] },
        { label: 'πιστεύω · pisteuō', text: '“Crer”.', references: ['Jo 3.16', 'Jo 20.31'] },
        { label: 'ζωὴ αἰώνιος · zōē aiōnios', text: '“Vida eterna”.', references: ['Jo 17.3'] },
        { label: 'ἐγώ εἰμι · egō eimi', text: '“Eu sou”.', references: ['Jo 6.35', 'Jo 8.58'] },
      ],
    },
    themes: {
      summary: 'A divindade de Cristo, crer e a vida eterna',
      facts: [
        {
          label: 'O Verbo é Deus',
          text: '“No princípio era o Verbo... e o Verbo era Deus.”',
          references: ['Jo 1.1', 'Jo 20.28'],
        },
        {
          label: 'Crer e viver',
          text: '“Deus amou o mundo de tal maneira...”',
          references: ['Jo 3.16'],
        },
        {
          label: 'Novo nascimento',
          text: '“Necessário vos é nascer de novo.”',
          references: ['Jo 3.3–7'],
        },
        {
          label: 'Amor',
          text: '“Que vos ameis uns aos outros, como eu vos amei.”',
          references: ['Jo 13.34–35'],
        },
        {
          label: 'Cristo no livro',
          text: 'O Verbo encarnado e os sete “Eu sou”: o pão da vida, a luz do mundo, a porta, o bom pastor, a ressurreição e a vida, o caminho, a verdade e a vida, a videira verdadeira.',
          references: [
            'Jo 6.35',
            'Jo 8.12',
            'Jo 10.9',
            'Jo 10.11',
            'Jo 11.25',
            'Jo 14.6',
            'Jo 15.1',
          ],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'Nascer da água e do Espírito; os rios de água viva; o Consolador que ensina, testifica e convence o mundo; Jesus sopra sobre os discípulos.',
          references: ['Jo 3.5', 'Jo 7.38–39', 'Jo 14.16–17', 'Jo 14.26', 'Jo 16.7–13', 'Jo 20.22'],
        },
      ],
    },
    interpretation: {
      summary: 'O “Eu sou” e a mulher adúltera',
      facts: [
        {
          label: '“Antes que Abraão existisse, Eu sou”',
          text: 'Jesus usa o nome com que Deus se revelou a Moisés, e os ouvintes entendem que Ele se declara Deus.',
          references: ['Jo 8.58–59', 'Êx 3.14'],
        },
        {
          label: 'João 7.53–8.11',
          text: 'O SynoTheo trata o trecho como Escritura. Ele falta nos manuscritos gregos mais antigos e aparece em lugares diferentes em algumas cópias.',
          certainty: 'debated',
          references: ['Jo 7.53–8.11'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
