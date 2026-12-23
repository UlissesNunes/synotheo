import { type BookStudy } from './BookStudy';

/**
 * Estudo de 2 Coríntios. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-22 (Regra 3).
 */
export const SEGUNDO_CORINTIOS_STUDY = {
  slug: '2-corintios',
  status: 'approved',
  approvedOn: '2026-12-22',
  sections: {
    originalName: {
      summary: 'Pros Korinthious B, “Segunda aos Coríntios”',
      facts: [
        {
          label: 'Grego',
          text: 'Πρὸς Κορινθίους Β (Pros Korinthious B), “Segunda aos Coríntios”: título acrescentado nas cópias antigas.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Paulo, da Macedônia; c. 56 d.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Paulo, com Timóteo.',
          certainty: 'certain',
          references: ['2Co 1.1'],
        },
        {
          label: 'Data',
          text: 'c. 56 d.C., na Macedônia.',
          certainty: 'probable',
          references: ['2Co 2.13', '2Co 7.5'],
        },
      ],
    },
    audience: {
      summary: 'A igreja de Corinto e os santos da Acaia',
      facts: [
        {
          label: 'Para quem',
          text: 'A igreja de Corinto, depois de um período de conflito com Paulo.',
          references: ['2Co 1.1', '2Co 2.1–4'],
        },
      ],
    },
    genre: {
      summary: 'A carta mais pessoal de Paulo',
      facts: [
        {
          label: 'Carta',
          text: 'Paulo abre o coração e defende o seu ministério contra os “falsos apóstolos”.',
          references: ['2Co 6.11', '2Co 11.13'],
        },
      ],
    },
    context: {
      summary: 'Arrependimento e oposição',
      facts: [
        {
          label: 'Ocasião',
          text: 'A igreja se arrependeu, mas falsos mestres atacavam Paulo.',
          references: ['2Co 7.8–9', '2Co 10–13'],
        },
        {
          label: 'A oferta',
          text: 'A coleta para os pobres de Jerusalém.',
          references: ['2Co 8–9'],
        },
      ],
    },
    places: {
      summary: 'Corinto, Trôade, Macedônia e Damasco',
      facts: [
        {
          label: 'Trôade',
          text: 'Uma porta aberta, mas sem descanso no espírito.',
          references: ['2Co 2.12–13'],
        },
        { label: 'Macedônia', text: 'O consolo com a chegada de Tito.', references: ['2Co 7.5–6'] },
        { label: 'Damasco', text: 'A fuga pelo muro num cesto.', references: ['2Co 11.32–33'] },
      ],
    },
    structure: {
      summary: 'O ministério · a oferta · a defesa',
      facts: [
        { label: '1–7', text: 'O ministério da nova aliança.' },
        { label: '8–9', text: 'A oferta.' },
        { label: '10–13', text: 'A defesa do apostolado.' },
      ],
    },
    keyWords: {
      summary: 'Paraklēsis, diakonia, astheneia',
      facts: [
        { label: 'παράκλησις · paraklēsis', text: '“Consolação”.', references: ['2Co 1.3–4'] },
        {
          label: 'διακονία · diakonia',
          text: '“Ministério”.',
          references: ['2Co 3.8', '2Co 5.18'],
        },
        { label: 'ἀσθένεια · astheneia', text: '“Fraqueza”.', references: ['2Co 12.9'] },
      ],
    },
    themes: {
      summary: 'Consolo, nova aliança, reconciliação e o poder na fraqueza',
      facts: [
        { label: 'Consolo', text: 'O Deus de toda consolação.', references: ['2Co 1.3–4'] },
        {
          label: 'Nova criatura',
          text: '“Se alguém está em Cristo, nova criatura é.”',
          references: ['2Co 5.17'],
        },
        {
          label: 'Reconciliação',
          text: 'O ministério da reconciliação.',
          references: ['2Co 5.18–21'],
        },
        {
          label: 'Generosidade',
          text: '“Deus ama ao que dá com alegria.”',
          references: ['2Co 9.7'],
        },
        {
          label: 'Poder na fraqueza',
          text: '“A minha graça te basta.”',
          references: ['2Co 12.9–10'],
        },
        {
          label: 'Cristo no livro',
          text: '“Aquele que não conheceu pecado, o fez pecado por nós.”',
          references: ['2Co 5.21'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O Espírito é o penhor da herança; onde está o Espírito há liberdade; a bênção trinitária.',
          references: ['2Co 1.22', '2Co 3.17–18', '2Co 13.13'],
        },
      ],
    },
    interpretation: {
      summary: 'O espinho na carne e o terceiro céu',
      facts: [
        {
          label: 'O espinho na carne',
          text: 'Paulo não diz o que era; as leituras incluem uma doença, a perseguição ou um adversário. O ponto é a graça que basta.',
          certainty: 'debated',
          references: ['2Co 12.7–10'],
        },
        {
          label: 'O terceiro céu',
          text: 'Paulo foi arrebatado ao paraíso, numa experiência real.',
          references: ['2Co 12.2–4'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
