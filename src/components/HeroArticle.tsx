import { ImageWithFallback } from './figma/ImageWithFallback';
import { Clock, User } from 'lucide-react';
import { PremiumBadge } from './PremiumBadge';

const sideArticles = [
  {
    id: 1,
    category: 'PRODUCTION',
    title: 'Sony Venice 2 : La caméra qui révolutionne le cinéma',
    time: '5 min',
    isPremium: true
  },
  {
    id: 2,
    category: 'POST-PRODUCTION',
    title: 'DaVinci Resolve 19 : Toutes les nouveautés dévoilées',
    time: '8 min'
  },
  {
    id: 3,
    category: 'BROADCAST',
    title: 'Streaming 4K : Les défis techniques à relever',
    time: '6 min'
  },
  {
    id: 4,
    category: 'TECHNOLOGY',
    title: 'L\'intelligence artificielle dans la post-production',
    time: '7 min'
  },
  {
    id: 5,
    category: 'PRODUCTION',
    title: 'Éclairage LED : Le guide complet 2025',
    time: '10 min'
  }
];

export function HeroArticle() {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-700 rounded-3xl overflow-hidden">
      <div className="grid lg:grid-cols-[1.5fr_1fr]">
        {/* Main article */}
        <div className="relative">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1691180273080-aacef51379d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwY2FtZXJhJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjU0NTkxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Article à la une"
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <span className="inline-block bg-red-600 text-white px-4 py-1 rounded-full text-sm tracking-wide mb-4">
              À LA UNE
            </span>
            <h2 className="text-4xl mb-4">
              Les nouvelles caméras qui révolutionnent le cinéma professionnel
            </h2>
            <p className="text-xl text-gray-300 mb-6 line-clamp-3">
              Découvrez les dernières innovations technologiques qui transforment la capture d'image et redéfinissent les standards de l'industrie audiovisuelle mondiale. Des capteurs haute résolution aux nouveaux formats d'enregistrement, en passant par les systèmes de stabilisation avancés, l'année 2025 marque un tournant décisif pour les professionnels de l'image.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Jean Dupont</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>12 min de lecture</span>
              </div>
            </div>
          </div>
        </div>

        {/* Side articles list */}
        <div className="bg-white p-6 space-y-1">
          <h3 className="text-xl mb-6 text-gray-900">Derniers articles</h3>
          {sideArticles.map((article, index) => (
            <a
              key={article.id}
              href="#"
              className="block p-4 rounded-xl hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 relative"
            >
              {article.isPremium && (
                <div className="absolute top-2 right-2">
                  <PremiumBadge />
                </div>
              )}
              <div className="flex items-start justify-between gap-3 mb-2 pr-10">
                <span className="text-xs text-blue-600 tracking-wide">
                  {article.category}
                </span>
                <span className="text-xs text-gray-500">{article.time}</span>
              </div>
              <h4 className="text-gray-900 leading-snug line-clamp-2 hover:text-blue-600 transition-colors">
                {article.title}
              </h4>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}