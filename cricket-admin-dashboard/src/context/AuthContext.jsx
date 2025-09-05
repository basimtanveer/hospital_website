import React, { createContext, useContext, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginSuccess, logout } from '@/store/slices/authSlice';
import { toast } from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, role } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (token && storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        dispatch(loginSuccess({ user: userData, token }));
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, [dispatch]);

  const login = async (email, password) => {
    try {
      // Simulate API call - replace with actual API
      const mockUser = getMockUser(email, password);
      
      if (mockUser) {
        localStorage.setItem('user', JSON.stringify(mockUser));
        dispatch(loginSuccess({ user: mockUser, token: 'mock-token-' + mockUser.id }));
        toast.success('Login successful!');
        return { success: true, user: mockUser };
      } else {
        toast.error('Invalid credentials');
        return { success: false, error: 'Invalid credentials' };
      }
    } catch (error) {
      toast.error('Login failed');
      return { success: false, error: error.message };
    }
  };

  const register = async (userData) => {
    try {
      // Simulate API call - replace with actual API
      const newUser = {
        id: Date.now().toString(),
        ...userData,
        status: userData.role === 'admin' ? 'pending' : 'active',
        createdAt: new Date().toISOString(),
      };
      
      localStorage.setItem('user', JSON.stringify(newUser));
      dispatch(loginSuccess({ user: newUser, token: 'mock-token-' + newUser.id }));
      
      if (userData.role === 'admin') {
        toast.success('Registration successful! Waiting for SuperAdmin approval.');
      } else {
        toast.success('Registration successful!');
      }
      
      return { success: true, user: newUser };
    } catch (error) {
      toast.error('Registration failed');
      return { success: false, error: error.message };
    }
  };

  const signOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    dispatch(logout());
    toast.success('Logged out successfully');
  };

  const getMockUser = (email, password) => {
    // Mock users for testing
    const mockUsers = {
      'basimjutt2017@gmail.com': {
        id: '1',
        email: 'basimjutt2017@gmail.com',
        name: 'Super Admin',
        role: 'superadmin',
        status: 'active',
      },
      'admin@test.com': {
        id: '2',
        email: 'admin@test.com',
        name: 'Club Admin',
        role: 'admin',
        status: 'active',
        clubId: 'club-1',
        clubName: 'Thunder Hawks CC',
      },
      'player@test.com': {
        id: '3',
        email: 'player@test.com',
        name: 'John Player',
        role: 'player',
        status: 'active',
        clubId: 'club-1',
        clubName: 'Thunder Hawks CC',
      },
    };

    if (mockUsers[email] && password === 'password123') {
      return mockUsers[email];
    }
    return null;
  };

  const hasPermission = (permission) => {
    const permissions = {
      superadmin: ['all'],
      admin: ['manage_club', 'manage_players', 'manage_matches', 'view_stats'],
      player: ['view_stats', 'view_matches'],
    };

    if (role === 'superadmin') return true;
    return permissions[role]?.includes(permission) || false;
  };

  const value = {
    user,
    isAuthenticated,
    role,
    loading,
    login,
    register,
    signOut,
    hasPermission,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};