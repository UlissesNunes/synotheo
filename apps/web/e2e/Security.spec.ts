import { expect, test } from '@playwright/test';

const EXPECTED_HEADERS = {
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'referrer-policy': 'strict-origin-when-cross-origin',
} as const;

const EXPECTED_CSP_DIRECTIVES = [
  "default-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
] as const;

const PATHS = ['/', '/livros/genesis', '/livros/genesys'] as const;

test.describe('Segurança', () => {
  for (const path of PATHS) {
    test(`${path} envia os cabeçalhos de segurança`, async ({ request }) => {
      const response = await request.get(path);
      const headers = response.headers();

      for (const [name, value] of Object.entries(EXPECTED_HEADERS)) {
        expect(headers[name], name).toBe(value);
      }
      expect(headers['permissions-policy']).toContain('camera=()');
      expect(headers['x-powered-by']).toBeUndefined();

      const csp = headers['content-security-policy'] ?? '';
      for (const directive of EXPECTED_CSP_DIRECTIVES) {
        expect(csp, directive).toContain(directive);
      }
    });
  }

  test('a CSP não bloqueia nada da estante nem da página do livro', async ({ page }) => {
    const violations: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error' && message.text().includes('Content Security Policy')) {
        violations.push(message.text());
      }
    });

    await page.goto('/');
    const shelf = page.getByRole('region', { name: 'Estante dos livros da Bíblia' });
    await expect(shelf.locator('[data-ready="true"]')).toBeAttached();

    await page.getByRole('button', { name: 'Abrir livro' }).click();
    await expect(page.getByRole('dialog', { name: 'Gênesis' })).toBeVisible();

    await page.goto('/livros/salmos');
    await expect(page.getByRole('heading', { level: 1, name: 'Salmos' })).toBeVisible();

    expect(violations).toEqual([]);
  });
});
