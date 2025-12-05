import React from 'react'
import { FileText, Plus, LogOut } from 'lucide-react'
import { FallenLogo } from '../ui/FallenLogo'
import { supabase } from '../../lib/supabase'

interface SidebarProps {
  onNewContent: () => void
}

export const Sidebar: React.FC<SidebarProps> = ({ onNewContent }) => {
  const handleSignOut = async () => {
    await supabase.auth.signOut()
    window.location.href = '/auth'
  }

  return (
    <div className="w-64 bg-black h-screen fixed left-0 top-0 flex flex-col border-r border-white/10">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex flex-col items-center scale-75">
          <FallenLogo />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          <li>
            <a
              href="/app"
              className="flex items-center px-4 py-3 text-white/60 hover:text-white hover:bg-white/5 rounded-2xl transition-all group"
            >
              <FileText className="w-5 h-5 mr-3 group-hover:text-white" />
              Meus Conteúdos
            </a>
          </li>
        </ul>

        {/* New Content Button */}
        <div className="mt-8">
          <button
            onClick={onNewContent}
            className="w-full flex items-center justify-center px-4 py-4 bg-white text-black hover:bg-white/90 font-medium rounded-2xl transition-all shadow-2xl hover:shadow-white/10 transform hover:scale-[1.02]"
          >
            <Plus className="w-5 h-5 mr-2" />
            Novo Conteúdo
          </button>
        </div>
      </nav>

      {/* Sign Out */}
      <div className="p-4 border-t border-white/10">
        <button
          onClick={handleSignOut}
          className="w-full flex items-center px-4 py-3 text-white/40 hover:text-white/80 hover:bg-white/5 rounded-2xl transition-all"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Sair
        </button>
      </div>
    </div>
  )
}