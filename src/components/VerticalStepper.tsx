import React from 'react'

import clsx from 'clsx'

interface Step {
  id: number
  title: string
  description: string
}

interface VerticalStepperProps {
  steps: Step[]
  currentStep: number
  onStepClick: (step: number) => void
}

export const VerticalStepper: React.FC<VerticalStepperProps> = ({
  steps,
  currentStep,
  onStepClick
}) => {
  return (
    <div className="p-8 min-h-screen flex flex-col bg-gray-900 border-r border-gray-800">
      <ul className="space-y-12 flex-1 flex flex-col justify-center max-w-xs">
        {steps.map((step, index) => {
          const isActive = index + 1 === currentStep
          const isCompleted = step.id < currentStep
          const isClickable = step.id <= currentStep || isCompleted

          return (
            <li key={step.id} className="relative">
              <div 
                className={`flex items-start cursor-pointer group ${
                  isClickable ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'
                }`}
                onClick={() => isClickable && onStepClick(index + 1)}
                aria-current={isActive ? 'step' : undefined}
              >
                {/* Circle with Neon Effect */}
                <div className="relative flex flex-col items-center mr-4">
                  <span
                    className={clsx(
                      'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors focus-visible:outline-gray-900 outline-offset-2',
                      isActive
                        ? 'bg-white text-black shadow-sm'
                        : 'border border-gray-600 text-gray-500 hover:border-gray-500'
                    )}
                  >
                    {index + 1}
                  </span>
                  {index < steps.length - 1 && (
                    <span className="w-px h-12 bg-gradient-to-b from-gray-700 via-gray-800 to-transparent mt-2" />
                  )}
                </div>

                {/* Content */}
                <div className="ml-2 flex-1">
                  <h3 className={`font-medium text-xs ${
                    isActive ? 'text-white' : isCompleted ? 'text-gray-300' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </h3>
                  <p className={`text-xs mt-1 leading-tight ${
                    isActive ? 'text-gray-300' : isCompleted ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {step.description}
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}