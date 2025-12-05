import React from 'react'
import { Eye, Check } from 'lucide-react'

interface TemplateCardProps {
  id: string
  imageUrl: string
  title: string
  isSelected: boolean
  onSelect: () => void
  onPreview: () => void
}

export const TemplateCard: React.FC<TemplateCardProps> = ({
  id,
  imageUrl,
  title,
  isSelected,
  onSelect,
  onPreview
}) => {
  return (
    <div
      className={`
        relative group rounded-xl overflow-hidden border-2 cursor-pointer transition-all duration-200
        ${isSelected 
          ? 'border-white/40 shadow-2xl' 
          : 'border-white/10 hover:border-white/20'
        }
      `}
    >
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute top-2 right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center z-10">
          <Check className="w-4 h-4 text-black" />
        </div>
      )}
      
      {/* Image */}
      <div className="aspect-square bg-black/50 overflow-hidden" onClick={onSelect}>
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
        />
      </div>
      
      {/* Overlay with Preview Button */}
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 flex items-center justify-center">
        <button
          onClick={(e) => {
            e.stopPropagation()
            onPreview()
          }}
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-4 py-2 bg-white/90 backdrop-blur-sm hover:bg-white text-black text-sm font-medium rounded-xl border border-white/20"
        >
          <Eye className="w-4 h-4 mr-2 inline" />
          Pré-visualizar
        </button>
      </div>
      
      {/* Title */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
        <p className="text-white text-sm font-medium">{title}</p>
      </div>
    </div>
  )
}