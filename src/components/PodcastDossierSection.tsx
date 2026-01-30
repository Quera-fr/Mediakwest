import { ImageWithFallback } from './figma/ImageWithFallback';
import { PremiumBadge } from './PremiumBadge';
import { Headphones, FileText, ArrowRight } from 'lucide-react';

const podcasts = [
  {
    id: 1,
    title: 'Les coulisses du SATIS 2025',
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1709846485906-30b28e7ed651?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2RjYXN0JTIwbWljcm9waG9uZSUyMHN0dWRpb3xlbnwxfHx8fDE3NjU4MjI4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    title: 'Innovation dans l\'audiovisuel',
    duration: '38 min',
    image: 'https://images.unsplash.com/photo-1709846485906-30b28e7ed651?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2RjYXN0JTIwbWljcm9waG9uZSUyMHN0dWRpb3xlbnwxfHx8fDE3NjU4MjI4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

const dossiers = [
  {
    id: 1,
    title: 'Le guide complet de la production 8K',
    category: 'DOSSIER TECHNIQUE',
    image: 'https://images.unsplash.com/photo-1633527067691-85ee71dc5b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYWdhemluZSUyMGVkaXRvcmlhbHxlbnwxfHx8fDE3NjU5MDUwNDl8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    title: 'Post-production : Les nouveaux workflows cloud',
    category: 'DOSSIER',
    image: 'https://images.unsplash.com/photo-1633527067691-85ee71dc5b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYWdhemluZSUyMGVkaXRvcmlhbHxlbnwxfHx8fDE3NjU5MDUwNDl8MA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function PodcastDossierSection() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Podcast by SATIS */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Headphones className="w-8 h-8 text-blue-600" />
              <h2 className="text-3xl">Podcast by SATIS</h2>
            </div>
            
            <div className="space-y-4 mb-6">
              {podcasts.map((podcast) => (
                <article
                  key={podcast.id}
                  className="group cursor-pointer"
                >
                  <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow">
                    <div className="flex gap-4 p-4">
                      <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                        <ImageWithFallback
                          src={podcast.image}
                          alt={podcast.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-center">
                        <h3 className="mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                          {podcast.title}
                        </h3>
                        <span className="text-sm text-gray-500">{podcast.duration}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <a
              href="#"
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full transition-colors w-full"
            >
              Tous les podcasts
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          {/* Dossiers */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-8 h-8 text-red-600" />
              <h2 className="text-3xl">Dossiers</h2>
            </div>
            
            <div className="space-y-4 mb-6">
              {dossiers.map((dossier) => (
                <article
                  key={dossier.id}
                  className="group cursor-pointer"
                >
                  <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow relative">
                    <div className="flex gap-4 p-4">
                      <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                        <ImageWithFallback
                          src={dossier.image}
                          alt={dossier.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-center pr-12">
                        <span className="text-xs text-red-600 tracking-wide mb-1">
                          {dossier.category}
                        </span>
                        <h3 className="group-hover:text-blue-600 transition-colors line-clamp-2">
                          {dossier.title}
                        </h3>
                      </div>
                      <div className="absolute top-4 right-4">
                        <PremiumBadge />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <a
              href="#"
              className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full transition-colors w-full"
            >
              Tous les dossiers
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}