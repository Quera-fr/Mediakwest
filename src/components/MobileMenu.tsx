import { X, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MenuCategory {
  name: string;
  subcategories: string[];
}

const menuCategories: MenuCategory[] = [
  {
    name: 'ACTUALITÉS',
    subcategories: ['Toutes les actualités', 'Production', 'Post-production', 'Broadcast', 'Technology']
  },
  {
    name: 'PRODUCTION',
    subcategories: ['Tous les articles', 'Caméras', 'Optiques', 'Éclairage', 'Machinerie', 'Accessoires']
  },
  {
    name: 'POST-PRODUCTION',
    subcategories: ['Tous les articles', 'Montage', 'Étalonnage', 'VFX', 'Audio', 'Workflows']
  },
  {
    name: 'BROADCAST',
    subcategories: ['Tous les articles', 'Diffusion', 'Streaming', 'IP', 'Cloud', 'Infrastructure']
  },
  {
    name: 'BUSINESS',
    subcategories: ['Tous les articles', 'Industrie', 'Studios', 'Partenariats', 'Événements']
  },
  {
    name: 'MAGAZINE',
    subcategories: ['Dernier numéro', 'Archives', "S'abonner"]
  }
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  if (!isOpen) return null;

  const toggleCategory = (categoryName: string) => {
    setExpandedCategory(expandedCategory === categoryName ? null : categoryName);
  };

  return (
    <div className="fixed inset-0 z-50 bg-white">
      {/* Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
        <h2 className="text-xl">Menu</h2>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Fermer le menu"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Menu content */}
      <div className="overflow-y-auto h-[calc(100vh-4rem)]">
        <nav className="p-4">
          {menuCategories.map((category) => (
            <div key={category.name} className="border-b border-gray-200 last:border-b-0">
              <button
                onClick={() => toggleCategory(category.name)}
                className="w-full flex items-center justify-between py-4 hover:text-blue-600 transition-colors"
              >
                <span className="tracking-wide">{category.name}</span>
                {expandedCategory === category.name ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </button>

              {expandedCategory === category.name && (
                <div className="pb-4 pl-4 space-y-3">
                  {category.subcategories.map((sub) => (
                    <a
                      key={sub}
                      href="#"
                      className="block text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      {sub}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
