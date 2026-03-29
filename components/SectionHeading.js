export default function SectionHeading({ tag, title, description, center = true }) {
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} mb-16`}>
      {tag && (
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-brand-accent border border-brand-accent/20 bg-brand-accent/5 mb-4">
          {tag}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-gray-400 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
