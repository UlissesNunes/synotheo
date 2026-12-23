import { type BookStudy } from './BookStudy';

/**
 * Estudo de Jonas. Linha doutrinária: Declaração de Fé da CGADB.
 * Autorizado por Ulisses em 2026-12-21 (Regra 3).
 */
export const JONAS_STUDY = {
  slug: 'jonas',
  status: 'approved',
  approvedOn: '2026-12-21',
  sections: {
    originalName: {
      summary: 'Yonah, “pomba”',
      facts: [
        { label: 'Hebraico', text: 'יוֹנָה (Yonah), “pomba”.', certainty: 'certain' },
        { label: 'Grego', text: 'Ἰωνᾶς (Iōnas) (Septuaginta).', certainty: 'certain' },
        {
          label: 'Os Doze',
          text: 'Na Bíblia hebraica, os 12 Profetas Menores formavam um só rolo, “os Doze”. “Menores” se refere ao tamanho, não à importância.',
          certainty: 'certain',
        },
      ],
    },
    authorship: {
      summary: 'Jonas, filho de Amitai, c. 760 a.C.',
      facts: [
        {
          label: 'Autor',
          text: 'Jonas, filho de Amitai, de Gate-Hefer, profeta no tempo de Jeroboão II.',
          certainty: 'traditional',
          references: ['Jn 1.1', '2Rs 14.25'],
        },
        { label: 'Data', text: 'c. 760 a.C.', certainty: 'probable' },
      ],
    },
    audience: {
      summary: 'Israel, diante da misericórdia de Deus pelas nações',
      facts: [
        {
          label: 'Para quem',
          text: 'Israel, que precisava entender o amor de Deus pelos gentios.',
          references: ['Jn 4.11'],
        },
      ],
    },
    genre: {
      summary: 'Narrativa histórica com uma oração em poesia',
      facts: [
        { label: 'Narrativa', text: 'A história de um profeta, não uma coleção de oráculos.' },
        { label: 'Oração', text: 'O salmo de Jonas no ventre do peixe.', references: ['Jn 2.2–9'] },
      ],
    },
    context: {
      summary: 'A Assíria, inimiga de Israel',
      facts: [
        {
          label: 'Período',
          text: 'O reinado de Jeroboão II, c. 760 a.C.',
          references: ['2Rs 14.25'],
        },
        {
          label: 'Ambiente',
          text: 'Nínive era a grande cidade da Assíria, inimiga cruel de Israel.',
          references: ['Jn 1.2', 'Na 3.1'],
        },
      ],
    },
    places: {
      summary: 'Jope, Társis, o mar e Nínive',
      facts: [
        { label: 'Jope', text: 'O porto onde Jonas foge.', references: ['Jn 1.3'] },
        { label: 'Társis', text: 'O destino da fuga, no extremo oeste.', references: ['Jn 1.3'] },
        {
          label: 'O mar',
          text: 'A tempestade e o grande peixe.',
          references: ['Jn 1.4', 'Jn 1.17'],
        },
        { label: 'Nínive', text: 'A cidade que se arrependeu.', references: ['Jn 3'] },
      ],
    },
    structure: {
      summary: 'A fuga · a oração · a pregação · a lição',
      facts: [
        { label: '1', text: 'A fuga.' },
        { label: '2', text: 'A oração no ventre do peixe.' },
        { label: '3', text: 'A pregação e o arrependimento de Nínive.' },
        { label: '4', text: 'A lição sobre a compaixão de Deus.' },
      ],
    },
    keyWords: {
      summary: 'Dag gadol, chus, nicham',
      facts: [
        { label: 'דָּג גָּדוֹל · dag gadol', text: '“Grande peixe”.', references: ['Jn 1.17'] },
        { label: 'חוּס · chus', text: '“Ter compaixão”.', references: ['Jn 4.10–11'] },
        {
          label: 'נִחַם · nicham',
          text: '“Arrepender-se, desistir”: Deus desiste do mal anunciado.',
          references: ['Jn 3.10'],
        },
      ],
    },
    themes: {
      summary: 'A misericórdia de Deus para todas as nações',
      facts: [
        {
          label: 'Missões',
          text: 'Deus ama as nações e envia o seu mensageiro.',
          references: ['Jn 4.11'],
        },
        {
          label: 'Obediência',
          text: 'Não se foge da presença de Deus.',
          references: ['Jn 1.3', 'Sl 139.7'],
        },
        {
          label: 'Arrependimento',
          text: 'Deus perdoa quem se arrepende.',
          references: ['Jn 3.10'],
        },
        { label: 'Salvação', text: '“Do Senhor vem a salvação.”', references: ['Jn 2.9'] },
        {
          label: 'Cristo no livro',
          text: 'O sinal de Jonas: três dias e três noites, figura da morte e ressurreição de Cristo; e “eis aqui está quem é mais do que Jonas”.',
          references: ['Mt 12.39–41'],
        },
        { label: 'O Espírito Santo no livro', text: 'O livro não fala do Espírito Santo.' },
      ],
    },
    interpretation: {
      summary: 'Um relato histórico',
      facts: [
        {
          label: 'Histórico e literal',
          text: 'O SynoTheo lê Jonas como história real: Jesus fala de Jonas e de Nínive como fatos.',
          references: ['Mt 12.40–41', '2Rs 14.25'],
        },
      ],
    },
  },
} as const satisfies BookStudy;
