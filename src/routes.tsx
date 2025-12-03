// src/routes.tsx
import React from 'react';
import { Route, Switch } from 'wouter';
import SignInForm from './components/form/SignInForm';
import SignUpForm from './components/form/SignUpForm';
import { ProtectedRoute } from './components/ProtectedRoute';
import { ROUTES } from './constants';
import ProfilePageProps from './pages/Profile';

interface RoutesProps {
  user: UserData | null;
  onSuccess: (token: string, user: UserData) => void;
  onLogout: () => void;
}

const Routes: React.FC<RoutesProps> = ({ user, onSuccess, onLogout }) => {
  return (
    <Switch>
      <Route path={ROUTES.login}>
        <SignInForm onSuccess={onSuccess} />
      </Route>

      <Route path={ROUTES.signup}>
        <SignUpForm onSuccess={onSuccess} />
      </Route>

      <Route path={ROUTES.home}>
        <ProtectedRoute>
          {user ? <ProfilePageProps user={user} onLogout={onLogout} /> : <SignInForm onSuccess={onSuccess} />}
        </ProtectedRoute>
      </Route>
    </Switch>
  );
};

export default Routes;
