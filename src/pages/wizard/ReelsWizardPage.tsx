import React, { useState, useEffect, useRef } from 'react'
import { Send, ArrowLeft } from 'lucide-react'

const questions = [
  { id: 1, label: 'Qual o tema principal do criativo?', type: 'input', placeholder: 'Ex.: Como abrir holding' },
  { id: 2, label: 'Qual o público-alvo?', type: 'input', placeholder: 'Ex.: Empresários, MEIs, etc.' },
  { id: 3, label: 'Qual valor do benefício/indenização (se houver)?', type: 'input', placeholder: 'Ex.: R$ 50.000 ou N/A' },
  { id: 4, label: 'Estilo desejado', type: 'select', options: ['Caixinha de pergunta', 'Direto/informativo'] },
  { id: 5, label: 'Nome e especialidade do advogado para o final do vídeo?', type: 'input', placeholder: 'Ex.: Dr. João Silva - Direito Empresarial' },
  { id: 6, label: 'Tom do encerramento', type: 'select', options: ['Humano/próximo', 'Formal'] },
  { id: 7, label: 'Há limite de tempo ou formato de vídeo específico?', type: 'textarea', placeholder: 'Ex.: 30 segundos, formato vertical, etc.' }
]

interface ChatMessage {
  id: string
  type: 'system' | 'user'
  content: string
  timestamp: Date
}

export default function ReelsWizardPage() {
  const [step, setStep] = useState(0) // Start at 0 for intro sequence
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [currentInput, setCurrentInput] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [generatedCopy, setGeneratedCopy] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [introComplete, setIntroComplete] = useState(false)
  const [hasInitialized, setHasInitialized] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(null)
  const initRef = useRef(false)

  const currentQuestion = questions[step - 1]
  const isLastStep = step === 7

  // Initialize with intro sequence
  useEffect(() => {
    // Prevent double execution in StrictMode
    if (initRef.current || hasInitialized) return
    
    initRef.current = true
    setHasInitialized(true)
    
    const initializeChat = async () => {
      startIntroSequence()
    }
    
    initializeChat()
  }, [hasInitialized])

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  // Focus input when question changes
  useEffect(() => {
    if (introComplete && step > 0) {
      setTimeout(() => {
        inputRef.current?.focus()
      }, 500)
    }
  }, [step, introComplete])

  const addMessage = (type: 'system' | 'user', content: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, newMessage])
  }

  const simulateTyping = async (duration: number = 2000) => {
    setIsTyping(true)
    await new Promise(resolve => setTimeout(resolve, duration))
    setIsTyping(false)
  }

  const startIntroSequence = async () => {
    // First message: Olá!
    await simulateTyping(2000)
    addMessage('system', 'Olá!')
    
    // Second message: Para gerar seu script...
    await simulateTyping(5000)
    addMessage('system', 'Para gerar seu script vou precisar fazer algumas perguntas antes')
    
    // Third message: Vamos lá?
    await simulateTyping(5000)
    addMessage('system', 'Vamos lá?')
    
    // Wait a bit then show first question
    await simulateTyping(5000)
    addMessage('system', questions[0].label)
    
    setStep(1)
    setIntroComplete(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!currentInput.trim()) return

    // Add user message
    addMessage('user', currentInput)
    
    // Save answer
    const newAnswers = { ...answers, [step]: currentInput }
    setAnswers(newAnswers)

    // Clear input
    setCurrentInput('')

    if (isLastStep) {
      // Generate copy
      setIsGenerating(true)
      
      try {
        console.log('🚀 Enviando respostas para webhook:', newAnswers)
        
        const response = await fetch('https://webhook.francoia.shop/webhook/reels-copy', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            answers: newAnswers,
            timestamp: new Date().toISOString(),
            step_count: 7
          })
        })

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`)
        }

        const result = await response.json()
        console.log('✅ Resposta do webhook:', result)
        
        // Display the generated copy
        if (result && result.copy_gerada) {
          setGeneratedCopy(result.copy_gerada)
          console.log('📝 Copy gerada:', result.copy_gerada)
        } else if (Array.isArray(result) && result.length > 0 && result[0].copy_gerada) {
          setGeneratedCopy(result[0].copy_gerada)
          console.log('📝 Copy gerada:', result[0].copy_gerada)
        } else {
          console.warn('⚠️ Campo copy_gerada não encontrado na resposta:', result)
          alert('Copy gerada, mas formato de resposta inesperado. Verifique o console.')
        }
        
      } catch (error) {
        console.error('❌ Erro ao enviar para webhook:', error)
        alert('Erro ao gerar copy. Tente novamente.')
      } finally {
        setIsGenerating(false)
      }
    } else {
      // Move to next question with typing effect
      await simulateTyping(5000)
      const nextStep = step + 1
      const nextQuestion = questions[nextStep - 1]
      addMessage('system', nextQuestion.label)
      setStep(nextStep)
      window.history.pushState({}, '', `/wizard/reels/${nextStep}`)
    }
  }

  const handleBack = () => {
    window.history.back()
  }

  const renderInput = () => {
    if (!introComplete || step === 0) return null

    const baseClasses = "flex-1 bg-transparent border-none outline-none text-white placeholder-gray-500 text-sm resize-none"

    switch (currentQuestion.type) {
      case 'input':
        return (
          <input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            placeholder={currentQuestion.placeholder}
            className={baseClasses}
            disabled={isGenerating}
          />
        )
      
      case 'select':
        return (
          <select
            ref={inputRef as React.RefObject<HTMLSelectElement>}
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            className={`${baseClasses} cursor-pointer`}
            disabled={isGenerating}
          >
            <option value="">Selecione uma opção</option>
            {currentQuestion.options?.map((option) => (
              <option key={option} value={option} className="bg-gray-900 text-white">
                {option}
              </option>
            ))}
          </select>
        )
      
      case 'textarea':
        return (
          <textarea
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            placeholder={currentQuestion.placeholder}
            rows={1}
            className={`${baseClasses} min-h-[20px] max-h-32`}
            disabled={isGenerating}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement
              target.style.height = 'auto'
              target.style.height = target.scrollHeight + 'px'
            }}
          />
        )
      
      default:
        return null
    }
  }

  // If copy is generated, show the result
  if (generatedCopy) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-2xl mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h1 className="text-4xl font-bold mb-4 tracking-tight text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Copy Gerada com Sucesso! 🎉
            </h1>
            
            <p className="text-gray-400 text-lg font-light max-w-xl mx-auto leading-relaxed">
              Sua copy para Reels está pronta:
            </p>
          </div>

          <div className="bg-gray-900 rounded-2xl shadow-sm border border-gray-800 p-8 mb-8">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-white mb-3">📝 Copy Final:</h3>
            </div>
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <pre className="text-gray-200 whitespace-pre-wrap font-mono text-sm leading-relaxed">
                {generatedCopy}
              </pre>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => {
                navigator.clipboard.writeText(generatedCopy)
                alert('Copy copiada para a área de transferência!')
              }}
              className="bg-white hover:bg-gray-200 px-8 py-3 rounded-xl font-semibold text-black shadow-sm transition flex items-center gap-2"
            >
              📋 Copiar Copy
            </button>
            
            <button
              onClick={() => {
                if (confirm('Tem certeza que deseja deletar esta copy?')) {
                  setGeneratedCopy(null)
                  setStep(0)
                  setAnswers({})
                  setCurrentInput('')
                  setMessages([])
                  setIntroComplete(false)
                  alert('Copy deletada com sucesso!')
                  window.location.href = '/app'
                }
              }}
              className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold text-white shadow-sm transition flex items-center gap-2"
            >
              🗑️ Deletar Copy
            </button>
            
            <button
              onClick={() => window.location.href = '/app'}
              className="px-6 py-3 border border-gray-600 text-gray-400 hover:text-white hover:border-gray-500 rounded-xl font-semibold transition"
            >
              🏠 Dashboard
            </button>
            
            <button
              onClick={() => {
                setGeneratedCopy(null)
                setStep(0)
                setAnswers({})
                setCurrentInput('')
                setMessages([])
                setIntroComplete(false)
                startIntroSequence()
                window.history.pushState({}, '', '/wizard/reels/1')
              }}
              className="px-6 py-3 border border-gray-600 text-gray-400 hover:text-white hover:border-gray-500 rounded-xl font-semibold transition"
            >
              🔄 Nova Copy
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-800">
        <button
          onClick={handleBack}
          className="flex items-center px-4 py-2 text-gray-400 hover:text-white hover:bg-gray-900 rounded-lg transition-all"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </button>
        
        <div className="text-center">
          <h1 className="text-lg font-semibold text-white">
            Precisamos ouvir de você!
          </h1>
          {step > 0 && (
            <p className="text-sm text-gray-400">
              Pergunta {step} de 7
            </p>
          )}
        </div>
        
        <div className="w-20"></div> {/* Spacer for centering */}
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-3xl h-[600px] bg-gray-900 border border-gray-800 rounded-2xl flex flex-col shadow-sm">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl shadow-sm ${
                    message.type === 'user'
                      ? 'bg-white text-black ml-4'
                      : 'bg-gray-800 text-white mr-4'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {message.content}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-800 text-white mr-4 px-4 py-3 rounded-2xl shadow-sm">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          {!isGenerating && introComplete && step > 0 && (
            <div className="border-t border-gray-800 p-4">
              <form onSubmit={handleSubmit} className="flex items-end gap-3">
                <div className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus-within:border-gray-600 transition-all">
                  {renderInput()}
                </div>
                <button
                  type="submit"
                  disabled={!currentInput.trim() || isTyping}
                  className="flex items-center justify-center w-10 h-10 bg-white hover:bg-gray-200 disabled:bg-gray-700 disabled:text-gray-500 text-black rounded-xl transition-all shadow-sm hover:shadow-md disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {/* Generating Indicator */}
          {isGenerating && (
            <div className="border-t border-gray-800 p-6 text-center">
              <div className="flex items-center justify-center gap-3 text-gray-400">
                <div className="w-5 h-5 border-2 border-gray-600 border-t-white rounded-full animate-spin"></div>
                <span className="text-sm font-medium">Gerando sua copy...</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}