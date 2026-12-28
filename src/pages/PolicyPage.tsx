import { POLICIES, POLICY_ORDER, type PolicySlug } from '../data/site';
import { homeHash, policyHash } from '../utils/router';

interface PolicyPageProps {
  slug: PolicySlug;
}

export function PolicyPage({ slug }: PolicyPageProps) {
  const policy = POLICIES[slug];

  return (
    <div className="bg-[#FDF3E3]">
      <section className="bg-[#011E50] text-[#FDF6E9]">
        <div className="mx-auto max-w-[1240px] px-4 py-9 sm:px-6 sm:py-11">
          <nav aria-label="Breadcrumb" className="text-xs text-[#C7D3E8]">
            <a href={homeHash()} className="hover:text-white">
              Home
            </a>
            <span className="mx-2 text-[#DFBC6E]" aria-hidden="true">
              /
            </span>
            <span className="text-white">{policy.navLabel}</span>
          </nav>
          <h1 className="mt-2 font-editorial text-[32px] font-bold leading-tight capitalize sm:text-[42px]">
            {policy.title}
          </h1>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="flex flex-wrap gap-2 lg:flex-col">
            {POLICY_ORDER.map((itemSlug) => {
              const active = itemSlug === slug;
              return (
                <a
                  key={itemSlug}
                  href={policyHash(itemSlug)}
                  className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? 'border-[#011E50] bg-[#011E50] text-[#FDF6E9]'
                      : 'border-[#E5D3B0] bg-[#FFFBF2] text-[#011E50] hover:bg-[#F5E7CC]'
                  }`}
                >
                  {POLICIES[itemSlug].navLabel}
                </a>
              );
            })}
          </div>
        </aside>

        <article className="space-y-6 rounded-2xl border border-[#E5D3B0] bg-[#FFFBF2] p-6 sm:p-8 lg:col-span-9">
          {policy.intro && (
            <p className="text-sm leading-relaxed text-[#374661]">{policy.intro}</p>
          )}
          {policy.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-editorial text-xl font-bold text-[#011E50]">
                {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="mt-2 text-sm leading-relaxed text-[#374661]"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[#374661]">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
