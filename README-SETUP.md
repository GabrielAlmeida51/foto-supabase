# App de Perfil com Supabase - Guia de Configuração

Este é um aplicativo React Native com Expo que implementa um sistema completo de autenticação e gerenciamento de perfil usando Supabase.

## 🚀 Funcionalidades Implementadas

- ✅ **Tela de Login** - Autenticação com email e senha
- ✅ **Tela de Cadastro** - Registro de novos usuários
- ✅ **Tela de Edição de Perfil** - Edição de nome, descrição e foto
- ✅ **Proteção de Rotas** - Acesso restrito para usuários logados
- ✅ **Upload de Fotos** - Integração com Supabase Storage
- ✅ **Design Premium** - Interface moderna em preto

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn
- Expo CLI
- Conta no Supabase

## 🛠️ Instalação

### 1. Clone o repositório e instale as dependências

```bash
npm install
```

### 2. Configure o Supabase

1. Acesse [supabase.com](https://supabase.com) e crie uma nova conta
2. Crie um novo projeto
3. No painel do Supabase, vá em **Settings > API**
4. Copie a **URL** e a **anon key**

### 3. Configure as credenciais

1. Abra o arquivo `lib/supabase.ts`
2. Substitua `YOUR_SUPABASE_URL` pela URL do seu projeto
3. Substitua `YOUR_SUPABASE_ANON_KEY` pela chave anônima

```typescript
const supabaseUrl = 'https://seu-projeto.supabase.co';
const supabaseAnonKey = 'sua-chave-anonima-aqui';
```

### 4. Configure o banco de dados

1. No painel do Supabase, vá em **SQL Editor**
2. Copie e execute o conteúdo do arquivo `supabase-setup.sql`
3. Isso criará:
   - Tabela `profiles`
   - Bucket `avatars` no Storage
   - Políticas de segurança (RLS)
   - Triggers para atualização automática

### 5. Execute o aplicativo

```bash
npm start
```

## 📱 Como usar

### Primeira execução
1. O app abrirá na tela de login
2. Clique em "Cadastre-se" para criar uma conta
3. Preencha email e senha
4. Confirme sua conta pelo email (se necessário)
5. Faça login com suas credenciais

### Gerenciamento de perfil
1. Na tela principal, você verá seu perfil
2. Clique em "Editar Perfil" para modificar:
   - Nome
   - Descrição
   - Foto de perfil
3. Para alterar a foto, toque no avatar e escolha:
   - Tirar foto
   - Escolher da galeria

## 🗂️ Estrutura do projeto

```
├── app/
│   ├── (tabs)/
│   │   └── index.tsx          # Tela principal do perfil
│   ├── login.tsx              # Tela de login
│   ├── register.tsx           # Tela de cadastro
│   ├── profile-edit.tsx       # Tela de edição de perfil
│   └── _layout.tsx            # Layout principal
├── components/
│   ├── ProtectedRoute.tsx     # Componente de proteção de rotas
│   └── AuthRedirect.tsx       # Redirecionamento de autenticação
├── contexts/
│   └── AuthContext.tsx        # Contexto de autenticação
├── lib/
│   └── supabase.ts            # Configuração do Supabase
├── services/
│   └── profileService.ts      # Serviços de perfil e upload
└── supabase-setup.sql         # Script de configuração do banco
```

## 🔒 Segurança

O app implementa as seguintes medidas de segurança:

- **Row Level Security (RLS)** - Usuários só acessam seus próprios dados
- **Autenticação obrigatória** - Rotas protegidas requerem login
- **Validação de entrada** - Campos obrigatórios e validação de senha
- **Upload seguro** - Fotos são armazenadas com permissões restritas

## 🎨 Design

O app utiliza um design premium com:
- **Tema escuro** - Fundo preto (#000000)
- **Tipografia moderna** - Fontes limpas e legíveis
- **Espaçamento consistente** - Layout bem estruturado
- **Interações suaves** - Animações e transições

## 🐛 Solução de problemas

### Erro de conexão com Supabase
- Verifique se as credenciais estão corretas
- Confirme se o projeto Supabase está ativo

### Erro de upload de foto
- Verifique se as permissões de câmera/galeria estão concedidas
- Confirme se o bucket `avatars` foi criado no Storage

### Erro de autenticação
- Verifique se o email foi confirmado
- Confirme se a senha tem pelo menos 6 caracteres

## 📞 Suporte

Se encontrar problemas:
1. Verifique se todas as dependências foram instaladas
2. Confirme se o banco de dados foi configurado corretamente
3. Verifique os logs do console para erros específicos

## 🚀 Próximos passos

Possíveis melhorias futuras:
- Autenticação social (Google, Facebook)
- Notificações push
- Modo offline
- Backup automático de dados
- Compartilhamento de perfil

---

**Desenvolvido com ❤️ usando React Native, Expo e Supabase**
