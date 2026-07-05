import React, { useContext } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Packages from './pages/Packages';
import Hotels from './pages/Hotels';
import Planner from './pages/Planner'; // Final Component Import
import { TravelContext } from './context/TravelContext';

function App() {
  const { currentPage } = useContext(TravelContext);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Universal Floating Header Navigation Component */}
      <Navbar />

      {/* Main Container Core Viewport Routing Block */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === 'home' && <Home />}
        {currentPage === 'packages' && <Packages />}
        {currentPage === 'hotels' && <Hotels />}
        {currentPage === 'planner' && <Planner />}
      </main>
    </div>
  );
}

export default App;