import { ImageWithFallback } from './figma/ImageWithFallback';
import { Play, ExternalLink } from 'lucide-react';

const videos = [
  {
    id: 1,
    title: 'Test Sony FX6 en conditions réelles',
    duration: '12:45',
    thumbnail: 'https://images.unsplash.com/photo-1691180273080-aacef51379d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwY2FtZXJhJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjU0NTkxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    title: 'Workflow DaVinci Resolve',
    duration: '15:30',
    thumbnail: 'https://images.unsplash.com/photo-1627244714766-94dab62ed964?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBzdHVkaW98ZW58MXx8fHwxNzY1NDYzNzI4fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    title: 'Studio broadcast nouvelle génération',
    duration: '10:20',
    thumbnail: 'https://images.unsplash.com/photo-1753186083006-af05f81706ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm9hZGNhc3QlMjB0ZWxldmlzaW9ufGVufDF8fHx8MTc2NTU1NDgwNHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    title: 'Éclairage LED pour le cinéma',
    duration: '8:15',
    thumbnail: 'https://images.unsplash.com/photo-1546924892-6a0b42e119ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkaW8lMjBsaWdodGluZyUyMGNpbmVtYXxlbnwxfHx8fDE3NjU1NTQ4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function Sidebar() {
  return (
    <div className="space-y-6 sticky top-32">
      {/* Ad 300x600 */}
      <div className="bg-gray-100 rounded-2xl flex items-center justify-center" style={{ height: '600px' }}>
        <div className="text-center text-gray-400">
          <p className="text-sm">PUBLICITÉ</p>
          <p className="text-xs">300 x 600</p>
        </div>
      </div>

      {/* Magazine section */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-700 rounded-2xl p-6 text-white">
        <div className="flex justify-center mb-4">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1631270314738-e6f6827f8d9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWdhemluZSUyMGNvdmVyJTIwbWVkaWF8ZW58MXx8fHwxNzY1NTU0ODAzfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Dernier numéro"
            className="w-40 h-52 object-cover rounded-lg shadow-lg"
          />
        </div>
        <div className="text-center">
          <span className="inline-block bg-red-600 px-3 py-1 rounded-full text-xs tracking-wide mb-2">
            NOUVEAU
          </span>
          <h3 className="text-xl mb-2">Dernier numéro</h3>
          <p className="text-sm text-gray-300 mb-4">
            Découvrez toutes les nouveautés
          </p>
          <button className="w-full bg-white text-slate-900 py-2 rounded-full hover:bg-gray-100 transition-colors text-sm">
            Lire en ligne
          </button>
        </div>
      </div>

      {/* Videos section */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <h3 className="text-xl mb-4">Dernières vidéos</h3>
        <div className="space-y-3">
          {videos.map((video) => (
            <a
              key={video.id}
              href="#"
              className="block group"
            >
              <div className="relative rounded-lg overflow-hidden mb-2">
                <ImageWithFallback
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-white transition-colors">
                    <Play className="w-5 h-5 text-gray-900 ml-0.5" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </div>
              </div>
              <h4 className="text-sm line-clamp-2 group-hover:text-blue-600 transition-colors">
                {video.title}
              </h4>
            </a>
          ))}
        </div>
        <a
          href="#"
          className="flex items-center justify-center gap-2 text-blue-600 hover:text-blue-700 transition-colors mt-4 text-sm"
        >
          Toutes les vidéos
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}