import React from 'react';
import { useAuth } from './context/AuthContext';
import Routes from './routes';

const App: React.FC = () => {
  const { authenticate: login, logout, user } = useAuth();

  return (
    <div className="flex justify-center mt-12">
      <Routes user={user} onSuccess={login} onLogout={logout} />
    </div>
  );
};

export default App;
