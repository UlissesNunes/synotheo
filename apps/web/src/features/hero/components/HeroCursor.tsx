import { useEffect, useRef } from 'react';

import { CursorFollower } from '../engine/CursorFollower';

export function HeroCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !window.matchMedia('(pointer: fine)').matches) return;

    const follower = new CursorFollower(element);
    follower.start();

    return () => {
      follower.destroy();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="hero-cursor group pointer-events-none fixed top-0 left-0 z-100 -mt-8 -ml-8 size-16 not-data-visible:invisible pointer-coarse:hidden"
    >
      <span className="absolute inset-0 scale-0 rounded-full bg-cobalt transition-transform duration-400 ease-paper group-data-[state=open]:scale-100" />
      <span className="absolute inset-0 flex scale-0 flex-col items-center justify-center font-sans text-[9px] leading-tight font-semibold tracking-widest text-white uppercase transition-transform duration-350 ease-paper group-data-[state=open]:scale-100">
        <span>Abrir</span>
        <bdi>פְּתַח</bdi>
      </span>
    </div>
  );
}
