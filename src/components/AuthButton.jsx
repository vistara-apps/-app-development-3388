import React from 'react'
import { Twitter, LogOut, Loader2 } from 'lucide-react'
import { useAuthStore } from '../store/useStore'

export default function AuthButton({ variant = 'XLogin' }) {
  const { user, loading, signInWithTwitter, signOut } = useAuthStore()

  if (loading) {
    return (
      <button
        disabled
        className="flex items-center justify-center px-6 py-3 bg-gray-600 text-white rounded-lg font-medium cursor-not-allowed"
      >
        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
        Loading...
      </button>
    )
  }

  if (user) {
    return (
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <img
            src={user.user_metadata?.avatar_url || '/default-avatar.png'}
            alt={user.user_metadata?.full_name || 'User'}
            className="w-8 h-8 rounded-full"
          />
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-white">
              {user.user_metadata?.full_name || 'User'}
            </p>
            <p className="text-xs text-gray-400">
              @{user.user_metadata?.user_name || 'username'}
            </p>
          </div>
        </div>
        <button
          onClick={signOut}
          className="flex items-center px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </div>
    )
  }

  if (variant === 'XLogin') {
    return (
      <button
        onClick={signInWithTwitter}
        className="flex items-center justify-center px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
      >
        <Twitter className="w-5 h-5 mr-2" />
        Sign in with X
      </button>
    )
  }

  // EmailLogin variant (placeholder for future implementation)
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-400 mb-2">
          Email
        </label>
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-accent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-400 mb-2">
          Password
        </label>
        <input
          type="password"
          placeholder="Enter your password"
          className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-accent"
        />
      </div>
      <button className="w-full px-6 py-3 bg-purple-accent hover:bg-purple-700 text-white rounded-lg font-medium transition-colors">
        Sign In
      </button>
      <div className="text-center">
        <span className="text-gray-400">or</span>
      </div>
      <button
        onClick={signInWithTwitter}
        className="w-full flex items-center justify-center px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
      >
        <Twitter className="w-5 h-5 mr-2" />
        Continue with X
      </button>
    </div>
  )
}
