import React from 'react'
import { Eye, Edit3, Calendar } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { ptBR } from 'date-fns/locale'

interface Content {
  id: string
  title: string
  format: string
  status: string
  created_at: string
}

interface ContentTableProps {
  contents: Content[]
  onPreview: (content: Content) => void
  onEdit: (content: Content) => void
}

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'published':
      return 'bg-green-100 text-green-800 border-green-200'
    case 'draft':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    case 'archived':
      return 'bg-gray-100 text-gray-800 border-gray-200'
    default:
      return 'bg-blue-100 text-blue-800 border-blue-200'
  }
}

const getFormatIcon = (format: string) => {
  switch (format.toLowerCase()) {
    case 'article':
      return '📄'
    case 'video':
      return '🎥'
    case 'podcast':
      return '🎧'
    case 'social':
      return '📱'
    default:
      return '📝'
  }
}

export const ContentTable: React.FC<ContentTableProps> = ({ 
  contents, 
  onPreview, 
  onEdit 
}) => {
  return (
    <div className="bg-black/50 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-white/10">
          <thead className="bg-white/5">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-medium text-white/60 uppercase tracking-wider">
                Conteúdo
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-white/60 uppercase tracking-wider">
                Formato
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-white/60 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-white/60 uppercase tracking-wider">
                Criado
              </th>
              <th className="px-6 py-4 text-right text-xs font-medium text-white/60 uppercase tracking-wider">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="bg-transparent divide-y divide-white/5">
            {contents.map((content) => (
              <tr key={content.id} className="hover:bg-white/5 transition-all">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{getFormatIcon(content.format)}</span>
                    <div>
                      <div className="text-sm font-medium text-white">
                        {content.title}
                      </div>
                      <div className="text-sm text-white/40">
                        ID: {content.id.slice(0, 8)}...
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white border border-white/20 backdrop-blur-sm">
                    {content.format}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(content.status)}`}>
                    {content.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-white/60">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {formatDistanceToNow(new Date(content.created_at), { 
                      addSuffix: true, 
                      locale: ptBR 
                    })}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex items-center justify-end space-x-2">
                    <button
                      onClick={() => onPreview(content)}
                      className="inline-flex items-center p-2 text-white/40 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                      title="Preview"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEdit(content)}
                      className="inline-flex items-center px-4 py-2 text-sm font-medium text-black bg-white hover:bg-white/90 rounded-xl transition-all shadow-lg hover:shadow-white/10 transform hover:scale-[1.02]"
                    >
                      <Edit3 className="w-4 h-4 mr-1" />
                      Continuar edição
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}