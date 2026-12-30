'use client';

import { useLogoAnimation } from './hooks/useLogoAnimation';

// STYLES
import { LogoContainer, Parki, Trek } from './Logo.Styles';

const SPLASHES = Array.from({ length: 12 }, (_, i) => i + 1);

export default function Logo() {
  const { container } = useLogoAnimation();

  return (
    <LogoContainer ref={container}>
      {/* PROJECTIONS DE PEINTURE */}
      {SPLASHES.map((number) => (
        <span
          key={number}
          className={`paint-splash splash-${number}`}
          aria-hidden="true"
        />
      ))}

      <Parki className="paint-text paint-parki" gutterBottom>
        PARKI
      </Parki>

      <Trek className="paint-text paint-trek" gutterBottom>
        TREK
      </Trek>
    </LogoContainer>
  );
}
