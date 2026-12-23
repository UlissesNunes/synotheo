import { type BookStudy } from './BookStudy';

/**
 * Estudo de Mateus. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const MATEUS_STUDY = {
  slug: 'mateus',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Kata Matthaion, “Segundo Mateus”',
      facts: [
        {
          label: 'Grego',
          text: 'Κατὰ Ματθαῖον (Kata Matthaion), “Segundo Mateus”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
        {
          label: 'O nome',
          text: 'Mateus vem do hebraico Mattityahu, “dom do Senhor”.',
          certainty: 'probable',
        },
      ],
    },
    authorship: {
      summary: 'Mateus, o publicano; c. 60–70 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Mateus, também chamado Levi, cobrador de impostos chamado por Jesus e um dos Doze. A Igreja antiga é unânime em atribuir-lhe o livro.',
          certainty: 'traditional',
          references: ['Mt 9.9', 'Mc 2.14', 'Mt 10.3'],
        },
        { label: 'Data', text: 'c. 60–70 d.C., depois de Marcos.', certainty: 'probable' },
      ],
    },
    audience: {
      summary: 'Judeus que creram em Jesus',
      facts: [
        {
          label: 'Para quem',
          text: 'Leitores judeus: o livro cita o AT dezenas de vezes e mostra que Jesus é o Messias prometido.',
          references: ['Mt 1.1', 'Mt 5.17'],
        },
      ],
    },
    genre: {
      summary: 'Evangelho com cinco grandes discursos',
      facts: [
        { label: 'Evangelho', text: 'A vida, a morte e a ressurreição de Jesus.' },
        {
          label: 'Cinco discursos',
          text: 'O Sermão do Monte, a missão dos Doze, as parábolas do Reino, a vida da Igreja e o fim dos tempos.',
          references: ['Mt 5–7', 'Mt 10', 'Mt 13', 'Mt 18', 'Mt 24–25'],
        },
      ],
    },
    context: {
      summary: 'Israel sob Roma, c. 6 a.C.–30 d.C.',
      facts: [
        {
          label: 'Período',
          text: 'Do nascimento de Jesus, no fim do reinado de Herodes, o Grande, à ressurreição.',
          references: ['Mt 2.1'],
        },
        {
          label: 'Ambiente',
          text: 'Israel sob o domínio de Roma; fariseus, saduceus e a espera do Messias.',
          references: ['Mt 3.7', 'Mt 22.15–23'],
        },
      ],
    },
    places: {
      summary: 'Belém, Nazaré, Cafarnaum, o monte, Jerusalém e o Gólgota',
      facts: [
        { label: 'Belém', text: 'O nascimento do Rei, filho de Davi.', references: ['Mt 2.1–6'] },
        { label: 'Egito', text: 'A fuga da família.', references: ['Mt 2.13–15'] },
        { label: 'Nazaré', text: 'Onde Jesus cresceu.', references: ['Mt 2.23'] },
        { label: 'Cafarnaum', text: 'A base do ministério na Galileia.', references: ['Mt 4.13'] },
        { label: 'O monte', text: 'O Sermão do Monte.', references: ['Mt 5.1'] },
        { label: 'Cesareia de Filipe', text: 'A confissão de Pedro.', references: ['Mt 16.13–16'] },
        {
          label: 'Jerusalém',
          text: 'A entrada triunfal, a paixão e a ressurreição.',
          references: ['Mt 21', 'Mt 26–28'],
        },
        { label: 'O monte na Galileia', text: 'A Grande Comissão.', references: ['Mt 28.16–20'] },
      ],
    },
    structure: {
      summary: 'Nascimento · Galileia · caminho a Jerusalém · paixão',
      facts: [
        { label: '1–4', text: 'O nascimento e a preparação.' },
        { label: '5–18', text: 'O ministério na Galileia, com os discursos.' },
        { label: '19–25', text: 'O caminho a Jerusalém e o sermão do fim.' },
        { label: '26–28', text: 'A paixão, a ressurreição e a Grande Comissão.' },
      ],
    },
    keyWords: {
      summary: 'Basileia ton ouranon, plēroō, Christos',
      facts: [
        {
          label: 'βασιλεία τῶν οὐρανῶν · basileia tōn ouranōn',
          text: '“O Reino dos céus”.',
          references: ['Mt 4.17'],
        },
        {
          label: 'πληρόω · plēroō',
          text: '“Cumprir”: “para que se cumprisse o que foi dito”.',
          references: ['Mt 1.22', 'Mt 5.17'],
        },
        { label: 'Χριστός · Christos', text: '“Ungido”, o Messias.', references: ['Mt 16.16'] },
      ],
    },
    themes: {
      summary: 'Jesus, o Messias Rei; o Reino; a Igreja e a missão',
      facts: [
        {
          label: 'O Rei',
          text: 'Jesus é o Filho de Davi, o Rei prometido.',
          references: ['Mt 1.1', 'Mt 21.5'],
        },
        {
          label: 'O Reino',
          text: 'O Reino dos céus anunciado e ensinado em parábolas.',
          references: ['Mt 4.17', 'Mt 13'],
        },
        {
          label: 'A Igreja',
          text: 'Cristo edifica a sua Igreja.',
          references: ['Mt 16.18', 'Mt 18.15–20'],
        },
        { label: 'A missão', text: '“Ide, ensinai todas as nações.”', references: ['Mt 28.18–20'] },
        {
          label: 'Cristo no livro',
          text: 'Emanuel, “Deus conosco”, o Rei e o Messias que cumpre a Lei e os Profetas.',
          references: ['Mt 1.23', 'Mt 5.17'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'Jesus é concebido pelo Espírito Santo; o Espírito desce no batismo; Jesus batiza com o Espírito Santo e com fogo; o batismo é em nome do Pai, do Filho e do Espírito Santo.',
          references: ['Mt 1.18–20', 'Mt 3.11', 'Mt 3.16', 'Mt 28.19'],
        },
      ],
    },
    interpretation: {
      summary: 'A pedra, os irmãos de Jesus e Mateus 24',
      facts: [
        {
          label: '“Sobre esta pedra” (Mt 16.18)',
          text: 'A pedra é Cristo, o Filho de Deus que Pedro confessou; o texto não fundamenta o papado.',
          references: ['Mt 16.16–18', '1Co 3.11', '1Pe 2.4–8'],
        },
        {
          label: 'Os irmãos de Jesus',
          text: 'Filhos de Maria e José, nascidos depois de Jesus.',
          references: ['Mt 1.25', 'Mt 13.55–56'],
        },
        {
          label: 'Mateus 24',
          text: 'Teve cumprimento parcial na queda do templo em 70 d.C. e terá o seu cumprimento pleno na volta de Cristo.',
          references: ['Mt 24.1–2', 'Mt 24.29–31'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
