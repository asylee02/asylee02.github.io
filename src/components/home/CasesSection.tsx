import { Link } from 'react-router-dom';

import Section from '@/components/common/Section';
import Reveal from '@/components/common/Reveal';
import { useContent } from '@/content';
import { useLang, localePath } from '@/i18n';

const CasesSection = () => {
  const lang = useLang();
  const { cases, ui } = useContent();
  const labels = ui.cases;

  return (
    <Section
      id="work"
      eyebrow={ui.sections.cases.eyebrow}
      title={ui.sections.cases.title}
      variant="canvas"
    >
      <div className="space-y-5">
        {cases.map((c) => (
          <Reveal key={c.id}>
            <article className="rounded-2xl border border-hairline p-5 sm:p-7">
              <div className="gap-8 lg:flex lg:items-start lg:justify-between">
                <div className="lg:max-w-xl">
                  <h3 className="text-[20px] leading-snug break-keep sm:text-[22px]">{c.title}</h3>
                  <p className="mt-1 text-[13px] text-muted">{c.context}</p>
                  <p className="mt-3 text-[15px] leading-relaxed font-medium break-keep">
                    {c.built}
                  </p>
                </div>

                <dl className="mt-5 grid grid-cols-3 gap-3 sm:gap-6 lg:mt-0 lg:w-[460px] lg:shrink-0">
                  {c.metrics.map((m) => (
                    <div key={m.label} className="flex flex-col-reverse justify-end">
                      <dt className="mt-1 text-[12px] leading-snug break-keep text-muted">
                        {m.label}
                      </dt>
                      <dd className="m-0 text-[15px] leading-tight font-semibold tracking-tight break-keep text-accent tabular-nums sm:text-[19px]">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <dl className="mt-5 grid gap-4 border-t border-hairline pt-5 lg:grid-cols-[1fr_1fr_0.55fr] lg:gap-8">
                {(['problem', 'solution', 'learned'] as const).map((key) => (
                  <div key={key}>
                    <dt className="text-[13px] font-semibold">{labels[key]}</dt>
                    <dd className="m-0 mt-1 text-[14px] leading-relaxed break-keep text-ink/80">
                      {c[key]}
                    </dd>
                  </div>
                ))}
              </dl>

              {c.detailSlug && (
                <Link
                  to={localePath(lang, `/projects/${c.detailSlug}`)}
                  className="mt-4 inline-block text-[14px] font-medium text-accent hover:underline"
                >
                  {ui.career.viewDetails}
                </Link>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default CasesSection;
