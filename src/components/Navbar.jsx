import React, { useContext, useState } from 'react';
import { TravelContext } from '../context/TravelContext';
import { Compass, CalendarDays, Hotel, Palmtree, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { currentPage, setCurrentPage } = useContext(TravelContext);
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    { id: 'home', label: 'Discover', icon: <Compass size={18} /> },
    { id: 'packages', label: 'Packages', icon: <Palmtree size={18} /> },
    { id: 'hotels', label: 'Hotels', icon: <Hotel size={18} /> },
    { id: 'planner', label: 'Trip Planner', icon: <CalendarDays size={18} /> },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Brand */}
          <div 
            onClick={() => setCurrentPage('home')} 
            className="flex items-center gap-2 cursor-pointer font-black text-xl tracking-tight text-indigo-600"
          >
            <Compass className="animate-spin-slow text-indigo-600" size={24} />
            <span>Travel<span className="text-slate-900">Vibe</span></span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  currentPage === item.id
                    ? 'bg-indigo-50 text-indigo-600 shadow-sm shadow-indigo-100'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 pt-2 pb-4 space-y-1 shadow-inner animate-fade-in">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentPage(item.id);
                setIsOpen(false);
              }}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                currentPage === item.id
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;