import { type BookStudy } from './BookStudy';

/**
 * Estudo de Atos. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const ATOS_STUDY = {
  slug: 'atos',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Praxeis Apostolōn, “Atos dos Apóstolos”',
      facts: [
        {
          label: 'Grego',
          text: 'Πράξεις Ἀποστόλων (Praxeis Apostolōn), “Atos dos Apóstolos”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
        {
          label: 'Outro nome',
          text: 'Muitos o chamam de “Atos do Espírito Santo”, porque o Espírito dirige toda a obra.',
          references: ['At 1.8', 'At 13.2'],
        },
      ],
    },
    authorship: {
      summary: 'Lucas; c. 62 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Lucas, autor do Evangelho; os trechos em “nós” mostram que ele viajou com Paulo.',
          certainty: 'traditional',
          references: ['At 1.1', 'At 16.10–17', 'At 27.1'],
        },
        {
          label: 'Data',
          text: 'c. 62 d.C.: o livro termina com Paulo preso em Roma, ainda vivo, antes da perseguição de Nero.',
          certainty: 'probable',
          references: ['At 28.30–31'],
        },
      ],
    },
    audience: {
      summary: 'Teófilo e a Igreja',
      facts: [
        {
          label: 'Para quem',
          text: 'Teófilo, como continuação do Evangelho de Lucas.',
          references: ['At 1.1'],
        },
      ],
    },
    genre: {
      summary: 'Narrativa histórica da Igreja',
      facts: [
        {
          label: 'Narrativa',
          text: 'A expansão do evangelho, com discursos de Pedro, Estêvão e Paulo.',
          references: ['At 2.14–40', 'At 7', 'At 17.22–31'],
        },
      ],
    },
    context: {
      summary: 'De c. 30 a 62 d.C., no Império Romano',
      facts: [
        {
          label: 'Período',
          text: 'Da ascensão de Jesus à prisão de Paulo em Roma.',
          references: ['At 1.9', 'At 28.16'],
        },
        {
          label: 'Ambiente',
          text: 'A Igreja nasce entre os judeus e alcança os gentios pelas estradas do império.',
          references: ['At 11.19–21'],
        },
      ],
    },
    places: {
      summary: 'Jerusalém, Samaria, Damasco, Antioquia, Éfeso, Atenas e Roma',
      facts: [
        { label: 'Jerusalém', text: 'O Pentecostes e a primeira igreja.', references: ['At 2'] },
        {
          label: 'Samaria',
          text: 'Filipe prega, e os samaritanos recebem o Espírito.',
          references: ['At 8.5–17'],
        },
        { label: 'O caminho de Damasco', text: 'A conversão de Saulo.', references: ['At 9.1–19'] },
        {
          label: 'Cesareia',
          text: 'Cornélio, o primeiro gentio a receber o Espírito.',
          references: ['At 10'],
        },
        {
          label: 'Antioquia',
          text: 'Os discípulos chamados cristãos; o envio de Paulo e Barnabé.',
          references: ['At 11.26', 'At 13.1–3'],
        },
        {
          label: 'Filipos, Atenas e Corinto',
          text: 'A segunda viagem missionária.',
          references: ['At 16–18'],
        },
        {
          label: 'Éfeso',
          text: 'Os doze discípulos que recebem o Espírito.',
          references: ['At 19.1–7'],
        },
        {
          label: 'Roma',
          text: 'Paulo prega o Reino “sem impedimento”.',
          references: ['At 28.30–31'],
        },
      ],
    },
    structure: {
      summary: 'Jerusalém · Judeia e Samaria · os confins da terra',
      facts: [
        { label: '1–7', text: 'Jerusalém.', references: ['At 1.8'] },
        { label: '8–12', text: 'Judeia e Samaria.' },
        { label: '13–28', text: 'Até os confins da terra: as viagens de Paulo.' },
      ],
    },
    keyWords: {
      summary: 'Dynamis, martys, ekklēsia',
      facts: [
        { label: 'δύναμις · dynamis', text: '“Poder”.', references: ['At 1.8'] },
        { label: 'μάρτυς · martys', text: '“Testemunha”.', references: ['At 1.8', 'At 22.15'] },
        { label: 'ἐκκλησία · ekklēsia', text: '“Igreja, assembleia”.', references: ['At 2.47'] },
      ],
    },
    themes: {
      summary: 'O Pentecostes, o testemunho e a Igreja',
      facts: [
        { label: 'O Pentecostes', text: 'A promessa do Pai se cumpre.', references: ['At 2.1–4'] },
        {
          label: 'Testemunho',
          text: 'Os discípulos testemunham com ousadia.',
          references: ['At 4.13', 'At 4.31'],
        },
        {
          label: 'A Igreja',
          text: 'Doutrina, comunhão, partir do pão e orações.',
          references: ['At 2.42–47'],
        },
        {
          label: 'Os gentios',
          text: 'O evangelho é para todos os povos; o concílio de Jerusalém.',
          references: ['At 10.34–35', 'At 15'],
        },
        {
          label: 'Cristo no livro',
          text: 'O ressurreto e exaltado, que subiu ao céu e voltará do mesmo modo.',
          references: ['At 1.9–11', 'At 2.32–36'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O batismo no Espírito em Jerusalém, Samaria, Damasco, Cesareia e Éfeso; o Espírito envia, dirige e fala à Igreja.',
          references: [
            'At 2.4',
            'At 8.17',
            'At 9.17',
            'At 10.44–46',
            'At 19.6',
            'At 13.2',
            'At 16.6–7',
          ],
        },
      ],
    },
    interpretation: {
      summary: 'O batismo no Espírito Santo',
      facts: [
        {
          label: 'Distinto da salvação',
          text: 'O batismo no Espírito é uma experiência distinta e posterior à salvação: os samaritanos já tinham crido e sido batizados nas águas quando o receberam.',
          references: ['At 8.12–17', 'At 19.1–6'],
        },
        {
          label: 'A evidência inicial',
          text: 'Falar em outras línguas é a evidência física inicial do batismo no Espírito Santo, como em Jerusalém, Cesareia e Éfeso.',
          references: ['At 2.4', 'At 10.46', 'At 19.6'],
        },
        {
          label: 'Para hoje',
          text: '“A promessa vos diz respeito a vós, a vossos filhos e a todos os que estão longe.”',
          references: ['At 2.39'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
