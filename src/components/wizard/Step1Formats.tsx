import React from 'react'
import { Clapperboard, Grid3X3, Layers } from 'lucide-react'
import { motion } from 'framer-motion'
import { useContentWizard } from '../../contexts/ContentWizardContext'

const formats = [
  {
    id: 'reels',
    title: 'Reels',
    description: 'Vídeo vertical 9:16 - Scripts curtos para gravação',
    icon: Clapperboard
  },
  {
    id: 'feed',
    title: 'Feed',
    description: 'Imagem 1:1 - Post estático ou animado',
    icon: Grid3X3
  },
  {
    id: 'carrossel',
    title: 'Carrossel',
    description: 'Imagens 1:1 até 10 páginas - Conteúdo sequencial',
    icon: Layers
  }
]

export const Step1Formats: React.FC = () => {
  const { state, setFormat, setCurrentStep } = useContentWizard()

  const handleFormatSelect = (formatId: string) => {
    setFormat(formatId)
    
    // Navigate based on format
    setTimeout(() => {
      if (formatId === 'reels') {
        // Navigate to dedicated Reels wizard
        window.history.pushState({}, '', '/wizard/reels/1')
        window.location.reload()
      } else if (formatId === 'feed') {
        // Navigate to Feed templates page
        window.history.pushState({}, '', '/wizard/feed/templates')
        window.location.reload()
      } else if (formatId === 'carrossel') {
        // Navigate to Carousel templates page
        window.history.pushState({}, '', '/wizard/carousel/templates')
        window.location.reload()
      } else {
        // Continue with regular wizard flow
        setCurrentStep(2)
        window.history.pushState({}, '', '/wizard/step-2')
      }
    }, 300)
  }

  return (
    <div className="flex flex-col items-center justify-center gap-10 h-full">
      <div className="text-center">
        <h2 className="text-4xl font-bold mb-4 tracking-tight">
          Escolha o formato do seu conteúdo
        </h2>
        <p className="text-gray-400 mb-12 max-w-xl text-center text-lg font-light">
          Selecione o tipo de conteúdo que você deseja criar
        </p>
      </div>

      <div className="grid grid-cols-3 gap-10 max-w-5xl">
        {formats.map((format) => {
          const Icon = format.icon
          const isSelected = state.format === format.id

          return (
            <motion.button
              key={format.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => handleFormatSelect(format.id)}
              className={`
                bg-gray-900 border rounded-2xl p-12 flex flex-col items-center gap-6 transition-all shadow-sm hover:shadow-md focus-visible:outline-white outline-offset-2
                ${isSelected 
                  ? 'border-white shadow-lg' 
                  : 'border-gray-700 hover:border-gray-600'
                }
              `}
            >
              <Icon className={`w-16 h-16 ${isSelected ? 'text-white' : 'text-gray-400'}`} />
              <span className={`font-semibold text-2xl ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                {format.title}
              </span>
              <span className={`text-sm text-center leading-relaxed font-light ${isSelected ? 'text-gray-300' : 'text-gray-500'}`}>
                {format.description}
              </span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}