# 🚀 Quick Start - Seu Portfólio em 5 Minutos

Bem-vindo! Este guia rápido vai colocar seu portfólio online em poucos passos.

## ⚡ Opção 1: Rodar Localmente (Imediato)

### Windows
```powershell
cd "c:\Users\Lincoln\Documents\portfolio-web"
python -m http.server 8000
```

Depois acesse: **http://localhost:8000**

### Mac/Linux
```bash
cd ~/Documents/portfolio-web
python3 -m http.server 8000
```

Depois acesse: **http://localhost:8000**

---

## 🌐 Opção 2: GitHub Pages (Recomendado - Grátis & Profissional)

### Passo 1: Iniciar Git
```bash
cd "seu-caminho\portfolio-web"
git init
git add .
git commit -m "Initial commit"
git branch -M main
```

### Passo 2: Criar Repositório
1. Vá para [github.com/new](https://github.com/new)
2. Nome: `portfolio-web`
3. Clique "Create repository"

### Passo 3: Push para GitHub
```bash
git remote add origin https://github.com/SEUUSUARIO/portfolio-web.git
git push -u origin main
```

### Passo 4: Ativar GitHub Pages
1. Vá em **Settings** do repositório
2. Clique em **Pages** (barra lateral)
3. Em "Source": Selecione `main` branch
4. Clique "Save"

### Passo 5: Acessar seu Portfólio
Após 1-2 minutos, está em: `https://SEUUSUARIO.github.io/portfolio-web/`

---

## 📝 Personalizando Seus Dados

### 1. Editar Nome e Info
Abra `index.html` e procure por:
```html
<h1 class="hero-title">Lincoln Oliveira</h1>
<p class="hero-subtitle">Desenvolvedor Backend Júnior III</p>
```

### 2. Editar Contatos
Procure por:
```html
<a href="mailto:Isoliveira.pro@gmail.com">Isoliveira.pro@gmail.com</a>
<a href="tel:+5521960154311">+55 (21) 96015-4311</a>
```

### 3. Mudar Cores
Em `style.css`, no início:
```css
:root {
    --primary-color: #4A90E2;      /* Azul - mude aqui */
    --accent-color: #FF6B6B;       /* Vermelho - mude aqui */
}
```

**Paleta Alternativa (Verde):**
```css
--primary-color: #10B981;
--accent-color: #FBBF24;
```

### 4. Adicionar Experiência
Em `index.html`, procure `<!-- Experience Section -->` e copie um `experience-item`:

```html
<div class="experience-item">
    <div class="experience-header">
        <h3>Seu Cargo</h3>
        <span class="experience-company">Sua Empresa</span>
    </div>
    <p class="experience-period">Mês Ano – Mês Ano</p>
    <ul class="experience-list">
        <li><strong>Realização 1:</strong> Descrição aqui.</li>
    </ul>
</div>
```

### 5. Adicionar Habilidades
Procure `<!-- Skills Section -->`:
```html
<div class="skill-category">
    <h3>Minha Categoria</h3>
    <div class="skill-tags">
        <span class="skill-tag">Habilidade 1</span>
        <span class="skill-tag">Habilidade 2</span>
    </div>
</div>
```

---

## 🎨 Cores Prontas para Copiar e Colar

**Azul Profissional (Atual)**
```css
--primary-color: #4A90E2;
--secondary-color: #357ABD;
--accent-color: #FF6B6B;
```

**Verde Tech**
```css
--primary-color: #10B981;
--secondary-color: #059669;
--accent-color: #FBBF24;
```

**Roxo Moderno**
```css
--primary-color: #A855F7;
--secondary-color: #9333EA;
--accent-color: #EC4899;
```

**Laranja Energético**
```css
--primary-color: #F97316;
--secondary-color: #EA580C;
--accent-color: #0EA5E9;
```

---

## 📱 Testando no Celular

### Se estiver rodando localmente:
1. Pegue seu IP: `ipconfig` (Windows) ou `ifconfig` (Mac)
2. No celular, acesse: `http://SEU_IP:8000`

### Se estiver no GitHub Pages:
Compartilhe o link `https://seuusuario.github.io/portfolio-web/`

---

## 🔄 Atualizando Depois

Depois que está online, para fazer mudanças:

```bash
# Edite os arquivos (index.html, style.css, etc)

# Depois envie:
git add .
git commit -m "Descrição das mudanças"
git push
```

As mudanças aparecem em 1-2 minutos!

---

## ✅ Checklist de Lançamento

- [ ] Informações pessoais corretas
- [ ] Email e telefone atualizados
- [ ] Links LinkedIn e GitHub funcionam
- [ ] Testou no celular
- [ ] Cores combinam com sua marca
- [ ] Nenhum erro no console (F12)
- [ ] Compartilhou no LinkedIn
- [ ] Atualizou assinatura de email

---

## 🆘 Problemas Comuns

| Problema | Solução |
|----------|---------|
| "Não conseguo rodar localmente" | Instale Python: python.org |
| "Port 8000 já está em uso" | Use `python -m http.server 3000` |
| "GitHub Pages não funciona" | Aguarde 2-3 min, limpe cache (Ctrl+Shift+R) |
| "Código não aparece nas mudanças" | Fez `git push`? Limpou cache? |
| "Foto não carrega" | Verifique caminho do arquivo |

---

## 📚 Documentação Completa

Para mais detalhes, leia:
- **[README.md](README.md)** - Informações gerais
- **[DEPLOY.md](DEPLOY.md)** - Deploy detalhado
- **[CUSTOMIZE.md](CUSTOMIZE.md)** - Guia completo de customização

---

## 🎉 Próximo: Compartilhar!

Quando estiver pronto:

1. **LinkedIn**: Cole o link no seu perfil
2. **Email**: Envie para contatos
3. **GitHub**: Colque link na bio
4. **Currículo**: Adicione o URL

---

**Dúvidas?** Consulte os guias ou tente o Google com seu erro! 🚀

**Sucesso com seu portfólio!** ❤️
