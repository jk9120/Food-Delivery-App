import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext();

const DEFAULT_USERS = [
  {
    id: 'usr-1',
    name: 'JGN',
    email: 'jgn@example.com',
    phone: '+91 98765 43210',
    avatar: '👨‍💼',
    tier: 'Gold Foodie Member',
    savedAddressesCount: 2
  },
  {
    id: 'usr-2',
    name: 'Priya Patel',
    email: 'priya.patel@example.com',
    phone: '+91 98123 45678',
    avatar: '👩‍🍳',
    tier: 'Platinum Gourmet',
    savedAddressesCount: 3
  },
  {
    id: 'usr-3',
    name: 'Alex Morgan',
    email: 'alex.morgan@example.com',
    phone: '+91 91234 56789',
    avatar: '🍔',
    tier: 'Silver Explorer',
    savedAddressesCount: 1
  }
];

export const AuthProvider = ({ children }) => {
  // Load current user from localStorage
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('cravebite_user');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (parsed?.name === 'Rahul Sharma' || parsed?.name === 'Rahul' || parsed?.name === 'JGN' || parsed?.id === 'usr-1') {
          parsed.name = 'JGN';
          parsed.email = 'jgn@example.com';
          parsed.avatar = '👨‍💼';
          localStorage.setItem('cravebite_user', JSON.stringify(parsed));
        }
        return parsed;
      }
      return null;
    } catch (e) {
      console.error('Error loading saved user:', e);
      return null;
    }
  });

  // Modal controls
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login'); // 'login' | 'signup'
  const [authCallback, setAuthCallback] = useState(null);

  // Sync current user to localStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('cravebite_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('cravebite_user');
    }
  }, [currentUser]);

  // Load / initialize registered users list
  const getRegisteredUsers = useCallback(() => {
    try {
      const stored = localStorage.getItem('cravebite_registered_users');
      if (stored) {
        const parsedList = JSON.parse(stored);
        return parsedList.map((u) => {
          if (u.id === 'usr-1' || u.name === 'Rahul Sharma' || u.name === 'Rahul' || u.name === 'JGN') {
            return { ...u, name: 'JGN', email: 'jgn@example.com', avatar: '👨‍💼' };
          }
          return u;
        });
      }
    } catch (e) {
      console.error('Error getting registered users:', e);
    }
    return DEFAULT_USERS;
  }, []);

  const login = useCallback((identifier, password) => {
    const users = getRegisteredUsers();
    const cleanId = identifier.trim().toLowerCase();

    // Check if matching user exists
    const matchedUser = users.find(
      (u) =>
        u.email.toLowerCase() === cleanId ||
        u.phone.replace(/\s+/g, '') === cleanId.replace(/\s+/g, '') ||
        u.name.toLowerCase() === cleanId
    );

    if (matchedUser) {
      setCurrentUser(matchedUser);
      setIsAuthModalOpen(false);
      if (typeof authCallback === 'function') {
        authCallback(matchedUser);
        setAuthCallback(null);
      }
      return { success: true, user: matchedUser };
    }

    // If custom user not found in demo list, allow login with provided details
    const newUser = {
      id: `usr-${Date.now()}`,
      name: identifier.includes('@') ? identifier.split('@')[0] : identifier,
      email: identifier.includes('@') ? identifier : `${identifier.replace(/\s+/g, '').toLowerCase()}@example.com`,
      phone: '+91 98765 00000',
      avatar: '😋',
      tier: 'Foodie Club Member',
      savedAddressesCount: 1
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem('cravebite_registered_users', JSON.stringify(updatedUsers));
    setCurrentUser(newUser);
    setIsAuthModalOpen(false);

    if (typeof authCallback === 'function') {
      authCallback(newUser);
      setAuthCallback(null);
    }

    return { success: true, user: newUser };
  }, [getRegisteredUsers, authCallback]);

  // Quick Demo Login (1-click convenience)
  const quickLogin = useCallback((demoUser) => {
    setCurrentUser(demoUser);
    setIsAuthModalOpen(false);
    if (typeof authCallback === 'function') {
      authCallback(demoUser);
      setAuthCallback(null);
    }
    return { success: true, user: demoUser };
  }, [authCallback]);

  const signup = useCallback((userData) => {
    const users = getRegisteredUsers();
    const newUser = {
      id: `usr-${Date.now()}`,
      name: userData.name || 'Food Lover',
      email: userData.email,
      phone: userData.phone || '+91 99999 88888',
      avatar: '🌟',
      tier: 'New Foodie Member',
      savedAddressesCount: 1
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem('cravebite_registered_users', JSON.stringify(updatedUsers));
    setCurrentUser(newUser);
    setIsAuthModalOpen(false);

    if (typeof authCallback === 'function') {
      authCallback(newUser);
      setAuthCallback(null);
    }

    return { success: true, user: newUser };
  }, [getRegisteredUsers, authCallback]);

  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const updateUserProfile = useCallback((updates) => {
    setCurrentUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      localStorage.setItem('cravebite_user', JSON.stringify(updated));

      // Also update in registered users list
      try {
        const users = getRegisteredUsers();
        const updatedUsers = users.map((u) => (u.id === prev.id ? { ...u, ...updates } : u));
        localStorage.setItem('cravebite_registered_users', JSON.stringify(updatedUsers));
      } catch (e) {
        console.error('Error updating registered user list:', e);
      }

      return updated;
    });
  }, [getRegisteredUsers]);

  const updateUserPhoto = useCallback((photoDataUrl) => {
    updateUserProfile({ avatar: photoDataUrl });
  }, [updateUserProfile]);

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('cravebite_user');
  }, []);

  const openLoginModal = useCallback((callback = null) => {
    setAuthModalMode('login');
    setAuthCallback(() => callback);
    setIsAuthModalOpen(true);
  }, []);

  const openSignupModal = useCallback((callback = null) => {
    setAuthModalMode('signup');
    setAuthCallback(() => callback);
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
    setAuthCallback(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isLoggedIn: !!currentUser,
        login,
        signup,
        quickLogin,
        logout,
        updateUserProfile,
        updateUserPhoto,
        isAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        openLoginModal,
        openSignupModal,
        closeAuthModal,
        isProfileModalOpen,
        setIsProfileModalOpen,
        demoUsers: DEFAULT_USERS
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
