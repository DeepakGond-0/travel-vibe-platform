import React, { useContext, useState } from 'react';
import { TravelContext } from '../context/TravelContext';
import { Star, MapPin, CheckCircle2, MessageSquare, ShieldCheck, X } from 'lucide-react';

const Hotels = () => {
  const { hotelsData } = useContext(TravelContext);
  
  // State to manage the active booking modal
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  
  // Form input states
  const [checkIn, setCheckIn] = useState('');
  const [guests, setGuests] = useState('1');

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!checkIn) {
      alert('Please select a valid Check-in date.');
      return;
    }
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedHotel(null);
      setCheckIn('');
      setGuests('1');
    }, 2500);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Section Header */}
      <div>
        <h1 className="text-3xl font-black text-slate-900">Luxury Hotels & Resorts</h1>
        <p className="text-slate-500 mt-1">Handpicked elite stays with premium amenities and stellar user ratings.</p>
      </div>

      {/* Hotels Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {hotelsData.map((hotel) => (
          <div key={hotel.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row">
            
            {/* Left: Hotel Image Cover */}
            <div className="md:w-2/5 h-64 md:h-auto relative">
              <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-slate-950/70 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white tracking-widest uppercase flex items-center gap-1">
                <ShieldCheck size={12} className="text-indigo-400" /> Verified Stay
              </div>
            </div>

            {/* Right: Detailed Specifications */}
            <div className="md:w-3/5 p-6 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-md">
                    {[...Array(hotel.stars)].map((_, i) => (
                      <Star key={i} size={12} className="text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                  <span className="text-xs font-black text-indigo-600">₹{hotel.pricePerNight.toLocaleString('en-IN')} / night</span>
                </div>

                <h3 className="text-xl font-black text-slate-900 mt-2">{hotel.name}</h3>
                <p className="text-xs text-slate-400 font-medium flex items-center gap-1 mt-1">
                  <MapPin size={12} /> {hotel.location}
                </p>

                {/* Amenities Badges */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {hotel.amenities.map((amenity, index) => (
                    <span key={index} className="text-[11px] font-bold bg-slate-50 text-slate-600 border border-slate-100 px-2.5 py-1 rounded-lg">
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              {/* Reviews Preview Block */}
              <div className="bg-slate-50 p-3 rounded-xl space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <MessageSquare size={12} className="text-indigo-500" />
                  <span>Recent Guest Review</span>
                </div>
                <p className="text-xs italic text-slate-500">
                  "{hotel.reviews[0]?.comment || 'Clean environment and luxury aesthetics.'}"
                </p>
                <p className="text-[10px] font-bold text-right text-slate-400">— {hotel.reviews[0]?.user || 'Anonymous'}</p>
              </div>

              {/* Booking Trigger Button */}
              <button
                onClick={() => setSelectedHotel(hotel)}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-3 rounded-xl transition-colors cursor-pointer"
              >
                Reserve Room Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Form Modal Overlay */}
      {selectedHotel && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl relative border border-slate-100 animate-scale-up">
            
            <button 
              onClick={() => setSelectedHotel(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-50 rounded-full cursor-pointer"
            >
              <X size={20} />
            </button>

            {bookingSuccess ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="text-xl font-black text-slate-900">Booking Confirmed!</h3>
                <p className="text-sm text-slate-500 px-4">Aapka stay successfully register ho gaya hai. Invoice details aapki email par jald bhej di jayengi.</p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">Stay Reservation</span>
                  <h3 className="text-lg font-black text-slate-900">{selectedHotel.name}</h3>
                  <p className="text-xs text-slate-400">{selectedHotel.location}</p>
                </div>

                <div className="border-t border-b border-slate-100 py-3 my-2 flex justify-between items-center text-sm">
                  <span className="font-medium text-slate-500">Base Fare Rate:</span>
                  <span className="font-black text-slate-900">₹{selectedHotel.pricePerNight.toLocaleString('en-IN')} / Night</span>
                </div>

                {/* Form Inputs */}
                <div className="space-y-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Check-In Date</label>
                    <input 
                      type="date" 
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 font-medium text-sm text-slate-800 outline-none focus:border-indigo-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Total Guests</label>
                    <select 
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 font-semibold text-sm text-slate-800 outline-none focus:border-indigo-500 focus:bg-white transition-all"
                    >
                      <option value="1">1 Adult</option>
                      <option value="2">2 Adults</option>
                      <option value="3">3 Adults & 1 Child</option>
                      <option value="4">4 Adults Suite Package</option>
                    </select>
                  </div>
                </div>

                {/* CTA Action */}
                <button
                  type="submit"
                  className="w-full bg-slate-900 text-white font-bold text-sm py-3.5 rounded-xl hover:bg-indigo-600 transition-colors shadow-md mt-2 cursor-pointer"
                >
                  Confirm Registration & Pay
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Hotels;