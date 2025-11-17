'use client';

import { useAuth } from '../lib/auth/AuthContext';

export const UserMenu = () => {
  const { user, signInWithGoogle, signInWithGithub, signOut } = useAuth();

  return (
    <div className="relative">
      {user ? (
        <div className="flex items-center space-x-4">
          <img src={user.avatarUrl || 'placeholder-image.svg'} alt={user.name || 'User'} className="w-10 h-10 rounded-full" />
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">{user.name}</p>
            <button onClick={signOut} className="text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">Sign Out</button>
          </div>
        </div>
      ) : (
        <div className="flex items-center space-x-2">
          <button onClick={signInWithGoogle} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700">Sign In with Google</button>
          <button onClick={signInWithGithub} className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-200 rounded-md hover:bg-slate-300">Sign In with GitHub</button>
        </div>
      )}
    </div>
  );
};