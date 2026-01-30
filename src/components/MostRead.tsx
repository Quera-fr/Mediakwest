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

export function MostRead() {
  return (
    <section className="py-8">
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp className="w-8 h-8 text-blue-600" />
        <h2 className="text-3xl">Les plus lus</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {mostReadArticles.map((article, index) => (
          <a
            key={article.id}
            href="#"
            className="bg-white rounded-2xl p-6 hover:shadow-lg transition-shadow border border-gray-200 group"
          >
            <div className="mb-4">
              <span className="text-4xl text-gray-200 group-hover:text-blue-600 transition-colors">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <span className="text-xs text-blue-600 tracking-wide mb-2 block">
              {article.category}
            </span>
            <h3 className="line-clamp-3 group-hover:text-blue-600 transition-colors">
              {article.title}
            </h3>
          </a>
        ))}
      </div>
    </section>
  );
}