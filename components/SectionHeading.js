export default function SectionHeading({ tag, title, description, center = true }) {
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} mb-16`}>
      {tag && (
        <span className="section-tag mb-4 block">
          {tag}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-base text-brand-stone leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
