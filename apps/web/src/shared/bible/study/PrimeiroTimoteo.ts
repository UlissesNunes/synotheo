import { type BookStudy } from './BookStudy';

/**
 * Estudo de 1 Timóteo. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const PRIMEIRO_TIMOTEO_STUDY = {
  slug: '1-timoteo',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Pros Timotheon A, “Primeira a Timóteo”',
      facts: [
        {
          label: 'Grego',
          text: 'Πρὸς Τιμόθεον Α (Pros Timotheon A), “Primeira a Timóteo”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Paulo; c. 63–64 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Paulo, depois da primeira prisão em Roma.',
          certainty: 'traditional',
          references: ['1Tm 1.1'],
        },
        { label: 'Data', text: 'c. 63–64 d.C.', certainty: 'probable' },
      ],
    },
    audience: {
      summary: 'Timóteo, em Éfeso',
      facts: [
        {
          label: 'Para quem',
          text: 'Timóteo, “verdadeiro filho na fé”, deixado em Éfeso para corrigir falsos mestres.',
          references: ['1Tm 1.2–3'],
        },
      ],
    },
    genre: {
      summary: 'Carta pastoral',
      facts: [
        {
          label: 'Carta',
          text: 'Instruções para a vida e a ordem da igreja.',
          references: ['1Tm 3.14–15'],
        },
      ],
    },
    context: {
      summary: 'Falsos mestres em Éfeso',
      facts: [
        {
          label: 'Ambiente',
          text: 'Fábulas, genealogias e o amor ao dinheiro.',
          references: ['1Tm 1.3–4', '1Tm 6.5–10'],
        },
      ],
    },
    places: {
      summary: 'Éfeso e a Macedônia',
      facts: [
        { label: 'Éfeso', text: 'Onde Timóteo ficou.', references: ['1Tm 1.3'] },
        { label: 'Macedônia', text: 'Para onde Paulo seguiu.', references: ['1Tm 1.3'] },
      ],
    },
    structure: {
      summary: 'A sã doutrina · o culto · os líderes · os grupos da igreja',
      facts: [
        { label: '1', text: 'A sã doutrina.' },
        { label: '2', text: 'A oração e o culto.' },
        { label: '3', text: 'Os bispos e os diáconos.' },
        { label: '4–6', text: 'O ministério de Timóteo e os grupos da igreja.' },
      ],
    },
    keyWords: {
      summary: 'Episkopos, eusebeia, hygiainousa didaskalia',
      facts: [
        { label: 'ἐπίσκοπος · episkopos', text: '“Bispo, supervisor”.', references: ['1Tm 3.1'] },
        { label: 'εὐσέβεια · eusebeia', text: '“Piedade”.', references: ['1Tm 4.8', '1Tm 6.6'] },
        {
          label: 'ὑγιαινούσῃ διδασκαλίᾳ · hygiainousē didaskalia',
          text: '“A sã doutrina”.',
          references: ['1Tm 1.10'],
        },
      ],
    },
    themes: {
      summary: 'A sã doutrina, a liderança e a piedade',
      facts: [
        {
          label: 'Salvação',
          text: '“Cristo Jesus veio ao mundo para salvar os pecadores, dos quais eu sou o principal.”',
          references: ['1Tm 1.15'],
        },
        {
          label: 'Um só mediador',
          text: '“Um só Deus, e um só mediador entre Deus e os homens.”',
          references: ['1Tm 2.5'],
        },
        {
          label: 'Liderança',
          text: 'As qualificações de bispos e diáconos.',
          references: ['1Tm 3.1–13'],
        },
        { label: 'Exemplo', text: '“Ninguém despreze a tua mocidade.”', references: ['1Tm 4.12'] },
        {
          label: 'Contentamento',
          text: '“O amor ao dinheiro é a raiz de toda espécie de males.”',
          references: ['1Tm 6.6–10'],
        },
        {
          label: 'Cristo no livro',
          text: '“Deus se manifestou em carne.”',
          references: ['1Tm 3.16'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: '“O Espírito expressamente diz que nos últimos tempos apostatarão alguns da fé.”',
          references: ['1Tm 4.1'],
        },
      ],
    },
    interpretation: {
      summary: 'A mulher no culto',
      facts: [
        {
          label: '1 Timóteo 2.12',
          text: 'Uma instrução sobre ordem no culto; o texto não afirma o pastorado feminino.',
          references: ['1Tm 2.11–12', '1Co 11.5'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
