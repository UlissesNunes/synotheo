import { type BookStudy } from './BookStudy';

/**
 * Estudo de Salmos. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const SALMOS_STUDY = {
  slug: 'salmos',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Tehillim, “louvores”',
      facts: [
        { label: 'Hebraico', text: 'תְּהִלִּים (Tehillim), “louvores”.', certainty: 'certain' },
        {
          label: 'Grego',
          text: 'Ψαλμοί (Psalmoi), “cânticos ao som de instrumentos de cordas” (Septuaginta).',
          certainty: 'certain',
          references: ['Lc 20.42'],
        },
      ],
    },
    authorship: {
      summary: 'Davi e outros autores, ao longo de séculos',
      facts: [
        {
          label: 'Autores',
          text: 'Davi (73 salmos pelos títulos), Asafe, os filhos de Coré, Salomão, Moisés, Hemã, Etã e anônimos.',
          certainty: 'certain',
          references: ['Sl 90', 'Sl 72', 'Sl 88', 'Sl 89'],
        },
        {
          label: 'Data',
          text: 'De Moisés (c. 1400 a.C.) até depois do exílio.',
          certainty: 'probable',
          references: ['Sl 90', 'Sl 137'],
        },
      ],
    },
    audience: {
      summary: 'O povo de Deus em culto',
      facts: [
        {
          label: 'Para quem',
          text: 'O culto de Israel no templo, e a oração de cada pessoa diante de Deus.',
        },
      ],
    },
    genre: {
      summary: 'Poesia para cantar e orar',
      facts: [
        {
          label: 'Poesia hebraica',
          text: 'Paralelismo: o segundo verso repete, contrasta ou completa o primeiro.',
          references: ['Sl 19.1'],
        },
        {
          label: 'Tipos',
          text: 'Louvor, lamento, ação de graças, sabedoria, salmos reais e messiânicos.',
        },
        {
          label: 'Selá',
          text: 'Termo musical de sentido incerto, talvez uma pausa.',
          certainty: 'debated',
          references: ['Sl 3.2'],
        },
      ],
    },
    context: {
      summary: 'Cerca de mil anos de vida com Deus',
      facts: [
        {
          label: 'Período',
          text: 'De Moisés ao período depois do exílio, c. 1400–450 a.C.',
          certainty: 'probable',
        },
        {
          label: 'Ambiente',
          text: 'A vida de Davi, o culto no templo e a dor do exílio.',
          references: ['Sl 51', 'Sl 137'],
        },
      ],
    },
    places: {
      summary: 'Sião, o templo e o deserto',
      facts: [
        { label: 'Sião', text: 'A cidade do grande Rei.', references: ['Sl 48.1–2'] },
        { label: 'O templo', text: 'A casa do Senhor.', references: ['Sl 84', 'Sl 122'] },
        { label: 'O deserto', text: 'Davi fugindo, sedento de Deus.', references: ['Sl 63'] },
        { label: 'Os rios da Babilônia', text: 'O lamento do exílio.', references: ['Sl 137.1'] },
      ],
    },
    structure: {
      summary: 'Cinco livros, cada um terminando em doxologia',
      facts: [
        { label: 'Livro I', text: 'Salmos 1–41.', references: ['Sl 41.13'] },
        { label: 'Livro II', text: 'Salmos 42–72.', references: ['Sl 72.18–19'] },
        { label: 'Livro III', text: 'Salmos 73–89.', references: ['Sl 89.52'] },
        { label: 'Livro IV', text: 'Salmos 90–106.', references: ['Sl 106.48'] },
        {
          label: 'Livro V',
          text: 'Salmos 107–150; termina no grande louvor.',
          references: ['Sl 150'],
        },
      ],
    },
    keyWords: {
      summary: 'Halal, chesed, barukh',
      facts: [
        {
          label: 'הַלְלוּ־יָהּ · halelu-Yah',
          text: '“Louvai ao Senhor”.',
          references: ['Sl 150.6'],
        },
        {
          label: 'חֶסֶד · chesed',
          text: '“Misericórdia, amor leal”: “a sua benignidade dura para sempre”.',
          references: ['Sl 136'],
        },
        { label: 'בָּרוּךְ · barukh', text: '“Bendito”.', references: ['Sl 41.13'] },
      ],
    },
    themes: {
      summary: 'Louvor, oração, confiança e o Messias',
      facts: [
        {
          label: 'Louvor',
          text: 'Tudo o que tem fôlego louve ao Senhor.',
          references: ['Sl 150.6'],
        },
        {
          label: 'Oração sincera',
          text: 'Lamento, confissão e clamor diante de Deus.',
          references: ['Sl 13', 'Sl 51'],
        },
        { label: 'Confiança', text: '“O Senhor é o meu pastor.”', references: ['Sl 23', 'Sl 91'] },
        {
          label: 'A Palavra',
          text: 'A lei do Senhor é perfeita.',
          references: ['Sl 1', 'Sl 19.7–11', 'Sl 119'],
        },
        {
          label: 'Cristo no livro',
          text: 'O livro do AT mais citado no NT a respeito de Cristo: o Filho, o sofredor, o Rei e Sacerdote, a pedra rejeitada.',
          references: ['Sl 2.7', 'Sl 16.10', 'Sl 22', 'Sl 110.1–4', 'Sl 118.22', 'Lc 24.44'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: '“Não retires de mim o teu Espírito Santo.”',
          references: ['Sl 51.11', 'Sl 104.30', 'Sl 139.7'],
        },
      ],
    },
    interpretation: {
      summary: 'Os salmos imprecatórios',
      facts: [
        {
          label: 'Os salmos imprecatórios',
          text: 'Clamores por justiça entregues a Deus, não vingança pessoal; o crente hoje ora pelos inimigos.',
          references: ['Sl 109', 'Sl 137.8–9', 'Mt 5.44', 'Rm 12.19'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
