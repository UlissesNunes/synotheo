import { expect, type Page, test } from '@playwright/test';

/** Regra 1: o nosso código termina de responder a cada toque em até 20 ms. */
const MAX_RESPONSE_MS = 20;
/** Conteúdo principal na tela em até 1,2 s, num celular simulado (processador 4x mais lento). */
const MAX_LCP_MS = 1200;
const CPU_SLOWDOWN = 4;
/** Next + React sozinhos já são ~100 KB: limite para não crescer, apertado aos poucos. */
const MAX_HOME_JS_KB = 150;

const CHROMIUM_ONLY = 'A medição usa APIs que só o Chromium (Chrome/Android) tem.';

interface Interaction {
  readonly name: string;
  readonly target: string;
  readonly ms: number;
}

declare global {
  interface Window {
    __interactions?: Interaction[];
  }
}

async function openShelf(page: Page): Promise<void> {
  await page.goto('/');
  const shelf = page.getByRole('region', { name: 'Estante dos livros da Bíblia' });
  await expect(shelf.locator('[data-ready="true"]')).toBeAttached({ timeout: 15_000 });
}

/**
 * Registra cada interação com nome e alvo: do toque até o fim dos nossos handlers.
 * O navegador só reporta eventos com 16 ms ou mais; os mais rápidos já passam na regra.
 */
async function watchInteractions(page: Page): Promise<void> {
  await page.evaluate(() => {
    window.__interactions = [];
    const options = { type: 'event', durationThreshold: 16 } as PerformanceObserverInit;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as PerformanceEventTiming[]) {
        const element = entry.target instanceof Element ? entry.target : null;
        const label = element?.getAttribute('aria-label') ?? element?.textContent ?? '';
        window.__interactions?.push({
          name: entry.name,
          target: `${element?.tagName.toLowerCase() ?? '?'} "${label.trim().slice(0, 24)}"`,
          ms: entry.processingEnd - entry.startTime,
        });
      }
    }).observe(options);
  });
}

function report(label: string, value: string): void {
  test.info().annotations.push({ type: label, description: value });
  process.stdout.write(`  [Regra 1] ${label}: ${value}\n`);
}

test.describe('Desempenho (Regra 1)', { tag: '@perf' }, () => {
  test('toques e teclas respondem em até 20 ms', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', CHROMIUM_ONLY);

    await openShelf(page);
    await watchInteractions(page);

    for (const name of ['Profetas', 'Cartas', 'Lei']) {
      await page.getByRole('button', { name, exact: true }).click();
    }
    for (let step = 0; step < 3; step += 1) {
      await page.keyboard.press('ArrowRight');
    }
    await page.getByRole('button', { name: 'Abrir livro' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');

    // O navegador entrega as medições logo depois do próximo quadro.
    await page.waitForTimeout(500);
    const interactions = await page.evaluate(() => window.__interactions ?? []);
    const slowest = [...interactions].sort((a, b) => b.ms - a.ms).slice(0, 3);
    const summary = slowest.map((i) => `${i.name} em ${i.target} → ${i.ms.toFixed(1)} ms`);

    report('toques mais lentos', summary.join(' | ') || 'nenhum acima de 16 ms');
    expect(slowest[0]?.ms ?? 0, summary.join('\n')).toBeLessThanOrEqual(MAX_RESPONSE_MS);
  });

  for (const path of ['/', '/livros/2-reis'] as const) {
    test(`${path} mostra o conteúdo principal em até 1,2 s`, async ({ page, browserName }) => {
      test.skip(browserName !== 'chromium', CHROMIUM_ONLY);

      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU_SLOWDOWN });
      await page.goto(path);

      const lcp = await page.evaluate(
        () =>
          new Promise<{ ms: number; element: string }>((resolve) => {
            new PerformanceObserver((list) => {
              const last = list.getEntries().at(-1) as LargestContentfulPaint | undefined;
              if (!last) return;
              const element = last.element;
              const name = element
                ? `${element.tagName.toLowerCase()}.${element.className.split(' ')[0] ?? ''}`
                : '?';
              resolve({ ms: last.startTime, element: name });
            }).observe({ type: 'largest-contentful-paint', buffered: true });
            setTimeout(() => {
              resolve({ ms: Number.POSITIVE_INFINITY, element: 'nenhum' });
            }, 5000);
          }),
      );

      report(`LCP ${path}`, `${Math.round(lcp.ms)} ms (elemento: ${lcp.element})`);
      expect(lcp.ms).toBeLessThanOrEqual(MAX_LCP_MS);
    });
  }

  test('a home baixa no máximo 150 KB de JavaScript', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', CHROMIUM_ONLY);

    await page.goto('/', { waitUntil: 'load' });
    // O Next pré-carrega outras páginas depois: conta só o que a home precisou.
    await page.waitForTimeout(1000);

    const bytes = await page.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .filter(
          (entry): entry is PerformanceResourceTiming =>
            entry instanceof PerformanceResourceTiming && entry.initiatorType === 'script',
        )
        .reduce((total, entry) => total + entry.transferSize, 0),
    );
    const kilobytes = bytes / 1024;

    report('JavaScript da home', `${kilobytes.toFixed(1)} KB (comprimido)`);
    expect(kilobytes).toBeLessThanOrEqual(MAX_HOME_JS_KB);
  });
});
