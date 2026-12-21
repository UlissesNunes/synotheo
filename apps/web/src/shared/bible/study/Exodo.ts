import { type BookStudy } from './BookStudy';

/**
 * Estudo de Êxodo. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-20 (Regra 3).
 */
export const EXODO_STUDY = {
  slug: 'exodo',
  status: 'approved',
  approvedOn: '2026-12-20',
  sections: {
    originalName: {
      summary: 'Shemot, “Nomes”',
      facts: [
        {
          label: 'Hebraico',
          text: 'שְׁמוֹת (Shemot), “Nomes”, das palavras de abertura: “Estes são os nomes”.',
          certainty: 'certain',
          references: ['Êx 1.1'],
        },
        {
          label: 'Grego',
          text: 'Ἔξοδος (Éxodos), “saída”: título dado pela Septuaginta.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Moisés, durante a peregrinação no deserto',
      facts: [
        {
          label: 'Autor',
          text: 'Moisés. O próprio livro registra Moisés escrevendo por ordem de Deus, e Jesus cita “o livro de Moisés”.',
          certainty: 'traditional',
          references: ['Êx 17.14', 'Êx 24.4', 'Êx 34.27', 'Mc 12.26'],
        },
        {
          label: 'Data',
          text: 'Entre c. 1446 e 1406 a.C., durante os 40 anos no deserto.',
          certainty: 'probable',
          references: ['1Rs 6.1'],
        },
      ],
    },
    audience: {
      summary: 'A geração liberta do Egito',
      facts: [
        {
          label: 'Para quem',
          text: 'Israel no deserto: o registro da redenção do Egito e da aliança feita no Sinai.',
        },
      ],
    },
    genre: {
      summary: 'Narrativa, lei, poesia e o tabernáculo',
      facts: [
        {
          label: 'Narrativa',
          text: 'Narrativa histórica da libertação e da caminhada até o Sinai.',
        },
        {
          label: 'Lei',
          text: 'Os Dez Mandamentos e o Código da Aliança.',
          references: ['Êx 20.1–17', 'Êx 20.22–23.33'],
        },
        { label: 'Poesia', text: 'O cântico do mar.', references: ['Êx 15.1–18'] },
        {
          label: 'Instruções',
          text: 'O modelo e a construção do tabernáculo.',
          references: ['Êx 25–31', 'Êx 35–40'],
        },
      ],
    },
    context: {
      summary: 'A escravidão no Egito e a saída em c. 1446 a.C.',
      facts: [
        {
          label: 'Período',
          text: 'Israel escravizado por “um novo rei, que não conhecera José”, depois de 430 anos no Egito. A saída aconteceu em c. 1446 a.C.',
          references: ['Êx 1.8', 'Êx 12.40'],
        },
        {
          label: 'Ambiente',
          text: 'O Egito era politeísta, e o faraó era tido por divino. As pragas foram juízo “sobre todos os deuses do Egito”.',
          references: ['Êx 12.12'],
        },
      ],
    },
    places: {
      summary: 'Gósen, Midiã, o Mar Vermelho e o Sinai',
      facts: [
        {
          label: 'Gósen e Ramessés',
          text: 'Onde Israel vivia e trabalhava como escravo.',
          references: ['Êx 1.11', 'Êx 12.37'],
        },
        { label: 'Midiã', text: 'Para onde Moisés fugiu.', references: ['Êx 2.15'] },
        { label: 'Horebe', text: 'O monte da sarça ardente.', references: ['Êx 3.1'] },
        { label: 'Sucote', text: 'A primeira parada depois da saída.', references: ['Êx 12.37'] },
        { label: 'Mar Vermelho', text: 'A travessia em terra seca.', references: ['Êx 14'] },
        {
          label: 'Mara e Elim',
          text: 'A água amarga que se tornou doce e o oásis.',
          references: ['Êx 15.23–27'],
        },
        { label: 'Deserto de Sim', text: 'Onde Deus enviou o maná.', references: ['Êx 16.1'] },
        {
          label: 'Refidim',
          text: 'A água da rocha e a vitória sobre Amaleque.',
          references: ['Êx 17.1–16'],
        },
        {
          label: 'Monte Sinai',
          text: 'Onde Deus deu a lei e fez a aliança.',
          references: ['Êx 19.1–2'],
        },
      ],
    },
    structure: {
      summary: '1–18 libertação · 19–24 aliança · 25–40 tabernáculo',
      facts: [
        { label: '1–18', text: 'A libertação do Egito.' },
        { label: '19–24', text: 'A aliança e a lei no Sinai.' },
        { label: '25–40', text: 'O tabernáculo, com o episódio do bezerro de ouro (32–34).' },
      ],
    },
    keyWords: {
      summary: 'Ehyeh asher ehyeh, pesach, ga’al, mishkan',
      facts: [
        {
          label: 'אֶהְיֶה אֲשֶׁר אֶהְיֶה · ehyeh asher ehyeh',
          text: '“EU SOU O QUE SOU”.',
          references: ['Êx 3.14'],
        },
        {
          label: 'פֶּסַח · pesach',
          text: '“Páscoa”, ligada a “passar por cima”.',
          references: ['Êx 12.11–13'],
        },
        {
          label: 'גָּאַל · ga’al',
          text: '“Redimir, resgatar”.',
          references: ['Êx 6.6', 'Êx 15.13'],
        },
        {
          label: 'מִשְׁכָּן · mishkan',
          text: '“Tabernáculo”, a “habitação” de Deus.',
          references: ['Êx 25.9'],
        },
      ],
    },
    themes: {
      summary: 'Redenção, Páscoa, aliança e a presença de Deus',
      facts: [
        {
          label: 'Redenção',
          text: 'Deus liberta o seu povo com braço estendido.',
          references: ['Êx 6.6'],
        },
        { label: 'Páscoa', text: 'O sangue do cordeiro protege da morte.', references: ['Êx 12'] },
        {
          label: 'Aliança',
          text: 'Os Dez Mandamentos e o pacto no Sinai.',
          references: ['Êx 20.1–17', 'Êx 24'],
        },
        {
          label: 'Presença',
          text: 'Deus habita no meio do povo.',
          references: ['Êx 25.8', 'Êx 40.34'],
        },
        {
          label: 'Cristo no livro',
          text: 'O cordeiro pascal, o maná, a rocha e o tabernáculo.',
          references: [
            '1Co 5.7',
            'Jo 1.29',
            'Jo 6.31–35',
            'Êx 17.6',
            '1Co 10.4',
            'Jo 1.14',
            'Hb 9',
          ],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'Bezalel, “cheio do Espírito de Deus” para realizar a obra do tabernáculo.',
          references: ['Êx 31.3', 'Êx 35.31'],
        },
      ],
    },
    interpretation: {
      summary: 'A data da saída e os números do povo',
      facts: [
        {
          label: 'Data do Êxodo',
          text: 'O SynoTheo adota c. 1446 a.C., a partir dos 480 anos de 1 Reis 6.1.',
          references: ['1Rs 6.1'],
        },
        {
          label: 'Os números',
          text: 'O SynoTheo adota a leitura literal: cerca de 600 mil homens a pé, além das mulheres e crianças.',
          references: ['Êx 12.37'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
