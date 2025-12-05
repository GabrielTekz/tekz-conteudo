import React from 'react'
import { Check } from 'lucide-react'

interface ContentTypeChipProps {
  id: string
  title: string
  tooltip: string
  isSelected: boolean
  onClick: () => void
}

export const ContentTypeChip: React.FC<ContentTypeChipProps> = ({
  id,
  title,
  tooltip,
  isSelected,
  onClick
}) => {
  return (
    <div className="relative group">
      <button
        onClick={onClick}
        className={`
          relative w-full px-6 py-4 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:shadow-lg
          ${isSelected 
           ? 'border-white/40 bg-white/5 shadow-2xl backdrop-blur-sm' 
           : 'border-white/10 bg-black/50 hover:border-white/20 hover:bg-white/5'
          }
        `}
      >
        {/* Selection Indicator */}
        {isSelected && (
         <div className="absolute top-2 right-2 w-5 h-5 bg-white rounded-full flex items-center justify-center">
           <Check className="w-3 h-3 text-black" />
          </div>
        )}
        
        <span className={`text-sm font-medium ${
         isSelected ? 'text-white' : 'text-white/80'
        }`}>
          {title}
        </span>
      </button>
      
      {/* Tooltip */}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-black/90 backdrop-blur-sm text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 border border-white/10">
        {tooltip}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black"></div>
      </div>
    </div>
  )
}