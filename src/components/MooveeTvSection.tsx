import { ImageWithFallback } from './figma/ImageWithFallback';
import { Play, ExternalLink } from 'lucide-react';
import mooveeLogo from 'figma:asset/626fa29dee387760b971981067a65e0b0f44f3da.png';

const featuredVideos = [
  {
    id: 1,
    title: 'Interview : Les secrets du tournage de documentaires',
    duration: '25:30',
    category: 'Interview',
    thumbnail: 'https://images.unsplash.com/photo-1691180273080-aacef51379d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwY2FtZXJhJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjU0NTkxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    title: 'Talk : L\'avenir de la post-production avec l\'IA',
    duration: '18:45',
    category: 'Talk',
    thumbnail: 'https://images.unsplash.com/photo-1627244714766-94dab62ed964?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBzdHVkaW98ZW58MXx8fHwxNzY1NDYzNzI4fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    title: 'Reportage : Dans les coulisses du NAB Show 2025',
    duration: '32:15',
    category: 'Reportage',
    thumbnail: 'https://images.unsplash.com/photo-1753186083006-af05f81706ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm9hZGNhc3QlMjB0ZWxldmlzaW9ufGVufDF8fHx8MTc2NTU1NDgwNHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    title: 'Interview : Rencontre avec un chef opérateur de renom',
    duration: '22:00',
    category: 'Interview',
    thumbnail: 'https://images.unsplash.com/photo-1546924892-6a0b42e119ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkaW8lMjBsaWdodGluZyUyMGNpbmVtYXxlbnwxfHx8fDE3NjU1NTQ4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function MooveeTvSection() {
  return (
    <section className="py-12 bg-gradient-to-br from-slate-900 to-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <h2 className="text-4xl text-white">La chaîne de Mediakwest TV sur</h2>
            <img src={mooveeLogo} alt="Moovee" className="h-10" />
          </div>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Interviews, talks, reportages... Retrouvez le contenu vidéo de Mediakwest sur <span className="text-white font-medium">Moovee</span>, 
            la plateforme de streaming de Génération Numérique <span className="text-white font-medium">100% gratuite</span> dédiée 
            aux professionnels de l'audiovisuel.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {featuredVideos.map((video) => (
            <article
              key={video.id}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-red-600 transition-colors">
                      <Play className="w-5 h-5 text-gray-900 group-hover:text-white ml-0.5 transition-colors" fill="currentColor" />
                    </div>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs tracking-wide">
                      {video.category}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/90 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {video.title}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-center">
          <a
            href="#"
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full transition-colors text-lg"
          >
            Découvrir Moovee.tv
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}