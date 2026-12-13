export const colours = [{name:'Warm Sand', colour:'#d8c7ae'}, {name:'Quiet Sage', colour:'#899b89'}, {name:'Soft Ivory', colour:'#e7dfcf'}];
export function CollectionGrid() {
  return <section className="mx-auto max-w-6xl px-6 py-14"><h2 className="mb-4 font-display text-4xl">Find your everyday favourite.</h2><p className="mb-8">Proposed colour palette. Availability and pricing will be announced at launch.</p><div className="grid gap-6 sm:grid-cols-3">{colours.map(item => <article key={item.name}><div aria-hidden="true" className="h-48 rounded-md" style={{backgroundColor:item.colour,backgroundImage:'repeating-linear-gradient(0deg, transparent 0 2px, #ffffff20 2px 5px)'}}/><h3 className="mt-3 text-lg font-semibold">{item.name}</h3></article>)}</div></section>;
}
