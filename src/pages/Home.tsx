import { Link } from 'react-router-dom';

const collections = [
  { title: 'Colour collection', image: 1, alt: 'Folded blue, green, white and grey towels' },
  { title: 'Rolled towels', image: 2, alt: 'Four rolled towels in assorted colours' },
  { title: 'Everyday essentials', image: 3, alt: 'Stack of four assorted towels' },
  { title: 'White spa towels', image: 4, alt: 'White towels in a bathroom' },
];
const imageUrl = (id: number) => import.meta.env.BASE_URL + 'images/hero/towels-' + id + '.webp';
const button = 'inline-flex items-center justify-center bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-700';

export function Home() {
  return <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <section className="my-6 grid items-center bg-neutral-100 md:grid-cols-2">
      <div className="p-8 sm:p-12 lg:p-16">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-neutral-600">Dry. Soft. Luxurious.</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">Everyday comfort, made simple.</h1>
        <p className="my-6 max-w-md text-base leading-relaxed text-neutral-600">Discover soft cotton towels for your everyday routine.</p>
        <Link className={button} to="/collection">Explore collection</Link>
      </div>
      <img src={imageUrl(1)} alt={collections[0].alt} width={1440} height={960} fetchPriority="high" className="h-auto w-full object-contain"/>
    </section>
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
