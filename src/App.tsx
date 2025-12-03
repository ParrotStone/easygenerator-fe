import React, { useCallback, useEffect, useState } from 'react';
import Routes from './routes';

const App: React.FC = () => {
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('accessToken');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleLoginSuccess = useCallback((token: string, user: UserData) => {
    localStorage.setItem('accessToken', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    setUser(null);
  }, []);

  return (
    <div className="flex justify-center mt-12">
      <Routes user={user} onLoginSuccess={handleLoginSuccess} onLogout={handleLogout} />
    </div>
  );
};

export default App;
