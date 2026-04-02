# 🎯 Guia de Customização do Portfólio

Este guia ajudará você a customizar e expandir seu portfólio com facilidade.

## 📋 Tabela de Conteúdo

1. [Informações Pessoais](#informações-pessoais)
2. [Cores e Tema](#cores-e-tema)
3. [Adicionar Experiências](#adicionar-experiências)
4. [Adicionar Habilidades](#adicionar-habilidades)
5. [Adicionar Educação](#adicionar-educação)
6. [Adicionar Projetos](#adicionar-projetos)
7. [Links e Contatos](#links-e-contatos)
8. [Dicas Extras](#dicas-extras)

---

## 👤 Informações Pessoais

### Atualizando Nome e Profissão

Em `index.html`, procure por:

```html
<h1 class="hero-title">Lincoln Oliveira</h1>
<p class="hero-subtitle">Desenvolvedor Backend Júnior III</p>
<p class="hero-description">Especialista em...</p>
```

Altere conforme necessário! As mesmas informações aparecem no `<title>` da página.

### Atualizando Contato

Procure pela seção "Contact Section" e atualize:

```html
<a href="mailto:Isoliveira.pro@gmail.com">Isoliveira.pro@gmail.com</a>
<a href="tel:+5521960154311">+55 (21) 96015-4311</a>
<p>Rio de Janeiro, RJ - Brasil</p>
```

---

## 🎨 Cores e Tema

### Alterando Cores Principais

Em `style.css`, no início do arquivo, encontre:

```css
:root {
    --primary-color: #4A90E2;      /* Azul primário */
    --secondary-color: #357ABD;    /* Azul secundário */
    --accent-color: #FF6B6B;       /* Vermelho destaque */
    --dark-bg: #0F1419;            /* Fundo escuro */
    --light-bg: #FFFFFF;           /* Fundo claro */
    --card-bg: #1A1F2E;            /* Fundo dos cards */
    --text-primary: #FFFFFF;       /* Texto principal */
    --text-secondary: #B0B8C1;     /* Texto secundário */
    --border-color: #2A3342;       /* Cor das bordas */
}
```

### Exemplos de Paletas de Cores

**Profissional Azul (Atual)**
```css
--primary-color: #4A90E2;
--secondary-color: #357ABD;
--accent-color: #FF6B6B;
```

**Tech Verde**
```css
--primary-color: #10B981;
--secondary-color: #059669;
--accent-color: #FBBF24;
```

**Tech Roxo**
```css
--primary-color: #A855F7;
--secondary-color: #9333EA;
--accent-color: #EC4899;
```

**Tech Laranja**
```css
--primary-color: #F97316;
--secondary-color: #EA580C;
--accent-color: #0EA5E9;
```

---

## 💼 Adicionar Experiências

### Estrutura de uma Experiência

No `index.html`, procure por `<!-- Experience Section -->` e copie este template:

```html
<div class="experience-item">
    <div class="experience-header">
        <h3>Título do Cargo</h3>
        <span class="experience-company">Nome da Empresa</span>
    </div>
    <p class="experience-period">Mês Ano – Mês Ano</p>
    <ul class="experience-list">
        <li><strong>Responsabilidade 1:</strong> Descrição detalhada.</li>
        <li><strong>Responsabilidade 2:</strong> Descrição detalhada.</li>
        <li><strong>Responsabilidade 3:</strong> Descrição detalhada.</li>
    </ul>
</div>
```

### Exemplo Prático

```html
<div class="experience-item">
    <div class="experience-header">
        <h3>Desenvolvedor Full Stack</h3>
        <span class="experience-company">Tech Startup XYZ</span>
    </div>
    <p class="experience-period">Janeiro 2025 – Atual</p>
    <ul class="experience-list">
        <li><strong>Frontend:</strong> Desenvolvimento de interfaces React com TypeScript.</li>
        <li><strong>Backend:</strong> APIs RESTful com Node.js e PostgreSQL.</li>
        <li><strong>DevOps:</strong> Deploy em AWS com Docker e CI/CD.</li>
    </ul>
</div>
```

---

## 🛠️ Adicionar Habilidades

### Estrutura de Habilidades

Em `<!-- Skills Section -->`, copie este template:

```html
<div class="skill-category">
    <h3>Categoria</h3>
    <div class="skill-tags">
        <span class="skill-tag">Habilidade 1</span>
        <span class="skill-tag">Habilidade 2</span>
        <span class="skill-tag">Habilidade 3</span>
    </div>
</div>
```

### Exemplo: Adicionar Categoria de Mobile

```html
<div class="skill-category">
    <h3>Mobile Development</h3>
    <div class="skill-tags">
        <span class="skill-tag">React Native</span>
        <span class="skill-tag">Flutter</span>
        <span class="skill-tag">iOS</span>
        <span class="skill-tag">Android</span>
    </div>
</div>
```

---

## 🎓 Adicionar Educação

### Estrutura de Educação

Em `<!-- Education Section -->`, copie:

```html
<div class="education-item">
    <div class="education-icon">🎓</div>
    <div class="education-content">
        <h3>Nomedo Curso/Formação</h3>
        <p class="education-institution">Instituição</p>
        <p class="education-period">Ano – Ano</p>
    </div>
</div>
```

### Exemplo: Certificação AWS

```html
<div class="education-item">
    <div class="education-icon">☁️</div>
    <div class="education-content">
        <h3>AWS Certified Solutions Architect</h3>
        <p class="education-institution">Amazon Web Services</p>
        <p class="education-period">2024</p>
    </div>
</div>
```

### Emojis Úteis
- 🎓 Diploma/Formação
- 📚 Cursos
- 🏆 Certificação
- ☁️ Cloud/AWS
- 🔬 Pesquisa
- 💻 Bootcamp
- 🖼️ Projeto

---

## 🚀 Adicionar Projetos

### Criar Nova Seção de Projetos (Opcional)

Após "Skills Section", adicione:

```html
<!-- Projects Section -->
<section id="projetos" class="projects">
    <div class="container">
        <h2 class="section-title">Projetos</h2>
        <div class="projects-grid">
            <!-- Projetos aqui -->
        </div>
    </div>
</section>
```

### Template de Projeto

```html
<div class="project-card">
    <div class="project-header">
        <h3>Nome do Projeto</h3>
        <div class="project-links">
            <a href="https://github.com/link" target="_blank">GitHub</a>
            <a href="https://live-demo.com" target="_blank">Demo</a>
        </div>
    </div>
    <p class="project-description">Descrição do projeto</p>
    <div class="project-tech">
        <span>Python</span>
        <span>FastAPI</span>
        <span>AWS</span>
    </div>
</div>
```

### CSS para Projetos (adicione em style.css)

```css
.projects {
    background: linear-gradient(135deg, rgba(255, 107, 107, 0.05) 0%, rgba(74, 144, 226, 0.05) 100%);
    border-top: 1px solid var(--border-color);
    border-bottom: 1px solid var(--border-color);
}

.projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.project-card {
    background: var(--card-bg);
    padding: 2rem;
    border-radius: 0.75rem;
    border: 1px solid var(--border-color);
    transition: all var(--transition);
}

.project-card:hover {
    border-color: var(--primary-color);
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(74, 144, 226, 0.1);
}

.project-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.project-header h3 {
    margin: 0;
}

.project-links {
    display: flex;
    gap: 1rem;
}

.project-links a {
    padding: 0.4rem 0.8rem;
    border-radius: 0.4rem;
    border: 1px solid var(--primary-color);
    font-size: 0.85rem;
    transition: all var(--transition);
}

.project-links a:hover {
    background: var(--primary-color);
    color: var(--light-bg);
}

.project-description {
    color: var(--text-secondary);
    margin-bottom: 1rem;
    line-height: 1.6;
}

.project-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.project-tech span {
    background: rgba(74, 144, 226, 0.1);
    color: var(--primary-color);
    padding: 0.3rem 0.8rem;
    border-radius: 20px;
    font-size: 0.8rem;
}
```

### Não esqueça de atualizar a navegação

Em `<nav class="navbar">`, adicione:

```html
<li><a href="#projetos">Projetos</a></li>
```

---

## 🔗 Links e Contatos

### Redes Sociais

Procure por `<!-- Hero Social -->` e adicione/remova conforme necessário:

```html
<a href="https://twitter.com/seuusuario" target="_blank" title="Twitter">
    <!-- SVG Twitter aqui -->
</a>
```

### Emails e Telefones

A seção de contato já está pronta. Apenas atualize os links:

```html
<a href="mailto:seu.email@gmail.com">seu.email@gmail.com</a>
<a href="tel:+551122223333">+55 11 2222-3333</a>
```

---

## 💡 Dicas Extras

### 1. Testing Responsividade

Abra o DevTools (F12) e teste em diferentes tamanhos:
- Mobile: 375px, 480px
- Tablet: 768px
- Desktop: 1200px+

### 2. Otimizando Performance

- [ ] Redimensione imagens (se adicionar)
- [ ] Use WebP para imagens
- [ ] Minifique CSS/JS para produção

### 3. SEO Melhorado

Em `<head>`, customize:

```html
<title>Lincoln Oliveira - Desenvolvedor Backend</title>
<meta name="description" content="Descrição do seu portfólio">
<meta name="keywords" content="palavras, chave, relevantes">
```

### 4. Adicionar Favicon

Crie um favicon ou use emoji converter, salve como `favicon.ico` e adicione:

```html
<link rel="icon" href="favicon.ico">
```

### 5. Analytics

Adicione Google Analytics em `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 6. Dark/Light Mode Toggle

Se quiser adicionar tema claro, crie um toggle button e use:

```javascript
const toggleTheme = () => {
    document.documentElement.style.colorScheme = 
        document.documentElement.style.colorScheme === 'dark' ? 'light' : 'dark';
};
```

---

## 🆘 Troubleshooting

### Elemento comportando estranho?
- [ ] Verifique espaçamento padding/margin
- [ ] Verifique z-index se sobreposição
- [ ] Use DevTools para inspecionar

### Animações travando?
- [ ] Reduza quantidade de animações
- [ ] Use `will-change` com moderação
- [ ] Teste em dispositivos reais

### Não vê mudanças após editar?
- [ ] Limpe cache (Ctrl+Shift+R)
- [ ] Feche abas abertas do site
- [ ] Reinicie o live server

---

## 📞 Precisa de Ajuda?

Consulte os arquivos:
- [README.md](README.md) - Instruções básicas
- [DEPLOY.md](DEPLOY.md) - Deploy em produção
- [CHANGELOG.md](CHANGELOG.md) - Histórico de mudanças

---

**Bom desenvolvimento!** 🚀
