import { type Ref, useCallback, useImperativeHandle, useLayoutEffect, useRef } from 'react';

import { getBookAt } from '@/shared/bible';
import { Logo } from '@/shared/components/Logo';

import { playDetailReveal } from '../engine/DetailReveal';
import {
  coverFrame,
  FULL_SHEET,
  rectCenter,
  SHEET_CLOSE_MS,
  SHEET_EASING,
  SHEET_OPEN_MS,
  type SheetRect,
  sheetTiming,
  TEXT_RISE_DELAY_MS,
} from '../engine/SheetMotion';
import { BookDetail } from './BookDetail';

/** O que a folha expõe para quem a controla de fora. */
export interface BookSheetHandle {
  /** Fecha com a animação de volta para a capa, como o botão "Fechar". */
  readonly close: () => void;
}

interface BookSheetProps {
  readonly ref?: Ref<BookSheetHandle>;
  readonly bookIndex: number | null;
  readonly reducedMotion: boolean;
  readonly getOriginRect: () => DOMRect | null;
  readonly onClosed: () => void;
}

/** Sem capa para medir, a folha nasce de um ponto no centro da tela. */
function resolveOrigin(rect: DOMRect | null): SheetRect {
  return rect ?? { top: window.innerHeight / 2, left: window.innerWidth / 2, width: 0, height: 0 };
}

export function BookSheet({
  ref,
  bookIndex,
  reducedMotion,
  getOriginRect,
  onClosed,
}: BookSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inkRef = useRef<SVGGElement>(null);
  const closingRef = useRef(false);

  const book = bookIndex === null ? null : getBookAt(bookIndex);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const ink = inkRef.current;
    if (bookIndex === null || !dialog || !ink) return;

    const origin = resolveOrigin(getOriginRect());
    if (!dialog.open) {
      dialog.showModal();
    }

    dialog.style.transformOrigin = rectCenter(origin);
    const sheetAnimation = dialog.animate(
      [coverFrame(origin, window.innerWidth, window.innerHeight), FULL_SHEET],
      sheetTiming(SHEET_OPEN_MS, SHEET_EASING, reducedMotion),
    );

    const stopReveal = playDetailReveal(dialog, ink, {
      reducedMotion,
      delayMs: TEXT_RISE_DELAY_MS,
    });

    return () => {
      stopReveal();
      sheetAnimation.cancel();
    };
  }, [bookIndex, getOriginRect, reducedMotion]);

  const requestClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog?.open || closingRef.current) return;
    closingRef.current = true;

    const origin = resolveOrigin(getOriginRect());
    dialog.style.transformOrigin = rectCenter(origin);

    const animation = dialog.animate(
      [FULL_SHEET, coverFrame(origin, window.innerWidth, window.innerHeight)],
      sheetTiming(SHEET_CLOSE_MS, SHEET_EASING, reducedMotion),
    );
    animation.onfinish = () => {
      dialog.close();
    };
  }, [getOriginRect, reducedMotion]);

  useImperativeHandle(ref, () => ({ close: requestClose }), [requestClose]);

  const handleClose = () => {
    closingRef.current = false;
    for (const animation of dialogRef.current?.getAnimations() ?? []) {
      animation.cancel();
    }
    onClosed();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="book-detail-title"
      className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-y-auto overscroll-contain border-0 bg-sheet p-0 text-ink backdrop:bg-transparent"
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClose={handleClose}
    >
      {book && (
        <>
          {/* Fixo no topo: ao rolar o estudo, "Fechar" continua ao alcance do polegar. */}
          <header className="sticky top-0 z-20 flex h-21 items-center justify-center bg-sheet max-md:h-16">
            <button
              type="button"
              className="label label-box absolute left-8 before:absolute before:-inset-3 max-md:left-4"
              onClick={requestClose}
            >
              Fechar
            </button>
            <div className="pointer-events-none">
              <Logo />
            </div>
          </header>

          <div className="pt-6.5 pr-[6vw] pb-14 pl-[7vw] max-md:px-5.5 max-md:pt-5 max-md:pb-10">
            <BookDetail book={book} inkRef={inkRef} />
          </div>
        </>
      )}
    </dialog>
  );
}
