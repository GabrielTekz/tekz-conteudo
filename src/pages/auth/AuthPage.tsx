import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Clapperboard, Grid3x3 as Grid3X3, Layers } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../hooks/useAuth'
import { LoadingSpinner } from '../../components/ui/LoadingSpinner'

const authSchema = z.object({
  email: z.string().email('Email inválido').min(1, 'Email é obrigatório'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
})

type AuthFormData = z.infer<typeof authSchema>

export const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { user, loading } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  })

  // Redirect if user is already logged in
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#f9f9f9' }}>
        <LoadingSpinner size="lg" className="border-gray-300 border-t-gray-600" />
      </div>
    )
  }

  // Only redirect if on /auth or root route and logged in
  if (user) {
    const currentPath = window.location.pathname
    if (currentPath === '/auth' || currentPath === '/') {
      window.location.href = '/app'
      return null
    }
  }

  const onSubmit = async (data: AuthFormData) => {
    setIsLoading(true)
    
    console.log('🔐 Attempting authentication with:', { 
      email: data.email, 
      mode: isLogin ? 'login' : 'signup',
      supabaseUrl: import.meta.env.VITE_SUPABASE_URL ? 'configured' : 'missing'
    })
    
    try {
      if (isLogin) {
        console.log('📧 Signing in with email/password...')
        const { error } = await supabase.auth.signInWithPassword({
          email: data.email,
          password: data.password,
        })
        
        console.log('✅ Login result:', { 
          success: !error, 
          error: error?.message || 'none',
          authEnabled: 'Using Supabase Auth'
        })
        
        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            toast.error('Email ou senha incorretos')
          } else {
            console.error('Login error:', error)
            toast.error('Erro ao fazer login. Tente novamente.')
          }
        } else {
          toast.success('Login realizado com sucesso!')
        }
      } else {
        console.log('📝 Creating new account...')
        const { error } = await supabase.auth.signUp({
          email: data.email,
          password: data.password,
        })
        
        console.log('✅ Signup result:', { 
          success: !error, 
          error: error?.message || 'none',
          authEnabled: 'Using Supabase Auth'
        })
        
        if (error) {
          if (error.message.includes('User already registered')) {
            toast.error('Este email já está cadastrado')
          } else {
            console.error('Signup error:', error)
            toast.error('Erro ao criar conta. Tente novamente.')
          }
        } else {
          toast.success('Verifique seu e-mail para confirmar sua conta!')
          reset()
        }
      }
    } catch (error) {
      console.error('Unexpected error:', error)
      if (error instanceof Error && error.message === 'Failed to fetch') {
        console.error('❌ ERRO DE CONEXÃO: Não foi possível conectar ao Supabase')
        toast.error('Erro de conexão: Verifique se o Supabase está configurado corretamente')
      } else {
        toast.error('Erro inesperado. Tente novamente.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const toggleMode = () => {
    setIsLogin(!isLogin)
    reset()
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-black">
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#000000',
            color: '#fff',
            borderRadius: '8px',
            border: '1px solid #333333',
          },
        }}
      />
      
      {/* Metade Esquerda - Login */}
      <div className="flex flex-col justify-center items-center px-8 lg:px-16 bg-black">
        <div className="w-full max-w-sm">
          <div className="mb-12">
            <h1 className="text-3xl font-bold text-white mb-2">
              Acesse sua conta
            </h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-3 text-gray-400">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                {...register('email')}
                className={`w-full px-0 py-4 bg-transparent border-0 border-b-2 focus:outline-none focus:ring-0 transition-all text-white placeholder-gray-500 ${
                  errors.email ? 'border-b-red-500' : 'border-b-gray-600 focus:border-b-gray-400'
                }`}
                placeholder="seu@email.com"
                disabled={isLoading}
              />
              {errors.email && (
                <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-3 text-gray-400">
                Senha
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  {...register('password')}
                  className={`w-full px-0 py-4 pr-12 bg-transparent border-0 border-b-2 focus:outline-none focus:ring-0 transition-all text-white placeholder-gray-500 ${
                    errors.password ? 'border-b-red-500' : 'border-b-gray-600 focus:border-b-gray-400'
                  }`}
                  placeholder="••••••••"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-2 text-sm text-red-600">{errors.password.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-white text-black hover:bg-gray-200 font-medium py-4 px-4 rounded-lg transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <LoadingSpinner size="sm" className="border-black/30 border-t-black" />
              ) : (
                'Entrar'
              )}
            </button>
          </form>

          {/* Toggle Mode */}
          <div className="mt-8 text-center">
            <p className="text-gray-400">
              {isLogin ? 'Não tem uma conta? ' : 'Já tem uma conta? '}
              <button
                type="button"
                onClick={toggleMode}
                className="text-white hover:text-gray-300 font-medium transition-colors underline"
                disabled={isLoading}
              >
                {isLogin ? 'Crie agora' : 'Entrar'}
              </button>
            </p>
          </div>

          {/* Logo */}
          <div className="mt-16">
            <div className="text-2xl font-bold text-white">
              tekz.
            </div>
          </div>
        </div>
      </div>

      {/* Metade Direita - Conteúdo de Marketing */}
      <div className="flex flex-col justify-center px-6 lg:px-12 py-8 bg-black">
        <div className="w-full">
          {/* Título Principal */}
          <h1 className="text-2xl lg:text-3xl font-bold text-white mb-4 leading-tight">
            TUDO QUE UM ADVOGADO PRECISA PARA<br />
            PRODUZIR CONTEÚDO ESTRATÉGICO<br />
            NAS REDES SOCIAIS
          </h1>

          {/* Subtítulo */}
          <p className="text-gray-400 text-xs font-medium mb-8 tracking-wider">
            IA · AUTOMAÇÃO · TECNOLOGIA · ESTRATÉGIA
          </p>

          {/* Três Blocos */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {/* Reels */}
            <div className="bg-gray-900 rounded-lg p-4 text-center">
              <div className="flex justify-center mb-3">
                <Clapperboard className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="font-semibold text-white mb-1 text-sm">Reels</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Scripts curtos<br />para gravação
              </p>
            </div>

            {/* Feed */}
            <div className="bg-gray-900 rounded-lg p-4 text-center">
              <div className="flex justify-center mb-3">
                <Grid3X3 className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="font-semibold text-white mb-1 text-sm">Feed</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Post estático<br />ou animado
              </p>
            </div>

            {/* Carrossel */}
            <div className="bg-gray-900 rounded-lg p-4 text-center">
              <div className="flex justify-center mb-3">
                <Layers className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="font-semibold text-white mb-1 text-sm">Carrossel</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Conteúdo<br />sequencial
              </p>
            </div>
          </div>

          {/* Texto Descritivo */}
          <p className="text-gray-400 text-base leading-relaxed mb-6 font-normal text-right" style={{ fontFamily: 'Poppins, sans-serif' }}>
            A única ferramenta que você precisa para produzir<br />
            conteúdo de forma estratégica para as redes<br />
            sociais da sua advocacia
          </p>

          {/* Fechamento com Ênfase */}
          <p className="text-lg text-white text-center">
            Produza conteúdo com um <strong className="font-bold">único</strong> click.
          </p>
        </div>
      </div>
    </div>
  )
}