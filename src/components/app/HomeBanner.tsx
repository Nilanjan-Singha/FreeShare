interface HomeBannerProps {
  variant: 'dark' | 'sage';
  pill: string;
  title: string;
  description: string;
  ctaLabel: string;
  onCtaClick: () => void;
  image: string;
  imageAlt: string;
}

export function HomeBanner({
  variant,
  pill,
  title,
  description,
  ctaLabel,
  onCtaClick,
  image,
  imageAlt,
}: HomeBannerProps) {
  return (
    <section
      className={`home-banner ${variant === 'dark' ? 'home-banner--dark' : 'home-banner--sage'}`}
    >
      <div>
        <div className="home-banner__pill">{pill}</div>
        <h1 className="home-banner__title">{title}</h1>
        <p className="home-banner__desc">{description}</p>
        <button type="button" className="fs-btn" onClick={onCtaClick}>
          {ctaLabel}
        </button>
      </div>
      <div className="home-banner__media">
        <img src={image} alt={imageAlt} />
      </div>
    </section>
  );
}
