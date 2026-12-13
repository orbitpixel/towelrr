import { Link } from 'react-router-dom';

export type HeroContent = { eyebrow: string; heading: string; description: string; ctaLabel: string; ctaPath: string };
export function HeroBanner({ eyebrow, heading, description, ctaLabel, ctaPath }: HeroContent) {
  return <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-2 md:py-20">
    <div><p className="text-xs font-bold uppercase tracking-widest">{eyebrow}</p><h1 className="my-5 font-display text-5xl leading-tight md:text-7xl">{heading}</h1><p className="mb-7 max-w-lg leading-relaxed">{description}</p><Link className="inline-block rounded bg-forest px-6 py-4 text-white" to={ctaPath}>{ctaLabel}</Link></div>
    <img src="/towels.svg" alt="Illustration of folded ivory, sand and sage towels" width="500" height="500" className="w-full rounded-lg" />
  </section>;
}
