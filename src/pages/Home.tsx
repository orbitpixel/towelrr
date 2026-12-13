import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const collections = [
  { title: 'Colour collection', image: 1, alt: 'Folded blue, green, white and grey towels' },
  { title: 'Rolled towels', image: 2, alt: 'Four rolled towels in assorted colours' },
  { title: 'Everyday essentials', image: 3, alt: 'Stack of four assorted towels' },
  { title: 'White spa towels', image: 4, alt: 'White towels in a bathroom' },
];
const imageUrl = (id: number) => import.meta.env.BASE_URL + 'images/hero/towels-' + id + '.webp';
const button = 'inline-flex items-center justify-center bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-700';

const slides = [
  { image: 1, alt: collections[0].alt, title: 'Everyday comfort, made simple.', description: 'Discover soft cotton towels for your everyday routine.' },
  { image: 2, alt: collections[1].alt, title: "Softness you'll love.", description: 'Explore our colourful collection of rolled cotton towels.' },
  { image: 4, alt: collections[3].alt, title: 'Bring luxury home.', description: 'Create a peaceful bathroom retreat with classic white towels.' },
];

function HeroSlider() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hovered, setHovered] = useState(false);
  useEffect(() => {
    if (!playing || hovered) return;
    const timer = window.setInterval(() => setActive(i => (i + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, [playing, hovered, active]);
  const select = (index: number) => {
    setPlaying(false);
    setActive((index + slides.length) % slides.length);
  };
  const slide = slides[active];
  return <section aria-label="Featured collections" aria-roledescription="carousel" className="my-6 bg-neutral-100" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setPlaying(false)}>
    <div className="grid items-center md:grid-cols-2">
      <div className="flex min-h-80 flex-col justify-center p-8 sm:p-12 lg:min-h-96 lg:p-16">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-neutral-600">Dry. Soft. Luxurious.</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">{slide.title}</h1>
        <p className="my-6 max-w-md text-base leading-relaxed text-neutral-600">{slide.description}</p>
        <Link className={button + ' self-start'} to="/collection">Explore collection</Link>
      </div>
      <img src={imageUrl(slide.image)} alt={slide.alt} width={1440} height={960} fetchPriority={active === 0 ? 'high' : 'auto'} className="aspect-[3/2] w-full object-contain"/>
    </div>
    <div className="flex flex-wrap items-center justify-center gap-3 px-4 py-4">
      <button type="button" aria-label="Previous slide" onClick={() => select(active - 1)} className="h-11 w-11 border border-neutral-300 hover:bg-white">←</button>
      {slides.map((item, index) => <button key={item.image} type="button" aria-label={'Go to slide ' + (index + 1)} aria-current={active === index ? 'true' : undefined} onClick={() => select(index)} className="grid h-11 w-8 place-items-center"><span className={'h-2.5 w-2.5 rounded-full ' + (active === index ? 'bg-neutral-950' : 'bg-neutral-400')}/></button>)}
      <button type="button" aria-label="Next slide" onClick={() => select(active + 1)} className="h-11 w-11 border border-neutral-300 hover:bg-white">→</button>
      <button type="button" onClick={() => setPlaying(value => !value)} className="min-h-11 px-3 text-sm underline underline-offset-4">{playing ? 'Pause' : 'Play'}</button>
      <span className="sr-only" aria-live={playing ? 'off' : 'polite'}>Slide {active + 1} of {slides.length}: {slide.title}</span>
    </div>
  </section>;
}

export function Home() {
  return <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <HeroSlider/>
    <section className="py-12 sm:py-16">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Explore our collection</h2><p className="mt-2 text-sm text-neutral-600">Find your everyday essentials.</p></div><Link to="/collection" className="text-sm font-medium underline underline-offset-4">View all</Link></div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-6">
        {collections.map(item => <Link key={item.image} to="/collection" className="group block">
          <div className="overflow-hidden bg-neutral-100"><img src={imageUrl(item.image)} alt={item.alt} width={1440} height={960} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-contain transition duration-300 group-hover:scale-105 motion-reduce:transform-none"/></div>
          <h3 className="mt-4 text-sm font-medium sm:text-base">{item.title}</h3><p className="mt-1 text-sm text-neutral-600">Explore collection</p>
        </Link>)}
      </div>
    </section>
    <section className="grid border-y border-neutral-200 py-8 text-center sm:grid-cols-3 sm:divide-x sm:divide-neutral-200">
      {['Soft cotton','Everyday absorbency','Timeless colours'].map(label => <p key={label} className="px-4 py-3 text-sm font-medium">{label}</p>)}
    </section>
    <section className="my-12 grid items-center bg-neutral-100 md:grid-cols-2 sm:my-16">
      <img src={imageUrl(5)} alt="White folded towels in a bright bathroom" width={1440} height={960} loading="lazy" decoding="async" className="h-auto w-full"/>
      <div className="p-8 sm:p-12"><h2 className="text-3xl font-semibold tracking-tight">Make room for comfort.</h2><p className="my-5 text-neutral-600">Simple essentials for a more comfortable everyday.</p><Link to="/about" className={button}>Our story</Link></div>
    </section>
  </div>;
}
