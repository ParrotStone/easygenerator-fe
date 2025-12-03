import { fetcher } from '@/api';
import { Button } from '@/components/ui/button'; // optional shadcn Button
import { LogOut, Mail, User } from 'lucide-react';
import React, { useEffect, useState } from 'react';

interface ProfilePageProps {
  user: UserData;
  onLogout: () => void;
}

const ProfilePageProps: React.FC<ProfilePageProps> = ({ onLogout }) => {
  const [profileData, setProfileData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const token = localStorage.getItem('accessToken');

  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) {
        setError('No token found. Please log in.');
        setLoading(false);
        return;
      }

      try {
        const data = await fetcher(`/auth/profile`, 'GET', null, {
          Authorization: `Bearer ${token}`,
        });

        if (!data) {
          throw new Error(data.message || 'Failed to fetch profile.');
        }

        setProfileData(data);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error fetching profile.';
        setError(errorMessage);
        // onLogout();
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token, onLogout]);

  if (loading) return <div className="text-indigo-600 animate-pulse">Loading profile...</div>;
  if (error || !profileData)
    return (
      <div className="bg-red-50 p-6 rounded-xl shadow-md text-red-700">
        <p className="font-semibold">Error:</p>
        <p>{error || 'Could not load user data.'}</p>
        <Button className="mt-4 flex items-center" onClick={onLogout}>
          <LogOut className="w-5 h-5 mr-2" /> Log Out
        </Button>
      </div>
    );

  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-lg">
      <h1 className="text-4xl font-extrabold text-indigo-600 mb-6 text-center">Welcome to EasyGenerator App</h1>

      <div className="space-y-4 text-gray-700 mb-8 p-4 border border-gray-200 rounded-xl bg-gray-50">
        <div className="flex items-center">
          <User className="w-5 h-5 mr-3 text-indigo-500" />
          <span className="font-semibold">User ID:</span>
          <span className="ml-2 font-mono text-sm break-all">{profileData.id}</span>
        </div>
        <div className="flex items-center">
          <Mail className="w-5 h-5 mr-3 text-indigo-500" />
          <span className="font-semibold">Email:</span>
          <span className="ml-2">{profileData.email}</span>
        </div>
        {profileData.name && (
          <div className="flex items-center">
            <User className="w-5 h-5 mr-3 text-indigo-500" />
            <span className="font-semibold">Name:</span>
            <span className="ml-2">{profileData.name}</span>
          </div>
        )}
      </div>

      <Button className="w-full flex items-center justify-center" onClick={onLogout}>
        <LogOut className="w-5 h-5 mr-2" /> Log Out
      </Button>
    </div>
  );
};

export default ProfilePageProps;
