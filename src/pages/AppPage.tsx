import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { formatDistanceToNow } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { supabase } from '../lib/supabase'
import { useAuth } from '../hooks/useAuth'
import { ProtectedRoute } from '../components/ProtectedRoute'
import { ContentWizardProvider } from '../contexts/ContentWizardContext'
import { WizardPage } from './wizard/WizardPage'
import { LoadingSpinner } from '../components/ui/LoadingSpinner'

interface Content {
  id: string
  title: string
  format: string
  status: string
  created_at: string
  user_id: string
}

export const AppPage: React.FC = () => {
  const { user } = useAuth()
  const [contents, setContents] = useState<Content[]>([])
  const [loading, setLoading] = useState(true)
  const [currentView, setCurrentView] = useState<'dashboard' | 'wizard'>('dashboard')
  const [wizardStep, setWizardStep] = useState<string>('step-1')

  useEffect(() => {
    if (user) {
      fetchContents()
    }
  }, [user])

  const fetchContents = async () => {
    if (!user) return

    try {
      console.log('🔍 Fetching contents for user:', user.id)
      
      const { data, error } = await supabase
        .from('contents')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('❌ Error fetching contents:', error)
        toast.error('Erro ao carregar conteúdos')
        return
      }

      console.log('✅ Contents fetched:', data?.length || 0, 'items')
      setContents(data || [])
    } catch (error) {
      console.error('❌ Unexpected error:', error)
      toast.error('Erro inesperado ao carregar conteúdos')
    } finally {
      setLoading(false)
    }
  }

  const handleNewContent = () => {
    setCurrentView('wizard')
    setWizardStep('step-1')
  }

  const handlePreview = (content: Content) => {
    toast.success(`Preview do conteúdo: ${content.title}`)
    // TODO: Implementar modal de preview
  }

  const handleEdit = (content: Content) => {
    toast.success(`Editando: ${content.title}`)
    // TODO: Implementar navegação para editor
  }

  const handleBackToDashboard = () => {
    setCurrentView('dashboard')
  }
  return (
    <ProtectedRoute>
      <ContentWizardProvider>
        {currentView === 'wizard' ? (
          <WizardPage step={wizardStep} />
        ) : (
          <div className="min-h-screen bg-black relative">
            {/* Header no canto superior esquerdo */}
            <div className="absolute top-8 left-8">
              <div className="text-left">
                <h1 className="text-4xl font-bold text-white mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Olá! 👋
                </h1>
                <p className="text-xl text-gray-400 font-light">
                  Vamos criar algo incrível hoje?
                </p>
              </div>
            </div>

            {/* Conteúdo centralizado */}
            <div className="min-h-screen flex items-center justify-center">
              <div className="w-full max-w-4xl px-8">
              {/* Content Area */}
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <LoadingSpinner size="lg" className="border-gray-600 border-t-white" />
                </div>
              ) : contents.length > 0 ? (
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-semibold text-white">
                      Seus Conteúdos ({contents.length})
                    </h2>
                  </div>
                  <div className="bg-gray-900 rounded-2xl shadow-sm border border-gray-800 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-800">
                        <thead className="bg-gray-800">
                          <tr>
                            <th className="px-8 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                              Conteúdo
                            </th>
                            <th className="px-8 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                              Formato
                            </th>
                            <th className="px-8 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                              Status
                            </th>
                            <th className="px-8 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                              Criado
                            </th>
                            <th className="px-8 py-4 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">
                              Ações
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-gray-900 divide-y divide-gray-800">
                          {contents.map((content) => (
                            <tr key={content.id} className="hover:bg-gray-800 transition-all">
                              <td className="px-8 py-6 whitespace-nowrap">
                                <div className="flex items-center">
                                  <span className="text-2xl mr-4">
                                    {content.format === 'article' ? '📄' : 
                                     content.format === 'video' ? '🎥' : 
                                     content.format === 'podcast' ? '🎧' : 
                                     content.format === 'social' ? '📱' : '📝'}
                                  </span>
                                  <div>
                                    <div className="text-sm font-medium text-white">
                                      {content.title}
                                    </div>
                                    <div className="text-sm text-gray-500">
                                      ID: {content.id.slice(0, 8)}...
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-8 py-6 whitespace-nowrap">
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-800 text-gray-300 border border-gray-700">
                                  {content.format}
                                </span>
                              </td>
                              <td className="px-8 py-6 whitespace-nowrap">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                                  content.status.toLowerCase() === 'published' ? 'bg-green-50 text-green-700 border-green-200' :
                                  content.status.toLowerCase() === 'draft' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                                  content.status.toLowerCase() === 'archived' ? 'bg-gray-50 text-gray-700 border-gray-200' :
                                  'bg-blue-50 text-blue-700 border-blue-200'
                                }`}>
                                  {content.status}
                                </span>
                              </td>
                              <td className="px-8 py-6 whitespace-nowrap text-sm text-gray-400">
                                <div className="flex items-center">
                                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                  </svg>
                                  {formatDistanceToNow(new Date(content.created_at), { 
                                    addSuffix: true, 
                                    locale: ptBR 
                                  })}
                                </div>
                              </td>
                              <td className="px-8 py-6 whitespace-nowrap text-right text-sm font-medium">
                                <div className="flex items-center justify-end space-x-3">
                                  <button
                                    onClick={() => handlePreview(content)}
                                    className="inline-flex items-center p-2 text-gray-500 hover:text-gray-300 hover:bg-gray-800 rounded-lg transition-all"
                                    title="Preview"
                                  >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                  </button>
                                  <button
                                    onClick={() => handleEdit(content)}
                                    className="inline-flex items-center px-4 py-2 text-sm font-medium text-black bg-white hover:bg-gray-200 rounded-lg transition-all shadow-sm hover:shadow-md"
                                  >
                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                    Continuar edição
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-20">
                  <div className="relative mb-8">
                    <div className="w-20 h-20 bg-gray-800 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                      <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                  </div>

                  <h3 className="text-2xl font-semibold text-white mb-3">
                    Nenhum conteúdo ainda
                  </h3>
                  <p className="text-gray-400 mb-8 max-w-md mx-auto font-light text-lg">
                    Comece criando seu primeiro conteúdo. Transforme suas ideias em algo incrível!
                  </p>

                  <button
                    onClick={handleNewContent}
                    className="inline-flex items-center px-8 py-4 bg-white text-black hover:bg-gray-200 font-medium rounded-lg transition-all shadow-sm hover:shadow-md"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Criar Primeiro Conteúdo
                  </button>
                </div>
              )}

              </div>
            </div>

            {/* Sign Out Button - Fixed Bottom Left */}
            <div className="fixed bottom-8 left-8">
              <button
                onClick={async () => {
                  await supabase.auth.signOut()
                  window.location.href = '/auth'
                }}
                className="inline-flex items-center px-4 py-2 text-gray-500 hover:text-gray-300 hover:bg-gray-900 rounded-lg transition-all"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Sair
              </button>
            </div>
          </div>
        )}
      </ContentWizardProvider>
    </ProtectedRoute>
  )
}