import React from 'react'
import { useContentWizard } from '../../contexts/ContentWizardContext'
import { FormatCard } from './FormatCard'

const formats = [
  {
    id: 'reels',
    title: 'Reels',
    description: 'Vídeo vertical 9:16 - Scripts curtos para gravação',
    icon: '🎬'
  },
  {
    id: 'feed',
    title: 'Feed',
    description: 'Imagem 1:1 - Post estático ou animado',
    icon: '📱'
  },
  {
    id: 'carrossel',
    title: 'Carrossel',
    description: 'Imagens 1:1 até 10 páginas - Conteúdo sequencial',
    icon: '📚'
  }
]

export const Step1FormatSelection: React.FC = () => {
  const { state, setFormat } = useContentWizard()

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">
          Escolha o formato do seu conteúdo
        </h2>
        <p className="text-gray-400">
          Selecione o tipo de conteúdo que você deseja criar
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {formats.map((format) => (
          <FormatCard
            key={format.id}
            id={format.id}
            title={format.title}
            description={format.description}
            icon={format.icon}
            isSelected={state.format === format.id}
            onClick={() => setFormat(format.id)}
          />
        ))}
      </div>
    </div>
  )
}