import { ImageWithFallback } from './figma/ImageWithFallback';
import magazineCover from 'figma:asset/e8b21a09bf0a50d0043d67da4365ea238bbdc358.png';

const magazines = [
  {
    id: 1,
    number: 'N°145',
    title: 'Spécial NAB 2025',
    month: 'Avril 2025',
    image: magazineCover
  },
  {
    id: 2,
    number: 'N°144',
    title: 'Post-production : Les nouveaux workflows',
    month: 'Mars 2025',
    image: magazineCover
  },
  {
    id: 3,
    number: 'N°143',
    title: 'Broadcast : L\'ère du tout IP',
    month: 'Février 2025',
    image: magazineCover
  },
  {
    id: 4,
    number: 'N°142',
    title: 'Caméras : Les tendances 2025',
    month: 'Janvier 2025',
    image: magazineCover
  }
];

export function MagazineArchives() {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl">Les derniers numéros</h2>
          <a href="#" className="text-blue-600 hover:text-blue-700 transition-colors">
            Tous les numéros →
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {magazines.map((magazine) => (
            <article
              key={magazine.id}
              className="group cursor-pointer"
            >
              <div className="relative mb-4">
                <img
                  src={magazine.image}
                  alt={magazine.title}
                  className="w-full aspect-[3/4] object-cover rounded-2xl shadow-lg group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-full text-xs tracking-wide">
                  {magazine.number}
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">{magazine.month}</p>
                <h3 className="line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {magazine.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}