import { Link, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Collection, About } from './pages/ContentPages';

export default function App() {
  return <Layout><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/collection" element={<Collection />} />
    <Route path="/about" element={<About />} />
    <Route path="*" element={<section className="mx-auto max-w-6xl px-6 py-24"><h1 className="text-4xl">Page not found</h1><Link to="/" className="underline">Return home</Link></section>} />
  </Routes></Layout>;
}
