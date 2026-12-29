import Link from "next/link";

interface InnerPageHeaderProps {
  breadcrumbs: { label: string; href?: string }[];
  title: string;
  emoji?: string;
  subtitle?: string;
}

export function InnerPageHeader({
  breadcrumbs,
  title,
  emoji,
  subtitle,
}: InnerPageHeaderProps) {
  return (
    <section className="hero-doodle-bg relative w-full pt-28 pb-0 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-8 lg:px-12">
        <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[#4E5066] sm:text-sm">
          {breadcrumbs.map((bc, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <span key={bc.label}>
                {idx > 0 && <span className="mx-2 text-[#4E5066]/60">|</span>}
                {bc.href && !isLast ? (
                  <Link href={bc.href} className="transition hover:text-[#F23D75]">
                    {bc.label}
                  </Link>
                ) : (
                  <span className={isLast ? "text-[#F23D75]" : ""}>{bc.label}</span>
                )}
              </span>
            );
          })}
        </nav>

        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-1px] text-[#131126] sm:text-5xl lg:text-6xl">
          {emoji && <span className="mr-2 sm:mr-3">{emoji}</span>}
          {title}
        </h1>

        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#4E5066] sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>

      {/* Flush Cloud Transition into #FFFFFF (Zero Bottom Gap, No Clipped Peaks) */}
      <div className="-mb-px mt-8 w-full overflow-hidden leading-none sm:mt-12">
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-24 md:h-28"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,140 L1440,140 L1440,68
               A 115,62 0 0,0 1245,56
               A 76,48 0 0,0 1110,82
               A 140,72 0 0,0 870,62
               A 68,44 0 0,0 750,86
               A 130,68 0 0,0 515,54
               A 88,52 0 0,0 360,82
               A 122,64 0 0,0 150,58
               A 84,50 0 0,0 0,78 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
