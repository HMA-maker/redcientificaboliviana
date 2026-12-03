'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ACTIVITIES, SITE_CONFIG } from '@/lib/content';
import { FEATURED_SEMINAR, PAST_SEMINARS, HIGHLIGHTS } from '@/lib/upstreamData';
import { getAssetPath } from '@/lib/assets';
import {
  Calendar,
  MessageSquare,
  Radio,
  Network,
  Video,
  ExternalLink,
  Clock,
  Sparkles,
  Users,
  CheckCircle2,
} from 'lucide-react';

function formatEventDate(dateStr: string, lang: 'es' | 'en') {
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return { day: dateStr, month: '', year: '' };
  const monthsEs = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return {
    day: String(day),
    month: lang === 'es' ? monthsEs[month - 1] : monthsEn[month - 1],
    year: String(year),
  };
}

function formatFullDate(dateStr: string, lang: 'es' | 'en'): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  const fullMonthsEs = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
  ];
  const fullMonthsEn = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  if (lang === 'es') {
    return `${day} de ${fullMonthsEs[month - 1]} de ${year}`;
  }
  return `${fullMonthsEn[month - 1]} ${day}, ${year}`;
}

export const Activities: React.FC = () => {
  const { language, content } = useLanguage();
  const icons = [MessageSquare, Radio, Network];
  const publishedActivities = ACTIVITIES.filter((a) => a.published);
  const featuredEvents = publishedActivities.filter((a) => Boolean(a.flyer));
  const regularEvents = publishedActivities.filter((a) => !a.flyer);

  return (
    <section id="actividades" className="py-20 bg-warm-white border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Header & Pillars */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-wider text-forest mb-2">
              {content.activitiesEyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal tracking-tight mb-4">
              {content.activitiesTitle}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {content.activities.map((act, i) => {
              const Icon = icons[i % icons.length];
              return (
                <div
                  key={i}
                  className="p-8 rounded-2xl bg-pale-sage border border-line flex flex-col justify-between hover:border-forest/40 transition-all hover:-translate-y-1 shadow-sm"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-forest/10 text-forest flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-2xl font-normal text-charcoal mb-3">{act.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{act.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Confirmed Upcoming Events */}
        <div id="eventos" className="rounded-2xl bg-pale-sage border border-line p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-line">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-forest mb-1">
                {content.activitiesListEyebrow}
              </p>
              <h3 className="font-serif text-3xl font-normal text-charcoal">
                {content.activitiesListTitle}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-muted max-w-md">
              {content.noActivitiesText}
            </p>
          </div>

          {/* Featured Events with Flyer (2-column layout) */}
          {featuredEvents.length > 0 && (
            <div className="space-y-6 mb-6">
              {featuredEvents.map((item) => {
                const d = formatEventDate(item.date, language);
                const fullDate =
                  language === 'es'
                    ? item.fullDate_es || formatFullDate(item.date, 'es')
                    : item.fullDate_en || formatFullDate(item.date, 'en');
                const scheduleText =
                  language === 'es'
                    ? item.schedule_es || item.description_es
                    : item.schedule_en || item.description_en;
                const accessText = language === 'es' ? item.access_es : item.access_en;
                const calendarHref = item.calendar_url || SITE_CONFIG.calendarEmbedUrl;

                return (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-warm-white border border-line overflow-hidden shadow-xs grid md:grid-cols-[minmax(280px,380px)_1fr]"
                  >
                    {/* Left Column: Full Vertical Flyer */}
                    <div className="bg-night/5 border-b md:border-b-0 md:border-r border-line flex items-center justify-center p-3 sm:p-4">
                      <div className="w-full aspect-[4/5] flex items-center justify-center overflow-hidden rounded-xl bg-warm-white border border-line/60">
                        <img
                          src={getAssetPath(item.flyer)}
                          alt={
                            language === 'es'
                              ? item.flyerAlt_es || item.title_es
                              : item.flyerAlt_en || item.title_en
                          }
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    {/* Right Column: Accessible Structured Details */}
                    <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                          <div className="flex items-baseline gap-1.5 text-forest">
                            <span className="font-serif text-4xl leading-none">{d.day}</span>
                            <span className="text-sm font-bold uppercase">{d.month}</span>
                            <span className="text-xs text-muted">{d.year}</span>
                          </div>
                          <span className="px-3 py-1 rounded-full bg-pale-sage border border-line text-[11px] font-bold text-forest">
                            {content.activityTypes[item.type] || item.type}
                          </span>
                        </div>

                        <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-2">
                          {fullDate}
                        </p>

                        <h4 className="font-serif text-2xl sm:text-3xl font-normal text-charcoal leading-snug mb-5">
                          {language === 'es' ? item.title_es : item.title_en}
                        </h4>

                        <dl className="space-y-3 text-sm text-charcoal">
                          <div className="flex items-start gap-2.5">
                            <Clock className="w-4 h-4 text-ochre shrink-0 mt-0.5" />
                            <div>
                              <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">
                                {language === 'es' ? 'Horario y modalidad' : 'Schedule & format'}
                              </dt>
                              <dd className="text-charcoal font-medium">{scheduleText}</dd>
                            </div>
                          </div>

                          {item.panelists && item.panelists.length > 0 && (
                            <div className="flex items-start gap-2.5">
                              <Users className="w-4 h-4 text-ochre shrink-0 mt-0.5" />
                              <div>
                                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">
                                  {language === 'es' ? 'Panelistas invitadas' : 'Guest panelists'}
                                </dt>
                                <dd className="text-charcoal font-medium">
                                  {item.panelists.join(' · ')}
                                </dd>
                              </div>
                            </div>
                          )}

                          {accessText && (
                            <div className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                              <div>
                                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">
                                  {language === 'es' ? 'Acceso' : 'Admission'}
                                </dt>
                                <dd className="text-muted">{accessText}</dd>
                              </div>
                            </div>
                          )}
                        </dl>
                      </div>

                      <div className="pt-4 border-t border-line flex flex-wrap items-center gap-3">
                        <a
                          href={calendarHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-forest text-warm-white text-xs sm:text-sm font-bold hover:bg-night transition-colors shadow-xs"
                        >
                          <Calendar className="w-4 h-4 text-ochre" />
                          <span>
                            {language === 'es'
                              ? 'Agregar / Ver en Google Calendar'
                              : 'Add / View in Google Calendar'}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div className={regularEvents.length > 0 ? 'grid md:grid-cols-3 gap-5' : ''}>
            {regularEvents.map((item) => {
              const d = formatEventDate(item.date, language);
              return (
                <article
                  key={item.id}
                  className="p-6 rounded-2xl bg-warm-white border border-line flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-baseline gap-1.5 text-forest">
                        <span className="font-serif text-4xl leading-none">{d.day}</span>
                        <span className="text-sm font-bold uppercase">{d.month}</span>
                        <span className="text-xs text-muted">{d.year}</span>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-pale-sage border border-line text-[11px] font-bold text-forest">
                        {content.activityTypes[item.type] || item.type}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-charcoal mb-2">
                      {language === 'es' ? item.title_es : item.title_en}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed flex items-start gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-ochre shrink-0 mt-0.5" />
                      <span>{language === 'es' ? item.description_es : item.description_en}</span>
                    </p>
                  </div>
                </article>
              );
            })}

            {/* Submit Your Event Tile */}
            <a
              href="#charlas"
              className={`p-6 rounded-2xl bg-forest text-warm-white hover:bg-night transition-colors shadow-sm group ${
                regularEvents.length > 0
                  ? 'flex flex-col justify-between'
                  : 'flex flex-col sm:flex-row sm:items-center justify-between gap-4'
              }`}
            >
              <div className={regularEvents.length > 0 ? '' : 'flex items-start sm:items-center gap-4'}>
                <div className="w-10 h-10 rounded-xl bg-white/10 text-ochre flex items-center justify-center shrink-0 mb-4 sm:mb-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-2xl font-normal mb-1">
                    {language === 'es' ? 'Envía tu evento o charla' : 'Submit your event or talk'}
                  </h4>
                  <p className="text-xs sm:text-sm text-pale-sage/90 leading-relaxed">
                    {language === 'es'
                      ? 'Abierto a investigadores, universidades e institutos.'
                      : 'Open to researchers, universities and institutes.'}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ochre group-hover:underline shrink-0">
                {content.talkCta} →
              </span>
            </a>
          </div>

          {/* Google Calendar Embed */}
          <div className="mt-8 pt-8 border-t border-line">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-forest" />
                <h4 className="font-serif text-2xl font-normal text-charcoal">
                  {language === 'es' ? 'Calendario en vivo de la red' : 'Live network calendar'}
                </h4>
              </div>
              <a
                href={SITE_CONFIG.calendarEmbedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-brick transition-colors"
              >
                <span>{language === 'es' ? 'Abrir en Google Calendar' : 'Open in Google Calendar'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="w-full overflow-hidden rounded-2xl border border-line bg-white shadow-xs">
              <div className="relative w-full h-[520px] sm:h-[600px]">
                <iframe
                  src={SITE_CONFIG.calendarEmbedUrl}
                  style={{ border: 0 }}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  title={
                    language === 'es'
                      ? 'Calendario de la Red Científica Boliviana'
                      : 'Red Científica Boliviana Calendar'
                  }
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Monthly Seminar & Archive */}
        <div id="seminarios" className="rounded-2xl bg-night text-warm-white p-6 sm:p-10 shadow-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-white/10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ochre mb-1">
                {language === 'es' ? 'Archivo audiovisual' : 'Video archive'}
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-normal">
                {language === 'es' ? 'Seminario mensual' : 'Monthly seminar'}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-pale-sage/85 max-w-lg leading-relaxed">
              {language === 'es'
                ? 'Cada mes, una persona de la red presenta su investigación en línea y responde preguntas. Todas las grabaciones quedan abiertas en YouTube.'
                : 'Every month, a network member presents their research online and takes questions. Every recording stays open on YouTube.'}
            </p>
          </div>

          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6 items-start">
            {/* Featured Recorded Seminar */}
            <div className="p-6 rounded-2xl bg-canopy border border-white/15 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ochre text-night text-[11px] font-bold mb-4">
                  <Video className="w-3.5 h-3.5" />
                  <span>{content.recording}</span>
                </span>
                {FEATURED_SEMINAR.fecha && (
                  <p className="text-xs text-pale-sage/80 mb-1">
                    {formatFullDate(FEATURED_SEMINAR.fecha, language)}
                  </p>
                )}
                <h4 className="font-serif text-2xl font-normal text-warm-white mb-2">
                  {language === 'es' ? FEATURED_SEMINAR.title_es : FEATURED_SEMINAR.title_en}
                </h4>
                <p className="text-sm text-pale-sage mb-6">{FEATURED_SEMINAR.ponente}</p>
              </div>
              {FEATURED_SEMINAR.youtube && (
                <a
                  href={FEATURED_SEMINAR.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-ochre text-night font-bold text-xs hover:bg-warm-white transition-colors"
                >
                  <Video className="w-4 h-4" />
                  <span>{language === 'es' ? 'Ver grabación en YouTube' : 'Watch on YouTube'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {/* Past Seminars with Posters */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-pale-sage/80">
                {content.past}
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {PAST_SEMINARS.map((sem, idx) => (
                  <article
                    key={idx}
                    className="rounded-xl bg-white/5 border border-white/10 overflow-hidden flex flex-col"
                  >
                    {sem.banner && (
                      <div className="aspect-[4/5] bg-night flex items-center justify-center p-2 overflow-hidden border-b border-white/10">
                        <img
                          src={getAssetPath(sem.banner)}
                          alt={language === 'es' ? sem.alt_es || sem.title_es : sem.alt_en || sem.title_en}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        {sem.fecha && (
                          <p className="text-[11px] font-semibold text-ochre mb-1">
                            {formatFullDate(sem.fecha, language)}
                          </p>
                        )}
                        <h5 className="text-sm font-bold text-warm-white mb-1 leading-snug">
                          {language === 'es' ? sem.title_es : sem.title_en}
                        </h5>
                        {(sem.subtitle_es || sem.subtitle_en) && (
                          <p className="text-xs text-pale-sage/80 leading-relaxed mb-2">
                            {language === 'es' ? sem.subtitle_es : sem.subtitle_en}
                          </p>
                        )}
                      </div>
                      <div className="pt-2 border-t border-white/10 text-[11px] text-pale-sage">
                        <p className="font-semibold text-warm-white">{sem.ponente}</p>
                        {(sem.detail_es || sem.detail_en) && (
                          <p className="opacity-80">
                            {language === 'es' ? sem.detail_es : sem.detail_en}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div id="destacados">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-4 h-4 text-brick" />
            <h3 className="font-serif text-3xl font-normal text-charcoal">
              {language === 'es' ? 'Enlaces de interés' : 'Links of interest'}
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {HIGHLIGHTS.map((hl) => (
              <div
                key={hl.id}
                className="p-7 rounded-2xl bg-pale-sage border border-line flex flex-col justify-between shadow-xs"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-ochre/20 text-charcoal font-bold text-xs mb-3 border border-ochre/40">
                    {language === 'es' ? hl.badge_es : hl.badge_en}
                  </span>
                  <h4 className="font-serif text-2xl font-normal text-charcoal mb-2">
                    {language === 'es' ? hl.title_es : hl.title_en}
                  </h4>
                  <p className="text-sm text-muted leading-relaxed mb-5">
                    {language === 'es' ? hl.text_es : hl.text_en}
                  </p>
                </div>
                <div>
                  <a
                    href={hl.href}
                    target={hl.external ? '_blank' : undefined}
                    rel={hl.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-forest text-warm-white text-xs font-bold hover:bg-night transition-colors"
                  >
                    <span>{language === 'es' ? hl.cta_es : hl.cta_en}</span>
                    {hl.external && <ExternalLink className="w-3.5 h-3.5" />}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
