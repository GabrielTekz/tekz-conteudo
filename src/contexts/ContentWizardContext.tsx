import React, { createContext, useContext, useState, ReactNode } from 'react'

interface ContentWizardState {
  format: string | null
  currentStep: number
  contentType: string | null
  templateId: string | null
}

interface ContentWizardContextType {
  state: ContentWizardState
  setFormat: (format: string) => void
  setContentType: (type: string) => void
  setTemplateId: (id: string) => void
  setCurrentStep: (step: number) => void
  resetWizard: () => void
}

const ContentWizardContext = createContext<ContentWizardContextType | undefined>(undefined)

export const useContentWizard = () => {
  const context = useContext(ContentWizardContext)
  if (!context) {
    throw new Error('useContentWizard must be used within ContentWizardProvider')
  }
  return context
}

interface ContentWizardProviderProps {
  children: ReactNode
}

export const ContentWizardProvider: React.FC<ContentWizardProviderProps> = ({ children }) => {
  const [state, setState] = useState<ContentWizardState>({
    format: null,
    currentStep: 1,
    contentType: null,
    templateId: null
  })

  const setFormat = (format: string) => {
    setState(prev => ({ ...prev, format }))
  }

  const setContentType = (type: string) => {
    setState(prev => ({ ...prev, contentType: type }))
  }

  const setTemplateId = (id: string) => {
    setState(prev => ({ ...prev, templateId: id }))
  }

  const setCurrentStep = (step: number) => {
    setState(prev => ({ ...prev, currentStep: step }))
  }

  const resetWizard = () => {
    setState({ format: null, currentStep: 1, contentType: null, templateId: null })
  }

  return (
    <ContentWizardContext.Provider value={{
      state,
      setFormat,
      setContentType,
      setTemplateId,
      setCurrentStep,
      resetWizard
    }}>
      {children}
    </ContentWizardContext.Provider>
  )
}