import { type BookStudy } from './BookStudy';

/**
 * Estudo de Jó. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const JO_STUDY = {
  slug: 'jo',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Iyov, o nome do personagem',
      facts: [
        {
          label: 'Hebraico',
          text: 'אִיּוֹב (Iyov), o nome do personagem principal.',
          certainty: 'certain',
        },
        { label: 'Grego', text: 'Ἰώβ (Iōb) (Septuaginta).', certainty: 'certain' },
      ],
    },
    authorship: {
      summary: 'Autor incerto; os fatos são da era patriarcal',
      facts: [
        {
          label: 'Autor',
          text: 'Desconhecido. A tradição judaica cita Moisés; outros sugerem o próprio Jó, Salomão ou Eliú.',
          certainty: 'debated',
        },
        {
          label: 'Os fatos',
          text: 'Da era patriarcal: Jó oferece sacrifícios como chefe da família, vive 140 anos depois da prova e a sua riqueza é medida em rebanhos; o livro não menciona a lei de Moisés.',
          certainty: 'probable',
          references: ['Jó 1.5', 'Jó 42.16'],
        },
      ],
    },
    audience: {
      summary: 'Todo o que sofre sem entender o porquê',
      facts: [
        {
          label: 'Para quem',
          text: 'Os que sofrem, e todos os que perguntam por que o justo sofre.',
        },
      ],
    },
    genre: {
      summary: 'Poesia sapiencial entre prólogo e epílogo em prosa',
      facts: [
        {
          label: 'Prosa e poesia',
          text: 'Prólogo e epílogo em prosa; diálogos em poesia hebraica.',
          references: ['Jó 1–2', 'Jó 42.7–17'],
        },
        { label: 'Sabedoria', text: 'Faz parte dos livros sapienciais.', certainty: 'certain' },
      ],
    },
    context: {
      summary: 'A era patriarcal, na terra de Uz',
      facts: [
        { label: 'Período', text: 'A era patriarcal, c. 2000–1800 a.C.', certainty: 'probable' },
        {
          label: 'Ambiente',
          text: 'Um homem justo e rico, do Oriente, que não era israelita.',
          references: ['Jó 1.1–3'],
        },
      ],
    },
    places: {
      summary: 'Uz, a corte celestial e a tempestade',
      facts: [
        {
          label: 'Uz',
          text: 'A terra de Jó, provavelmente em Edom ou ao norte da Arábia.',
          certainty: 'probable',
          references: ['Jó 1.1', 'Lm 4.21'],
        },
        {
          label: 'A corte celestial',
          text: 'Satanás se apresenta diante de Deus.',
          references: ['Jó 1.6', 'Jó 2.1'],
        },
        {
          label: 'A tempestade',
          text: 'Deus responde a Jó do meio do redemoinho.',
          references: ['Jó 38.1'],
        },
      ],
    },
    structure: {
      summary: 'Prólogo · diálogos · Eliú · Deus fala · epílogo',
      facts: [
        { label: '1–2', text: 'O prólogo: a prova.' },
        { label: '3–31', text: 'Os diálogos com os três amigos.' },
        { label: '32–37', text: 'Os discursos de Eliú.' },
        { label: '38–42.6', text: 'Deus fala do meio da tempestade.' },
        { label: '42.7–17', text: 'O epílogo: a restauração.' },
      ],
    },
    keyWords: {
      summary: 'Satan, tam, go’el',
      facts: [
        {
          label: 'הַשָּׂטָן · hassatan',
          text: '“O adversário”, o acusador.',
          references: ['Jó 1.6'],
        },
        { label: 'תָּם · tam', text: '“Íntegro”.', references: ['Jó 1.1', 'Jó 2.3'] },
        {
          label: 'גֹּאֵל · go’el',
          text: '“Redentor”: “Eu sei que o meu Redentor vive.”',
          references: ['Jó 19.25'],
        },
      ],
    },
    themes: {
      summary: 'A soberania de Deus, o sofrimento do justo e a esperança',
      facts: [
        {
          label: 'Soberania',
          text: 'Satanás só age até onde Deus permite.',
          references: ['Jó 1.12', 'Jó 2.6'],
        },
        {
          label: 'O sofrimento do justo',
          text: 'Nem todo sofrimento é castigo pelo pecado; os amigos erraram ao afirmar isso.',
          references: ['Jó 42.7'],
        },
        {
          label: 'Fé na prova',
          text: '“O Senhor o deu, e o Senhor o tomou; bendito seja o nome do Senhor.”',
          references: ['Jó 1.21'],
        },
        {
          label: 'Ressurreição',
          text: '“Na minha carne verei a Deus.”',
          references: ['Jó 19.25–27'],
        },
        {
          label: 'Restauração',
          text: 'Deus restaura a Jó quando ele ora pelos amigos.',
          references: ['Jó 42.10'],
        },
        {
          label: 'Cristo no livro',
          text: 'O Redentor que vive; o mediador que Jó desejava.',
          references: ['Jó 9.33', 'Jó 19.25', '1Tm 2.5'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: '“O Espírito de Deus me fez, e o sopro do Todo-poderoso me dá vida.”',
          references: ['Jó 33.4', 'Jó 26.13'],
        },
      ],
    },
    interpretation: {
      summary: 'Jó, um homem real; o papel de Satanás',
      facts: [
        {
          label: 'Jó, um homem real',
          text: 'O SynoTheo trata Jó como pessoa histórica: Ezequiel e Tiago o citam como tal.',
          references: ['Ez 14.14', 'Tg 5.11'],
        },
        {
          label: 'Satanás',
          text: 'Um ser pessoal, acusador, limitado pela soberania de Deus.',
          references: ['Jó 1.6–12', 'Ap 12.10'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
