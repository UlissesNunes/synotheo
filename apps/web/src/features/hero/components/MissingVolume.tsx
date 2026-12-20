import { type BookDivision } from '@/shared/bible';

import { DIVISION_ART } from '../data/DivisionArt';

interface MissingVolumeProps {
  readonly className?: string;
}

/**
 * Seis lombadas fixas, três de cada lado do espaço vazio.
 * Fixas de propósito: o desenho não muda de largura se as divisões da Bíblia mudarem
 * (com uma lombada por divisão, as 10 divisões vazavam da tela no iPhone).
 */
const LEFT_DIVISIONS = [
  'pentateuch',
  'history',
  'poetry',
] as const satisfies readonly BookDivision[];
const RIGHT_DIVISIONS = [
  'majorProphets',
  'gospels',
  'paulineEpistles',
] as const satisfies readonly BookDivision[];

function Spine({ color }: { readonly color: string }) {
  return (
    <span
      className="h-42.5 w-7.5 rounded-xs ring-1 ring-ink/10 ring-inset"
      style={{ backgroundColor: color }}
    />
  );
}

/** Uma estante em miniatura com um volume faltando, para a página 404. */
export function MissingVolume({ className }: MissingVolumeProps) {
  return (
    <div aria-hidden="true" className={`flex max-w-full items-end gap-2 ${className ?? ''}`}>
      {LEFT_DIVISIONS.map((division) => (
        <Spine key={division} color={DIVISION_ART[division].background} />
      ))}
      <span className="h-42.5 w-7.5 rounded-xs border-[1.5px] border-dashed border-ink/35" />
      {RIGHT_DIVISIONS.map((division) => (
        <Spine key={division} color={DIVISION_ART[division].background} />
      ))}
    </div>
  );
}
