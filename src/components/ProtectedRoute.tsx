import React, { useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { LoadingSpinner } from './ui/LoadingSpinner'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <LoadingSpinner size="lg" className="border-white/30 border-t-white" />
      </div>
    )
  }

  if (!user) {
    // Show login prompt instead of automatic redirect
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Acesso Restrito
          </h2>
          <p className="text-gray-600 mb-6">
            Você precisa estar logado para acessar esta página.
          </p>
          <button
            onClick={() => window.location.href = '/auth'}
            className="px-6 py-3 bg-gray-900 text-white hover:bg-gray-800 rounded-lg font-medium transition-all"
          >
            Fazer Login
          </button>
        </div>
      </div>
    )
  }

  return <>{children}</>
}