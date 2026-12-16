import { BOOK_DIVISIONS } from '@/shared/bible';

import { DIVISION_ART } from '../data/DivisionArt';

interface MissingVolumeProps {
  readonly className?: string;
}

/** As seis divisões, com um espaço vazio no meio: três de cada lado. */
const LEFT_DIVISIONS = BOOK_DIVISIONS.slice(0, 3);
const RIGHT_DIVISIONS = BOOK_DIVISIONS.slice(3);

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
    <div aria-hidden="true" className={`flex items-end gap-2 ${className ?? ''}`}>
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
