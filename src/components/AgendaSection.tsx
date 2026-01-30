import { Calendar, MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const events = [
  {
    id: 1,
    title: 'NAB Show 2025',
    date: '6-9 Avril 2025',
    location: 'Las Vegas, USA',
    category: 'Salon professionnel',
    image: 'https://images.unsplash.com/photo-1763950744561-d5e1e61e3b7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkZSUyMHNob3clMjBleGhpYml0aW9ufGVufDF8fHx8MTc2NTc4ODI0MXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    title: 'Cannes Film Festival',
    date: '14-25 Mai 2025',
    location: 'Cannes, France',
    category: 'Festival',
    image: 'https://images.unsplash.com/photo-1604996577459-6cf8ecb6da1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwZmVzdGl2YWwlMjByZWQlMjBjYXJwZXR8ZW58MXx8fHwxNzY1NzkwNzk4fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    title: 'IBC 2025',
    date: '12-15 Septembre 2025',
    location: 'Amsterdam, Pays-Bas',
    category: 'Salon professionnel',
    image: 'https://images.unsplash.com/photo-1764471444363-e6dc0f9773bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwZXZlbnQlMjB2ZW51ZXxlbnwxfHx8fDE3NjU3OTA3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    title: 'Salon de la Production TV',
    date: '2-3 Octobre 2025',
    location: 'Paris, France',
    category: 'Salon',
    image: 'https://images.unsplash.com/photo-1764726354739-1222d1ea5b63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBuZXR3b3JraW5nJTIwZXZlbnR8ZW58MXx8fHwxNzY1NzkwNzk4fDA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function AgendaSection() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl">Agenda</h2>
          <a href="#" className="text-blue-600 hover:text-blue-700 transition-colors">
            Voir tous les événements →
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((event) => (
            <article
              key={event.id}
              className="bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-shadow border border-gray-200 group cursor-pointer"
            >
              <div className="relative h-40 overflow-hidden">
                <ImageWithFallback
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs tracking-wide">
                    {event.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl mb-3 group-hover:text-blue-600 transition-colors">
                  {event.title}
                </h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}