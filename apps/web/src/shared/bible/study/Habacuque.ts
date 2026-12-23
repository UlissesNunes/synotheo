import { type BookStudy } from './BookStudy';

/**
 * Estudo de Habacuque. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const HABACUQUE_STUDY = {
  slug: 'habacuque',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Chavaqquq, “abraço” ou “abraçar”',
      facts: [
        {
          label: 'Hebraico',
          text: 'חֲבַקּוּק (Chavaqquq), provavelmente de “abraçar”.',
          certainty: 'probable',
        },
        { label: 'Grego', text: 'Ἀμβακούμ (Ambakoum) (Septuaginta).', certainty: 'certain' },
        {
          label: 'Os Doze',
          text: 'Na Bíblia hebraica, os 12 Profetas Menores formavam um só rolo, “os Doze”. “Menores” se refere ao tamanho, não à importância.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Habacuque, c. 607 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'O profeta Habacuque.',
          certainty: 'certain',
          references: ['Hc 1.1'],
        },
        {
          label: 'Data',
          text: 'c. 607 a.C., pouco antes da invasão babilônica.',
          certainty: 'probable',
          references: ['Hc 1.6'],
        },
      ],
    },
    audience: {
      summary: 'Judá; o justo que pergunta “até quando?”',
      facts: [
        { label: 'Para quem', text: 'Judá, e todo o crente que não entende os caminhos de Deus.' },
      ],
    },
    genre: {
      summary: 'Diálogo com Deus e um salmo',
      facts: [
        {
          label: 'Diálogo',
          text: 'O profeta pergunta, e Deus responde.',
          references: ['Hc 1.2', 'Hc 1.5', 'Hc 2.2'],
        },
        {
          label: 'Salmo',
          text: 'A oração do capítulo 3, com indicações musicais.',
          references: ['Hc 3.1', 'Hc 3.19'],
        },
      ],
    },
    context: {
      summary: 'Os caldeus a caminho',
      facts: [
        {
          label: 'Ambiente',
          text: 'Violência e injustiça em Judá; Deus anuncia que usaria os caldeus.',
          references: ['Hc 1.2–6'],
        },
      ],
    },
    places: {
      summary: 'A torre de vigia',
      facts: [
        {
          label: 'A torre de vigia',
          text: 'O profeta espera a resposta de Deus.',
          references: ['Hc 2.1'],
        },
        {
          label: 'Babilônia',
          text: 'Os caldeus, instrumento e depois alvo do juízo.',
          references: ['Hc 1.6', 'Hc 2.6–17'],
        },
      ],
    },
    structure: {
      summary: 'Perguntas · respostas · oração',
      facts: [
        { label: '1', text: 'As duas perguntas.' },
        { label: '2', text: 'A resposta e os cinco “ais”.' },
        { label: '3', text: 'A oração e a fé.' },
      ],
    },
    keyWords: {
      summary: 'Emunah, tsaddiq',
      facts: [
        { label: 'אֱמוּנָה · emunah', text: '“Fé, fidelidade”.', references: ['Hc 2.4'] },
        { label: 'צַדִּיק · tsaddiq', text: '“Justo”.', references: ['Hc 2.4'] },
      ],
    },
    themes: {
      summary: 'O justo viverá pela fé',
      facts: [
        {
          label: 'A fé',
          text: '“O justo pela sua fé viverá.”',
          references: ['Hc 2.4', 'Rm 1.17', 'Gl 3.11', 'Hb 10.38'],
        },
        {
          label: 'A glória de Deus',
          text: 'A terra se encherá do conhecimento da glória do Senhor.',
          references: ['Hc 2.14'],
        },
        {
          label: 'Avivamento',
          text: '“Aviva, ó Senhor, a tua obra no meio dos anos.”',
          references: ['Hc 3.2'],
        },
        {
          label: 'Alegria na prova',
          text: '“Ainda que a figueira não floresça... eu me alegrarei no Senhor.”',
          references: ['Hc 3.17–18'],
        },
        {
          label: 'Cristo no livro',
          text: 'A justificação pela fé em Cristo, citada três vezes no NT.',
          references: ['Rm 1.17'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O livro não fala diretamente do Espírito Santo.',
        },
      ],
    },
    interpretation: {
      summary: 'Habacuque 2.4',
      facts: [
        {
          label: 'Habacuque 2.4',
          text: 'O texto que Paulo usa para ensinar a justificação pela fé, e que marcou a Reforma.',
          references: ['Rm 1.17'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
