import About from '../sections/About';
import CallsToAction from '../sections/CallsToAction';
import FeaturedProducts from '../sections/FeaturedProducts';
import Hero from '../sections/Hero';
import Introduction from '../sections/Introduction';
import LifestylePreview from '../sections/LifestylePreview';

/**
 * Homepage composition. Content and presentation remain in their respective
 * configuration and section layers.
 */
function Home() {
  return (
    <main className="home-page" id="main-content">
      <Hero />
      <Introduction />
      <FeaturedProducts />
      <LifestylePreview />
      <About />
      <CallsToAction />
    </main>
  );
}

export default Home;
