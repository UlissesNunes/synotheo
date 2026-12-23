import { type BookStudy } from './BookStudy';

/**
 * Estudo de Sofonias. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const SOFONIAS_STUDY = {
  slug: 'sofonias',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Tsefanyah, “o Senhor esconde”',
      facts: [
        {
          label: 'Hebraico',
          text: 'צְפַנְיָה (Tsefanyah), “o Senhor esconde” ou “o Senhor protege”.',
          certainty: 'probable',
          references: ['Sf 2.3'],
        },
        { label: 'Grego', text: 'Σοφονίας (Sophonias) (Septuaginta).', certainty: 'certain' },
        {
          label: 'Os Doze',
          text: 'Na Bíblia hebraica, os 12 Profetas Menores formavam um só rolo, “os Doze”. “Menores” se refere ao tamanho, não à importância.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Sofonias, no reinado de Josias',
      facts: [
        {
          label: 'Autor',
          text: 'Sofonias, trineto de Ezequias, provavelmente o rei.',
          certainty: 'certain',
          references: ['Sf 1.1'],
        },
        {
          label: 'Data',
          text: 'O reinado de Josias, c. 630 a.C., provavelmente antes da reforma de 622 a.C.',
          certainty: 'probable',
          references: ['Sf 1.1', 'Sf 1.4–5'],
        },
      ],
    },
    audience: {
      summary: 'Judá e Jerusalém',
      facts: [
        {
          label: 'Para quem',
          text: 'Judá e Jerusalém, ainda cheios de idolatria.',
          references: ['Sf 1.4'],
        },
      ],
    },
    genre: {
      summary: 'Profecia sobre o Dia do Senhor',
      facts: [{ label: 'Profecia', text: 'Juízo universal e restauração.' }],
    },
    context: {
      summary: 'Antes da reforma de Josias',
      facts: [
        {
          label: 'Ambiente',
          text: 'Depois de Manassés e Amom: Baal, as hostes do céu e Moloque.',
          references: ['Sf 1.4–5'],
        },
      ],
    },
    places: {
      summary: 'Jerusalém e as nações',
      facts: [
        {
          label: 'Jerusalém',
          text: 'A cidade rebelde e depois restaurada.',
          references: ['Sf 3.1', 'Sf 3.14'],
        },
        {
          label: 'As nações',
          text: 'Filístia, Moabe, Amom, Etiópia e Assíria.',
          references: ['Sf 2.4–15'],
        },
      ],
    },
    structure: {
      summary: 'O Dia do Senhor · as nações · a restauração',
      facts: [
        { label: '1', text: 'O Dia do Senhor sobre Judá.' },
        { label: '2–3.8', text: 'As nações e Jerusalém.' },
        { label: '3.9–20', text: 'A restauração e a alegria.' },
      ],
    },
    keyWords: {
      summary: 'Yom YHWH, she’erit',
      facts: [
        { label: 'יוֹם יְהוָה · yom YHWH', text: '“O Dia do Senhor”.', references: ['Sf 1.14'] },
        { label: 'שְׁאֵרִית · she’erit', text: '“Remanescente”.', references: ['Sf 3.13'] },
      ],
    },
    themes: {
      summary: 'O Dia do Senhor e o Deus que se alegra no seu povo',
      facts: [
        {
          label: 'O Dia do Senhor',
          text: '“O grande dia do Senhor está perto.”',
          references: ['Sf 1.14–16'],
        },
        {
          label: 'Buscar ao Senhor',
          text: '“Buscai ao Senhor, vós todos os mansos da terra.”',
          references: ['Sf 2.3'],
        },
        {
          label: 'Alegria de Deus',
          text: '“Ele se deleitará em ti com alegria.”',
          references: ['Sf 3.17'],
        },
        {
          label: 'Cristo no livro',
          text: 'O Rei de Israel, o Senhor, no meio do seu povo.',
          references: ['Sf 3.15', 'Jo 1.49'],
        },
        { label: 'O Espírito Santo no livro', text: 'O livro não fala do Espírito Santo.' },
      ],
    },
    interpretation: {
      summary: 'O Dia do Senhor',
      facts: [
        {
          label: 'Cumprimento',
          text: 'Teve cumprimento na queda de Jerusalém e terá o seu cumprimento final no fim dos tempos.',
          references: ['Sf 1.14–18', '2Pe 3.10'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
