import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from './sections/Hero.jsx';
import CategoryGrid from './sections/CategoryGrid.jsx';
import Bestsellers from './sections/Bestsellers.jsx';
import TrustBand from './sections/TrustBand.jsx';
import CinematicVideoShowcase from '@/components/commerce/CinematicVideoShowcase.jsx';
import StoryBand from './sections/StoryBand.jsx';
import NewArrivals from './sections/NewArrivals.jsx';
import BrandRow from './sections/BrandRow.jsx';
import { getHomepage } from '@/services/products.js';
import { getCategories } from '@/services/categories.js';
import { getHeroSlides } from '@/services/heroCarousel.js';
import { useSmoothScroll } from '@/hooks/useSmoothScroll.js';
import Reveal from '@/components/ui/Reveal.jsx';

export default function HomePage() {
  useSmoothScroll();

  const [data, setData] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    Promise.allSettled([getHomepage(), getCategories(), getHeroSlides()]).then(([home, cats]) => {
      if (!alive) return;
      setData(home.status === 'fulfilled' ? home.value : { featured: [], trending: [], newArrivals: [] });
      setCategories(cats.status === 'fulfilled' ? cats.value : []);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>MotoPark — Genuine Motorcycle Gear, Helmets &amp; Parts | Vizag</title>
        <meta
          name="description"
          content="Shop genuine motorcycle helmets, riding gear, protection, luggage and parts at MotoPark. Trusted riders' shop from Visakhapatnam, shipping across India since 2020."
        />
        <link rel="canonical" href="https://motoparkvizag.in/" />
      </Helmet>

      <Hero />
      <Reveal>
        <CategoryGrid categories={categories} loading={loading} />
      </Reveal>
      <Reveal>
        <Bestsellers products={data?.trending ?? []} loading={loading} />
      </Reveal>
      <Reveal>
        <CinematicVideoShowcase />
      </Reveal>
      <Reveal>
        <NewArrivals products={data?.newArrivals ?? []} loading={loading} />
      </Reveal>
      <Reveal>
        <TrustBand />
      </Reveal>
      <Reveal duration={400}>
        <StoryBand />
      </Reveal>
      <Reveal>
        <BrandRow />
      </Reveal>
    </>
  );
}
