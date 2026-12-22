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
      <div>
        {cases.map((c) => (
          <Reveal key={c.id} className="border-t border-hairline py-14 first:border-t-0 first:pt-0 last:pb-0 sm:py-20">
            <article>
              <h3 className="text-[28px] leading-tight break-keep sm:text-[40px]">{c.title}</h3>
              <p className="mt-3 text-[15px] text-muted">{c.context}</p>
              <p className="mt-6 max-w-3xl text-[19px] leading-relaxed font-medium break-keep sm:text-[23px]">
                {c.built}
              </p>

              <dl className="mt-10 space-y-8">
                {(['problem', 'solution', 'learned'] as const).map((key) => (
                  <div key={key} className="grid gap-2 md:grid-cols-[140px_1fr] md:gap-8">
                    <dt className="text-[17px] leading-relaxed font-semibold text-accent sm:text-[18px]">
                      {labels[key]}
                    </dt>
                    <dd className="m-0 max-w-3xl text-[17px] leading-relaxed break-keep text-ink/80 sm:text-[18px]">
                      {c[key]}
                    </dd>
                  </div>
                ))}
              </dl>

              {c.detailSlug && (
                <Link
                  to={localePath(lang, `/projects/${c.detailSlug}`)}
                  className="mt-8 inline-block text-[16px] font-medium text-accent hover:underline"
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
