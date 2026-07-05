import React, { useContext } from 'react';
import { TravelContext } from '../context/TravelContext';
import { Search, MapPin, Star, Clock } from 'lucide-react';

const Home = () => {
  const { destinationsData } = useContext(TravelContext);

  return (
    <div className="space-y-12 animate-fade-in pb-12">
      {/* Hero Section with Search */}
      <div className="relative rounded-3xl overflow-hidden bg-indigo-600 text-white shadow-xl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="relative px-6 py-16 sm:py-24 sm:px-12 md:px-16 text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
              Explore The World's <br className="hidden sm:block" />
              <span className="text-indigo-200">Hidden Gems</span>
            </h1>
            <p className="text-lg text-indigo-100 mb-8 max-w-xl mx-auto lg:mx-0">
              Discover breathtaking destinations, exclusive hotel stays, and curate your perfect trip plan all in one place.
            </p>
          </div>

          {/* Quick Search Card */}
          <div className="w-full max-w-md bg-white rounded-2xl p-2 shadow-2xl flex items-center">
            <div className="flex-1 flex items-center px-4 gap-3 text-slate-500">
              <MapPin size={20} className="text-indigo-500" />
              <input 
                type="text" 
                placeholder="Where do you want to go?" 
                className="w-full bg-transparent border-none outline-none text-slate-800 placeholder-slate-400 py-3"
              />
            </div>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-xl transition-colors cursor-pointer flex items-center justify-center">
              <Search size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Popular Destinations Grid */}
      <div>
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Popular Destinations</h2>
            <p className="text-slate-500 mt-1">Most visited places by our premium travelers</p>
          </div>
          <button className="text-indigo-600 font-bold text-sm hover:text-indigo-700 hidden sm:block cursor-pointer">
            View All →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinationsData.map((dest) => (
            <div key={dest.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all group cursor-pointer">
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={dest.image} 
                  alt={dest.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-xs font-bold text-slate-700 flex items-center gap-1 shadow-sm">
                  <Star size={14} className="text-amber-500 fill-amber-500" />
                  {dest.rating}
                </div>
                <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-semibold text-white">
                  {dest.category}
                </div>
              </div>

              {/* Content Container */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{dest.title}</h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-4 leading-relaxed">
                  {dest.description}
                </p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-slate-400">Starting from</span>
                    <span className="text-lg font-black text-indigo-600">₹{dest.price.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-50 px-2.5 py-1.5 rounded-md">
                    <Clock size={14} />
                    {dest.duration}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;