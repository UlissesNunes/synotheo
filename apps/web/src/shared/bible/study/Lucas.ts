import { type BookStudy } from './BookStudy';

/**
 * Estudo de Lucas. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const LUCAS_STUDY = {
  slug: 'lucas',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Kata Loukan, “Segundo Lucas”',
      facts: [
        {
          label: 'Grego',
          text: 'Κατὰ Λουκᾶν (Kata Loukan), “Segundo Lucas”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Lucas, o médico; c. 60–62 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Lucas, “o médico amado”, companheiro de Paulo. Escreveu também Atos, endereçado ao mesmo Teófilo.',
          certainty: 'traditional',
          references: ['Cl 4.14', '2Tm 4.11', 'Lc 1.3', 'At 1.1'],
        },
        { label: 'Data', text: 'c. 60–62 d.C., antes de Atos.', certainty: 'probable' },
      ],
    },
    audience: {
      summary: 'Teófilo e os gentios',
      facts: [
        {
          label: 'Para quem',
          text: 'Teófilo, “para que conheças a certeza das coisas” que lhe foram ensinadas.',
          references: ['Lc 1.3–4'],
        },
      ],
    },
    genre: {
      summary: 'Evangelho em forma de narrativa histórica pesquisada',
      facts: [
        {
          label: 'Narrativa ordenada',
          text: 'Lucas pesquisou tudo com cuidado, desde o princípio, a partir das testemunhas oculares.',
          references: ['Lc 1.1–3'],
        },
        {
          label: 'Cânticos',
          text: 'O Magnificat de Maria, o Benedictus de Zacarias e o Nunc Dimittis de Simeão.',
          references: ['Lc 1.46–55', 'Lc 1.68–79', 'Lc 2.29–32'],
        },
      ],
    },
    context: {
      summary: 'Sob Augusto e Tibério',
      facts: [
        {
          label: 'Período',
          text: 'Do anúncio do nascimento de João Batista à ascensão de Jesus.',
          references: ['Lc 1.5', 'Lc 24.51'],
        },
        {
          label: 'Datas da história',
          text: 'O recenseamento de César Augusto e o 15º ano de Tibério.',
          references: ['Lc 2.1–2', 'Lc 3.1'],
        },
      ],
    },
    places: {
      summary: 'Nazaré, Belém, o templo, Jericó, Jerusalém e Emaús',
      facts: [
        { label: 'Nazaré', text: 'A anunciação e a sinagoga.', references: ['Lc 1.26', 'Lc 4.16'] },
        { label: 'Belém', text: 'O nascimento na manjedoura.', references: ['Lc 2.4–7'] },
        {
          label: 'O templo',
          text: 'Zacarias, a apresentação e Jesus aos 12 anos.',
          references: ['Lc 1.8–11', 'Lc 2.22', 'Lc 2.46'],
        },
        {
          label: 'Samaria',
          text: 'A viagem para Jerusalém passa por ela.',
          references: ['Lc 9.51–53', 'Lc 17.11'],
        },
        { label: 'Jericó', text: 'Zaqueu.', references: ['Lc 19.1–10'] },
        {
          label: 'Emaús',
          text: 'Jesus ressurreto se revela ao partir o pão.',
          references: ['Lc 24.13–35'],
        },
      ],
    },
    structure: {
      summary: 'Nascimentos · Galileia · a viagem · Jerusalém',
      facts: [
        { label: '1–2', text: 'Os nascimentos de João e de Jesus.' },
        { label: '3–4.13', text: 'A preparação.' },
        { label: '4.14–9.50', text: 'O ministério na Galileia.' },
        { label: '9.51–19.27', text: 'A viagem para Jerusalém.' },
        { label: '19.28–24.53', text: 'A paixão, a ressurreição e a ascensão.' },
      ],
    },
    keyWords: {
      summary: 'Sōtēria, sēmeron, chara',
      facts: [
        { label: 'σωτηρία · sōtēria', text: '“Salvação”.', references: ['Lc 19.9'] },
        {
          label: 'σήμερον · sēmeron',
          text: '“Hoje”: hoje nasceu o Salvador, hoje se cumpriu, hoje estarás comigo.',
          references: ['Lc 2.11', 'Lc 4.21', 'Lc 23.43'],
        },
        { label: 'χαρά · chara', text: '“Alegria”.', references: ['Lc 2.10', 'Lc 15.7'] },
      ],
    },
    themes: {
      summary: 'O Salvador de todos, a oração e o Espírito',
      facts: [
        {
          label: 'O Salvador de todos',
          text: '“O Filho do homem veio buscar e salvar o que se havia perdido.”',
          references: ['Lc 19.10'],
        },
        {
          label: 'Os esquecidos',
          text: 'Os pobres, as mulheres, os samaritanos e os pecadores.',
          references: ['Lc 4.18', 'Lc 7.36–50', 'Lc 10.30–37'],
        },
        {
          label: 'A graça',
          text: 'As parábolas da ovelha, da dracma e do filho perdidos.',
          references: ['Lc 15'],
        },
        {
          label: 'Oração',
          text: 'Jesus ora nos momentos decisivos.',
          references: ['Lc 3.21', 'Lc 6.12', 'Lc 22.41–44'],
        },
        {
          label: 'Cristo no livro',
          text: 'O Filho do homem, Salvador, cumpridor de “tudo o que está escrito” na Lei, nos Profetas e nos Salmos.',
          references: ['Lc 24.44'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'João cheio do Espírito desde o ventre; Isabel e Zacarias cheios do Espírito; Jesus, cheio do Espírito, ungido para pregar; o Pai dá o Espírito aos que lhe pedem; a promessa do poder do alto.',
          references: [
            'Lc 1.15',
            'Lc 1.41',
            'Lc 1.67',
            'Lc 4.1',
            'Lc 4.18',
            'Lc 11.13',
            'Lc 24.49',
          ],
        },
      ],
    },
    interpretation: {
      summary: 'Lucas e Atos; a promessa do poder',
      facts: [
        {
          label: 'Uma obra em dois volumes',
          text: 'Lucas conta o que Jesus começou a fazer; Atos, o que Ele continua a fazer pelo Espírito, na Igreja.',
          references: ['At 1.1'],
        },
        {
          label: '“Revestidos de poder”',
          text: 'A promessa de Lucas 24.49 se cumpre no Pentecostes.',
          references: ['Lc 24.49', 'At 1.8', 'At 2.4'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
