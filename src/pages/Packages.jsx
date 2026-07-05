import React, { useContext, useState } from 'react';
import { TravelContext } from '../context/TravelContext';
import { Search, Filter, SlidersHorizontal, Tag, Briefcase } from 'lucide-react';

const Packages = () => {
  const { destinationsData } = useContext(TravelContext);

  // Filter States
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(130000);

  // Categories list derived dynamically
  const categories = ['All', 'Beaches', 'Mountains', 'Cultural'];

  // Advanced Filtering Logic
  const filteredPackages = destinationsData.filter((pkg) => {
    const matchesSearch = pkg.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || pkg.category === category;
    const matchesPrice = pkg.price <= maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-black text-slate-900">Exclusive Travel Packages</h1>
        <p className="text-slate-500 mt-1">Find custom-tailored packages matching your budget and lifestyle.</p>
      </div>

      {/* Responsive Filter Panel Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Side: Advanced Filter Controls Sidebar */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-fit space-y-6 sticky top-20">
          <div className="flex items-center gap-2 font-bold text-slate-800 pb-4 border-b border-slate-100">
            <SlidersHorizontal size={18} className="text-indigo-600" />
            <span>Search Filters</span>
          </div>

          {/* Text Input Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Destination Keyword</label>
            <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 focus-within:bg-white focus-within:border-indigo-500 transition-all">
              <Search size={16} className="text-slate-400" />
              <input 
                type="text" 
                placeholder="e.g. Bali, Japan..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent border-none outline-none text-sm w-full text-slate-800"
              />
            </div>
          </div>

          {/* Category Pill Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Category Type</label>
            <div className="flex flex-wrap lg:flex-col gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`text-left px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    category === cat 
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Budget Range Filter Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-500 uppercase">Max Budget</label>
              <span className="text-xs font-black text-indigo-600">₹{maxPrice.toLocaleString('en-IN')}</span>
            </div>
            <input 
              type="range" 
              min="30000" 
              max="150000" 
              step="5000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-indigo-600 bg-slate-200 rounded-lg cursor-pointer h-1.5"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-bold">
              <span>₹30K</span>
              <span>₹1.5 Lakhs</span>
            </div>
          </div>
        </div>

        {/* Right Side: Dynamic Packages Grid Render */}
        <div className="lg:col-span-3">
          {filteredPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredPackages.map((pkg) => (
                <div key={pkg.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm flex flex-col justify-between hover:border-indigo-200 transition-all">
                  <div>
                    <div className="relative h-48">
                      <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                      <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-xs font-bold text-indigo-600 shadow-sm">
                        ₹{pkg.price.toLocaleString('en-IN')} / Person
                      </span>
                    </div>
                    <div className="p-5 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <Tag size={12} className="text-indigo-500" />
                        {pkg.category}
                      </div>
                      <h3 className="text-lg font-black text-slate-900">{pkg.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">{pkg.description}</p>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <button 
                      onClick={() => alert(`Redirecting to custom booking form for ${pkg.title}!`)}
                      className="w-full bg-slate-900 text-white font-bold text-xs py-3 rounded-xl hover:bg-indigo-600 transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Briefcase size={14} />
                      Book Package Tour
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-dashed border-slate-200 rounded-2xl p-12 text-center max-w-md mx-auto mt-12">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-400 mb-4">
                <Filter size={20} />
              </div>
              <h3 className="font-bold text-slate-800 text-lg">No Packages Found</h3>
              <p className="text-slate-500 text-xs mt-1">Aapke filter criteria ke matching koi deals nahi mili. Price slider badha kar ya keywords change karke try kijiye!</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Packages;