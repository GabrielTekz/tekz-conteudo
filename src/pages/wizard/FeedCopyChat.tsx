import React, { useState } from 'react'
import { ArrowLeft, Sparkles, MessageCircle } from 'lucide-react'

export default function FeedCopyChat() {
  const [ideia, setIdeia] = useState('')
  const [contexto, setContexto] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [showEditor, setShowEditor] = useState(false)
  const [isApplyingChanges, setIsApplyingChanges] = useState(false)
  const [generatedContent, setGeneratedContent] = useState<{
    imageUrl: string
    shareLink: string
    headline: string
    body: string
    cta: string
    imageId?: string
    templateUUID?: string
    access_token?: string
  } | null>(null)

  // Get templateId from URL or localStorage (temporary solution)
  const getTemplateId = () => {
    // In a real app, this would come from context or URL params
    return localStorage.getItem('selectedTemplateId') || '1'
  }

  const canGenerate = ideia.trim() !== '' && contexto.trim() !== ''

  const handleGenerate = async () => {
    if (!canGenerate) return

    setIsGenerating(true)

    try {
      console.log('🚀 Enviando dados para webhook:', {
        templateId: getTemplateId(),
        answers: { ideia, contexto }
      })

      const response = await fetch('https://webhook.francoia.shop/webhook/figma-feed-copy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          templateId: getTemplateId(),
          answers: {
            ideia: ideia,
            contexto: contexto
          }
        })
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const result = await response.json()
      console.log('✅ Resposta do webhook:', result)

      // Process webhook response - extract image_url from array
      let imageUrl = ''
      let shareLink = ''
      let headline = ''
      let body = ''
      let cta = ''
      let imageId = ''
      let templateUUID = ''
      let access_token = ''
      
      if (Array.isArray(result) && result.length > 0) {
        const firstItem = result[0]
        if (firstItem.image_url) {
          imageUrl = firstItem.image_url
          console.log('🖼️ Image URL extraída:', imageUrl)
        }
        if (firstItem.share_link) {
          shareLink = firstItem.share_link
          console.log('🔗 Share Link extraído:', shareLink)
        }
        if (firstItem.id) {
          imageId = firstItem.id
          console.log('🆔 Image ID extraído:', imageId)
        }
        
        // Extract templateUUID and access_token for Placid Editor
        templateUUID = firstItem.templateUUID || firstItem.template_uuid || ''
        access_token = firstItem.editorToken || firstItem.access_token || firstItem.accessToken || ''
        
        console.log('🎨 Template UUID extraído:', templateUUID)
        console.log('🔑 Editor Token extraído:', access_token ? 'presente' : 'ausente')
        
        headline = firstItem.headline || ''
        body = firstItem.body || ''
        cta = firstItem.cta || ''
      }

      // Set the generated content to display
      const contentData = {
        imageUrl,
        shareLink,
        headline,
        body,
        cta,
        imageId,
        templateUUID,
        access_token
      }

      console.log('✅ Conteúdo gerado:', contentData)
      setGeneratedContent(contentData)

    } catch (error) {
      console.error('❌ Erro ao gerar criativo:', error)
      console.error('❌ ERRO AO GERAR CRIATIVO - Tente novamente')
    } finally {
      setIsGenerating(false)
    }
  }

  // Show "Applying changes" screen
  if (isApplyingChanges) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-12">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 rounded-2xl mb-6">
            <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          </div>
          
          <h1 className="text-4xl font-bold mb-4 tracking-tight text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Aplicando alterações...
          </h1>
          
          <p className="text-gray-400 text-lg font-light max-w-xl mx-auto leading-relaxed">
            Estamos processando suas modificações e gerando a nova imagem. Aguarde um momento.
          </p>
          
          <div className="mt-8 flex justify-center">
            <div className="flex space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce animation-delay-1000"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce animation-delay-2000"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }


  const handleBack = () => {
    window.location.href = '/wizard/feed/templates'
  }

  const handleNewCreative = () => {
    setGeneratedContent(null)
    setShowEditor(false)
    setIdeia('')
    setContexto('')
  }

  const handleBackToDashboard = () => {
    // Use history API to avoid reload
    window.history.pushState({}, '', '/app')
    window.location.reload()
  }

  const handleEditCreative = () => {
    setShowEditor(true)
    
    // Initialize Placid Editor with correct SDK
    setTimeout(() => {
      try {
        console.log('🎨 Inicializando Placid Editor SDK...')
        
        // Clear any existing editor content
        const container = document.getElementById('placid-editor')
        if (container) {
          container.innerHTML = ''
          console.log('🧹 Container limpo')
        }

        // Check if EditorSDK is available
        if (typeof window.EditorSDK === 'undefined') {
          console.error('❌ EditorSDK não está disponível no window')
          alert('Erro: SDK do Placid não foi carregado')
          return
        }

        const templateUUID = generatedContent?.templateUUID || ''
        const access_token = generatedContent?.access_token || ''
        
        if (!templateUUID || !access_token) {
          console.error('❌ Template UUID ou Access Token não disponível:', { 
            templateUUID: templateUUID ? 'presente' : 'ausente',
            access_token: access_token ? 'presente' : 'ausente'
          })
          console.error('❌ ERRO: Dados necessários para o editor não estão disponíveis')
          return
        }
        
        console.log('✅ Inicializando EditorSDK com:', { 
          templateUUID: templateUUID.substring(0, 8) + '...',
          access_token: access_token ? 'presente' : 'ausente'
        })
        
        // Prepare prefill data with generated content
        const prefillData: Record<string, string> = {}
        if (generatedContent.headline) {
          prefillData['head1'] = generatedContent.headline
        }
        if (generatedContent.body) {
          prefillData['body1'] = generatedContent.body
        }
        if (generatedContent.cta && generatedContent.body) {
          // Combine body and CTA for body1 layer
          prefillData['body1'] = `${generatedContent.body}\n\n${generatedContent.cta}`
        } else if (generatedContent.cta) {
          prefillData['body1'] = generatedContent.cta
        }
        
        
        // Initialize using correct EditorSDK API
        const editorInstance = window.EditorSDK.editor.create(
          document.getElementById('placid-editor'),
          {
            access_token: access_token,
            template_uuid: templateUUID,
            prefill_layers: prefillData
          }
        )
        
        // Listen for the correct Placid Editor save event
        console.log('🎧 Setting up Placid Editor save listener...')
        
        // Handle save event - close editor and show "Applying changes"
        editorInstance.on('editor:template:save', async () => {
          console.log('🎉 EVENT: editor:template:save received - starting update process')
          
          // Just log the save event - we'll handle the flow on editor:closed
          console.log('💾 Save event received - waiting for editor to close...')
        })
        
        // Fallback for older SDK versions
        editorInstance.on('editor:saved', async () => {
          console.log('💾 Save event received (fallback) - waiting for editor to close...')
        })
        
        // Handle editor close/exit events - THIS IS WHERE THE MAGIC HAPPENS
        editorInstance.on('editor:closed', () => {
          console.log('🚪 EVENT: editor:closed - starting update process')
          
          // Close editor and show "Applying changes" screen
          setShowEditor(false)
          setIsApplyingChanges(true)
          
          // Start the webhook process
          handleEditorClosed()
        })
        
        editorInstance.on('close', () => {
          console.log('🚪 EVENT: close - starting update process')
          
          // Close editor and show "Applying changes" screen
          setShowEditor(false)
          setIsApplyingChanges(true)
          
          // Start the webhook process
          handleEditorClosed()
        })
        
        editorInstance.on('exit', () => {
          console.log('🚪 EVENT: exit - starting update process')
          
          // Close editor and show "Applying changes" screen
          setShowEditor(false)
          setIsApplyingChanges(true)
          
          // Start the webhook process
          handleEditorClosed()
        })
        
        console.log('🎨 Placid Editor SDK inicializado com sucesso:', editorInstance)
        
      } catch (error) {
        console.error('❌ Erro ao inicializar Placid Editor SDK:', error)
        toast.error('Erro ao carregar editor. Tente novamente.')
        setShowEditor(false) // Volta ao preview se der erro
      }
    }, 500)
  }

  // Handle the webhook process when editor closes
  const handleEditorClosed = async () => {
    try {
      const templateUUID = generatedContent?.templateUUID || ''
      const editorToken = generatedContent?.access_token || ''
      
      if (!templateUUID || !editorToken) {
        throw new Error('Template UUID ou Editor Token não disponível')
      }
      
      console.log('📤 Enviando para webhook de atualização:', {
        templateUUID: templateUUID.substring(0, 8) + '...',
        editorToken: editorToken ? 'presente' : 'ausente'
      })
      
      // Send to webhook with only templateUUID and editorToken
      const response = await fetch('https://webhook.francoia.shop/webhook/gera-preview-atualizado', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          templateUUID: templateUUID,
          editorToken: editorToken
        })
      }).catch(fetchError => {
        console.error('❌ Erro de rede ao conectar com webhook:', fetchError)
        throw new Error(`Erro de conexão: ${fetchError.message}. Verifique sua conexão com a internet e se o webhook está disponível.`)
      })
      
      if (!response.ok) {
        const errorText = await response.text().catch(() => 'Resposta não disponível')
        console.error('❌ Erro HTTP do webhook:', {
          status: response.status,
          statusText: response.statusText,
          body: errorText
        })
        throw new Error(`Erro do servidor (${response.status}): ${response.statusText}. ${errorText}`)
      }
      
      const result = await response.json()
      console.log('✅ Resposta do webhook de atualização:', result)
      
      // Extract new image URL from response
      let newImageUrl = ''
      if (Array.isArray(result) && result.length > 0) {
        newImageUrl = result[0].image_url || result[0].imageUrl || ''
      } else if (result.image_url || result.imageUrl) {
        newImageUrl = result.image_url || result.imageUrl
      }
      
      if (newImageUrl) {
        console.log('🖼️ Nova imagem recebida:', newImageUrl)
        
        // Update content with new image URL
        setGeneratedContent(prev => prev ? {
          ...prev,
          imageUrl: newImageUrl
        } : null)
        
        // Save to localStorage
        localStorage.setItem('imageUrl', newImageUrl)
        localStorage.setItem('feedPreviewData', JSON.stringify({
          ...generatedContent,
          imageUrl: newImageUrl
        }))
        
        console.log('✅ Design atualizado com sucesso!')
      } else {
        throw new Error('Nova URL da imagem não encontrada na resposta')
      }
      
    } catch (error) {
      console.error('❌ Erro ao processar atualização:', error)
      
      // More specific error messages
      if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
        console.error('❌ ERRO DE REDE: Não foi possível conectar ao webhook. Verifique sua conexão com a internet.')
        alert('Erro de conexão: Não foi possível conectar ao servidor. Verifique sua conexão com a internet e tente novamente.')
      } else if (error.message.includes('CORS')) {
        console.error('❌ ERRO DE CORS: O servidor não permite requisições desta origem.')
        alert('Erro de CORS: O servidor não permite requisições desta origem. Entre em contato com o suporte.')
      } else {
        console.error('❌ ERRO: Falha ao aplicar alterações -', error.message)
        alert(`Erro ao aplicar alterações: ${error.message}`)
      }
    } finally {
      setIsApplyingChanges(false)
    }
  }
  // If content is generated, show the result
  if (generatedContent) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-12">
        <div className="w-full max-w-6xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-4 tracking-tight text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Criativo Gerado com Sucesso! 
              <span className="inline-block ml-2 text-5xl">🎉</span>
            </h1>
            
            <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto leading-relaxed">
              {showEditor ? 'Editor carregado - faça suas edições:' : 'Aqui está o preview do seu design:'}
            </p>
          </div>

          {showEditor ? (
            /* Placid Editor Container */
            <div className="bg-gray-900 rounded-2xl shadow-sm border border-gray-800 p-8 mb-12">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Editor de Criativo</h3>
                <button
                  onClick={() => setShowEditor(false)}
                  className="px-4 py-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-all"
                >
                  Voltar ao Preview
                </button>
              </div>
              <div 
                id="placid-editor"
                className="min-h-[600px] bg-gray-800 rounded-xl border border-gray-700 flex items-center justify-center"
              >
                <div className="text-center text-gray-400">
                  <div className="w-16 h-16 bg-gray-700 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium">Carregando Editor Placid...</p>
                  <p className="text-xs text-gray-500 mt-1">O editor será carregado aqui</p>
                </div>
              </div>
            </div>
          ) : (
            /* Preview Content - Grid Layout */
            /* Centered Square Image Preview */
            <div className="flex justify-center mb-12">
              {generatedContent.imageUrl ? (
                <div 
                  className="bg-gray-900 border border-gray-700 hover:border-gray-600 hover:scale-105 cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md overflow-hidden"
                  style={{
                    width: '500px',
                    height: '500px'
                  }}
                >
                  <img 
                    src={generatedContent.imageUrl} 
                    alt="Preview do criativo gerado"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.error('❌ Erro ao carregar imagem:', generatedContent.imageUrl)
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                </div>
              ) : (
                <div 
                  className="bg-gray-900 border border-gray-700 flex items-center justify-center"
                  style={{
                    width: '500px',
                    height: '500px'
                  }}
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-700 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-gray-500 text-sm">
                      Imagem não disponível
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {!showEditor && (
              <button
                onClick={handleEditCreative}
                className="flex items-center px-8 py-3 bg-blue-600 text-white hover:bg-blue-700 rounded-xl font-medium transition-all shadow-sm hover:shadow-md transform hover:scale-[1.02]"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Editar Criativo
              </button>
            )}
            
            {generatedContent.shareLink && (
              <a
                href={generatedContent.shareLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-6 py-3 border border-gray-600 text-gray-400 hover:text-white hover:border-gray-500 rounded-xl font-medium transition-all"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Abrir Link
              </a>
            )}
            
            <button
              onClick={handleNewCreative}
              className="flex items-center px-6 py-3 border border-gray-600 text-gray-400 hover:text-white hover:border-gray-500 rounded-xl font-medium transition-all"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Novo Criativo
            </button>
            
            <button
              onClick={handleBackToDashboard}
              className="flex items-center px-8 py-3 bg-white text-black hover:bg-gray-200 rounded-xl font-medium transition-all shadow-sm hover:shadow-md transform hover:scale-[1.02]"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-12">
        <div className="w-full max-w-2xl">
          {/* Header da seção */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl mb-6">
              <MessageCircle className="w-8 h-8 text-black" />
            </div>
            
            <h1 className="text-4xl font-bold mb-4 tracking-tight text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Me conta sobre a ideia do seu post
            </h1>
            
            <p className="text-gray-400 text-lg font-light max-w-xl mx-auto leading-relaxed">
              Responda rapidinho e o criativo será gerado para você automaticamente
            </p>
          </div>

          {/* Formulário */}
          <div className="space-y-12">
            {/* Pergunta 1 */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-white text-black rounded-full flex items-center justify-center text-sm font-semibold">
                  1
                </div>
                <div className="flex-1">
                  <label htmlFor="ideia" className="block text-lg font-semibold text-white mb-3">
                    Qual é a ideia principal que você quer transmitir nesse post?
                  </label>
                  <textarea
                    id="ideia"
                    value={ideia}
                    onChange={(e) => setIdeia(e.target.value)}
                    placeholder="Ex: O feed bonito não diz nada sobre quem você é."
                    rows={4}
                    className="w-full px-6 py-4 bg-gray-900 border border-gray-700 rounded-2xl focus:border-gray-500 focus:ring-4 focus:ring-gray-800 focus:outline-none transition-all text-white placeholder-gray-500 resize-none shadow-sm hover:shadow-md"
                    disabled={isGenerating}
                  />
                </div>
              </div>
            </div>

            {/* Pergunta 2 */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-white text-black rounded-full flex items-center justify-center text-sm font-semibold">
                  2
                </div>
                <div className="flex-1">
                  <label htmlFor="contexto" className="block text-lg font-semibold text-white mb-3">
                    Tem alguma crítica, reflexão ou contexto que você gostaria de incluir?
                  </label>
                  <textarea
                    id="contexto"
                    value={contexto}
                    onChange={(e) => setContexto(e.target.value)}
                    placeholder="Ex: Hoje tudo é aparência. Ninguém mostra o processo real."
                    rows={4}
                    className="w-full px-6 py-4 bg-gray-900 border border-gray-700 rounded-2xl focus:border-gray-500 focus:ring-4 focus:ring-gray-800 focus:outline-none transition-all text-white placeholder-gray-500 resize-none shadow-sm hover:shadow-md"
                    disabled={isGenerating}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Botão de ação */}
          <div className="flex justify-center mt-16">
            <div className="flex items-center gap-4">
              <button
                onClick={handleBack}
                className="flex items-center px-6 py-3 border border-gray-600 text-gray-400 hover:text-white hover:border-gray-500 rounded-xl font-medium transition-all"
                disabled={isGenerating}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </button>

            <button
              onClick={handleGenerate}
              disabled={!canGenerate || isGenerating}
              className={`
                inline-flex items-center gap-3 px-12 py-4 rounded-2xl font-semibold text-lg transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-xl
                ${canGenerate && !isGenerating
                  ? 'bg-white hover:bg-gray-200 text-black shadow-white/25'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed shadow-none'
                }
              `}
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                  Gerando criativo...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Gerar Criativo
                </>
              )}
            </button>
            </div>
          </div>

          {/* Indicador de progresso */}
          {canGenerate && !isGenerating && (
            <div className="text-center mt-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-900 text-green-300 rounded-full text-sm font-medium border border-green-700">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                Pronto para gerar
              </div>
            </div>
          )}
        </div>
    </div>
  )
}