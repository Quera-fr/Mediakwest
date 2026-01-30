import { Header } from './components/Header';
import { CategoryMenu } from './components/CategoryMenu';
import { HeroArticle } from './components/HeroArticle';
import { ArticleGrid } from './components/ArticleGrid';
import { MostReadNew } from './components/MostReadNew';
import { CategoryCarousel } from './components/CategoryCarousel';
import { PodcastDossierSection } from './components/PodcastDossierSection';
import { AgendaSection } from './components/AgendaSection';
import { MooveeTvSection } from './components/MooveeTvSection';
import { MagazineArchives } from './components/MagazineArchives';
import { SubscriptionSection } from './components/SubscriptionSection';
import { Footer } from './components/Footer';
import { Sidebar } from './components/Sidebar';
import { AdBanner } from './components/AdBanner';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <CategoryMenu />
      <main>
        {/* Hero + Sidebar + Content */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-[1fr_320px] gap-6">
            <div className="space-y-8">
              {/* Hero Article */}
              <HeroArticle />
              
              {/* Articles Grid */}
              <ArticleGrid />
              
              {/* Ad Banner before Les plus lus */}
              <div className="bg-gray-100 rounded-2xl flex items-center justify-center" style={{ height: '120px' }}>
                <div className="text-center text-gray-400">
                  <p className="text-sm">PUBLICITÉ</p>
                  <p className="text-xs">Format horizontal 970 x 120</p>
                </div>
              </div>
              
              {/* Most Read */}
              <MostReadNew />
            </div>
            
            {/* Sidebar */}
            <div className="hidden lg:block">
              <Sidebar />
            </div>
          </div>
        </div>

        {/* Ad Banner */}
        <AdBanner format="horizontal" />

        {/* Category Carousel - replaces individual category sections */}
        <CategoryCarousel />
        
        {/* Podcast & Dossier Section */}
        <PodcastDossierSection />
        
        {/* Agenda Section */}
        <AgendaSection />
        
        {/* Moovee TV Section */}
        <MooveeTvSection />
        
        {/* Ad Banner */}
        <AdBanner format="horizontal" />
        
        {/* Magazine Archives */}
        <MagazineArchives />
        
        {/* Subscription Section */}
        <SubscriptionSection />
      </main>
      <Footer />
    </div>
  );
}