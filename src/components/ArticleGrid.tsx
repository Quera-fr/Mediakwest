import { ImageWithFallback } from './figma/ImageWithFallback';
import { PremiumBadge } from './PremiumBadge';

const featuredArticles = [
  {
    id: 1,
    category: 'PRODUCTION',
    title: 'Les nouvelles caméras qui révolutionnent le cinéma',
    excerpt: 'Découvrez les dernières innovations technologiques qui transforment la capture d\'image',
    image: 'https://images.unsplash.com/photo-1691180273080-aacef51379d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwY2FtZXJhJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjU0NTkxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isPremium: true
  },
  {
    id: 2,
    category: 'POST-PRODUCTION',
    title: 'L\'IA au service du montage vidéo',
    excerpt: 'Comment l\'intelligence artificielle transforme les workflows',
    image: 'https://images.unsplash.com/photo-1627244714766-94dab62ed964?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBzdHVkaW98ZW58MXx8fHwxNzY1NDYzNzI4fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    category: 'BROADCAST',
    title: 'Le streaming 4K en temps réel',
    excerpt: 'Les solutions techniques pour diffuser en ultra haute définition',
    image: 'https://images.unsplash.com/photo-1753186083006-af05f81706ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm9hZGNhc3QlMjB0ZWxldmlzaW9ufGVufDF8fHx8MTc2NTU1NDgwNHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    category: 'TECHNOLOGY',
    title: 'L\'éclairage LED nouvelle génération',
    excerpt: 'Les avancées technologiques qui redéfinissent l\'éclairage',
    image: 'https://images.unsplash.com/photo-1546924892-6a0b42e119ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkaW8lMjBsaWdodGluZyUyMGNpbmVtYXxlbnwxfHx8fDE3NjU1NTQ4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isPremium: true
  },
  {
    id: 5,
    category: 'PRODUCTION',
    title: 'Microphones sans fil : guide complet',
    excerpt: 'Tout savoir sur les systèmes HF professionnels',
    image: 'https://images.unsplash.com/photo-1677694666937-f8a8b4e05112?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtaWNyb3Bob25lJTIwYXVkaW98ZW58MXx8fHwxNzY1NTU0ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 6,
    category: 'POST-PRODUCTION',
    title: 'Workflows collaboratifs à distance',
    excerpt: 'Les meilleures pratiques pour la post-production en équipe',
    image: 'https://images.unsplash.com/photo-1627244714766-94dab62ed964?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBzdHVkaW98ZW58MXx8fHwxNzY1NDYzNzI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    isPremium: true
  },
  {
    id: 7,
    category: 'BROADCAST',
    title: 'Infrastructure IP pour studios',
    excerpt: 'Migration vers les solutions tout IP',
    image: 'https://images.unsplash.com/photo-1753186083006-af05f81706ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm9hZGNhc3QlMjB0ZWxldmlzaW9ufGVufDF8fHx8MTc2NTU1NDgwNHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 8,
    category: 'TECHNOLOGY',
    title: 'VFX temps réel avec Unreal Engine',
    excerpt: 'La révolution des effets visuels en production',
    image: 'https://images.unsplash.com/photo-1691180273080-aacef51379d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwY2FtZXJhJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjU0NTkxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function ArticleGrid() {
  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl">À la une</h2>
        <a href="#" className="text-blue-600 hover:text-blue-700 transition-colors">
          Voir tout →
        </a>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {featuredArticles.map((article) => (
          <article
            key={article.id}
            className="group cursor-pointer"
          >
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow h-full">
              <div className="relative overflow-hidden h-40">
                {article.isPremium && <PremiumBadge />}
                <ImageWithFallback
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-white text-gray-900 px-3 py-1 rounded-full text-xs tracking-wide">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-sm mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-xs text-gray-600 line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}