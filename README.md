# Simulador de Pacotes — Wendel Mota & Luiz Fernando

---

## Como publicar no Vercel (primeira vez)

### 1. Criar conta no GitHub
- Acesse github.com e crie uma conta gratuita

### 2. Criar repositório no GitHub
- Clique em "New repository"
- Nome: `simulador-pacotes`
- Deixe como "Public"
- Clique em "Create repository"

### 3. Fazer upload dos arquivos
- Na página do repositório, clique em "uploading an existing file"
- Arraste TODOS os arquivos e pastas da pasta `simulador-pacotes`
- Clique em "Commit changes"

### 4. Conectar ao Vercel
- Acesse vercel.com
- Crie conta gratuita entrando com o GitHub
- Clique em "Add New Project"
- Selecione o repositório `simulador-pacotes`
- Em "Framework Preset" selecione "Vite"
- Clique em "Deploy"
- Aguarde — seu link estará pronto em segundos!

---

## Como atualizar após alterações

1. Receba o arquivo `App.jsx` atualizado do Claude
2. No GitHub, acesse o repositório
3. Entre na pasta `src` e clique no arquivo `App.jsx`
4. Clique no ícone de lápis (editar) ou faça upload do novo arquivo
5. Clique em "Commit changes"
6. O Vercel publica automaticamente ✅

---

## Estrutura do projeto

```
simulador-pacotes/
├── src/
│   ├── App.jsx     ← arquivo principal (único que será alterado)
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```
