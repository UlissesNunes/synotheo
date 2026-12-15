'use client';

import Link from 'next/link';
import { useLayoutEffect, useRef } from 'react';

import { type BookSlug, getBookBySlug, getNeighbors } from '@/shared/bible';
import { Logo } from '@/shared/components/Logo';
import { usePrefersReducedMotion } from '@/shared/hooks/UsePrefersReducedMotion';

import { playDetailReveal } from '../engine/DetailReveal';
import { BookDetail } from './BookDetail';

/** A página já abre inteira, então o texto sobe quase na hora. */
const PAGE_REVEAL_DELAY_MS = 150;

interface BookPageProps {
  readonly slug: BookSlug;
}

export function BookPage({ slug }: BookPageProps) {
  const book = getBookBySlug(slug);
  const { previous, next } = getNeighbors(book);
  const reducedMotion = usePrefersReducedMotion();

  const containerRef = useRef<HTMLElement>(null);
  const inkRef = useRef<SVGGElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const ink = inkRef.current;
    if (!container || !ink) return;

    return playDetailReveal(container, ink, { reducedMotion, delayMs: PAGE_REVEAL_DELAY_MS });
  }, [slug, reducedMotion]);

  return (
    <main
      ref={containerRef}
      className="relative flex h-svh flex-col bg-sheet pt-27.5 pr-[6vw] pb-24 pl-[7vw] text-ink max-md:h-auto max-md:min-h-svh max-md:px-5.5 max-md:pt-21 max-md:pb-10"
    >
      <Link
        href={`/?livro=${slug}`}
        className="label label-box absolute top-7.75 left-8 z-10 max-md:top-5.25 max-md:left-4"
      >
        ← Estante
      </Link>

      <div className="pointer-events-none absolute inset-x-0 top-0 flex h-21 items-center justify-center max-md:h-16">
        <Logo />
      </div>

      <div className="min-h-0 flex-1">
        <BookDetail book={book} inkRef={inkRef} headingLevel="h1" />
      </div>

      <nav
        aria-label="Livros vizinhos"
        className="absolute inset-x-8 bottom-6.5 flex items-center justify-between max-md:static max-md:mt-6 max-md:border-t max-md:border-ink/15 max-md:pt-2"
      >
        <Link href={`/livros/${previous.slug}`} className="label inline-flex min-h-11 items-center">
          ← {previous.name}
        </Link>
        <Link href={`/livros/${next.slug}`} className="label inline-flex min-h-11 items-center">
          {next.name} →
        </Link>
      </nav>
    </main>
  );
}
