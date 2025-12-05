import React from 'react'
import { X, ArrowRight, ArrowLeft } from 'lucide-react'
import { useContentWizard } from '../../contexts/ContentWizardContext'
import { Stepper } from './Stepper'
import { Step1FormatSelection } from './Step1FormatSelection'
import { Step2ContentSelection } from './Step2ContentSelection'
import { Step3ContentForm } from './Step3ContentForm'

interface ContentWizardModalProps {
  isOpen: boolean
  onClose: () => void
}

const steps = [
  'Escolha o formato',
  'Selecione o tipo',
  'Gere o conteúdo',
  'Revisão final'
]

export const ContentWizardModal: React.FC<ContentWizardModalProps> = ({
  isOpen,
  onClose
}) => {
  const { state, nextStep, prevStep, resetWizard } = useContentWizard()

  if (!isOpen) return null

  const handleClose = () => {
    resetWizard()
    onClose()
  }

  const handleNext = () => {
    if (state.step === 1 && state.format) {
      nextStep()
    } else if (state.step === 2 && canProceedStep2()) {
      nextStep()
    }
  }

  const canProceedStep2 = () => {
    if (state.format === 'reels') {
      return !!state.contentType
    } else {
      return !!state.templateId
    }
  }

  const canProceed = () => {
    switch (state.step) {
      case 1:
        return !!state.format
      case 2:
        return canProceedStep2()
      default:
        return false
    }
  }

  const renderStepContent = () => {
    switch (state.step) {
      case 1:
        return <Step1FormatSelection />
      case 2:
        return <Step2ContentSelection />
      case 3:
        return <Step3ContentForm />
      default:
        return <div>Step {state.step} - Em desenvolvimento</div>
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" />
      
      {/* Modal */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-black/95 backdrop-blur-xl rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden border border-white/10">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h1 className="text-xl font-semibold text-white">
              Criar Novo Conteúdo
            </h1>
            <button
              onClick={handleClose}
              className="p-2 text-white/40 hover:text-white hover:bg-white/10 rounded-xl transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper */}
          <div className="px-6 py-8 border-b border-white/5">
            <Stepper currentStep={state.step} steps={steps} />
          </div>

          {/* Content */}
          <div className="p-8 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 200px)' }}>
            {renderStepContent()}
          </div>

          {/* Footer */}
          {state.step !== 3 && (
            <div className="flex items-center justify-between p-6 border-t border-white/10 bg-white/5">
              <button
              onClick={prevStep}
              disabled={state.step === 1}
                className="flex items-center px-4 py-2 text-white/40 hover:text-white/80 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
              </button>

              <div className="flex items-center space-x-3">
                <button
                onClick={handleClose}
                  className="px-4 py-2 text-white/40 hover:text-white/80 transition-all"
                >
                Cancelar
                </button>
                <button
                onClick={handleNext}
                disabled={!canProceed()}
                  className="flex items-center px-6 py-3 bg-white text-black hover:bg-white/90 font-medium rounded-2xl transition-all shadow-2xl hover:shadow-white/10 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02]"
                >
                Avançar
                <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}