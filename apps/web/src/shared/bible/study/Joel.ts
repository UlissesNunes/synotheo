import { type BookStudy } from './BookStudy';

/**
 * Estudo de Joel. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const JOEL_STUDY = {
  slug: 'joel',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Yo’el, “o Senhor é Deus”',
      facts: [
        { label: 'Hebraico', text: 'יוֹאֵל (Yo’el), “o Senhor é Deus”.', certainty: 'certain' },
        { label: 'Grego', text: 'Ἰωήλ (Iōēl) (Septuaginta).', certainty: 'certain' },
        {
          label: 'Os Doze',
          text: 'Na Bíblia hebraica, os 12 Profetas Menores formavam um só rolo, “os Doze”. “Menores” se refere ao tamanho, não à importância.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Joel, filho de Petuel; data incerta',
      facts: [
        {
          label: 'Autor',
          text: 'Joel, filho de Petuel.',
          certainty: 'certain',
          references: ['Jl 1.1'],
        },
        {
          label: 'Data',
          text: 'Duas propostas: no começo do reinado de Joás (c. 835 a.C.) ou depois do exílio (c. 400 a.C.).',
          certainty: 'debated',
        },
      ],
    },
    audience: {
      summary: 'Judá e Jerusalém',
      facts: [
        {
          label: 'Para quem',
          text: 'Judá e Jerusalém, os sacerdotes e os anciãos.',
          references: ['Jl 1.13–14', 'Jl 2.1'],
        },
      ],
    },
    genre: {
      summary: 'Profecia: juízo, arrependimento e promessa',
      facts: [{ label: 'Profecia', text: 'Poesia profética sobre o Dia do Senhor.' }],
    },
    context: {
      summary: 'Uma praga de gafanhotos',
      facts: [
        {
          label: 'Ocasião',
          text: 'Uma praga de gafanhotos e a seca devastam a terra.',
          references: ['Jl 1.4', 'Jl 1.17–20'],
        },
        { label: 'Ambiente', text: 'O culto no templo ainda funcionava.', references: ['Jl 1.9'] },
      ],
    },
    places: {
      summary: 'Sião, o templo e o vale de Josafá',
      facts: [
        { label: 'Sião', text: '“Tocai a buzina em Sião.”', references: ['Jl 2.1'] },
        {
          label: 'O templo',
          text: 'Os sacerdotes choram entre o pórtico e o altar.',
          references: ['Jl 2.17'],
        },
        {
          label: 'O vale de Josafá',
          text: 'O juízo das nações.',
          references: ['Jl 3.2', 'Jl 3.12'],
        },
      ],
    },
    structure: {
      summary: 'Os gafanhotos · o arrependimento · o Espírito · o juízo',
      facts: [
        { label: '1.1–2.11', text: 'A praga e o Dia do Senhor.' },
        { label: '2.12–27', text: 'O chamado ao arrependimento e a restauração.' },
        { label: '2.28–32', text: 'O derramamento do Espírito.' },
        { label: '3', text: 'O juízo das nações e a bênção de Judá.' },
      ],
    },
    keyWords: {
      summary: 'Yom YHWH, shafakh, ruach',
      facts: [
        {
          label: 'יוֹם יְהוָה · yom YHWH',
          text: '“O Dia do Senhor”.',
          references: ['Jl 1.15', 'Jl 2.31'],
        },
        { label: 'שָׁפַךְ · shafakh', text: '“Derramar”.', references: ['Jl 2.28'] },
        { label: 'רוּחַ · ruach', text: '“Espírito”.', references: ['Jl 2.28–29'] },
      ],
    },
    themes: {
      summary: 'Arrependimento, restauração e o Espírito sobre toda carne',
      facts: [
        {
          label: 'Arrependimento',
          text: '“Rasgai o vosso coração, e não as vossas vestes.”',
          references: ['Jl 2.12–13'],
        },
        {
          label: 'Restauração',
          text: '“Restituir-vos-ei os anos que foram consumidos pelo gafanhoto.”',
          references: ['Jl 2.25'],
        },
        {
          label: 'O Dia do Senhor',
          text: 'O juízo e a salvação nos últimos dias.',
          references: ['Jl 2.31–32'],
        },
        {
          label: 'Cristo no livro',
          text: '“Todo aquele que invocar o nome do Senhor será salvo”, aplicado a Cristo.',
          references: ['Jl 2.32', 'Rm 10.13'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: '“Derramarei o meu Espírito sobre toda a carne”: filhos e filhas profetizarão, e também servos e servas.',
          references: ['Jl 2.28–29'],
        },
      ],
    },
    interpretation: {
      summary: 'Joel 2.28 e o Pentecostes',
      facts: [
        {
          label: 'O Pentecostes',
          text: 'Pedro diz: “isto é o que foi dito pelo profeta Joel”. A promessa se cumpriu em Atos 2, continua hoje para todos os que Deus chamar, e terá o seu cumprimento pleno no fim.',
          references: ['At 2.16–21', 'At 2.39'],
        },
        {
          label: 'Os gafanhotos',
          text: 'Uma praga real, que serve de figura do juízo maior do Dia do Senhor.',
          references: ['Jl 1.4', 'Jl 2.1–11'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
