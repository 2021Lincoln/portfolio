# 📚 Guia de Deploy do Portfólio

Este documento contém instruções para fazer deploy do seu portfólio em várias plataformas.

## 🚀 GitHub Pages (Recomendado - Grátis)

### Passo 1: Criar um repositório no GitHub

1. Acesse [github.com](https://github.com)
2. Clique em "New repository"
3. Nome do repositório: `portfolio-web` (ou seu nome preferido)
4. Descrição: "Meu portfólio profissional como Desenvolvedor Backend"
5. Deixe como Public
6. Clique em "Create repository"

### Passo 2: Fazer push do código para GitHub

```bash
# No seu terminal, dentro da pasta do projeto
git init
git add .
git commit -m "Initial commit: Portfólio profissional completo"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/portfolio-web.git
git push -u origin main
```

Substitua `SEU_USUARIO` pelo seu usuário do GitHub.

### Passo 3: Ativar GitHub Pages

1. Vá para as configurações do repositório (Settings)
2. Na barra lateral, clique em "Pages"
3. Em "Build and deployment":
   - Source: Selecione "Deploy from a branch"
   - Branch: Selecione "main" e "/root"
   - Clique em "Save"

### Passo 4: Acessar seu portfólio

Após 1-2 minutos, seu portfólio estará disponível em:
```
https://SEU_USUARIO.github.io/portfolio-web/
```

Para torná-lo visível na raiz (sem /portfolio-web):
- Mude o nome do repositório para `SEU_USUARIO.github.io`
- O portfólio estará disponível em `https://SEU_USUARIO.github.io`

---

## 🌐 Netlify (Alternativa Fácil)

### Passo 1: Conectar seu GitHub ao Netlify

1. Acesse [netlify.com](https://netlify.com)
2. Clique em "Sign up" (ou faça login se já tiver conta)
3. Escolha "GitHub" para registrar
4. Autorize o Netlify acessar seus repositórios

### Passo 2: Deploy do repositório

1. Clique em "New site from Git"
2. Selecione "GitHub"
3. Procure e selecione "portfolio-web"
4. Em build settings:
   - Build command: deixe vazio
   - Publish directory: `.` (raiz)
5. Clique em "Deploy site"

### Passo 3: Customizar domínio

Seu site terá um URL aleatório. Para customizar:
1. Vá para Site settings
2. Clique em "Change site name"
3. Escolha um nome único (ex: `lincoln-portfolio`)

Seu portfólio estará em: `https://lincoln-portfolio.netlify.app`

---

## ☁️ Vercel

### Passo 1: Conectar ao Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "Sign up"
3. Escolha "GitHub" para registrar
4. Autorize o Vercel

### Passo 2: Fazer import do projeto

1. Clique em "Add New..."
2. Selecione "Project"
3. Procure pelo repositório "portfolio-web"
4. Clique em "Import"
5. Deixe as configurações como padrão
6. Clique em "Deploy"

Seu portfólio estará pronto em segundos!

---

## 💾 Seu próprio servidor (Avançado)

Se quiser hospedar em seu próprio servidor:

### Com Node.js e Express:

```bash
npm install express
```

Crie um arquivo `server.js`:

```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
```

Inicie com: `node server.js`

---

## 📌 Dicas de Deploy

### ✅ Antes de fazer deploy:

- [ ] Verifique se todos os links funcionam
- [ ] Teste responsividade em mobile
- [ ] Verifique cores e tipografia
- [ ] Teste em diferentes navegadores
- [ ] Verifique performance (F12 → Lighthouse)

### 🔍 Testes de Performance

Use ferramentas online:
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

### 📊 Monitoramento

Após deploy, considere adicionar:
- [Google Analytics](https://analytics.google.com)
- [Hotjar](https://www.hotjar.com/) - Heatmaps
- [Sentry](https://sentry.io/) - Error tracking

---

## 🔄 Atualizações após Deploy

Para atualizar seu portfólio após estar live:

```bash
# Faça as mudanças localmente
# Edite o arquivo que quiser

# Depois:
git add .
git commit -m "Descrição das mudanças"
git push origin main
```

As alterações serão automaticamente deployadas em minutos!

---

## 📱 Domínio Customizado

Se quiser um domínio próprio (ex: lincoln.dev):

### GoDaddy, Namecheap, etc:

1. Compre seu domínio
2. No painel de DNS do provedor, aponte para:
   - **GitHub Pages**: Ver em Settings → Pages → Custom domain
   - **Netlify**: Copy DNS records de Site settings → Domain management
   - **Vercel**: Copy nameservers de Vercel

A propagação pode levar até 48 horas!

---

## ❓ Troubleshooting

### Portfólio não aparece após push?

- [ ] Aguarde 2-3 minutos (GitHub Pages demora)
- [ ] Habilitou GitHub Pages nas settings?
- [ ] Branch está como "main"?
- [ ] O arquivo está realmente no repositório?

### Links não funcionam?

- [ ] Verifique paths relativos
- [ ] Teste com abrir arquivo localmente
- [ ] Verifique extensões (caso sensível em Linux)

### Design quebrado?

- [ ] CSS está sendo carregado?
- [ ] Verifique console (F12) para erros
- [ ] CSS paths estão corretos?

---

## 🎉 Próximos Passos

Após o deploy:

1. ✅ Teste tudo novamente
2. 📧 Compartilhe seu portfólio
3. 🔗 Atualize links em:
   - LinkedIn
   - GitHub Bio
   - Currículo
   - Assinatura de email

4. 📊 Acompanhe visitantes com analytics

---

**Sucesso com seu portfólio!** 🚀

Para dúvidas, consulte a documentação oficial das plataformas ou abra uma issue no GitHub.
