import { Search, MapPin, Star } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const PLACES = [
  {
    id: "1",
    title: "Cinque Terre Coastline",
    category: "Beach",
    description: "A string of centuries-old seaside villages on the rugged Italian Riviera coastline.",
    image: "https://images.unsplash.com/photo-1647962431451-d0fdaf1cf21c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBiZWFjaCUyMHN1bnNldHxlbnwxfHx8fDE3ODE2MTA4NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    guide: "Elena Rossi",
    rating: 4.8,
  },
  {
    id: "2",
    title: "Machu Picchu Ruins",
    category: "Historic",
    description: "Iconic Incan citadel set high in the Andes Mountains in Peru, renowned for its dry-stone walls.",
    image: "https://images.unsplash.com/photo-1461838239441-4475121c0b7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3JpYyUyMGxhbmRtYXJrJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc4MTYxMDg3MHww&ixlib=rb-4.1.0&q=80&w=1080",
    guide: "Carlos Mendoza",
    rating: 4.9,
  },
  {
    id: "3",
    title: "Swiss Alps Traverse",
    category: "Mountain",
    description: "Breathtaking mountain ranges with world-class skiing, hiking, and spectacular alpine scenery.",
    image: "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMG5hdHVyZXxlbnwxfHx8fDE3ODE1MTI5MjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    guide: "Hans Weber",
    rating: 4.7,
  },
  {
    id: "4",
    title: "Bangkok Night Markets",
    category: "Food",
    description: "Vibrant and chaotic street food markets offering a sensational variety of local Thai delicacies.",
    image: "https://images.unsplash.com/photo-1552912470-ee2e96439539?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBmb29kJTIwbWFya2V0JTIwc3RhbGxzfGVufDF8fHx8MTc4MTYxMDg3MHww&ixlib=rb-4.1.0&q=80&w=1080",
    guide: "Suda Thong",
    rating: 4.6,
  }
];

export function Home() {
  return (
    <div className="w-full flex-1 bg-gray-50 flex flex-col">
      {/* Hero / Search Section */}
      <section className="bg-white border-b border-gray-200 pt-12 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Discover Your Next Adventure
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Explore curated travel experiences from local guides around the world. Find historic landmarks, beautiful beaches, majestic mountains, and delicious food.
          </p>
          
          <div className="flex flex-col sm:flex-row shadow-sm rounded-xl overflow-hidden border border-gray-300 bg-white max-w-3xl mx-auto focus-within:ring-2 focus-within:ring-teal-500 transition-shadow">
            <div className="flex-1 flex items-center px-4 py-3 sm:border-r border-gray-200">
              <Search className="w-5 h-5 text-gray-400 mr-3" />
              <input 
                type="text" 
                placeholder="Where to next?" 
                className="w-full bg-transparent border-none outline-none text-slate-800 placeholder:text-gray-400 text-base"
              />
            </div>
            <div className="flex items-center px-4 py-3 sm:w-48 bg-gray-50 sm:bg-white border-t sm:border-t-0 border-gray-200">
              <select className="w-full bg-transparent border-none outline-none text-slate-700 text-base cursor-pointer">
                <option value="">All Categories</option>
                <option value="Historic">Historic</option>
                <option value="Beach">Beach</option>
                <option value="Mountain">Mountain</option>
                <option value="Food">Food</option>
              </select>
            </div>
            <button className="bg-teal-600 hover:bg-teal-700 text-white font-medium px-8 py-4 sm:py-3 transition-colors text-base">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Trending Destinations</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {PLACES.map((place) => (
            <Link 
              key={place.id} 
              to={`/place/${place.id}`}
              className="group bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all flex flex-col h-full"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <ImageWithFallback 
                  src={place.image} 
                  alt={place.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
                    {place.category}
                  </span>
                </div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-slate-900 leading-tight line-clamp-1">{place.title}</h3>
                  <div className="flex items-center gap-1 text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded text-xs font-bold shrink-0">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{place.rating}</span>
                  </div>
                </div>
                <p className="text-slate-600 text-sm mb-4 line-clamp-2 flex-1">
                  {place.description}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-xs">
                      {place.guide.charAt(0)}
                    </div>
                    <span className="text-xs font-medium text-slate-500">by {place.guide}</span>
                  </div>
                  <span className="text-teal-600 text-sm font-semibold group-hover:text-teal-700">View</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
