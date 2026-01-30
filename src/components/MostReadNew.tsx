import { TrendingUp } from 'lucide-react';

const mostReadArticles = [
  {
    id: 1,
    title: 'Guide complet des caméras RED KOMODO 6K',
    category: 'PRODUCTION'
  },
  {
    id: 2,
    title: 'DaVinci Resolve 19 : Toutes les nouveautés',
    category: 'POST-PRODUCTION'
  },
  {
    id: 3,
    title: 'IP vs SDI : Quel standard pour votre studio ?',
    category: 'BROADCAST'
  },
  {
    id: 4,
    title: 'Les meilleurs microphones pour la prise de son',
    category: 'PRODUCTION'
  },
  {
    id: 5,
    title: 'Cloud workflows : L\'avenir de la post-production',
    category: 'TECHNOLOGY'
  }
];

export function MostReadNew() {
  return (
    <section className="py-8">
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp className="w-8 h-8 text-red-600" />
        <h2 className="text-3xl">Les plus lus</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {mostReadArticles.map((article, index) => (
          <a
            key={article.id}
            href="#"
            className="relative bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-6 hover:shadow-2xl transition-all hover:scale-105 group overflow-hidden"
          >
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 rounded-full"></div>
            
            {/* Number */}
            <div className="relative mb-4">
              <span className="text-7xl font-bold text-white/40 group-hover:text-white/50 transition-colors">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            
            {/* Category */}
            <span className="relative text-xs text-white/80 tracking-wide mb-3 block uppercase">
              {article.category}
            </span>
            
            {/* Title */}
            <h3 className="relative text-white line-clamp-3 leading-snug">
              {article.title}
            </h3>

            {/* Decorative line */}
            <div className="relative mt-4 w-12 h-1 bg-white/50 rounded group-hover:w-full transition-all duration-500"></div>
          </a>
        ))}
      </div>
    </section>
  );
}