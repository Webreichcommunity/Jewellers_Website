import { Link } from 'react-router-dom';

function SectionHeader({ kicker, title, description, ctaText, ctaTo, light = false }) {
  return (
    <div className="mb-7 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl space-y-3">
        <p className={`text-xs font-semibold uppercase tracking-[0.24em] ${light ? 'text-[#e6c9ab]' : 'text-[#7a2e2d]'}`}>
          {kicker}
        </p>
        <h2 className={`text-3xl font-semibold leading-tight sm:text-4xl ${light ? 'text-[#f9ecdc]' : 'text-velvet-900'}`}>{title}</h2>
        <div className="h-[2px] w-20 rounded-full bg-gradient-to-r from-[#7a2e2d] via-[#c78d64] to-[#f5d3a9]" />
        {description ? (
          <p className={`max-w-2xl text-sm leading-7 sm:text-base ${light ? 'text-[#efd9c1]' : 'text-velvet-700'}`}>{description}</p>
        ) : null}
      </div>
      {ctaText && ctaTo ? (
        <Link
          className="inline-flex w-fit items-center justify-center rounded-full border border-velvet-700 px-5 py-2 text-sm font-semibold text-velvet-800 transition hover:-translate-y-0.5 hover:bg-velvet-900 hover:text-velvet-50"
          to={ctaTo}
        >
          {ctaText}
        </Link>
      ) : null}
    </div>
  );
}

export default SectionHeader;
