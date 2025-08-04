import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [regularUser, setRegularUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already authenticated
    const checkAuth = () => {
      const adminToken = localStorage.getItem('adminToken');
      const adminUserData = localStorage.getItem('adminUser');
      const userToken = localStorage.getItem('userToken');
      const userData = localStorage.getItem('userData');
      
      if (adminToken === 'authenticated' && adminUserData) {
        try {
          const user = JSON.parse(adminUserData);
          setIsAuthenticated(true);
          setAdminUser(user);
        } catch (error) {
          console.error('Error parsing admin user data:', error);
          logout();
        }
      } else if (userToken && userData) {
        try {
          const user = JSON.parse(userData);
          setIsAuthenticated(true);
          setRegularUser(user);
        } catch (error) {
          console.error('Error parsing user data:', error);
          logout();
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const login = (userData, isAdmin = false) => {
    setIsAuthenticated(true);
    if (isAdmin) {
      setAdminUser(userData);
    } else {
      setRegularUser(userData);
    }
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    setIsAuthenticated(false);
    setAdminUser(null);
    setRegularUser(null);
  };

  const value = {
    isAuthenticated,
    adminUser,
    regularUser,
    isLoading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
