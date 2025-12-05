import React, { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import templateImage from '../../assets/bc-template-06.png'

export default function CarouselTemplatesPage() {
  const [selectedTemplateId, setSelectedTemplateId] = useState<number | null>(null)

  // Template categories for carousel
  const templateCategories = [
    'Institucional',
    'Twitter',
    'Educacional',
    'Brincalhão',
    'Profissional',
    'Criativo',
    'Minimalista',
    'Corporativo',
    'Moderno'
  ]

  const handleTemplateSelect = (templateId: number) => {
    setSelectedTemplateId(templateId)
  }

  const handleNext = () => {
    if (selectedTemplateId) {
      // Save templateId to localStorage for next page
      const templateValue = selectedTemplateId === 1 ? 'template_teste' : selectedTemplateId.toString()
      localStorage.setItem('selectedCarouselTemplateId', templateValue)
      // Navigate to chat page (you can create a specific carousel chat page later)
      window.location.href = '/wizard/carousel/chat'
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
          Escolha uma classe de templates para seu carrossel!
        </h1>
        <p className="text-gray-400 text-lg font-light max-w-xl mx-auto">
          Clique em um dos modelos abaixo para continuar
        </p>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-3 gap-4 mb-16">
        {Array.from({ length: 9 }, (_, index) => {
          const templateId = index + 1
          const isSelected = selectedTemplateId === templateId
          const categoryName = templateCategories[index] || `Template ${templateId}`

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
              <div className="w-full h-full flex flex-col items-center justify-center">
                <div className={`w-12 h-12 mb-3 rounded-lg bg-gray-800 flex items-center justify-center ${isSelected ? 'bg-gray-700' : 'bg-gray-800'}`}>
                  <span className="text-2xl">📚</span>
                </div>
                <span className={`font-medium ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                  {categoryName}
                </span>
              </div>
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