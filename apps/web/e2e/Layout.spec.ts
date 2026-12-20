import { expect, test } from '@playwright/test';

const PATHS = ['/', '/livros/2-reis', '/livros/genesys'] as const;

test.describe('Layout (Regra 1: mobile first)', () => {
  for (const path of PATHS) {
    test(`${path} não vaza para o lado`, async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test('a aba ativa fica inteira na tela', async ({ page }) => {
    await page.goto('/');
    const shelf = page.getByRole('region', { name: 'Estante dos livros da Bíblia' });
    await expect(shelf.locator('[data-ready="true"]')).toBeAttached({ timeout: 15_000 });

    // Gênesis ← Apocalipse: a última aba precisa aparecer sem ninguém rolar a faixa.
    await page.keyboard.press('ArrowLeft');

    const tab = page.getByRole('button', { name: 'Apocalipse', exact: true });
    await expect(tab).toHaveAttribute('aria-pressed', 'true');
    await expect(tab).toBeInViewport({ ratio: 1 });
  });
});
