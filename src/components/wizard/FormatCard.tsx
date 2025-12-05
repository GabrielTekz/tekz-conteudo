import React from 'react'
import { Check } from 'lucide-react'

interface FormatCardProps {
  id: string
  title: string
  description: string
  icon: string
  isSelected: boolean
  onClick: () => void
}

export const FormatCard: React.FC<FormatCardProps> = ({
  id,
  title,
  description,
  icon,
  isSelected,
  onClick
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:shadow-lg
        ${isSelected 
          ? 'border-white/40 bg-white/5 shadow-2xl backdrop-blur-sm' 
          : 'border-white/10 bg-black/50 hover:border-white/20 hover:bg-white/5'
        }
      `}
    >
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute top-4 right-4 w-6 h-6 bg-white rounded-full flex items-center justify-center">
          <Check className="w-4 h-4 text-black" />
        </div>
      )}
      
      {/* Icon */}
      <div className="text-4xl mb-4">{icon}</div>
      
      {/* Content */}
      <h3 className={`text-lg font-semibold mb-2 ${
        isSelected ? 'text-white' : 'text-white/80'
      }`}>
        {title}
      </h3>
      
      <p className={`text-sm ${
        isSelected ? 'text-white/70' : 'text-white/50'
      }`}>
        {description}
      </p>
    </div>
  )
}