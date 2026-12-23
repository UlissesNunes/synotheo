import { type BookDivision } from '@/shared/bible';
import { assertNever } from '@/shared/lib/AssertNever';

interface DivisionOrnamentProps {
  readonly division: BookDivision;
  readonly className?: string;
}

export function DivisionOrnament({ division, className }: DivisionOrnamentProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <OrnamentShape division={division} />
    </svg>
  );
}

/**
 * Um símbolo por divisão, todos no mesmo traço: só contorno, espessura 3, pontas redondas,
 * numa grade de 100 × 100. Quem chama define a cor (currentColor ou stroke).
 */
export function OrnamentShape({ division }: { readonly division: BookDivision }) {
  switch (division) {
    case 'pentateuch':
      // Duas tábuas da lei
      return (
        <>
          <rect x="18" y="20" width="28" height="60" rx="14" />
          <rect x="54" y="20" width="28" height="60" rx="14" />
          <path d="M26 44h12M26 54h12M26 64h12M62 44h12M62 54h12M62 64h12" />
        </>
      );
    case 'history':
      // Muralha com portão
      return (
        <>
          <path d="M18 82V40l16-12 16 12 16-12 16 12v42" />
          <path d="M18 82h64M42 82V62a8 8 0 0 1 16 0v20" />
        </>
      );
    case 'poetry':
      // Lira
      return (
        <>
          <path d="M30 80c-8-30 2-55 20-60 18 5 28 30 20 60" />
          <path d="M30 80h40M40 34v46M50 26v54M60 34v46" />
        </>
      );
    case 'majorProphets':
      // Sol irradiando: a palavra que ilumina
      return (
        <>
          <circle cx="50" cy="50" r="14" />
          <path d="M50 14v12M50 74v12M14 50h12M74 50h12M25 25l8 8M67 67l8 8M75 25l-8 8M33 67l-8 8" />
        </>
      );
    case 'minorProphets':
      // Trombeta (shofar): "Tocai a trombeta em Sião" (Jl 2.1)
      return (
        <>
          <path d="M16 72c24 6 46-4 58-34" />
          <path d="M16 72l4 6" />
          <path d="M74 38c-2-10 4-18 12-20l-2 14c-4 2-7 4-10 6z" />
        </>
      );
    case 'gospels':
      // Cruz com halo
      return (
        <>
          <circle cx="50" cy="38" r="26" opacity="0.4" />
          <path d="M50 14v72M32 36h36" />
        </>
      );
    case 'acts':
      // Chama: o Pentecostes (At 2.3)
      return (
        <>
          <path d="M50 14c4 14 22 24 22 44a22 22 0 0 1-44 0c0-12 6-20 12-26 1 8 4 12 8 14 2-12-1-20 2-32z" />
          <path d="M50 56c3 6 9 9 9 16a9 9 0 0 1-18 0c0-7 6-10 9-16z" />
        </>
      );
    case 'paulineEpistles':
      // Carta selada
      return (
        <>
          <path d="M24 18h42l10 10v54H24z" />
          <path d="M34 38h32M34 48h32M34 58h20" />
          <circle cx="62" cy="70" r="7" />
        </>
      );
    case 'generalEpistles':
      // Rolo: cartas circulares à Igreja dispersa (Tg 1.1; 1Pe 1.1)
      return (
        <>
          <rect x="16" y="20" width="12" height="60" rx="6" />
          <rect x="72" y="20" width="12" height="60" rx="6" />
          <path d="M28 28h44M28 72h44M38 42h24M38 50h24M38 58h14" />
        </>
      );
    case 'revelation':
      // Coroa: o Cristo vencedor, com "muitos diademas" (Ap 19.12)
      return (
        <>
          <path d="M20 70l6-38 14 16 10-26 10 26 14-16 6 38z" />
          <path d="M20 80h60" />
          <circle cx="50" cy="58" r="4" />
        </>
      );
    default:
      return assertNever(division);
  }
}
