import { type BookStudy } from './BookStudy';

/**
 * Estudo de Zacarias. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const ZACARIAS_STUDY = {
  slug: 'zacarias',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Zekharyah, “o Senhor se lembra”',
      facts: [
        {
          label: 'Hebraico',
          text: 'זְכַרְיָה (Zekharyah), “o Senhor se lembra”.',
          certainty: 'certain',
        },
        { label: 'Grego', text: 'Ζαχαρίας (Zacharias) (Septuaginta).', certainty: 'certain' },
        {
          label: 'Os Doze',
          text: 'Na Bíblia hebraica, os 12 Profetas Menores formavam um só rolo, “os Doze”. “Menores” se refere ao tamanho, não à importância.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Zacarias, a partir de 520 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Zacarias, filho de Berequias, de família sacerdotal.',
          certainty: 'certain',
          references: ['Zc 1.1', 'Ne 12.16'],
        },
        {
          label: 'Data',
          text: 'A partir de 520 a.C.; os capítulos 9–14 provavelmente mais tarde em seu ministério.',
          certainty: 'probable',
          references: ['Zc 1.1', 'Zc 7.1'],
        },
      ],
    },
    audience: {
      summary: 'Os que reconstruíam o templo',
      facts: [
        {
          label: 'Para quem',
          text: 'O remanescente em Jerusalém, para animar a obra e apontar para o Messias.',
        },
      ],
    },
    genre: {
      summary: 'Visões, mensagens e profecia apocalíptica',
      facts: [
        { label: 'Visões', text: 'Oito visões noturnas.', references: ['Zc 1–6'] },
        {
          label: 'Oráculos',
          text: 'Duas “sentenças” sobre o futuro.',
          references: ['Zc 9.1', 'Zc 12.1'],
        },
      ],
    },
    context: {
      summary: 'A reconstrução do templo',
      facts: [
        {
          label: 'Ambiente',
          text: 'O mesmo tempo de Ageu; a obra concluída em 516 a.C.',
          references: ['Ed 5.1', 'Ed 6.15'],
        },
      ],
    },
    places: {
      summary: 'Jerusalém e o monte das Oliveiras',
      facts: [
        {
          label: 'Jerusalém',
          text: 'A cidade que Deus escolheu de novo.',
          references: ['Zc 2.12'],
        },
        {
          label: 'O monte das Oliveiras',
          text: 'Onde estarão os pés do Senhor.',
          references: ['Zc 14.4'],
        },
      ],
    },
    structure: {
      summary: 'Visões · jejum · o Rei rejeitado · o Rei que volta',
      facts: [
        { label: '1–6', text: 'As oito visões.' },
        { label: '7–8', text: 'A pergunta sobre o jejum.' },
        { label: '9–11', text: 'O Rei manso e o pastor rejeitado.' },
        { label: '12–14', text: 'O Rei que volta.' },
      ],
    },
    keyWords: {
      summary: 'Zakhar, tsemach, ruach',
      facts: [
        { label: 'זָכַר · zakhar', text: '“Lembrar”.', references: ['Zc 10.9'] },
        {
          label: 'צֶמַח · tsemach',
          text: '“Renovo”: título do Messias.',
          references: ['Zc 3.8', 'Zc 6.12'],
        },
        { label: 'רוּחַ · ruach', text: '“Espírito”.', references: ['Zc 4.6'] },
      ],
    },
    themes: {
      summary: 'O Messias, o Espírito e a volta do Rei',
      facts: [
        {
          label: 'Pelo Espírito',
          text: '“Não por força nem por violência, mas pelo meu Espírito, diz o Senhor.”',
          references: ['Zc 4.6'],
        },
        {
          label: 'Cristo no livro',
          text: 'O Rei manso montado num jumento; as 30 moedas de prata; aquele a quem traspassaram; o pastor ferido; o Rei que volta ao monte das Oliveiras.',
          references: [
            'Zc 9.9',
            'Mt 21.5',
            'Zc 11.12–13',
            'Mt 27.9–10',
            'Zc 12.10',
            'Jo 19.37',
            'Zc 13.7',
            'Mt 26.31',
            'Zc 14.4',
            'At 1.11–12',
          ],
        },
        {
          label: 'Sacerdote e Rei',
          text: 'O Renovo será sacerdote no seu trono.',
          references: ['Zc 6.12–13', 'Hb 7'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O candelabro e as oliveiras; “derramarei o Espírito de graça e de súplicas”.',
          references: ['Zc 4.1–6', 'Zc 12.10'],
        },
      ],
    },
    interpretation: {
      summary: 'Zacarias 12–14 e o futuro',
      facts: [
        {
          label: 'A volta de Cristo',
          text: 'Os capítulos 12–14 falam da conversão de Israel e da volta de Cristo ao monte das Oliveiras, para reinar.',
          references: ['Zc 12.10', 'Zc 14.4', 'Zc 14.9', 'Rm 11.26'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
