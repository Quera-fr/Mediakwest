import { useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { PremiumBadge } from './PremiumBadge';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const categories = [
  { name: 'Tournage', color: 'bg-blue-600' },
  { name: 'Post', color: 'bg-pink-600' },
  { name: 'Broadcast', color: 'bg-green-600' },
  { name: 'Services', color: 'bg-amber-600' },
  { name: 'Production', color: 'bg-red-600' },
  { name: 'Futurs', color: 'bg-purple-600' },
  { name: 'Communauté', color: 'bg-slate-900' },
  { name: 'Dossier', color: 'bg-black' }
];

const categoryArticles: { [key: string]: any[] } = {
  Tournage: [
    {
      id: 1,
      title: 'Caméras cinéma : Guide complet 2025',
      image: 'https://images.unsplash.com/photo-1691180273080-aacef51379d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwY2FtZXJhJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjU0NTkxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      isPremium: true
    },
    {
      id: 2,
      title: 'Éclairage plateau : Les essentiels',
      image: 'https://images.unsplash.com/photo-1546924892-6a0b42e119ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkaW8lMjBsaWdodGluZyUyMGNpbmVtYXxlbnwxfHx8fDE3NjU1NTQ4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 3,
      title: 'Prise de son : Techniques avancées',
      image: 'https://images.unsplash.com/photo-1677694666937-f8a8b4e05112?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtaWNyb3Bob25lJTIwYXVkaW98ZW58MXx8fHwxNzY1NTU0ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ],
  Post: [
    {
      id: 1,
      title: 'Workflows collaboratifs : Les meilleures pratiques',
      image: 'https://images.unsplash.com/photo-1627244714766-94dab62ed964?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBzdHVkaW98ZW58MXx8fHwxNzY1NDYzNzI4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 2,
      title: 'Étalonnage HDR : Techniques avancées',
      image: 'https://images.unsplash.com/photo-1546924892-6a0b42e119ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkaW8lMjBsaWdodGluZyUyMGNpbmVtYXxlbnwxfHx8fDE3NjU1NTQ4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 3,
      title: 'VFX temps réel : La révolution Unreal Engine',
      image: 'https://images.unsplash.com/photo-1691180273080-aacef51379d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwY2FtZXJhJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjU0NTkxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ],
  Broadcast: [
    {
      id: 1,
      title: 'Infrastructure cloud : Migration réussie',
      image: 'https://images.unsplash.com/photo-1753186083006-af05f81706ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm9hZGNhc3QlMjB0ZWxldmlzaW9ufGVufDF8fHx8MTc2NTU1NDgwNHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 2,
      title: 'Solutions IP : Guide complet pour studios',
      image: 'https://images.unsplash.com/photo-1627244714766-94dab62ed964?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBzdHVkaW98ZW58MXx8fHwxNzY1NDYzNzI4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 3,
      title: 'Streaming 8K : Défis et solutions',
      image: 'https://images.unsplash.com/photo-1691180273080-aacef51379d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwY2FtZXJhJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjU0NTkxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ],
  Services: [
    {
      id: 1,
      title: 'Prestataires techniques : Comment choisir',
      image: 'https://images.unsplash.com/photo-1546924892-6a0b42e119ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkaW8lMjBsaWdodGluZyUyMGNpbmVtYXxlbnwxfHx8fDE3NjU1NTQ4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      isPremium: true
    },
    {
      id: 2,
      title: 'Location de matériel : Les nouveaux acteurs',
      image: 'https://images.unsplash.com/photo-1691180273080-aacef51379d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwY2FtZXJhJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjU0NTkxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 3,
      title: 'Studios de tournage : Panorama français',
      image: 'https://images.unsplash.com/photo-1627244714766-94dab62ed964?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBzdHVkaW98ZW58MXx8fHwxNzY1NDYzNzI4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ],
  Production: [
    {
      id: 1,
      title: 'Sony Venice 2 : Le monstre de la production cinéma',
      image: 'https://images.unsplash.com/photo-1691180273080-aacef51379d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwY2FtZXJhJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjU0NTkxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 2,
      title: 'Éclairage LED : Les nouveaux standards',
      image: 'https://images.unsplash.com/photo-1546924892-6a0b42e119ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkaW8lMjBsaWdodGluZyUyMGNpbmVtYXxlbnwxfHx8fDE3NjU1NTQ4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 3,
      title: 'Microphones sans fil : Guide d\'achat 2025',
      image: 'https://images.unsplash.com/photo-1677694666937-f8a8b4e05112?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtaWNyb3Bob25lJTIwYXVkaW98ZW58MXx8fHwxNzY1NTU0ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ],
  Futurs: [
    {
      id: 1,
      title: 'Métavers et production virtuelle',
      image: 'https://images.unsplash.com/photo-1691180273080-aacef51379d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwY2FtZXJhJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjU0NTkxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 2,
      title: 'IA générative : Impact sur l\'audiovisuel',
      image: 'https://images.unsplash.com/photo-1627244714766-94dab62ed964?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBzdHVkaW98ZW58MXx8fHwxNzY1NDYzNzI4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 3,
      title: 'Blockchain et droits d\'auteur',
      image: 'https://images.unsplash.com/photo-1546924892-6a0b42e119ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkaW8lMjBsaWdodGluZyUyMGNpbmVtYXxlbnwxfHx8fDE3NjU1NTQ4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ],
  'Communauté': [
    {
      id: 1,
      title: 'Portrait : Directeur photo de renom',
      image: 'https://images.unsplash.com/photo-1691180273080-aacef51379d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwY2FtZXJhJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjU0NTkxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 2,
      title: 'Écoles de cinéma : Nouveaux cursus',
      image: 'https://images.unsplash.com/photo-1627244714766-94dab62ed964?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBzdHVkaW98ZW58MXx8fHwxNzY1NDYzNzI4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 3,
      title: 'Networking : Les événements à ne pas manquer',
      image: 'https://images.unsplash.com/photo-1753186083006-af05f81706ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm9hZGNhc3QlMjB0ZWxldmlzaW9ufGVufDF8fHx8MTc2NTU1NDgwNHww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ],
  Dossier: [
    {
      id: 1,
      title: 'Guide complet : Production 8K de A à Z',
      image: 'https://images.unsplash.com/photo-1633527067691-85ee71dc5b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYWdhemluZSUyMGVkaXRvcmlhbHxlbnwxfHx8fDE3NjU5MDUwNDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      isPremium: true
    },
    {
      id: 2,
      title: 'Workflows cloud pour la post-production',
      image: 'https://images.unsplash.com/photo-1627244714766-94dab62ed964?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBzdHVkaW98ZW58MXx8fHwxNzY1NDYzNzI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      isPremium: true
    },
    {
      id: 3,
      title: 'Infrastructure IP : Migration complète',
      image: 'https://images.unsplash.com/photo-1753186083006-af05f81706ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm9hZGNhc3QlMjB0ZWxldmlzaW9ufGVufDF8fHx8MTc2NTU1NDgwNHww&ixlib=rb-4.1.0&q=80&w=1080',
      isPremium: true
    }
  ]
};

export function CategoryCarousel() {
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCategory((prev) => (prev + 1) % categories.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const handlePrevious = () => {
    setActiveCategory((prev) => (prev - 1 + categories.length) % categories.length);
  };

  const handleNext = () => {
    setActiveCategory((prev) => (prev + 1) % categories.length);
  };

  const currentCategory = categories[activeCategory];
  const articles = categoryArticles[currentCategory.name] || [];

  return (
    <section className={`${currentCategory.color} py-12 my-12 transition-colors duration-500`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category tabs */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
            {categories.map((category, index) => (
              <button
                key={category.name}
                onClick={() => setActiveCategory(index)}
                className={`px-6 py-2 rounded-full text-white whitespace-nowrap transition-all ${
                  index === activeCategory
                    ? 'bg-white/30 backdrop-blur-sm'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-2 ml-4">
            <button
              onClick={handlePrevious}
              className="p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors"
              aria-label="Précédent"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors"
              aria-label="Suivant"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Articles */}
        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  {article.isPremium && <PremiumBadge />}
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl group-hover:text-blue-600 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Discover all button */}
        <div className="flex justify-center mt-8">
          <a
            href="#"
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-8 py-3 rounded-full transition-colors backdrop-blur-sm"
          >
            Découvrir tous les articles
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}