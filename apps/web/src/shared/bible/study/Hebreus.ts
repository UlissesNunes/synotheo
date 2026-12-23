import { type BookStudy } from './BookStudy';

/**
 * Estudo de Hebreus. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const HEBREUS_STUDY = {
  slug: 'hebreus',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Pros Hebraious, “Aos Hebreus”',
      facts: [
        {
          label: 'Grego',
          text: 'Πρὸς Ἑβραίους (Pros Hebraious), “Aos Hebreus”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Autor desconhecido; antes de 70 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Desconhecido: o autor não se identifica. A tradição antiga citava Paulo; outras hipóteses são Apolo e Barnabé.',
          certainty: 'debated',
          references: ['Hb 2.3', 'Hb 13.23'],
        },
        {
          label: 'Data',
          text: 'Antes de 70 d.C.: os sacrifícios do templo ainda eram oferecidos.',
          certainty: 'probable',
          references: ['Hb 8.13', 'Hb 10.1–2'],
        },
      ],
    },
    audience: {
      summary: 'Cristãos judeus tentados a voltar atrás',
      facts: [
        {
          label: 'Para quem',
          text: 'Cristãos de origem judaica, perseguidos e tentados a voltar ao sistema antigo.',
          references: ['Hb 10.32–39', 'Hb 13.13'],
        },
      ],
    },
    genre: {
      summary: 'Sermão em forma de carta',
      facts: [
        {
          label: 'Palavra de exortação',
          text: 'O autor chama o livro de “palavra de exortação”: doutrina intercalada com advertências.',
          references: ['Hb 13.22', 'Hb 2.1–4'],
        },
      ],
    },
    context: {
      summary: 'Perseguição e desânimo',
      facts: [
        {
          label: 'Ambiente',
          text: 'A pressão para abandonar Cristo e voltar ao judaísmo do templo.',
          references: ['Hb 10.35–39', 'Hb 12.3'],
        },
      ],
    },
    places: {
      summary: 'O tabernáculo e o santuário celestial',
      facts: [
        {
          label: 'O tabernáculo',
          text: 'Figura do verdadeiro santuário.',
          references: ['Hb 9.1–10'],
        },
        {
          label: 'O santuário celestial',
          text: 'Onde Cristo entrou com o seu próprio sangue.',
          references: ['Hb 9.11–12', 'Hb 9.24'],
        },
        { label: 'Sião celestial', text: 'A cidade do Deus vivo.', references: ['Hb 12.22'] },
        {
          label: 'Fora da porta',
          text: 'Jesus sofreu fora da porta.',
          references: ['Hb 13.12–13'],
        },
      ],
    },
    structure: {
      summary: 'Cristo superior · o sacerdócio · a aliança · a fé',
      facts: [
        { label: '1–4', text: 'Cristo superior aos anjos e a Moisés.' },
        { label: '5–7', text: 'O sacerdócio segundo a ordem de Melquisedeque.' },
        { label: '8–10', text: 'A nova aliança e o sacrifício único.' },
        { label: '11–13', text: 'A fé, a perseverança e a vida cristã.' },
      ],
    },
    keyWords: {
      summary: 'Kreittōn, archiereus, pistis',
      facts: [
        {
          label: 'κρείττων · kreittōn',
          text: '“Melhor, superior”.',
          references: ['Hb 1.4', 'Hb 7.22', 'Hb 8.6'],
        },
        { label: 'ἀρχιερεύς · archiereus', text: '“Sumo sacerdote”.', references: ['Hb 4.14'] },
        { label: 'πίστις · pistis', text: '“Fé”.', references: ['Hb 11.1', 'Hb 11.6'] },
      ],
    },
    themes: {
      summary: 'Cristo, o melhor sacerdote, sacrifício e aliança',
      facts: [
        {
          label: 'O Filho',
          text: 'O resplendor da glória de Deus, acima dos anjos.',
          references: ['Hb 1.1–4'],
        },
        {
          label: 'Sumo sacerdote',
          text: 'Tentado em tudo, mas sem pecado; podemos chegar com confiança ao trono da graça.',
          references: ['Hb 4.14–16'],
        },
        {
          label: 'Um só sacrifício',
          text: 'Cristo se ofereceu uma vez para sempre.',
          references: ['Hb 9.26–28', 'Hb 10.10–14'],
        },
        {
          label: 'A fé',
          text: '“Sem fé é impossível agradar a Deus”; a galeria dos heróis da fé.',
          references: ['Hb 11'],
        },
        {
          label: 'Perseverança',
          text: '“Corramos com perseverança, olhando para Jesus.”',
          references: ['Hb 12.1–2'],
        },
        {
          label: 'Cristo no livro',
          text: 'O Filho, o sumo sacerdote eterno e o mediador da nova aliança.',
          references: ['Hb 7.24–25', 'Hb 8.6'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O Espírito fala nas Escrituras, confirma a pregação com dons e testifica a nova aliança; Cristo se ofereceu pelo Espírito eterno.',
          references: ['Hb 2.4', 'Hb 3.7', 'Hb 9.14', 'Hb 10.15'],
        },
      ],
    },
    interpretation: {
      summary: 'A apostasia e Melquisedeque',
      facts: [
        {
          label: 'Hebreus 6.4–6 e 10.26',
          text: 'A salvação é segura em Cristo, mas pode ser perdida pelo abandono deliberado da fé; as advertências são reais.',
          references: ['Hb 6.4–6', 'Hb 10.26–29', 'Hb 3.12–14'],
        },
        {
          label: 'O desviado que se arrepende',
          text: 'O texto trata de quem rejeita a Cristo de forma deliberada e persistente. Quem se desviou e se arrepende é recebido por Deus.',
          references: ['Lc 15.20–24', '1Jo 1.9', 'Tg 5.19–20'],
        },
        {
          label: 'Melquisedeque',
          text: 'Rei e sacerdote histórico, figura de Cristo, sacerdote eterno.',
          references: ['Gn 14.18–20', 'Hb 7.1–3', 'Sl 110.4'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
