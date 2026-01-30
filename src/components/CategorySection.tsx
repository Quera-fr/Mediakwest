import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight } from 'lucide-react';

interface CategorySectionProps {
  title: string;
  backgroundColor: string;
}

const categoryArticles: { [key: string]: any[] } = {
  PRODUCTION: [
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
  'POST-PRODUCTION': [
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
  BROADCAST: [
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
  ]
};

export function CategorySection({ title, backgroundColor }: CategorySectionProps) {
  const articles = categoryArticles[title] || [];

  return (
    <section className={`${backgroundColor} py-12 my-12`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl text-white">{title}</h2>
          <a 
            href="#" 
            className="flex items-center gap-2 text-white hover:gap-4 transition-all"
          >
            Tous les articles
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow">
                <div className="relative h-48 overflow-hidden">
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
      </div>
    </section>
  );
}
