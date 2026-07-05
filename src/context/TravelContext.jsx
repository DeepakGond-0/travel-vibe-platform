import React, { createContext, useState } from 'react';

export const TravelContext = createContext();

export const TravelProvider = ({ children }) => {
  // Page Navigation States: 'home' | 'packages' | 'hotels' | 'planner'
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedDestination, setSelectedDestination] = useState(null);

  // Users Global Trip Planner Storage State
  const [tripPlans, setTripPlans] = useState([]);

  // Rich Mock Data Structure for Premium Destinations
  const destinationsData = [
    {
      id: 'dest-1',
      title: 'Bali, Indonesia',
      category: 'Beaches',
      rating: 4.8,
      reviewsCount: 1240,
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
      description: 'Explore tropical beaches, volcanic mountains, and iconic ancient shrines in the heart of Bali.',
      price: 45000,
      duration: '5 Nights / 6 Days'
    },
    {
      id: 'dest-2',
      title: 'Swiss Alps, Switzerland',
      category: 'Mountains',
      rating: 4.9,
      reviewsCount: 980,
      image: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=600&q=80',
      description: 'Experience pure luxury amidst snow-covered peaks, world-class ski resorts, and serene glacial lakes.',
      price: 125000,
      duration: '6 Nights / 7 Days'
    },
    {
      id: 'dest-3',
      title: 'Kyoto, Japan',
      category: 'Cultural',
      rating: 4.7,
      reviewsCount: 850,
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
      description: 'Step back into historical Japan featuring traditional wooden houses, classical Buddhist temples, and cherry blossoms.',
      price: 89000,
      duration: '4 Nights / 5 Days'
    }
  ];

  // Mock Hotels Database alongside Client Reviews
  const hotelsData = [
    {
      id: 'hotel-1',
      name: 'The Ritz luxury Sanctuary',
      location: 'Ubud, Bali',
      pricePerNight: 8500,
      stars: 5,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
      amenities: ['Infinity Pool', 'Spa Resort', 'Free Wifi', 'Airport Shuttle'],
      reviews: [
        { user: 'Rohan Sharma', comment: 'Absolutely breathtaking! Worth every single rupee.', stars: 5 },
        { user: 'Anya Verma', comment: 'Service was premium, the valley view is incredible.', stars: 5 }
      ]
    },
    {
      id: 'hotel-2',
      name: 'Alpine Crest Chalet',
      location: 'Zermatt, Switzerland',
      pricePerNight: 18000,
      stars: 5,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80',
      amenities: ['Snow View Lounge', 'Heated Jacuzzi', 'Bar & Restaurant'],
      reviews: [
        { user: 'John Doe', comment: 'The best Matterhorn peak view you can ever find.', stars: 4 }
      ]
    }
  ];

  return (
    <TravelContext.Provider value={{
      currentPage,
      setCurrentPage,
      selectedDestination,
      setSelectedDestination,
      destinationsData,
      hotelsData,
      tripPlans,
      setTripPlans
    }}>
      {children}
    </TravelContext.Provider>
  );
};