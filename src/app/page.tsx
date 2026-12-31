import Hero from '@/components/sections/Hero';
import { HowWeWork, ProductsSection, ServicesSection, Statement, WorkSection } from '@/components/sections/HomeSections';
import Scene from '@/components/sections/Scene';
import CallToAction from '@/components/sections/CallToAction';
import { getProducts, toCard } from '@/content/projects';
import { counts, featuredWork, heroTiles, moreWork, sceneProjects } from '@/content/home';
import { HOW_WE_WORK, SERVICES, serviceExamples } from '@/content/services';
import cuts from '@/content/cuts.json';

// What we do, then the names we've built for (the scene), then products before client work (Kidus, 2026-10-31), what we
// build to order, how we work, and how to reach us (docs/05-CONTENT-TONE-GUIDE.md, "Home").
export default function Home() {
  const products = getProducts().map(toCard);
  const services = SERVICES.map((service) => ({ ...service, exampleLinks: serviceExamples(service) }));

  return (
    <>
      <Hero tiles={heroTiles()} />
      <Scene projects={sceneProjects()} atlas={cuts.atlas} />
      <Statement {...counts()} />
      <ProductsSection products={products} />
      <WorkSection featured={featuredWork()} more={moreWork()} />
      <ServicesSection services={services} />
      <HowWeWork steps={HOW_WE_WORK} />
      <CallToAction secondary={{ href: '/work', label: 'See Client Work' }} />
    </>
  );
}
