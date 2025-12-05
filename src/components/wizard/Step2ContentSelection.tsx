import React, { useState } from 'react'
import { useContentWizard } from '../../contexts/ContentWizardContext'
import { ContentTypeChip } from './ContentTypeChip'
import { TemplateCard } from './TemplateCard'
import { TemplatePreviewModal } from './TemplatePreviewModal'

const reelsTypes = [
  {
    id: 'historia',
    title: 'História',
    tooltip: 'Conte uma história envolvente'
  },
  {
    id: 'caixinha',
    title: 'Caixinha',
    tooltip: 'Perguntas e respostas interativas'
  },
  {
    id: 'noticia',
    title: 'Notícia',
    tooltip: 'Compartilhe informações relevantes'
  },
  {
    id: 'trend',
    title: 'Trend',
    tooltip: 'Siga tendências populares'
  }
]

const templates = [
  {
    id: 'template-1',
    title: 'Minimalista',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop'
  },
  {
    id: 'template-2',
    title: 'Colorido',
    imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400&h=400&fit=crop'
  },
  {
    id: 'template-3',
    title: 'Profissional',
    imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=400&fit=crop'
  },
  {
    id: 'template-4',
    title: 'Criativo',
    imageUrl: 'https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=400&h=400&fit=crop'
  },
  {
    id: 'template-5',
    title: 'Elegante',
    imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400&h=400&fit=crop'
  },
  {
    id: 'template-6',
    title: 'Moderno',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop'
  },
  {
    id: 'template-7',
    title: 'Artístico',
    imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=400&fit=crop'
  },
  {
    id: 'template-8',
    title: 'Dinâmico',
    imageUrl: 'https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=400&h=400&fit=crop'
  },
  {
    id: 'template-9',
    title: 'Clássico',
    imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400&h=400&fit=crop'
  }
]

export const Step2ContentSelection: React.FC = () => {
  const { state, setContentType, setTemplateId, setCurrentStep } = useContentWizard()
  const [previewTemplate, setPreviewTemplate] = useState<typeof templates[0] | null>(null)

  const isReels = state.format === 'reels'

  const handleTemplateSelect = (templateId: string) => {
    setTemplateId(templateId)
    // Auto advance to next step
    setTimeout(() => {
      setCurrentStep(3)
      window.history.pushState({}, '', '/wizard/step-3')
    }, 300)
  }

  const handleContentTypeSelect = (typeId: string) => {
    setContentType(typeId)
    // Auto advance to next step
    setTimeout(() => {
      setCurrentStep(3)
      window.history.pushState({}, '', '/wizard/step-3')
    }, 300)
  }

  const handleTemplatePreview = (template: typeof templates[0]) => {
    setPreviewTemplate(template)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">
          {isReels ? 'Escolha o tipo de conteúdo' : 'Selecione um template'}
        </h2>
        <p className="text-gray-400">
          {isReels 
            ? 'Que tipo de Reels você quer criar?' 
            : 'Escolha o design que melhor se adapta ao seu conteúdo'
          }
        </p>
      </div>

      {isReels ? (
        /* Grid 2x2 para Reels */
        <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
          {reelsTypes.map((type) => (
            <ContentTypeChip
              key={type.id}
              id={type.id}
              title={type.title}
              tooltip={type.tooltip}
              isSelected={state.contentType === type.id}
              onClick={() => handleContentTypeSelect(type.id)}
            />
          ))}
        </div>
      ) : (
        /* Grid 3x3 para Feed/Carrossel */
        <div className="grid grid-cols-3 gap-6">
          {templates.map((template) => (
            <TemplateCard
              key={template.id}
              id={template.id}
              imageUrl={template.imageUrl}
              title={template.title}
              isSelected={state.templateId === template.id}
              onSelect={() => handleTemplateSelect(template.id)}
              onPreview={() => handleTemplatePreview(template)}
            />
          ))}
        </div>
      )}

      {/* Template Preview Modal */}
      <TemplatePreviewModal
        isOpen={!!previewTemplate}
        onClose={() => setPreviewTemplate(null)}
        template={previewTemplate}
      />
    </div>
  )
}