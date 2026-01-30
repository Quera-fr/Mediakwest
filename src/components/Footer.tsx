import { Mail, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import logo from 'figma:asset/ec28e2c34ec370d41d5470a29770d9a97cfc83d7.png';
import generationLogo from 'figma:asset/626fa29dee387760b971981067a65e0b0f44f3da.png';
import mooveeLogo from 'figma:asset/626fa29dee387760b971981067a65e0b0f44f3da.png';
import satisLogo from 'figma:asset/1016dbbf66073ff78d5f774a259c04bc263b3f77.png';
import sonovisionLogo from 'figma:asset/28d0ab63a5a67335c8807223b56b8932df7888c2.png';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-12 mb-12">
          {/* Logo & Description - Wider */}
          <div className="md:col-span-5">
            <img src={logo} alt="Mediakwest" className="h-20 mb-6" />
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Mediakwest est un magazine multiscreen dédié aux professionnels de l'audiovisuel et des médias. 
              Il décrypte l'innovation et la création à travers actualités, tests, dossiers, interviews et reportages 
              sur les grands événements du secteur. Disponible en ligne (actus quotidiennes, Web TV, newsletter) 
              ainsi qu'en formats papier et digital.
            </p>
            
            {/* Proposé par */}
            <div className="mb-8">
              <p className="text-sm text-gray-500 mb-3">Proposé par</p>
              <img src={generationLogo} alt="Génération Numérique" className="h-10" />
            </div>

            {/* L'univers du groupe */}
            <div>
              <p className="text-sm mb-4">L'univers du groupe</p>
              <div className="flex items-center gap-8">
                <img src={mooveeLogo} alt="Moovee" className="h-10" />
                <img src={satisLogo} alt="SATIS" className="h-8" />
                <img src={sonovisionLogo} alt="Sonovision" className="h-8" />
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h4 className="mb-4 text-lg">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Tournage</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Post</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Broadcast</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Production</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Futurs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Communauté</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Agenda</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mediakwest TV</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Petites annonces</a></li>
            </ul>
          </div>

          {/* Magazine */}
          <div className="md:col-span-2">
            <h4 className="mb-4 text-lg">Magazine</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Dernier numéro</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Archives</a></li>
              <li><a href="#" className="hover:text-white transition-colors">S'abonner</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Nous contacter</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-3">
            <h4 className="mb-4 text-lg">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">
              Recevez les dernières actualités chaque semaine
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-3 rounded-full bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500 text-sm"
              />
              <button className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition-colors flex-shrink-0">
                <Mail className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            © 2025 Mediakwest. Tous droits réservés.
          </p>
          
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
          </div>

          <div className="flex gap-4 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}