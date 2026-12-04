'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { SITE_CONFIG, SHOW_PUBLIC_DIRECTORY, SHOW_PARTNER_INSTITUTIONS } from '@/lib/content';
import { PARTNER_INSTITUTIONS } from '@/lib/upstreamData';
import { UserPlus, Presentation, ExternalLink, Mail, Copy, Check } from 'lucide-react';

export const Contact: React.FC = () => {
  const { language, content } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <section id="contacto" className="py-20 bg-warm-white border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-wider text-forest mb-2">
            {content.contactTitle}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal tracking-tight mb-4">
            {language === 'es' ? 'Participa en la Red' : 'Get involved'}
          </h2>
          <p className="text-sm sm:text-base text-muted">
            {SHOW_PUBLIC_DIRECTORY
              ? language === 'es'
                ? 'Escríbenos para colaborar, proponer una charla, enviar un evento o sumar tu perfil e institución.'
                : 'Write to us to collaborate, propose a talk, submit an event, or add your profile and institution.'
              : language === 'es'
              ? 'Escríbenos para colaborar, proponer una charla, enviar un evento o conectar con la red.'
              : 'Write to us to collaborate, propose a talk, submit an event, or connect with the network.'}
          </p>
        </div>

        <div className={`grid md:grid-cols-3 gap-6 items-stretch ${SHOW_PARTNER_INSTITUTIONS ? 'mb-14' : ''}`}>
          {/* Card: Unirse a la Red / Perfil oficial */}
          <div id="unete" className="p-7 sm:p-8 rounded-2xl bg-night text-warm-white flex flex-col justify-between shadow-lg">
            <div>
              <div className="w-12 h-12 rounded-xl bg-white/10 text-ochre flex items-center justify-center mb-6">
                <UserPlus className="w-6 h-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-ochre mb-2">
                {content.joinEyebrow}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal mb-3">{content.joinTitle}</h3>
              <p className="text-pale-sage/90 text-sm leading-relaxed mb-6">
                {content.joinText}
              </p>
            </div>

            <div className="pt-5 border-t border-white/10 space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/20 text-xs font-semibold text-pale-sage">
                <span className="w-2 h-2 rounded-full bg-ochre animate-pulse shrink-0" />
                <span>{content.joinUnavailable}</span>
              </div>
              <p className="text-xs text-pale-sage/75">
                {language === 'es'
                  ? 'El registro y adhesión de nuevos perfiles se encuentra temporalmente en pausa.'
                  : 'Registration and new profile submissions are currently on hold.'}
              </p>
            </div>
          </div>

          {/* Card: Proponer una Charla */}
          <div id="charlas" className="p-7 sm:p-8 rounded-2xl bg-pale-sage border border-line text-charcoal flex flex-col justify-between shadow-sm">
            <div>
              <div className="w-12 h-12 rounded-xl bg-forest/10 text-forest flex items-center justify-center mb-6">
                <Presentation className="w-6 h-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-forest mb-2">
                {content.submitEyebrow}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal mb-3">{content.submitTitle}</h3>
              <p className="text-muted text-sm leading-relaxed mb-6">
                {content.submitText}
              </p>
            </div>

            <div className="pt-5 border-t border-line">
              <a
                href={SITE_CONFIG.talkFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-lg font-bold text-sm bg-forest text-warm-white hover:bg-night transition-all shadow active:scale-95"
              >
                <span>{content.submitCta}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Card: Contacto Directo */}
          <div className="p-7 sm:p-8 rounded-2xl bg-forest text-warm-white flex flex-col justify-between shadow-lg">
            <div>
              <div className="w-12 h-12 rounded-xl bg-white/10 text-ochre flex items-center justify-center mb-6">
                <Mail className="w-6 h-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-ochre mb-2">
                {language === 'es' ? 'Contacto directo' : 'Direct contact'}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal mb-3">
                {language === 'es' ? 'Escríbenos directamente' : 'Write to us directly'}
              </h3>
              <p className="text-pale-sage/90 text-sm leading-relaxed mb-6">
                {language === 'es'
                  ? 'Tu aporte fortalece la ciencia boliviana. Si deseas colaborar, hacer una consulta institucional o proponer una iniciativa, escríbenos a nuestro correo electrónico: estaremos encantados de leerte.'
                  : 'Your contribution strengthens Bolivian science. Whether you want to collaborate, send an institutional inquiry, or propose an initiative, please write to our email address—we look forward to hearing from you.'}
              </p>
            </div>

            <div className="pt-5 border-t border-white/15 space-y-3">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-ochre hover:text-warm-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </a>
              <div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 rounded-lg bg-warm-white text-night text-xs font-bold hover:bg-ochre transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-forest" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>
                    {copied
                      ? language === 'es'
                        ? 'Correo copiado'
                        : 'Email copied'
                      : language === 'es'
                      ? 'Copiar dirección de correo'
                      : 'Copy email address'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Partner Wordmarks Band */}
        {SHOW_PARTNER_INSTITUTIONS && (
          <div id="aliados" className="pt-10 border-t border-line text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-muted mb-6">
              {language === 'es'
                ? 'Instituciones bolivianas vinculadas y ecosistema académico'
                : 'Bolivian partner institutions & academic ecosystem'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {PARTNER_INSTITUTIONS.map((inst) => (
                <span
                  key={inst}
                  className="px-3.5 py-1.5 rounded-lg bg-pale-sage border border-line text-xs sm:text-sm font-serif tracking-wide text-charcoal"
                >
                  {inst}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
