import React from 'react'
import { X } from 'lucide-react'

interface TemplatePreviewModalProps {
  isOpen: boolean
  onClose: () => void
  template: {
    id: string
    imageUrl: string
    title: string
  } | null
}

export const TemplatePreviewModal: React.FC<TemplatePreviewModalProps> = ({
  isOpen,
  onClose,
  template
}) => {
  if (!isOpen || !template) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-75 transition-opacity" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-black/95 backdrop-blur-xl rounded-3xl shadow-2xl max-w-2xl w-full border border-white/10">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="text-xl font-semibold text-white">
              {template.title}
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-white/40 hover:text-white hover:bg-white/10 rounded-xl transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image */}
          <div className="p-6">
            <div className="aspect-square bg-black/50 rounded-2xl overflow-hidden border border-white/10">
              <img
                src={template.imageUrl}
                alt={template.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end p-6 border-t border-white/10 bg-white/5">
            <button
              onClick={onClose}
              className="px-6 py-3 bg-white text-black hover:bg-white/90 font-medium rounded-2xl transition-all shadow-2xl hover:shadow-white/10 transform hover:scale-[1.02]"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}