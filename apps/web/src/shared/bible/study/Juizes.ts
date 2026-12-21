import { type BookStudy } from './BookStudy';

/**
 * Estudo de Juízes. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const JUIZES_STUDY = {
  slug: 'juizes',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Shofetim, “Juízes”',
      facts: [
        { label: 'Hebraico', text: 'שֹׁפְטִים (Shofetim), “Juízes”.', certainty: 'certain' },
        { label: 'Grego', text: 'Κριταί (Kritaí), “Juízes” (Septuaginta).', certainty: 'certain' },
      ],
    },
    authorship: {
      summary: 'Samuel, segundo a tradição; início da monarquia',
      facts: [
        {
          label: 'Autor',
          text: 'Não identificado no texto; a tradição judaica o atribui a Samuel.',
          certainty: 'traditional',
        },
        {
          label: 'Data',
          text: 'Já na monarquia (“naqueles dias não havia rei em Israel”), mas antes de Davi tomar Jerusalém, porque os jebuseus ainda viviam lá: c. 1050–1000 a.C.',
          certainty: 'probable',
          references: ['Jz 17.6', 'Jz 21.25', 'Jz 1.21'],
        },
      ],
    },
    audience: {
      summary: 'Israel no início da monarquia',
      facts: [
        {
          label: 'Para quem',
          text: 'Israel no início da monarquia, mostrando a necessidade de um rei justo.',
        },
      ],
    },
    genre: {
      summary: 'Narrativa histórica em ciclos',
      facts: [
        {
          label: 'Narrativa',
          text: 'Histórias organizadas em ciclos que se repetem.',
          references: ['Jz 2.11–19'],
        },
        { label: 'Poesia', text: 'O cântico de Débora.', references: ['Jz 5'] },
      ],
    },
    context: {
      summary: 'Entre Josué e Samuel, c. 1380–1050 a.C.',
      facts: [
        {
          label: 'Período',
          text: 'Entre a morte de Josué e Samuel, c. 1380–1050 a.C.',
          references: ['Jz 11.26'],
        },
        {
          label: 'Ambiente',
          text: 'Israel era oprimido por mesopotâmios, moabitas, cananeus, midianitas, amonitas e filisteus.',
        },
      ],
    },
    places: {
      summary: 'Tabor, Jezreel, Ofra, Timna, Gaza e Siló',
      facts: [
        { label: 'Boquim', text: 'O Anjo do Senhor repreende o povo.', references: ['Jz 2.1'] },
        {
          label: 'Monte Tabor e rio Quisom',
          text: 'A vitória de Débora e Baraque.',
          references: ['Jz 4–5'],
        },
        { label: 'Ofra', text: 'O chamado de Gideão.', references: ['Jz 6.11'] },
        {
          label: 'Vale de Jezreel e fonte de Harode',
          text: 'Os 300 de Gideão.',
          references: ['Jz 6.33', 'Jz 7.1'],
        },
        { label: 'Timna e Gaza', text: 'A história de Sansão.', references: ['Jz 14–16'] },
        { label: 'Dã', text: 'A idolatria dos danitas.', references: ['Jz 18'] },
        {
          label: 'Gibeá de Benjamim',
          text: 'O crime e a guerra contra Benjamim.',
          references: ['Jz 19–20'],
        },
        { label: 'Siló', text: 'Onde estava o tabernáculo.', references: ['Jz 21.19'] },
      ],
    },
    structure: {
      summary: 'O ciclo · os juízes · o caos moral',
      facts: [
        { label: '1.1–3.6', text: 'A conquista incompleta e o ciclo de queda.' },
        {
          label: '3.7–16.31',
          text: 'Os juízes: Otniel, Eúde, Débora, Gideão, Jefté, Sansão e outros.',
        },
        { label: '17–21', text: 'A idolatria e o caos moral.' },
      ],
    },
    keyWords: {
      summary: 'Shafat, yasha, ruach YHWH',
      facts: [
        { label: 'שָׁפַט · shafat', text: '“Julgar, governar, livrar”.', references: ['Jz 2.16'] },
        { label: 'יָשַׁע · yasha', text: '“Salvar”.', references: ['Jz 2.16', 'Jz 2.18'] },
        {
          label: 'רוּחַ יְהוָה · ruach YHWH',
          text: '“O Espírito do Senhor”.',
          references: ['Jz 3.10', 'Jz 6.34', 'Jz 14.6'],
        },
      ],
    },
    themes: {
      summary: 'O ciclo do pecado, a graça e o Espírito que capacita',
      facts: [
        {
          label: 'O ciclo',
          text: 'Pecado, opressão, clamor e livramento.',
          references: ['Jz 2.11–19'],
        },
        { label: 'Graça', text: 'Deus levanta libertadores para um povo infiel.' },
        {
          label: 'Sem rei',
          text: '“Cada um fazia o que parecia reto aos seus olhos.”',
          references: ['Jz 21.25'],
        },
        {
          label: 'Cristo no livro',
          text: 'O Juiz e Libertador perfeito; o Anjo do Senhor, Cristo antes da encarnação.',
          references: ['Jz 6.11–24', 'Jz 13.18–22'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O Espírito do Senhor vem sobre os juízes e os capacita para a missão: Otniel, Gideão, Jefté e Sansão.',
          references: ['Jz 3.10', 'Jz 6.34', 'Jz 11.29', 'Jz 14.6', 'Jz 14.19', 'Jz 15.14'],
        },
      ],
    },
    interpretation: {
      summary: 'Heróis imperfeitos, o Anjo do Senhor e o voto de Jefté',
      facts: [
        {
          label: 'Heróis imperfeitos',
          text: 'O livro narra as falhas dos juízes sem aprová-las; Hebreus lembra a fé desses homens.',
          references: ['Hb 11.32'],
        },
        {
          label: 'O Anjo do Senhor',
          text: 'O SynoTheo adota a leitura de que é Cristo antes da encarnação (uma teofania).',
          references: ['Jz 6.11–24', 'Jz 13.18–22'],
        },
        {
          label: 'O voto de Jefté',
          text: 'Há duas leituras. Uma entende que a filha foi consagrada ao serviço do Senhor, vivendo virgem por toda a vida. Outra entende um sacrifício literal: um voto imprudente, contrário à Lei, que o texto registra sem aprovar.',
          certainty: 'debated',
          references: ['Jz 11.30–40', 'Lv 18.21'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
