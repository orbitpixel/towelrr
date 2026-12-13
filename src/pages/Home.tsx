import { Link } from 'react-router-dom';
import { useState } from 'react';
import './home.css';

const products = [
  { name: 'Ocean Blue', shade: '#397ca8', group: 'Bath towels' },
  { name: 'Classic Ivory', shade: '#e8e2d4', group: 'Bath towels' },
  { name: 'Midnight Navy', shade: '#173b65', group: 'Hand towels' },
  { name: 'Cloud Grey', shade: '#aab9c4', group: 'Hand towels' },
];
function Towel({ shade }: { shade: string }) {
  return <svg viewBox="0 0 320 250" role="img" aria-label="Conceptual folded towel illustration">
    <ellipse cx="160" cy="218" rx="119" ry="13" fill="#123456" opacity=".12"/>
    {[0,1,2].map(i => <g key={i} transform={`translate(0 ${-i*45})`}>
      <rect x="43" y="163" width="234" height="52" rx="16" fill={shade}/>
      <path d="M60 174H253M60 180H253M60 201H253M60 207H253" stroke="#fff" strokeOpacity=".35" strokeWidth="2"/>
      <path d="M248 164Q275 189 248 214" fill="none" stroke="#000" strokeOpacity=".12" strokeWidth="3"/>
    </g>)}
  </svg>;
}
export function Home() {
  const [hero,setHero] = useState(0);
  const heroImages = ['Colourful folded towel stacks','Rolled towels in four colours','Stacked plush terry towels','White spa towels with greenery','White towels in a minimal bathroom'];
  const [filter,setFilter] = useState('All');
  const [featured,setFeatured] = useState(0);
  return <div className="editorial-home">
    <section className="editorial-hero">
      <div><span className="eyebrow">DRY · SOFT · LUXURIOUS</span><h1>Wrap yourself in everyday luxury.</h1><p>Discover the comfort of soft cotton towels, designed for your daily rituals.</p><Link className="shop-pill" to="/collection">Explore collection ↗</Link></div>
      <div className="hero-art"><img key={hero} src={import.meta.env.BASE_URL + 'images/hero/towels-' + (hero+1) + '.webp'} alt={heroImages[hero]} width={1440} height={960} fetchPriority="high" style={{width:'100%',height:'auto',borderRadius:20,objectFit:'contain'}}/><div className="filter-row"><button aria-label="Previous hero image" onClick={()=>setHero((hero+heroImages.length-1)%heroImages.length)}>←</button><span aria-live="polite">{hero+1} / {heroImages.length}</span><button aria-label="Next hero image" onClick={()=>setHero((hero+1)%heroImages.length)}>→</button></div></div>
    </section>
    <section className="editorial-section"><h2>Bestsellers</h2><p className="section-note">Collection preview · Illustrative products</p><div className="bestseller-grid">{products.map(p=><article key={p.name}><div className="product-art"><Towel shade={p.shade}/><Link className="shop-pill" to="/collection">Explore ↗</Link></div><h3>{p.name}</h3><p>{p.group}</p></article>)}</div></section>
    <section className="editorial-section"><h2>Rediscover comfort</h2><p className="section-note">Made for everyday moments</p><div className="editorial-mosaic"><div className="mosaic-tall"><h3>Softness, naturally.</h3><Towel shade="#e8e2d4"/><Link to="/collection" className="shop-pill">Discover cotton</Link></div><div className="mosaic-circle"><Towel shade="#397ca8"/></div><div className="mosaic-small">{products.map(p=><Link key={p.name} to="/collection" aria-label={p.name}><Towel shade={p.shade}/></Link>)}</div><div className="mosaic-tall mosaic-dark"><h3>Make every bath a ritual.</h3><Towel shade="#aab9c4"/><Link to="/collection" className="shop-pill">Explore towels</Link></div></div></section>
    <section className="editorial-section"><h2>Discover our popular products</h2><div className="filter-row">{['All','Bath towels','Hand towels'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="popular-row">{products.filter(p=>filter==='All'||p.group===filter).map(p=><Link key={p.name} to="/collection"><div className="capsule" style={{backgroundColor:p.shade+'33'}}><Towel shade={p.shade}/></div><h3>{p.name}</h3></Link>)}</div></section>
    <section className="journal-banner"><span className="eyebrow">THE TOWELRR JOURNAL</span><h2>Little rituals. Lasting comfort.</h2><p>Discover our approach to everyday essentials.</p><Link to="/about" className="shop-pill">Our story ↗</Link></section>
    <section className="editorial-section featured"><h2>For you</h2><div className="featured-art"><Towel shade={products[featured].shade}/><h3>{products[featured].name}</h3></div><div className="filter-row"><button onClick={()=>setFeatured((featured+products.length-1)%products.length)} aria-label="Previous collection">←</button><span aria-live="polite">{featured+1} / {products.length}</span><button onClick={()=>setFeatured((featured+1)%products.length)} aria-label="Next collection">→</button></div><Link to="/collection" className="shop-pill">View collection</Link></section>
  </div>;
}
