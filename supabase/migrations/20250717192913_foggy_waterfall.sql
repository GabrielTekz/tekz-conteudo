/*
  # Criar tabela contents

  1. Nova Tabela
    - `contents`
      - `id` (uuid, chave primária)
      - `title` (text, título do conteúdo)
      - `format` (text, formato: article, video, podcast, etc.)
      - `status` (text, status: draft, published, archived)
      - `created_at` (timestamp, data de criação)
      - `updated_at` (timestamp, data de atualização)
      - `user_id` (uuid, referência ao usuário)

  2. Segurança
    - Habilitar RLS na tabela `contents`
    - Política para usuários autenticados lerem apenas seus próprios conteúdos
    - Política para usuários autenticados criarem conteúdos
    - Política para usuários autenticados atualizarem seus próprios conteúdos
    - Política para usuários autenticados deletarem seus próprios conteúdos

  3. Índices
    - Índice em `user_id` para otimizar consultas
    - Índice em `created_at` para ordenação
*/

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

-- Política para SELECT: usuários podem ler apenas seus próprios conteúdos
CREATE POLICY "Users can read own contents"
  ON contents
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Política para INSERT: usuários podem criar conteúdos
CREATE POLICY "Users can create contents"
  ON contents
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Política para UPDATE: usuários podem atualizar apenas seus próprios conteúdos
CREATE POLICY "Users can update own contents"
  ON contents
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Política para DELETE: usuários podem deletar apenas seus próprios conteúdos
CREATE POLICY "Users can delete own contents"
  ON contents
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Criar índices para otimização
CREATE INDEX IF NOT EXISTS contents_user_id_idx ON contents(user_id);
CREATE INDEX IF NOT EXISTS contents_created_at_idx ON contents(created_at DESC);
CREATE INDEX IF NOT EXISTS contents_status_idx ON contents(status);

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger para atualizar updated_at automaticamente
CREATE TRIGGER update_contents_updated_at
  BEFORE UPDATE ON contents
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();