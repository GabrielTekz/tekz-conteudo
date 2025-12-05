import React, { useState, useEffect } from 'react'
import { ArrowLeft, Download, Share2, Copy, RefreshCw, Eye } from 'lucide-react'
import toast from 'react-hot-toast'

interface PreviewData {
  headline: string
  body: string
  cta: string
  figmaLink: string
  imageUrl: string
  placidImageId?: string
}

export default function FeedPreviewPage() {
  const [previewData, setPreviewData] = useState<PreviewData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showFullPreview, setShowFullPreview] = useState(false)
  const [editor, setEditor] = useState<any>(null)

  useEffect(() => {
    // Load data from localStorage (temporary solution)
    const loadPreviewData = () => {
      try {
        console.log('📂 Carregando dados do localStorage...')
        
        // Try to load from backup JSON first
        const backupData = localStorage.getItem('feedPreviewData')
        if (backupData) {
          console.log('📦 Encontrou backup JSON, tentando carregar...')
          try {
            const parsedData = JSON.parse(backupData)
            console.log('✅ Backup JSON carregado:', parsedData)
            setPreviewData(parsedData)
            return
          } catch (parseError) {
            console.warn('⚠️ Erro ao fazer parse do backup JSON:', parseError)
          }
        }
        
        // Fallback to individual localStorage items
        console.log('📋 Carregando dados individuais do localStorage...')
        const headline = localStorage.getItem('headline') || ''
        const body = localStorage.getItem('body') || ''
        const cta = localStorage.getItem('cta') || ''
        const figmaLink = localStorage.getItem('figmaLink') || ''
        const imageUrl = localStorage.getItem('imageUrl') || ''
        const placidImageId = localStorage.getItem('placidImageId') || ''

        console.log('📋 Dados carregados:', {
          headline: headline ? 'presente' : 'ausente',
          body: body ? 'presente' : 'ausente', 
          cta: cta ? 'presente' : 'ausente',
          imageUrl: imageUrl ? 'presente' : 'ausente',
          placidImageId: placidImageId ? 'presente' : 'ausente'
        })
        
        // Log actual values for debugging
        console.log('🔍 Valores reais:', {
          headline: headline.substring(0, 50) + '...',
          body: body.substring(0, 50) + '...',
          cta: cta.substring(0, 50) + '...',
          imageUrl: imageUrl.substring(0, 50) + '...'
        })

        if (headline || body || cta || imageUrl) {
          setPreviewData({ headline, body, cta, figmaLink, imageUrl, placidImageId })
          console.log('✅ Preview data definido com sucesso')
        } else {
          console.error('❌ NENHUM DADO ENCONTRADO!')
          console.log('🔍 Estado completo do localStorage:')
          for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i)
            if (key) {
              console.log(`  ${key}: ${localStorage.getItem(key)?.substring(0, 100)}...`)
            }
          }
        }
      } catch (error) {
        console.error('Error loading preview data:', error)
        toast.error('Erro ao carregar dados do preview')
      } finally {
        console.log('🏁 Finalizando carregamento...')
        setIsLoading(false)
      }
    }

    loadPreviewData()
  }, [])

  // Initialize Placid Editor
  useEffect(() => {
    if (previewData && !editor) {
      try {
        // @ts-ignore - PlacidEditor is loaded via script tag
        const placidEditor = new window.PlacidEditor({
          container: '#placid-editor-container',
          apiKey: 'placid-fdajw7t9runvybmc-4qbsxcxg4xvp6f8a',
          templateId: 'n8n‑teste',
          imageId: previewData.placidImageId || previewData.imageUrl || 'default-image-id',
          role: 'editor',
          onSave: (updated) => {
            console.log('✅ Placid Editor - Image updated:', updated)
            // Update the preview data with new image URL
            if (updated.imageUrl) {
              setPreviewData(prev => prev ? { ...prev, imageUrl: updated.imageUrl } : null)
              // Save to localStorage for persistence
              localStorage.setItem('imageUrl', updated.imageUrl)
              toast.success('Imagem atualizada com sucesso!')
            }
          },
        })

        placidEditor.load()
        setEditor(placidEditor)
        
        console.log('🎨 Placid Editor initialized successfully')
      } catch (error) {
        console.error('❌ Error initializing Placid Editor:', error)
        toast.error('Erro ao carregar o editor de imagens')
      }
    }
  }, [previewData, editor])

  // Cleanup editor on unmount
  useEffect(() => {
    return () => {
      if (editor) {
        try {
          editor.destroy?.()
        } catch (error) {
          console.error('Error destroying Placid Editor:', error)
        }
      }
    }
  }, [editor])

  const handleBack = () => {
    window.history.back()
  }

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    toast.success(`${label} copiado!`)
  }

  const handleCopyAll = () => {
    if (!previewData) return
    
    const fullText = `${previewData.headline}\n\n${previewData.body}\n\n${previewData.cta}`
    navigator.clipboard.writeText(fullText)
    toast.success('Todo o texto copiado!')
  }

  const handleDownload = () => {
    if (previewData?.figmaLink) {
      window.open(previewData.figmaLink, '_blank')
    } else {
      toast.error('Link do Figma não disponível')
    }
  }

  const handleNewCreative = () => {
    // Clear localStorage and go back to templates
    localStorage.removeItem('selectedTemplateId')
    localStorage.removeItem('headline')
    localStorage.removeItem('body')
    localStorage.removeItem('cta')
    localStorage.removeItem('figmaLink')
    localStorage.removeItem('imageUrl')
    localStorage.removeItem('placidImageId')
    
    window.location.href = '/wizard/feed/templates'
  }

  const handleBackToDashboard = () => {
    window.location.href = '/app'
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando preview...</p>
        </div>
      </div>
    )
  }

  if (!previewData || (!previewData.headline && !previewData.body && !previewData.cta)) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-12">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Eye className="w-8 h-8 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Nenhum conteúdo encontrado
          </h1>
          <p className="text-gray-600 mb-8">
            Não foi possível carregar os dados do preview. Tente gerar o criativo novamente.
          </p>
          <button
            onClick={() => window.location.href = '/wizard/feed/chat'}
            className="px-6 py-3 bg-gray-900 text-white hover:bg-gray-800 rounded-xl font-medium transition-all"
          >
            Voltar ao Chat
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-8 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </button>
            <div className="h-6 w-px bg-gray-200"></div>
            <h1 className="text-xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Preview do Criativo
            </h1>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={handleCopyAll}
              className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all"
            >
              <Copy className="w-4 h-4 mr-2" />
              Copiar Tudo
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center px-4 py-2 bg-gray-900 text-white hover:bg-gray-800 rounded-lg transition-all"
            >
              <Download className="w-4 h-4 mr-2" />
              Baixar Design
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Visual Preview */}
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Preview Visual
              </h2>
              
              {/* Placid Editor Container */}
              <div className="mb-6">
                <div 
                  id="placid-editor-container"
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 min-h-[400px] flex items-center justify-center"
                >
                  <div className="text-center text-gray-500">
                    <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium">Editor Placid</p>
                    <p className="text-xs text-gray-400 mt-1">O editor será carregado aqui</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div 
                  className="aspect-square bg-gray-100 rounded-xl overflow-hidden border border-gray-200 cursor-pointer hover:shadow-md transition-all"
                  onClick={() => setShowFullPreview(true)}
                >
                  {previewData.imageUrl ? (
                    <img 
                      src={previewData.imageUrl} 
                      alt="Preview do criativo"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gray-200 rounded-xl flex items-center justify-center mx-auto mb-3">
                          <Eye className="w-8 h-8 text-gray-400" />
                        </div>
                        <p className="text-gray-500 text-sm">
                          Clique para visualizar
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-3 text-center">
                  Clique na imagem para visualizar em tela cheia
                </p>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Conteúdo Gerado
              </h2>
            </div>

            {/* Headline */}
            {previewData.headline && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">Título Principal</h3>
                  <button
                    onClick={() => handleCopyText(previewData.headline, 'Título')}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-all"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-gray-800 leading-relaxed font-medium">
                  {previewData.headline}
                </p>
              </div>
            )}

            {/* Body */}
            {previewData.body && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">Corpo do Texto</h3>
                  <button
                    onClick={() => handleCopyText(previewData.body, 'Corpo do texto')}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-all"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {previewData.body}
                </p>
              </div>
            )}

            {/* CTA */}
            {previewData.cta && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">Call to Action</h3>
                  <button
                    onClick={() => handleCopyText(previewData.cta, 'CTA')}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-all"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-gray-800 leading-relaxed font-medium">
                  {previewData.cta}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <button
            onClick={handleBackToDashboard}
            className="flex items-center px-6 py-3 border border-gray-300 text-gray-600 hover:text-gray-900 hover:border-gray-400 rounded-xl font-medium transition-all"
          >
            Ir para Dashboard
          </button>
          <button
            onClick={handleNewCreative}
            className="flex items-center px-8 py-3 bg-gray-900 text-white hover:bg-gray-800 rounded-xl font-medium transition-all shadow-sm hover:shadow-md transform hover:scale-[1.02]"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Criar Novo Criativo
          </button>
        </div>
      </div>

      {/* Full Preview Modal */}
      {showFullPreview && previewData.imageUrl && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setShowFullPreview(false)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <span className="text-2xl">×</span>
            </button>
            <img 
              src={previewData.imageUrl} 
              alt="Preview completo"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  )
}