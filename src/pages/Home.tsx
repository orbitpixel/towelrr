import { HeroBanner } from '../components/HeroBanner';
import { CollectionGrid } from '../components/CollectionGrid';

export function Home() {
  return <><HeroBanner eyebrow="Elevate your everyday" heading="Softness worth coming home to." description="Wrap yourself in everyday comfort. Discover soft, absorbent cotton bath towels made for the little moments that matter." ctaLabel="Explore the collection" ctaPath="/collection" />
    <section aria-label="Product qualities" className="border-y border-forest/15"><div className="mx-auto grid max-w-6xl gap-6 px-6 py-10 sm:grid-cols-3">{[{title:'100% cotton',text:'Natural comfort against your skin.'},{title:'Soft terry texture',text:'A gentle touch for your daily routine.'},{title:'Absorbent by design',text:'A refreshing finish after every bath.'}].map(item=><div key={item.title}><h2 className="font-semibold">{item.title}</h2><p>{item.text}</p></div>)}</div></section>
    <CollectionGrid /><section className="bg-sage"><div className="mx-auto max-w-6xl px-6 py-14"><h2 className="font-display text-4xl">Simple essentials. Better rituals.</h2><p className="mt-4">Our store is coming soon.</p></div></section></>;
}
