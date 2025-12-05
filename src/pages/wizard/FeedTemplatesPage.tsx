import React, { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import templateImage from '../../assets/bc-template-06.png'
import templateImage2 from '../../assets/bc-template-07.png'
import templateImage3 from '../../assets/template-teste.png'

export default function FeedTemplatesPage() {
  const [selectedTemplateId, setSelectedTemplateId] = useState<number | null>(null)


  const handleTemplateSelect = (templateId: number) => {
    setSelectedTemplateId(templateId)
  }

  const handleNext = () => {
    if (selectedTemplateId) {
      // Save templateId to localStorage for next page
      const templateValue = selectedTemplateId === 1 ? 'template_teste' : selectedTemplateId.toString()
      localStorage.setItem('selectedTemplateId', templateValue)
      // Navigate to chat page
      window.location.href = '/wizard/feed/chat'
    }
  }

  const handleBack = () => {
    window.location.href = '/wizard/step-1'
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4 tracking-tight text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Escolha um template para o seu post Feed
        </h1>
        <p className="text-gray-400 text-lg font-light max-w-xl mx-auto">
          Clique em um dos modelos abaixo para continuar
        </p>
      </div>

      {/* Templates Grid */}
      <div className="flex justify-center gap-4 mb-16">
        {Array.from({ length: 3 }, (_, index) => {
          const templateId = index + 1
          const isSelected = selectedTemplateId === templateId

          return (
            <div
              key={templateId}
              onClick={() => handleTemplateSelect(templateId)}
              className={`
                bg-gray-900 border cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md overflow-hidden
                ${isSelected 
                  ? 'border-white shadow-lg scale-105' 
                  : 'border-gray-700 hover:border-gray-600 hover:scale-105'
                }
              `}
              style={{
                width: '466px',
                height: '583px'
              }}
            >
              {templateId === 1 ? (
                <div className="relative w-full h-full">
                  <img 
                    src={templateImage} 
                    alt="Template 1" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <span className={`font-medium text-white ${isSelected ? 'text-white' : 'text-white/90'}`}>
                      Template {templateId}
                    </span>
                  </div>
                </div>
              ) : templateId === 2 ? (
                <div className="relative w-full h-full">
                  <img 
                    src={templateImage2} 
                    alt="Template 2" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <span className={`font-medium text-white ${isSelected ? 'text-white' : 'text-white/90'}`}>
                      Template {templateId}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative w-full h-full">
                  <img 
                    src={templateImage3} 
                    alt="Template 3" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <span className={`font-medium text-white ${isSelected ? 'text-white' : 'text-white/90'}`}>
                      Template {templateId}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleBack}
          className="flex items-center px-6 py-3 border border-gray-600 text-gray-400 hover:text-white hover:border-gray-500 rounded-xl font-medium transition-all"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </button>

        <button
          onClick={handleNext}
          disabled={!selectedTemplateId}
          className={`px-8 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
            selectedTemplateId
              ? 'bg-white hover:bg-gray-200 text-black shadow-sm hover:shadow-md transform hover:scale-[1.02]'
              : 'bg-gray-700 text-gray-500 cursor-not-allowed'
          }`}
        >
          Próximo
        </button>
      </div>
    </div>
  )
}