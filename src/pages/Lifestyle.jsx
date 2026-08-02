import { instagramReels, lifestyleArticles, lifestyleContent } from '../config/lifestyle';
import LifestyleArticles from '../sections/LifestyleArticles';
import LifestyleReels from '../sections/LifestyleReels';
import PageIntroduction from '../sections/PageIntroduction';

/**
 * The page composes configuration-driven sections and owns the primary
 * landmark required by the application shell.
 */
function Lifestyle() {
  return (
    <main className="lifestyle-page" id="main-content">
      <PageIntroduction content={lifestyleContent.pageHeader} />
      <LifestyleArticles
        articles={lifestyleArticles}
        content={lifestyleContent.sections.articles}
      />
      <LifestyleReels
        content={lifestyleContent.sections.reels}
        reels={instagramReels}
      />
    </main>
  );
}

export default Lifestyle;
