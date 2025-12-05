import React from 'react'
import { Check } from 'lucide-react'

interface StepperProps {
  currentStep: number
  steps: string[]
}

export const Stepper: React.FC<StepperProps> = ({ currentStep, steps }) => {
  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, index) => {
        const stepNumber = index + 1
        const isActive = stepNumber === currentStep
        const isCompleted = stepNumber < currentStep
        
        return (
          <div key={stepNumber} className="flex items-center">
            {/* Step Circle */}
            <div className={`
              flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all
              ${isCompleted 
                ? 'bg-white border-white text-black' 
                : isActive 
                  ? 'border-white/40 text-white bg-black' 
                  : 'border-white/20 text-white/40 bg-black'
              }
            `}>
              {isCompleted ? (
                <Check className="w-5 h-5" />
              ) : (
                <span className="text-sm font-medium">{stepNumber}</span>
              )}
            </div>
            
            {/* Step Label */}
            <div className="ml-3">
              <p className={`text-sm font-medium ${
                isActive ? 'text-white' : isCompleted ? 'text-white/60' : 'text-white/40'
              }`}>
                STEP {stepNumber}
              </p>
              <p className={`text-xs ${
                isActive ? 'text-white/60' : isCompleted ? 'text-white/40' : 'text-white/30'
              }`}>
                {step}
              </p>
            </div>
            
            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className={`w-16 h-px mx-6 ${
                stepNumber < currentStep ? 'bg-white/30' : 'bg-white/10'
              }`} />
            )}
          </div>
        )
      })}
    </div>
  )
}