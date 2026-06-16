import { Star, MapPin, Share2, Heart, MessageSquare } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function PlaceDetail() {
  const { id } = useParams();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  // Mock data for any place id
  const place = {
    title: "Cinque Terre Coastline",
    category: "Beach",
    description: "A string of centuries-old seaside villages on the rugged Italian Riviera coastline. In each of the 5 towns, colorful houses and vineyards cling to steep terraces, harbors are filled with fishing boats and trattorias turn out seafood specialties along with the Liguria region's famous sauce, pesto. The Sentiero Azzurro cliffside hiking trail links the villages and offers sweeping sea vistas.",
    mainImage: "https://images.unsplash.com/photo-1647962431451-d0fdaf1cf21c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBiZWFjaCUyMHN1bnNldHxlbnwxfHx8fDE3ODE2MTA4NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    subImages: [
      "https://images.unsplash.com/photo-1461838239441-4475121c0b7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3JpYyUyMGxhbmRtYXJrJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc4MTYxMDg3MHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMG5hdHVyZXxlbnwxfHx8fDE3ODE1MTI5MjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1552912470-ee2e96439539?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBmb29kJTIwbWFya2V0JTIwc3RhbGxzfGVufDF8fHx8MTc4MTYxMDg3MHww&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    guide: {
      name: "Elena Rossi",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGZhY2UlMjBwb3J0cmFpdHxlbnwxfHx8fDE3ODE2MDE1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      bio: "Local expert and passionate explorer."
    },
    reviews: [
      {
        id: 1,
        user: "Marcus Chen",
        avatar: "https://images.unsplash.com/photo-1587397845856-e6cf49176c70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBmYWNlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzgxNTIwMzYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 5,
        comment: "Absolutely breathtaking! The hiking trails were challenging but worth every step for those views. Elena's recommendations for local seafood places were spot on.",
        date: "2 days ago"
      },
      {
        id: 2,
        user: "Sarah Jenkins",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWlsaW5nJTIwcGVyc29uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzgxNTc3MjE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 4,
        comment: "Beautiful place. Can get very crowded during peak season, so I recommend visiting early in the morning. Great guide tips!",
        date: "1 week ago"
      }
    ]
  };

  return (
    <div className="flex-1 bg-white">
      {/* Image Gallery Header */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 lg:h-[500px]">
          <div className="lg:col-span-3 h-[300px] lg:h-full rounded-2xl overflow-hidden relative group">
            <ImageWithFallback src={place.mainImage} alt={place.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="hidden lg:grid grid-rows-3 gap-3 h-full">
            {place.subImages.map((img, idx) => (
              <div key={idx} className="rounded-2xl overflow-hidden relative group">
                <ImageWithFallback src={img} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                {idx === 2 && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer hover:bg-black/50 transition-colors">
                    <span className="text-white font-medium">+12 Photos</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile sub-images carousel */}
        <div className="flex lg:hidden gap-3 mt-3 overflow-x-auto snap-x pb-2">
          {place.subImages.map((img, idx) => (
            <div key={idx} className="w-32 h-24 flex-shrink-0 rounded-xl overflow-hidden snap-center">
              <ImageWithFallback src={img} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row gap-12">
        {/* Main Content */}
        <div className="lg:w-2/3">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 mb-3">
                {place.category}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight mb-2">{place.title}</h1>
              <div className="flex items-center text-sm text-slate-500 gap-4">
                <span className="flex items-center"><MapPin className="w-4 h-4 mr-1 text-slate-400" /> Italy</span>
                <span className="flex items-center text-amber-500 font-medium"><Star className="w-4 h-4 mr-1 fill-current" /> 4.8 (124 reviews)</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2.5 rounded-full bg-gray-50 text-slate-600 hover:bg-gray-100 transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="p-2.5 rounded-full bg-rose-50 text-rose-500 hover:bg-rose-100 transition-colors">
                <Heart className="w-5 h-5 fill-current" />
              </button>
            </div>
          </div>

          <div className="border-t border-gray-100 py-8 mt-4">
            <h2 className="text-xl font-bold text-slate-900 mb-4">About this place</h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              {place.description}
            </p>
          </div>

          {/* Guide Profile */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-10 flex items-center gap-5 border border-gray-100">
            <ImageWithFallback src={place.guide.avatar} alt={place.guide.name} className="w-16 h-16 rounded-full object-cover shadow-sm" />
            <div>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Posted by Guide</h3>
              <p className="text-lg font-bold text-slate-900">{place.guide.name}</p>
              <p className="text-slate-600 text-sm mt-0.5">{place.guide.bio}</p>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="border-t border-gray-100 pt-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
              <MessageSquare className="w-6 h-6 mr-3 text-teal-600" />
              Traveller Reviews
            </h2>

            {/* Review Form */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-10 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Leave a Review</h3>
              <div className="flex items-center gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button 
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="focus:outline-none"
                  >
                    <Star 
                      className={`w-8 h-8 ${star <= (hoverRating || rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} 
                    />
                  </button>
                ))}
                <span className="ml-2 text-sm font-medium text-slate-500">
                  {rating > 0 ? `You rated it ${rating} stars` : 'Select rating'}
                </span>
              </div>
              <textarea 
                rows={3}
                placeholder="Share your experience..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none resize-none mb-4"
              ></textarea>
              <div className="flex justify-end">
                <button className="bg-teal-600 hover:bg-teal-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors shadow-sm">
                  Submit Review
                </button>
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-6">
              {place.reviews.map((review) => (
                <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <ImageWithFallback src={review.avatar} alt={review.user} className="w-10 h-10 rounded-full object-cover bg-gray-100" />
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{review.user}</h4>
                        <p className="text-xs text-slate-500">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-amber-500 bg-amber-50 px-2 py-1 rounded">
                      <Star className="w-3.5 h-3.5 fill-current mr-1" />
                      <span className="text-xs font-bold">{review.rating}.0</span>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-1/3">
          <div className="sticky top-24 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <span className="text-2xl font-bold text-slate-900">Free</span>
              <span className="text-sm font-medium text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full">Public Access</span>
            </div>
            
            <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition-colors mb-4">
              Save to Itinerary
            </button>
            <button className="w-full bg-white hover:bg-gray-50 text-slate-900 border border-gray-200 font-bold py-3.5 rounded-xl transition-colors">
              Contact Guide
            </button>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between">
                  <span className="text-slate-500">Best time to visit</span>
                  <span className="font-medium text-slate-900">May - September</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-slate-500">Activity level</span>
                  <span className="font-medium text-slate-900">Moderate</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-slate-500">Family friendly</span>
                  <span className="font-medium text-slate-900">Yes</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
