import React from 'react'
import { Toaster } from 'react-hot-toast'
import { AuthPage } from './pages/auth/AuthPage'
import { AppPage } from './pages/AppPage'
import ReelsWizardPage from './pages/wizard/ReelsWizardPage'
import FeedTemplatesPage from './pages/wizard/FeedTemplatesPage'
import CarouselTemplatesPage from './pages/wizard/CarouselTemplatesPage'
import FeedCopyChat from './pages/wizard/FeedCopyChat'
import FeedPreviewPage from './pages/wizard/FeedPreviewPage'

function App() {
  const pathname = window.location.pathname
  
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1f2937',
            color: '#fff',
            borderRadius: '12px',
            border: '1px solid #374151',
          },
        }}
      />
      
      {pathname === '/app' ? (
        <AppPage />
      ) : pathname.startsWith('/wizard/reels/') ? (
        <ReelsWizardPage />
      ) : pathname === '/wizard/feed/templates' ? (
        <FeedTemplatesPage />
      ) : pathname === '/wizard/carousel/templates' ? (
        <CarouselTemplatesPage />
      ) : pathname === '/wizard/feed/chat' ? (
        <FeedCopyChat />
      ) : pathname === '/wizard/feed/preview' ? (
        <FeedPreviewPage />
      ) : pathname.startsWith('/wizard/') ? (
        <AppPage />
      ) : (
        <AuthPage />
      )}
    </>
  )
}

export default App