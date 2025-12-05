# TEKZ - Plataforma de Criação de Conteúdo para Advogados

Uma plataforma completa para advogados criarem conteúdo estratégico para redes sociais usando IA, automação e tecnologia.

## 🚀 Funcionalidades

- **Reels**: Scripts curtos para gravação
- **Feed**: Posts estáticos ou animados
- **Carrossel**: Conteúdo sequencial
- **IA Integrada**: Geração automática de copy
- **Editor Visual**: Integração com Placid Editor
- **Autenticação**: Sistema completo com Supabase
- **CRUD Completo**: Criar, ler, atualizar e deletar conteúdos

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Autenticação**: Supabase Auth
- **Banco de Dados**: Supabase (PostgreSQL)
- **Ícones**: Lucide React
- **Animações**: Framer Motion
- **Formulários**: React Hook Form + Zod
- **Notificações**: React Hot Toast

## 📋 Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Conta no Supabase (gratuita)

## 🔧 Instalação e Configuração

### 1. Clone o projeto
```bash
git clone <seu-repositorio>
cd tekz-project
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure o Supabase

1. Acesse [supabase.com](https://supabase.com) e crie uma conta
2. Crie um novo projeto
3. Vá em Settings > API
4. Copie a URL e a chave anônima

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anonima
```

### 5. Execute as migrações do banco

No painel do Supabase, vá em SQL Editor e execute:

```sql
-- Criar tabela contents
CREATE TABLE IF NOT EXISTS contents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT '',
  format text NOT NULL DEFAULT 'article',
  status text NOT NULL DEFAULT 'draft',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Habilitar Row Level Security
ALTER TABLE contents ENABLE ROW LEVEL SECURITY;

-- Políticas de segurança
CREATE POLICY "Users can read own contents"
  ON contents FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create contents"
  ON contents FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own contents"
  ON contents FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own contents"
  ON contents FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- Índices para performance
CREATE INDEX IF NOT EXISTS contents_user_id_idx ON contents(user_id);
CREATE INDEX IF NOT EXISTS contents_created_at_idx ON contents(created_at DESC);
```

### 6. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

## 📁 Estrutura do Projeto

```
src/
├── components/           # Componentes reutilizáveis
│   ├── ui/              # Componentes de interface
│   ├── wizard/          # Componentes do wizard
│   └── dashboard/       # Componentes do dashboard
├── contexts/            # Contextos React
├── hooks/               # Hooks customizados
├── lib/                 # Configurações e utilitários
├── pages/               # Páginas da aplicação
│   ├── auth/           # Páginas de autenticação
│   └── wizard/         # Páginas do wizard
└── assets/             # Imagens e recursos estáticos
```

## 🔐 Autenticação

O sistema usa Supabase Auth com:
- Login/Registro por email e senha
- Sessões persistentes
- Proteção de rotas
- Row Level Security (RLS)

## 📊 CRUD Operations

### Create (Criar)
- Wizard de conteúdo (`/wizard`)
- Formulários de criação
- Salvamento no Supabase

### Read (Ler)
- Dashboard principal (`/app`)
- Listagem de conteúdos
- Filtros e busca

### Update (Atualizar)
- Botão "Continuar edição"
- Editor Placid integrado
- Atualização em tempo real

### Delete (Deletar)
- Botão "Deletar Copy"
- Confirmação de exclusão
- Remoção do banco

## 🎨 Temas e Styling

- **Dark Mode**: Interface escura por padrão
- **Tailwind CSS**: Utility-first CSS framework
- **Componentes responsivos**: Mobile-first design
- **Animações suaves**: Framer Motion

## 🔗 Integrações Externas

### Webhooks
- `https://webhook.francoia.shop/webhook/reels-copy`
- `https://webhook.francoia.shop/webhook/figma-feed-copy`
- `https://webhook.francoia.shop/webhook/gera-preview-atualizado`

### Placid Editor
- Editor visual integrado
- Templates personalizáveis
- Exportação de imagens

## 🚀 Deploy

### Vercel (Recomendado)
```bash
npm run build
# Deploy para Vercel
```

### Netlify
```bash
npm run build
# Upload da pasta dist/
```

## 📝 Scripts Disponíveis

```bash
npm run dev          # Servidor de desenvolvimento
npm run build        # Build para produção
npm run preview      # Preview do build
npm run lint         # Linting do código
```

## 🐛 Troubleshooting

### Erro de CORS
- Verifique as configurações do Supabase
- Adicione o domínio nas configurações de Auth

### Erro de Autenticação
- Verifique as variáveis de ambiente
- Confirme se o RLS está configurado

### Erro de Webhook
- Verifique se os endpoints estão ativos
- Confirme o formato dos dados enviados

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique a documentação do Supabase
2. Consulte os logs do console
3. Verifique as configurações de ambiente

## 📄 Licença

Este projeto é para fins educacionais e de apresentação.

---

**Desenvolvido para apresentação acadêmica - Sistema CRUD completo com React + Supabase**