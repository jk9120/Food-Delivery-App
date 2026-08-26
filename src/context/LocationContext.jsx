import React, { createContext, useContext, useState, useEffect } from 'react';
import { POPULAR_LOCATIONS } from '../data/mockData';

const LocationContext = createContext();

const DEFAULT_LOCATION = {
  id: "loc-default",
  name: "Ram Path, Near Ram Mandir",
  locality: "Ram Path",
  city: "Ayodhya",
  state: "Uttar Pradesh",
  pincode: "224123",
  type: "Home",
  landmark: "Near Ram Mandir Main Gate"
};

export const LocationProvider = ({ children }) => {
  const [currentLocation, setCurrentLocation] = useState(() => {
    try {
      const saved = localStorage.getItem('cravebite_location');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.city === 'Bengaluru' && !localStorage.getItem('cravebite_user_location_set')) {
          return DEFAULT_LOCATION;
        }
        return parsed;
      }
      return DEFAULT_LOCATION;
    } catch {
      return DEFAULT_LOCATION;
    }
  });

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [savedAddresses, setSavedAddresses] = useState(() => {
    try {
      const saved = localStorage.getItem('cravebite_saved_addresses');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.some(a => a.city === 'Bengaluru') && !localStorage.getItem('cravebite_user_location_set')) {
          // Reset to UP cities
        } else {
          return parsed;
        }
      }
      return [
        {
          id: "addr-1",
          type: "Home",
          name: "House 108, Ram Path, Near Ram Mandir",
          locality: "Ram Path",
          city: "Ayodhya",
          state: "Uttar Pradesh",
          pincode: "224123"
        },
        {
          id: "addr-2",
          type: "Work",
          name: "Hazratganj Plaza, MG Marg",
          locality: "Hazratganj",
          city: "Lucknow",
          state: "Uttar Pradesh",
          pincode: "226001"
        },
        {
          id: "addr-3",
          type: "Other",
          name: "Mall Road Commercial Tower",
          locality: "Civil Lines",
          city: "Kanpur",
          state: "Uttar Pradesh",
          pincode: "208001"
        }
      ];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cravebite_location', JSON.stringify(currentLocation));
  }, [currentLocation]);

  useEffect(() => {
    localStorage.setItem('cravebite_saved_addresses', JSON.stringify(savedAddresses));
  }, [savedAddresses]);

  const updateLocation = (newLoc) => {
    setCurrentLocation(newLoc);
    setIsLocationModalOpen(false);
  };

  const addSavedAddress = (address) => {
    const newAddress = { ...address, id: `addr-${Date.now()}` };
    setSavedAddresses(prev => [newAddress, ...prev]);
    setCurrentLocation(newAddress);
  };

  return (
    <LocationContext.Provider
      value={{
        currentLocation,
        updateLocation,
        isLocationModalOpen,
        setIsLocationModalOpen,
        savedAddresses,
        addSavedAddress,
        popularLocations: POPULAR_LOCATIONS
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};
