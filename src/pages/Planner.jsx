import React, { useContext, useState } from 'react';
import { TravelContext } from '../context/TravelContext';
import { Calendar, MapPin, Plus, Trash2, DollarSign, Sparkles } from 'lucide-react';

const Planner = () => {
  const { tripPlans, setTripPlans, destinationsData } = useContext(TravelContext);

  // Form input states
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState('');
  const [budget, setBudget] = useState('');
  const [style, setStyle] = useState('Leisure');

  // Add new custom itinerary to global context state
  const handleCreatePlan = (e) => {
    e.preventDefault();
    if (!destination || !days || !budget) {
      alert('Please fill out all fields to generate your itinerary!');
      return;
    }

    const newPlan = {
      id: `plan-${Date.now()}`,
      destination,
      days,
      budget,
      style,
      createdAt: new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    setTripPlans([newPlan, ...tripPlans]);

    // Reset Form Fields
    setDestination('');
    setDays('');
    setBudget('');
    setStyle('Leisure');
  };

  // Delete plan handler
  const handleDeletePlan = (id) => {
    setTripPlans(tripPlans.filter(plan => plan.id !== id));
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-slate-900">AI-Ready Trip Planner Workspace</h1>
        <p className="text-slate-500 mt-1">Design, save, and manage your personalized travel itineraries seamlessly.</p>
      </div>

      {/* Main Two-Column Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Plan Creation Form Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-fit space-y-4">
          <div className="flex items-center gap-2 font-black text-slate-800 pb-2 border-b border-slate-100">
            <Sparkles size={18} className="text-indigo-600 animate-pulse" />
            <span>Create Custom Itinerary</span>
          </div>

          <form onSubmit={handleCreatePlan} className="space-y-4">
            {/* Input Destination Selection */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Select Target Destination</label>
              <select 
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 font-medium text-sm text-slate-800 outline-none focus:border-indigo-500 focus:bg-white transition-all"
                required
              >
                <option value="">-- Choose Place --</option>
                {destinationsData.map(d => (
                  <option key={d.id} value={d.title}>{d.title}</option>
                ))}
                <option value="Goa, India">Goa, India</option>
                <option value="Paris, France">Paris, France</option>
              </select>
            </div>

            {/* Input Total Days */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Duration (Days)</label>
              <input 
                type="number" 
                min="1" 
                max="30"
                placeholder="e.g. 5"
                value={days}
                onChange={(e) => setDays(e.target.value)}
                className="border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 font-medium text-sm text-slate-800 outline-none focus:border-indigo-500 focus:bg-white transition-all"
                required
              />
            </div>

            {/* Input Budget Allocation */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Estimated Budget (INR)</label>
              <input 
                type="number" 
                step="2000"
                placeholder="e.g. 45000"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 font-medium text-sm text-slate-800 outline-none focus:border-indigo-500 focus:bg-white transition-all"
                required
              />
            </div>

            {/* Travel Style Selector */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Travel Style</label>
              <div className="grid grid-cols-2 gap-2">
                {['Leisure', 'Adventure', 'Backpacking', 'Luxury'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setStyle(mode)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      style === mode
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Action Button */}
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-3.5 rounded-xl transition-all shadow-md shadow-indigo-100 flex items-center justify-center gap-1.5 mt-2 cursor-pointer"
            >
              <Plus size={16} /> Add To Dashboard
            </button>
          </form>
        </div>

        {/* Right Column: Display Render Track for Active Itineraries */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <span>Your Generated Itineraries</span>
            <span className="bg-indigo-100 text-indigo-600 text-xs px-2 py-0.5 rounded-full font-black">
              {tripPlans.length}
            </span>
          </h2>

          {tripPlans.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tripPlans.map((plan) => (
                <div key={plan.id} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:border-slate-200 transition-all flex flex-col justify-between group">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-md font-bold tracking-wider uppercase">
                          {plan.style} Tour
                        </span>
                        <h3 className="font-black text-lg text-slate-900 flex items-center gap-1 mt-1">
                          <MapPin size={16} className="text-indigo-500" /> {plan.destination}
                        </h3>
                      </div>
                      
                      <button
                        onClick={() => handleDeletePlan(plan.id)}
                        className="text-slate-400 hover:text-rose-500 p-1.5 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                        title="Delete Plan"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {/* Meta Indicators */}
                    <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100/50 text-xs">
                      <div className="space-y-0.5">
                        <span className="text-slate-400 font-medium block">Duration</span>
                        <span className="font-bold text-slate-800 flex items-center gap-1">
                          <Calendar size={12} className="text-slate-500" /> {plan.days} Days
                        </span>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-slate-400 font-medium block">Total Budget</span>
                        <span className="font-black text-indigo-600 flex items-center gap-0.5">
                          <DollarSign size={12} /> {Number(plan.budget).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 font-semibold mt-4 text-right">
                    Created on {plan.createdAt}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center shadow-sm">
              <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-3">
                <Calendar size={20} />
              </div>
              <h4 className="text-slate-800 font-bold text-base">No active trip plans found</h4>
              <p className="text-slate-400 text-xs mt-1 max-w-xs mx-auto">
                Aapka plan container abhi khali hai. Left side me diye gaye form ka use karke ek custom pack list create kijiye!
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Planner;