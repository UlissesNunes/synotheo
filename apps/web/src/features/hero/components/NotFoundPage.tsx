import Link from 'next/link';

import { Logo } from '@/shared/components/Logo';

import { MissingVolume } from './MissingVolume';

export function NotFoundPage() {
  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center px-6 pt-30 pb-20 text-center">
      <div className="pointer-events-none absolute inset-x-0 top-0 flex h-21 items-center justify-center max-md:h-16">
        <Logo />
      </div>

      <MissingVolume className="mb-10" />

      <div className="flex max-w-140 flex-col items-center gap-4.5">
        <p className="label text-muted">404 / Página não encontrada</p>
        <h1 className="font-serif text-[56px] leading-[1.05] tracking-tight max-md:text-[40px]">
          Este volume não está na estante.
        </h1>
        <p className="max-w-[42ch] font-serif text-[17px] leading-normal max-md:text-base">
          O endereço pode ter sido digitado errado, ou a página que você procura não existe por
          aqui.
        </p>
        <Link
          href="/"
          className="label mt-2.5 inline-flex h-11 items-center border border-cobalt px-5 text-cobalt transition-colors hover:bg-cobalt hover:text-white"
        >
          ← Voltar à estante
        </Link>
      </div>
    </main>
  );
}
