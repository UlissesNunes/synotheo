import type { NextConfig } from 'next';

import { BOOK_PARAM } from './src/features/hero/data/BookParam';
import { BIBLE_BOOKS } from './src/shared/bible/BibleBooks';

/**
 * ATENÇÃO: o next.config.ts não entende o atalho @/ do tsconfig.
 * Só importe daqui arquivos que usem imports relativos (./) ou nenhum import.
 */

/** `next build` e `next start` rodam como produção; `next dev`, não. */
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

type Policy = Readonly<Record<string, readonly string[]>>;

/**
 * De onde o navegador pode carregar cada tipo de recurso.
 * 'unsafe-inline' em script-src é necessário para os scripts inline do Next sem nonce.
 * Revisar na Fase 13, quando o editor passar a exibir conteúdo escrito por usuários.
 */
const CONTENT_SECURITY_POLICY = {
  'default-src': ["'self'"],
  'script-src': ["'self'", "'unsafe-inline'"],
  'style-src': ["'self'", "'unsafe-inline'"],
  'img-src': ["'self'", 'data:', 'blob:'],
  'font-src': ["'self'"],
  'connect-src': ["'self'"],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  'frame-ancestors': ["'none'"],
} as const satisfies Policy;

/** { 'default-src': ["'self'"] } → "default-src 'self'" */
function serializePolicy(policy: Policy): string {
  return Object.entries(policy)
    .map(([directive, sources]) => [directive, ...sources].join(' '))
    .join('; ');
}

const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: serializePolicy(CONTENT_SECURITY_POLICY) },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
] as const satisfies readonly { key: string; value: string }[];

/** 'genesis|exodo|…|apocalipse': só um livro válido é reescrito; o resto fica na estante padrão. */
const BOOK_SLUG_PATTERN = BIBLE_BOOKS.map((book) => book.slug).join('|');

const nextConfig: NextConfig = {
  /**
   * NÃO REMOVER: é esta regra que processa o Tailwind (@theme, @utility, classes) no Turbopack.
   * Sem ela, o globals.css chega cru ao navegador e o site fica sem estilos.
   */
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },

  poweredByHeader: false,

  headers() {
    if (!IS_PRODUCTION) return Promise.resolve([]);

    return Promise.resolve([{ source: '/:path*', headers: [...SECURITY_HEADERS] }]);
  },

  /**
   * /?livro=hebreus entrega a versão estática /estante/hebreus, sem mudar o endereço.
   * beforeFiles: roda antes de o Next procurar a página, senão a / (que existe) ganharia sempre.
   */
  rewrites() {
    return Promise.resolve({
      beforeFiles: [
        {
          source: '/',
          has: [{ type: 'query', key: BOOK_PARAM, value: `(?<livro>${BOOK_SLUG_PATTERN})` }],
          destination: '/estante/:livro',
        },
      ],
    });
  },
};

export default nextConfig;
