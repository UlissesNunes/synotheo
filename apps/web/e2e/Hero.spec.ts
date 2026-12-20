import { expect, type Page, test } from '@playwright/test';

/**
 * Abre a estante e espera o motor ficar interativo.
 * O HTML vem pronto do servidor, mas teclado e cliques só funcionam depois que o React
 * hidrata e o ShelfEngine liga os ouvintes; nesse momento ele marca data-ready="true".
 */
async function openShelf(page: Page, path = '/'): Promise<void> {
  await page.goto(path);
  await expectShelfReady(page);
}

async function expectShelfReady(page: Page): Promise<void> {
  const shelf = page.getByRole('region', { name: 'Estante dos livros da Bíblia' });
  await expect(shelf.locator('[data-ready="true"]')).toBeAttached({ timeout: 15_000 });
}

test.describe('Estante', () => {
  test('carrega em Gênesis com os rótulos da marca', async ({ page }) => {
    await openShelf(page);

    await expect(page.getByText('Gênesis, 50 capítulos')).toBeAttached();
    await expect(page.getByRole('button', { name: 'Lei', exact: true })).toHaveCSS(
      'text-transform',
      'uppercase',
    );
  });

  test('a seta do teclado avança um livro', async ({ page }) => {
    await openShelf(page);
    await page.keyboard.press('ArrowRight');

    await expect(page.getByText('Êxodo, 40 capítulos')).toBeAttached();
  });

  test('o botão de play abre a folha e muda o endereço', async ({ page }) => {
    await openShelf(page);
    await page.getByRole('button', { name: 'Abrir livro' }).click();

    const sheet = page.getByRole('dialog', { name: 'Gênesis' });
    await expect(sheet).toBeVisible();
    await expect(page).toHaveURL('/livros/genesis');

    await page.keyboard.press('Escape');
    await expect(sheet).toBeHidden();
    await expect(page).toHaveURL('/');
  });

  test('o Voltar do navegador fecha a folha', async ({ page }) => {
    await openShelf(page);
    await page.getByRole('button', { name: 'Abrir livro' }).click();

    const sheet = page.getByRole('dialog', { name: 'Gênesis' });
    await expect(sheet).toBeVisible();

    await page.goBack();
    await expect(sheet).toBeHidden();
    await expect(page).toHaveURL('/');
  });

  test('clicar na capa abre a folha', async ({ page, isMobile }) => {
    test.skip(isMobile, 'No toque não existe o disco "ABRIR"; o celular usa o botão de play.');

    await openShelf(page);
    const shelf = page.getByRole('region', { name: 'Estante dos livros da Bíblia' });
    const box = await shelf.boundingBox();
    if (!box) throw new Error('A estante não apareceu na tela.');

    const center = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    await page.mouse.move(center.x, center.y);
    await page.mouse.click(center.x, center.y);

    await expect(page.getByRole('dialog', { name: 'Gênesis' })).toBeVisible();
  });
});

test.describe('Página do livro', () => {
  test('mostra o livro e navega para o vizinho', async ({ page }) => {
    await page.goto('/livros/levitico');

    await expect(page.getByRole('heading', { level: 1, name: 'Levítico' })).toBeVisible();
    await expect(page).toHaveTitle('Levítico · SynoTheo');

    // Ordem canônica: Gênesis, Êxodo, Levítico, Números, Deuteronômio.
    await page.getByRole('link', { name: 'Números →' }).click();
    await expect(page).toHaveURL('/livros/numeros');
    await expect(page.getByRole('heading', { level: 1, name: 'Números' })).toBeVisible();
  });

  test('"← Estante" volta com a estante parada no livro', async ({ page }) => {
    await page.goto('/livros/jo');
    await page.getByRole('link', { name: '← Estante' }).click();

    await expectShelfReady(page);
    await expect(page.getByText('Jó, 42 capítulos')).toBeAttached();
    await expect(page).toHaveURL('/');
  });
});

test.describe('Página 404', () => {
  test('aparece para um livro que não existe', async ({ page }) => {
    const response = await page.goto('/livros/genesys');

    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole('heading', { name: 'Este volume não está na estante.' }),
    ).toBeVisible();
    await expect(page).toHaveTitle('Página não encontrada · SynoTheo');
  });
});
