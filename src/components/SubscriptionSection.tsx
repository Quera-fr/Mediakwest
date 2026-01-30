import { Check } from 'lucide-react';
import packDigital from 'figma:asset/719f869c75e909edf0bfd60a9badf38e9ed3ca7a.png';
import packPremium from 'figma:asset/41c50d23e5c4c3a82f57fbd48e6170cf6678af2f.png';

const subscriptions = [
  {
    id: 1,
    name: 'Pack Digital MEDIAKWEST',
    subtitle: 'Digital',
    price: '5,60€',
    period: 'par mois',
    features: [
      'Magazine version Digital',
      '5 Numéros** + le hors-Série le Guide du Tournage',
      'L\'accès à 100% du contenu du site web',
      'L\'accès aux magazines en format digital'
    ],
    color: 'bg-blue-600',
    image: packDigital
  },
  {
    id: 2,
    name: 'Pack MEDIAKWEST',
    subtitle: 'Papier & Digital',
    price: '6,60€',
    period: 'par mois',
    features: [
      'Magazine versions Papier & Digital',
      '5 Numéros** + le hors-Série le Guide du Tournage',
      'La livraison du magazine papier et de son hors-série',
      'L\'accès à 100% du contenu du site web',
      'L\'accès au magazine en format digital'
    ],
    color: 'bg-slate-900',
    highlighted: true,
    image: packPremium
  }
];

export function SubscriptionSection() {
  return (
    <section className="py-12 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Abonnez-vous à Mediakwest</h2>
          <p className="text-xl text-gray-600">
            Choisissez la formule qui vous convient et restez informé de toute l'actualité
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-end">
          {subscriptions.map((subscription) => (
            <div
              key={subscription.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg flex flex-col relative"
            >
              {subscription.highlighted && (
                <div className="absolute top-0 left-0 right-0 z-10 text-center py-2 bg-red-600">
                  <span className="text-white text-sm tracking-wide uppercase">
                    LE PLUS POPULAIRE
                  </span>
                </div>
              )}
              
              {/* Image */}
              <div className={`p-8 ${subscription.highlighted ? 'pt-14' : 'pt-8'} pb-4`}>
                <img 
                  src={subscription.image} 
                  alt={subscription.name}
                  className="w-full h-48 object-contain"
                />
              </div>

              <div className="p-8 pt-4 flex-1 flex flex-col">
                <div className="text-center mb-6">
                  <h3 className="text-2xl mb-1">{subscription.name}</h3>
                  <p className="text-gray-600">{subscription.subtitle}</p>
                  <div className="mt-4">
                    <span className="text-sm text-gray-600">À partir de : </span>
                    <div className="flex items-end justify-center gap-1 mt-1">
                      <span className="text-4xl">{subscription.price}</span>
                      <span className="text-gray-600 mb-1">{subscription.period}</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {subscription.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className={`${subscription.color} rounded-full p-1 mt-0.5 flex-shrink-0`}>
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full ${subscription.color} text-white py-4 rounded-full hover:opacity-90 transition-opacity mt-auto`}
                >
                  Choisir cet abonnement
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}