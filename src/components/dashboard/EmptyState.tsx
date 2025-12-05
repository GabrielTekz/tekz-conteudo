import React from 'react'
import { FileText, Plus, Sparkles } from 'lucide-react'

interface EmptyStateProps {
  onNewContent: () => void
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onNewContent }) => {
  return (
    <div className="text-center py-16 bg-black">
      <div className="relative mb-8">
        {/* Background decoration */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-32 h-32 bg-gradient-to-br from-white/10 to-white/5 rounded-full blur-xl"></div>
        </div>
        
        {/* Main icon */}
        <div className="relative flex items-center justify-center">
          <div className="w-20 h-20 bg-gradient-to-br from-white/20 to-white/10 rounded-3xl flex items-center justify-center shadow-2xl backdrop-blur-sm border border-white/10">
            <FileText className="w-10 h-10 text-white" />
          </div>
          
          {/* Floating sparkles */}
          <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-white/40 animate-pulse" />
          <Sparkles className="absolute -bottom-1 -left-3 w-4 h-4 text-white/30 animate-pulse animation-delay-1000" />
        </div>
      </div>

      <h3 className="text-xl font-semibold text-white mb-2">
        Nenhum conteúdo ainda
      </h3>
      <p className="text-white/60 mb-8 max-w-md mx-auto font-light">
        Comece criando seu primeiro conteúdo. Transforme suas ideias em algo incrível!
      </p>

      <button
        onClick={onNewContent}
        className="inline-flex items-center px-8 py-4 bg-white text-black hover:bg-white/90 font-medium rounded-2xl transition-all shadow-2xl hover:shadow-white/10 transform hover:scale-[1.02]"
      >
        <Plus className="w-5 h-5 mr-2" />
        Criar Primeiro Conteúdo
      </button>

      {/* Decorative elements */}
      <div className="mt-12 flex justify-center space-x-8 opacity-30">
        <div className="w-2 h-2 bg-white/40 rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-white/30 rounded-full animate-bounce animation-delay-1000"></div>
        <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce animation-delay-2000"></div>
      </div>
    </div>
  )
}