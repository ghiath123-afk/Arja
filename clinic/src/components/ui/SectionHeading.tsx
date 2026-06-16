export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'start',
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'start' | 'center';
}) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-start';
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      {eyebrow && <div className="eyebrow mb-4">{eyebrow}</div>}
      <h2 className="display text-3xl md:text-5xl leading-[1.05]">{title}</h2>
      {subtitle && (
        <p className="mt-5 text-base md:text-lg text-mist leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
