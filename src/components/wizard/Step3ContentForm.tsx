import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Upload, X, ExternalLink } from 'lucide-react'
import toast from 'react-hot-toast'
import { useContentWizard } from '../../contexts/ContentWizardContext'
import { useAuth } from '../../hooks/useAuth'
import { LoadingSpinner } from '../ui/LoadingSpinner'

const formSchema = z.object({
  referenceUrl: z.string().url('URL inválida').optional().or(z.literal('')),
  tone: z.string().min(1, 'Selecione um tom de voz'),
  notes: z.string().optional()
})

type FormData = z.infer<typeof formSchema>

const toneOptions = [
  { value: 'amigavel', label: 'Amigável' },
  { value: 'formal', label: 'Formal' },
  { value: 'autoridade', label: 'Autoridade Jurídica' },
  { value: 'storytelling', label: 'Storytelling' }
]

export const Step3ContentForm: React.FC = () => {
  const { user } = useAuth()
  const { state } = useContentWizard()
  const [uploadedImage, setUploadedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      referenceUrl: '',
      tone: '',
      notes: ''
    }
  })

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.match(/^image\/(png|jpg|jpeg)$/)) {
      toast.error('Apenas arquivos PNG e JPG são aceitos')
      return
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Arquivo deve ter no máximo 5MB')
      return
    }

    setUploadedImage(file)
    
    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const removeImage = () => {
    setUploadedImage(null)
    setImagePreview(null)
  }

  const onSubmit = async (data: FormData) => {
    if (!user) {
      toast.error('Usuário não autenticado')
      return
    }

    setIsGenerating(true)

    try {
      // Create FormData for image upload if needed
      let imageTempUrl = null
      if (uploadedImage) {
        // In a real app, you'd upload to a temporary storage first
        // For now, we'll create a temporary URL
        imageTempUrl = URL.createObjectURL(uploadedImage)
      }

      const payload = {
        userId: user.id,
        format: state.format,
        contentType: state.contentType,
        templateId: state.templateId,
        referenceUrl: data.referenceUrl || null,
        imageTempUrl,
        tone: data.tone,
        notes: data.notes || null
      }

      console.log('🚀 Sending copy generation request:', payload)

      const response = await fetch('https://n8n.meuapp.com/webhook/generateCopy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const result = await response.json()
      console.log('✅ Copy generation result:', result)
      
      toast.success('Copy gerada com sucesso!')
      
      // TODO: Handle the generated copy result
      // You might want to store it in context or navigate to next step
      
    } catch (error) {
      console.error('❌ Error generating copy:', error)
      toast.error('Erro ao gerar copy. Tente novamente.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">
          Defina o conteúdo
        </h2>
        <p className="text-gray-400">
          Forneça informações para gerar sua copy personalizada
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Reference URL */}
        <div>
          <label htmlFor="referenceUrl" className="block text-sm font-medium text-gray-300 mb-2">
            URL de Referência (opcional)
          </label>
          <div className="relative">
            <input
              id="referenceUrl"
              type="url"
              {...register('referenceUrl')}
              className={`w-full px-4 py-4 pr-10 bg-white/5 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/30 transition-all text-white placeholder-white/40 backdrop-blur-sm ${
                errors.referenceUrl ? 'border-red-500 ring-red-500/20' : 'border-white/10 hover:border-white/20'
              }`}
              placeholder="https://exemplo.com"
              disabled={isGenerating}
            />
            <ExternalLink className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
          </div>
          {errors.referenceUrl && (
            <p className="mt-2 text-sm text-red-400">{errors.referenceUrl.message}</p>
          )}
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-3">
            Upload de Imagem (opcional)
          </label>
          
          {!imagePreview ? (
            <div className="relative">
              <input
                type="file"
                accept="image/png,image/jpg,image/jpeg"
                onChange={handleImageUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                disabled={isGenerating}
              />
              <div className="border-2 border-dashed border-white/20 rounded-2xl p-8 text-center hover:border-white/30 transition-all bg-white/5 backdrop-blur-sm">
                <Upload className="w-8 h-8 text-white/40 mx-auto mb-3" />
                <p className="text-white/80 font-medium mb-1">
                  Clique para fazer upload
                </p>
                <p className="text-white/50 text-sm">
                  PNG ou JPG até 5MB
                </p>
              </div>
            </div>
          ) : (
            <div className="relative">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-48 object-cover rounded-2xl border border-white/20"
              />
              <button
                type="button"
                onClick={removeImage}
                className="absolute top-3 right-3 p-2 bg-black/80 backdrop-blur-sm hover:bg-black/90 text-white/60 hover:text-white rounded-full transition-all border border-white/10"
                disabled={isGenerating}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Tone of Voice */}
        <div>
          <label htmlFor="tone" className="block text-sm font-medium text-white/80 mb-3">
            Tom de Voz *
          </label>
          <select
            id="tone"
            {...register('tone')}
            className={`w-full px-4 py-4 bg-white/5 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/30 transition-all text-white backdrop-blur-sm ${
              errors.tone ? 'border-red-500 ring-red-500/20' : 'border-white/10 hover:border-white/20'
            }`}
            disabled={isGenerating}
          >
            <option value="" className="bg-black">Selecione um tom de voz</option>
            {toneOptions.map((option) => (
              <option key={option.value} value={option.value} className="bg-black">
                {option.label}
              </option>
            ))}
          </select>
          {errors.tone && (
            <p className="mt-2 text-sm text-red-400">{errors.tone.message}</p>
          )}
        </div>

        {/* Notes */}
        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-white/80 mb-3">
            Observações / CTA Específico (opcional)
          </label>
          <textarea
            id="notes"
            {...register('notes')}
            rows={4}
            className="w-full px-4 py-4 bg-white/5 border border-white/10 hover:border-white/20 focus:border-white/30 focus:ring-2 focus:ring-white/20 focus:outline-none rounded-2xl transition-all text-white placeholder-white/40 resize-none backdrop-blur-sm"
            placeholder="Descreva observações específicas, call-to-action desejado, ou qualquer detalhe importante..."
            disabled={isGenerating}
          />
        </div>

        {/* Generate Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={isGenerating || !watch('tone')}
           className="w-full flex items-center justify-center px-6 py-4 bg-white text-black hover:bg-white/90 font-medium rounded-2xl transition-all shadow-2xl hover:shadow-white/10 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02]"
          >
            {isGenerating ? (
              <>
               <LoadingSpinner size="sm" className="mr-3 border-black/30 border-t-black" />
                Gerando copy com IA...
              </>
            ) : (
              'Gerar Copy'
            )}
          </button>
        </div>
      </form>
    </div>
  )
}