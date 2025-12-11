# Guia de Deploy no Netlify - Potion Permit Site

Este guia contém as instruções completas para fazer o deploy do site Potion Permit no Netlify.

## ✅ Correções Aplicadas (Atualização)

**Problema resolvido**: `ERR_PNPM_OUTDATED_LOCKFILE`

O projeto agora inclui:
- ✅ `pnpm-lock.yaml` **sincronizado** com `package.json`
- ✅ Build testado e funcionando localmente
- ✅ Configuração de patch incompatível removida
- ✅ Todas as dependências instaladas corretamente

**O projeto está pronto para deploy sem erros!**

---

## Preparações Realizadas

O projeto foi preparado com as seguintes otimizações para o Netlify:

### 1. Configurações Ajustadas

- **vite.config.ts**: Removido plugin específico do Manus (`vite-plugin-manus-runtime`)
- **package.json**: Removida dependência `vite-plugin-manus-runtime` e configuração de patch incompatível
- **pnpm-lock.yaml**: Regenerado e sincronizado com `package.json`
- **Build output**: Configurado para gerar arquivos em `dist/`
- **Node.js version**: Especificada versão 22.13.0

### 2. Arquivo netlify.toml

O arquivo `netlify.toml` foi configurado com:

- Comando de build: `pnpm install && pnpm build`
- Diretório de publicação: `dist`
- Redirecionamento SPA (Single Page Application)
- Headers de segurança
- Cache otimizado para assets estáticos

### 3. Arquivos de Configuração

- `.nvmrc` e `.node-version`: Especificam a versão do Node.js
- `.gitignore`: Atualizado com configurações do Netlify
- `pnpm-lock.yaml`: Lockfile atualizado e testado

## Métodos de Deploy

### Opção 1: Deploy via Interface Web do Netlify (Recomendado)

#### Passo 1: Preparar o Repositório Git

1. Crie um repositório no GitHub, GitLab ou Bitbucket
2. Faça upload dos arquivos do projeto para o repositório

```bash
git init
git add .
git commit -m "Initial commit - Potion Permit site ready for Netlify"
git branch -M main
git remote add origin <URL_DO_SEU_REPOSITORIO>
git push -u origin main
```

#### Passo 2: Conectar ao Netlify

1. Acesse [https://app.netlify.com](https://app.netlify.com)
2. Faça login ou crie uma conta
3. Clique em **"Add new site"** → **"Import an existing project"**
4. Escolha seu provedor Git (GitHub, GitLab, Bitbucket)
5. Autorize o Netlify a acessar seus repositórios
6. Selecione o repositório do projeto

#### Passo 3: Configurar o Build

O Netlify deve detectar automaticamente as configurações do `netlify.toml`, mas verifique:

- **Build command**: `pnpm install && pnpm build`
- **Publish directory**: `dist`
- **Node version**: 22.13.0

#### Passo 4: Deploy

1. Clique em **"Deploy site"**
2. Aguarde o build completar (geralmente 2-5 minutos)
3. Seu site estará disponível em uma URL temporária do Netlify

### Opção 2: Deploy via Netlify CLI

#### Passo 1: Instalar Netlify CLI

```bash
npm install -g netlify-cli
```

#### Passo 2: Login no Netlify

```bash
netlify login
```

#### Passo 3: Inicializar o Projeto

Na pasta do projeto, execute:

```bash
netlify init
```

Siga as instruções:
- Escolha "Create & configure a new site"
- Selecione seu time/conta
- Defina um nome para o site (opcional)

#### Passo 4: Deploy Manual

```bash
# Build do projeto
pnpm install
pnpm build

# Deploy
netlify deploy --prod
```

### Opção 3: Deploy via Drag & Drop

1. Faça o build local do projeto:

```bash
pnpm install
pnpm build
```

2. Acesse [https://app.netlify.com/drop](https://app.netlify.com/drop)
3. Arraste a pasta `dist/` para a área indicada
4. Aguarde o upload completar

**Nota**: Este método não permite deploys automáticos em atualizações futuras.

## Configurações Pós-Deploy

### Domínio Personalizado

1. No painel do Netlify, vá em **"Domain settings"**
2. Clique em **"Add custom domain"**
3. Siga as instruções para configurar DNS

### Variáveis de Ambiente

Se o projeto precisar de variáveis de ambiente:

1. Vá em **"Site settings"** → **"Environment variables"**
2. Adicione as variáveis necessárias
3. Faça um novo deploy

### HTTPS

O Netlify fornece HTTPS automaticamente via Let's Encrypt. Aguarde alguns minutos após o primeiro deploy.

## Estrutura do Projeto

```
potion-permit-site/
├── client/               # Código fonte do frontend
│   ├── src/             # Componentes React
│   ├── public/          # Assets estáticos
│   └── index.html       # HTML principal
├── server/              # Código do servidor (não usado no Netlify)
├── shared/              # Código compartilhado
├── dist/                # Build output (gerado)
├── netlify.toml         # Configuração do Netlify
├── vite.config.ts       # Configuração do Vite
├── package.json         # Dependências (atualizado)
└── pnpm-lock.yaml       # Lock file do pnpm (sincronizado)
```

## Tecnologias Utilizadas

- **React 19** - Framework frontend
- **Vite 7** - Build tool
- **TypeScript** - Linguagem
- **Tailwind CSS 4** - Estilização
- **Radix UI** - Componentes acessíveis
- **Wouter** - Roteamento
- **pnpm** - Gerenciador de pacotes

## Solução de Problemas

### Build Falha com ERR_PNPM_OUTDATED_LOCKFILE

**Status**: ✅ **RESOLVIDO**

Este erro foi corrigido. O `pnpm-lock.yaml` agora está sincronizado com o `package.json`.

Se você ainda encontrar este erro:

1. Verifique se ambos os arquivos estão no repositório:
   - `package.json`
   - `pnpm-lock.yaml`

2. Certifique-se de que `pnpm-lock.yaml` não está no `.gitignore`

3. Faça commit de ambos os arquivos:
   ```bash
   git add package.json pnpm-lock.yaml
   git commit -m "Sync lockfile with package.json"
   git push
   ```

### Build Falha - Dependências Faltando

**Erro**: `Module not found` ou dependências faltando

**Solução**: Verifique se todas as dependências estão no `package.json` e execute:

```bash
pnpm install
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Erro de Versão do Node.js

**Erro**: Versão incompatível do Node.js

**Solução**: Verifique se `.nvmrc` e `.node-version` contêm `22.13.0` ou superior

### Rotas 404

**Erro**: Páginas retornam 404 ao acessar diretamente

**Solução**: Verifique se o `netlify.toml` contém a configuração de redirect:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Build Muito Lento

**Solução**: 
- Verifique se `node_modules` não está sendo enviado ao repositório
- Limpe o cache do Netlify: **"Site settings"** → **"Build & deploy"** → **"Clear cache and retry deploy"**

## Comandos Úteis

```bash
# Desenvolvimento local
pnpm dev

# Build de produção
pnpm build

# Preview do build
pnpm preview

# Verificação de tipos
pnpm check

# Formatação de código
pnpm format
```

## Verificação Pré-Deploy

Antes de fazer o deploy, certifique-se de que:

- ✅ `package.json` e `pnpm-lock.yaml` estão sincronizados
- ✅ Build local funciona sem erros (`pnpm build`)
- ✅ Ambos os arquivos estão commitados no Git
- ✅ `.gitignore` não bloqueia `pnpm-lock.yaml`
- ✅ `netlify.toml` está presente no repositório

## Recursos Adicionais

- [Documentação do Netlify](https://docs.netlify.com/)
- [Documentação do Vite](https://vitejs.dev/)
- [Documentação do React](https://react.dev/)
- [Documentação do pnpm](https://pnpm.io/)
- [Suporte do Netlify](https://www.netlify.com/support/)

## Próximos Passos

Após o deploy bem-sucedido:

1. ✅ Configure um domínio personalizado
2. ✅ Configure analytics (Netlify Analytics ou Google Analytics)
3. ✅ Configure notificações de deploy
4. ✅ Configure deploy previews para pull requests
5. ✅ Configure branch deploys para staging

---

**Projeto**: Potion Permit Site  
**Tecnologia**: React + Vite + TypeScript  
**Hospedagem**: Netlify  
**Versão do Node.js**: 22.13.0  
**Status**: ✅ Pronto para deploy (lockfile sincronizado)
