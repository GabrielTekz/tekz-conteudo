import React, { useEffect } from 'react'
import { useContentWizard } from '../../contexts/ContentWizardContext'
import { VerticalStepper } from '../../components/VerticalStepper'
import { Step1Formats } from '../../components/wizard/Step1Formats'
import { Step2ContentSelection } from '../../components/wizard/Step2ContentSelection'
import { Step3ContentForm } from '../../components/wizard/Step3ContentForm'

const steps = [
  {
    id: 1,
    title: 'Escolha o formato',
    description: 'Reels, Feed ou Carrossel'
  },
  {
    id: 2,
    title: 'Selecione o tipo',
    description: 'Template ou categoria'
  },
  {
    id: 3,
    title: 'Gere o conteúdo',
    description: 'Defina parâmetros e IA'
  },
  {
    id: 4,
    title: 'Revisão final',
    description: 'Ajustes e publicação'
  }
]

interface WizardPageProps {
  step?: string
}

export const WizardPage: React.FC<WizardPageProps> = ({ step }) => {
  const { state, setCurrentStep } = useContentWizard()

  // Sync URL step with context
  useEffect(() => {
    if (step) {
      const stepNumber = parseInt(step.replace('step-', ''))
      if (stepNumber && stepNumber !== state.currentStep) {
        setCurrentStep(stepNumber)
      }
    }
  }, [step, setCurrentStep, state.currentStep])

  const handleStepClick = (stepNumber: number) => {
    setCurrentStep(stepNumber)
    window.history.pushState({}, '', `/wizard/step-${stepNumber}`)
  }

  const renderStepContent = () => {
    switch (state.currentStep) {
      case 1:
        return <Step1Formats />
      case 2:
        return <Step2ContentSelection />
      case 3:
        return <Step3ContentForm />
      case 4:
        return (
          <div className="flex flex-col items-center justify-center gap-10 h-full">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Revisão Final
              </h2>
              <p className="text-white/60 text-lg">
                Em desenvolvimento...
              </p>
            </div>
          </div>
        )
      default:
        return <Step1Formats />
    }
  }

  return (
    <div className="min-h-screen bg-black text-white antialiased grid grid-cols-[240px_1fr]">
      {/* Sidebar with Vertical Stepper */}
      <VerticalStepper
        steps={steps}
        currentStep={state.currentStep}
        onStepClick={handleStepClick}
      />

      {/* Main Content Area */}
      <div className="flex flex-col items-center justify-center gap-10 min-h-screen p-8">
        {renderStepContent()}
      </div>
    </div>
  )
}