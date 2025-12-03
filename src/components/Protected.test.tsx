// Protected.test.tsx
import { AuthContext } from '@/context/AuthContext';
import { render, screen } from '@testing-library/react';
import { vitest } from 'vitest';
import { ProtectedRoute } from './ProtectedRoute';

describe('ProtectedRoute', () => {
  const fakeAuthValue = {
    user: { id: '1', name: 'Test User', email: 'a@b.com' },
    token: 'fake-token',
    authenticate: vitest.fn(),
    logout: vitest.fn(),
    ready: true,
  };

  it('renders children when user is logged in (via context)', () => {
    render(
      <AuthContext.Provider value={fakeAuthValue}>
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      </AuthContext.Provider>,
    );

    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });

  it('blocks access when no user is logged in', () => {
    render(
      <AuthContext.Provider value={{ ...fakeAuthValue, user: null, token: null, ready: false }}>
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      </AuthContext.Provider>,
    );

    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
  });
});
