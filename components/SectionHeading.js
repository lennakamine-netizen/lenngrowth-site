export default function SectionHeading({ tag, title, description, center = true }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''} mb-14`}>
      {tag && (
        <span className="section-tag mb-3 block">
          {tag}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl leading-[1.15] mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-brand-stone leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
