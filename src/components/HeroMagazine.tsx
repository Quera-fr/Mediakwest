import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroMagazine() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-gradient-to-br from-slate-900 to-slate-700 rounded-3xl overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12 items-center">
          {/* Magazine cover */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-white/10 rounded-3xl blur-xl"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1631270314738-e6f6827f8d9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWdhemluZSUyMGNvdmVyJTIwbWVkaWF8ZW58MXx8fHwxNzY1NTU0ODAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Dernier numéro Mediakwest"
                className="relative w-64 h-80 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Content */}
          <div className="text-white space-y-6">
            <div className="inline-block bg-red-600 text-white px-4 py-1 rounded-full text-sm tracking-wide">
              NOUVEAU
            </div>
            <h2 className="text-4xl md:text-5xl">
              Dernier numéro disponible
            </h2>
            <p className="text-xl text-gray-300">
              Découvrez les dernières innovations en production, post-production et broadcast
            </p>
            <div className="flex gap-4 pt-4">
              <button className="bg-white text-slate-900 px-8 py-3 rounded-full hover:bg-gray-100 transition-colors">
                Lire en ligne
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-slate-900 transition-colors">
                S'abonner
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
