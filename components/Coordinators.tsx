'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { COORDINATORS } from '@/lib/content';
import { getAssetPath } from '@/lib/assets';

function getInitials(name: string): string {
  return name
    .replace(/,\s*(PhD|MSc|Dr\.?|Mg\.?)/gi, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

export const Coordinators: React.FC = () => {
  const { content } = useLanguage();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="coordinacion" className="py-20 bg-pale-sage border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-forest mb-2">
            {content.coordinatorsEyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal tracking-tight mb-3">
            {content.coordinatorsTitle}
          </h2>
          <p className="text-sm sm:text-base text-muted">
            {content.coordinatorsText}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {COORDINATORS.map((coord) => {
            const hasFailed = Boolean(failedImages[coord.id]);
            return (
              <figure
                key={coord.id}
                className="p-6 rounded-2xl bg-warm-white border border-line text-center shadow-sm hover:shadow-md transition-all flex flex-col items-center"
              >
                <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-forest/20 mb-4 bg-pale-sage shadow-inner shrink-0 flex items-center justify-center">
                  {hasFailed ? (
                    <div
                      aria-label={coord.name}
                      className="w-full h-full bg-forest text-warm-white flex items-center justify-center font-serif text-2xl tracking-wider"
                    >
                      {getInitials(coord.name)}
                    </div>
                  ) : (
                    <>
                      {coord.headroom && (
                        <img
                          src={getAssetPath(coord.photo)}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover blur-[1px]"
                          style={{ objectPosition: coord.objectPosition || '70% 50%' }}
                          loading="lazy"
                        />
                      )}
                      <img
                        src={getAssetPath(coord.photo)}
                        alt={coord.name}
                        className="relative w-full h-full object-cover"
                        style={{
                          objectPosition: coord.objectPosition || '50% 50%',
                          ...(coord.headroom
                            ? {
                                transform: 'translateY(3%)',
                                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 6%)',
                                maskImage: 'linear-gradient(to bottom, transparent 0%, black 6%)',
                              }
                            : {}),
                        }}
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [coord.id]: true }))
                        }
                      />
                    </>
                  )}
                </div>
                <figcaption>
                  <h3 className="text-base font-bold text-charcoal mb-1 leading-snug">
                    {coord.name}
                  </h3>
                  <p className="text-xs font-medium text-forest">
                    {content.coordinatorRole}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
};
