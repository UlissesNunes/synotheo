import { type BookStudy } from './BookStudy';

/**
 * Estudo de Rute. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const RUTE_STUDY = {
  slug: 'rute',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Rut, o nome da moabita',
      facts: [
        {
          label: 'Hebraico',
          text: 'רוּת (Rut), o nome da moabita que se une ao povo de Deus.',
          certainty: 'certain',
        },
        { label: 'Grego', text: 'Ῥούθ (Rhouth) (Septuaginta).', certainty: 'certain' },
      ],
    },
    authorship: {
      summary: 'Samuel, segundo a tradição; na monarquia',
      facts: [
        {
          label: 'Autor',
          text: 'Não identificado no texto; a tradição judaica o atribui a Samuel.',
          certainty: 'traditional',
        },
        {
          label: 'Data',
          text: 'Na monarquia, porque a genealogia termina em Davi e o livro explica um costume “antigo”: c. 1000 a.C. ou pouco depois.',
          certainty: 'probable',
          references: ['Rt 4.7', 'Rt 4.22'],
        },
      ],
    },
    audience: {
      summary: 'Israel: as origens da família de Davi',
      facts: [{ label: 'Para quem', text: 'Israel na monarquia: as origens da família de Davi.' }],
    },
    genre: {
      summary: 'Narrativa breve com genealogia',
      facts: [
        { label: 'Narrativa', text: 'Uma narrativa breve e bem construída.' },
        { label: 'Genealogia', text: 'De Perez até Davi.', references: ['Rt 4.18–22'] },
      ],
    },
    context: {
      summary: 'Nos dias dos juízes, em tempo de fome',
      facts: [
        {
          label: 'Período',
          text: '“Nos dias em que os juízes julgavam”, em tempo de fome.',
          references: ['Rt 1.1'],
        },
        {
          label: 'Ambiente',
          text: 'Moabe era um povo hostil a Israel. A Lei previa o resgatador e o casamento de levirato.',
          references: ['Dt 23.3', 'Lv 25.25', 'Dt 25.5–10'],
        },
      ],
    },
    places: {
      summary: 'Belém de Judá e os campos de Moabe',
      facts: [
        { label: 'Belém de Judá', text: 'A cidade de Noemi e de Boaz.', references: ['Rt 1.1'] },
        {
          label: 'Campos de Moabe',
          text: 'Onde a família de Elimeleque viveu.',
          references: ['Rt 1.1–6'],
        },
        { label: 'O campo de Boaz', text: 'Onde Rute respigou.', references: ['Rt 2.3'] },
        { label: 'A eira', text: 'O pedido de resgate.', references: ['Rt 3'] },
        {
          label: 'A porta da cidade',
          text: 'Onde o resgate foi decidido.',
          references: ['Rt 4.1'],
        },
      ],
    },
    structure: {
      summary: 'A volta · o campo · a eira · o resgate',
      facts: [
        { label: '1', text: 'A volta de Noemi e Rute a Belém.' },
        { label: '2', text: 'Rute no campo de Boaz.' },
        { label: '3', text: 'Na eira.' },
        { label: '4', text: 'O resgate, o casamento e a genealogia de Davi.' },
      ],
    },
    keyWords: {
      summary: 'Chesed, go’el',
      facts: [
        {
          label: 'חֶסֶד · chesed',
          text: '“Bondade leal, misericórdia”.',
          references: ['Rt 1.8', 'Rt 2.20', 'Rt 3.10'],
        },
        {
          label: 'גֹּאֵל · go’el',
          text: '“Resgatador”, o parente que redime.',
          references: ['Rt 2.20', 'Rt 3.9', 'Rt 4.14'],
        },
      ],
    },
    themes: {
      summary: 'Providência, bondade leal e redenção',
      facts: [
        { label: 'Providência', text: 'Deus age no comum da vida.', references: ['Rt 2.3'] },
        { label: 'Bondade leal', text: 'A fidelidade de Rute e de Boaz.' },
        {
          label: 'Fé que acolhe',
          text: '“O teu povo é o meu povo, o teu Deus é o meu Deus.”',
          references: ['Rt 1.16'],
        },
        {
          label: 'Redenção',
          text: 'O parente resgatador redime a herança e a família.',
          references: ['Rt 4.9–10'],
        },
        {
          label: 'Cristo no livro',
          text: 'Boaz como tipo do Resgatador; Rute, na genealogia de Jesus.',
          references: ['Mt 1.5'],
        },
        {
          label: 'O Espírito Santo no livro',
          text: 'O livro não menciona o Espírito diretamente; a mão de Deus aparece na providência.',
        },
      ],
    },
    interpretation: {
      summary: 'Uma moabita no povo de Deus',
      facts: [
        {
          label: 'Uma moabita em Israel',
          text: 'Rute é acolhida pela fé e pela conversão ao Deus de Israel, apesar da restrição contra Moabe.',
          references: ['Rt 1.16', 'Dt 23.3'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
