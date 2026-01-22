# 🏛️ Sartin Advocacia - Site Institucional

Site profissional desenvolvido para o escritório de advocacia **Sartin Advocacia**, utilizando HTML, CSS e JavaScript puro, com integração nativa ao **Netlify Forms** para formulário de contato funcional.

---

## 📋 Sobre o Projeto

Site institucional completo com design sofisticado, minimalista e responsivo, desenvolvido especificamente para transmitir profissionalismo e confiança. Inclui todas as seções essenciais para um escritório de advocacia moderno.

### ✨ Características

- ✅ Design profissional e minimalista
- ✅ 100% responsivo (desktop, tablet e mobile)
- ✅ Formulário de contato funcional com Netlify Forms
- ✅ Paleta de cores baseada na identidade visual
- ✅ Animações suaves e discretas
- ✅ SEO-friendly e acessível
- ✅ Sem dependências externas (sem frameworks)
- ✅ Pronto para produção

---

## 🎨 Paleta de Cores

A paleta foi desenvolvida para transmitir seriedade, confiança e profissionalismo:

- **Primária (fundo):** `#07252d` - Azul escuro profundo
- **Destaque:** `#46616a` - Azul acinzentado
- **Texto claro:** `#cbdadf` - Cinza azulado claro
- **Apoio:** `#ffffff` - Branco

---

## 📁 Estrutura de Arquivos

```
sartinadvocacia/
│
├── index.html          # Página principal (landing page)
├── css/
│   └── style.css       # Estilos completos do site
├── js/
│   └── main.js         # Scripts de interatividade
├── assets/
│   └── logo.png        # Logo do escritório (adicionar arquivo)
└── README.md           # Este arquivo
```

---

## 🚀 Como Usar / Deploy no Netlify

### 1️⃣ Preparação Local

Antes de fazer o deploy, substitua os **placeholders** no código:

#### **a) Logo**
- Adicione o arquivo `logo.png` na pasta `assets/`
- Dimensões recomendadas: 200x60px (formato PNG transparente)

#### **b) WhatsApp**
Substitua `[SEUNUMERO]` pelo número no formato internacional:
```
https://wa.me/5511999999999
```
**Onde encontrar:** Busque por `[SEUNUMERO]` no arquivo `index.html`

#### **c) Redes Sociais**
- **Instagram:** Substitua `[SEUHANDLE]` por `sartinadvocacia` (sem @)
- **Facebook:** Substitua `[SEUPERFIL]` pelo nome da página

#### **d) Google Maps**
1. Acesse [Google Maps](https://www.google.com/maps)
2. Pesquise o endereço do escritório
3. Clique em **"Compartilhar"** → **"Incorporar mapa"**
4. Copie o código do iframe
5. Substitua no `index.html` na seção `contact__map`

#### **e) Conteúdo**
Substitua todos os textos entre **[COLCHETES]** pelo conteúdo real:
- Títulos, descrições, depoimentos
- Endereço completo
- Telefones e e-mail
- Áreas de atuação
- Informações da equipe

---

### 2️⃣ Subir para o GitHub

1. **Crie um repositório no GitHub:**
   - Acesse [github.com](https://github.com)
   - Clique em "New repository"
   - Nome: `sartinadvocacia` (ou outro de sua escolha)
   - Marque como **Público**
   - Não inicialize com README (já existe um)

2. **Suba o código:**
   ```bash
   cd sartinadvocacia
   git init
   git add .
   git commit -m "Initial commit - Sartin Advocacia"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/sartinadvocacia.git
   git push -u origin main
   ```

---

### 3️⃣ Deploy no Netlify

#### **Opção A: Deploy via GitHub (Recomendado)**

1. Acesse [netlify.com](https://www.netlify.com/) e faça login
2. Clique em **"Add new site"** → **"Import an existing project"**
3. Escolha **GitHub** e autorize o acesso
4. Selecione o repositório `sartinadvocacia`
5. Configurações de build (deixe vazio):
   - **Build command:** (vazio)
   - **Publish directory:** (vazio ou `.`)
6. Clique em **"Deploy site"**

#### **Opção B: Deploy via Drag & Drop**

1. Acesse [netlify.com/drop](https://app.netlify.com/drop)
2. Arraste a pasta `sartinadvocacia` para a área indicada
3. Aguarde o upload e deploy

---

### 4️⃣ Configurar Netlify Forms

O formulário já está configurado no código. Após o primeiro deploy:

1. No painel do Netlify, acesse **"Forms"** no menu lateral
2. Você verá o formulário **"contato"** listado
3. Configure notificações:
   - Clique no formulário
   - Em **"Form notifications"**, clique **"Add notification"**
   - Escolha **"Email notification"**
   - Adicione o e-mail que receberá os contatos
4. Opcional: Configure webhooks ou integração com Zapier/Slack

**⚠️ Importante:** O formulário só aparecerá no painel do Netlify após o primeiro envio de teste ou deploy.

---

### 5️⃣ Testar o Formulário

1. Acesse o site publicado
2. Vá até a seção **"Contato"**
3. Preencha e envie o formulário de teste
4. Verifique se a mensagem de sucesso aparece
5. Cheque o painel do Netlify (Forms) para ver a submissão
6. Verifique o e-mail configurado

---

## 🔧 Personalização Avançada

### Alterar Cores

Edite as variáveis CSS no arquivo `css/style.css`:

```css
:root {
    --color-primary: #07252d;    /* Cor principal */
    --color-accent: #46616a;     /* Cor de destaque */
    --color-light: #cbdadf;      /* Cor clara */
    /* ... */
}
```

### Adicionar Novas Áreas de Atuação

No `index.html`, copie e cole um bloco `<article class="area-card">` dentro de `.areas__grid`:

```html
<article class="area-card">
    <div class="area-card__icon">
        <!-- Ícone SVG aqui -->
    </div>
    <h3 class="area-card__title">Nova Área</h3>
    <p class="area-card__description">Descrição da área</p>
</article>
```

### Ícones SVG

Para adicionar novos ícones, use [Heroicons](https://heroicons.com/) ou [Feather Icons](https://feathericons.com/).

---

## 📱 Responsividade

O site é totalmente responsivo e otimizado para:

- **Desktop:** 1920px+
- **Laptop:** 1024px - 1919px
- **Tablet:** 768px - 1023px
- **Mobile:** 320px - 767px

---

## ♿ Acessibilidade

- ✅ Tags semânticas HTML5
- ✅ Labels em todos os inputs
- ✅ Atributos `aria-label` em elementos importantes
- ✅ Foco visível em elementos interativos
- ✅ Contraste de cores adequado (WCAG AA)
- ✅ Suporte a leitores de tela

---

## 🔍 SEO

Para melhorar o SEO:

1. **Meta Tags:** Edite as meta tags no `<head>` do `index.html`
2. **Título:** Personalize o `<title>`
3. **Descrição:** Ajuste a meta `description`
4. **Keywords:** Adicione palavras-chave relevantes
5. **Sitemap:** Gere um sitemap.xml (opcional)
6. **Analytics:** Adicione Google Analytics ou similar

---

## 📊 Monitoramento de Formulários

No painel do Netlify, você pode:

- ✅ Ver todas as submissões do formulário
- ✅ Exportar dados para CSV
- ✅ Configurar notificações por e-mail
- ✅ Integrar com Zapier, Slack, etc.
- ✅ Configurar spam protection (Akismet, Honeypot)

**Caminho:** Dashboard → Site → Forms → contato

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos e animações
- **JavaScript (ES6+)** - Interatividade
- **Netlify Forms** - Formulário de contato
- **Google Fonts** - Tipografia (Merriweather e Inter)

---

## 📝 Checklist de Configuração

Antes de publicar, verifique:

- [ ] Logo adicionado em `assets/logo.png`
- [ ] Número do WhatsApp configurado (substituir `[SEUNUMERO]`)
- [ ] Handles de redes sociais configurados
- [ ] Google Maps iframe configurado
- [ ] Todos os placeholders `[...]` substituídos por conteúdo real
- [ ] E-mail de contato atualizado
- [ ] Endereço completo atualizado
- [ ] Telefones atualizados
- [ ] OAB/UF e número no rodapé
- [ ] Meta tags SEO personalizadas
- [ ] Testado em dispositivos mobile
- [ ] Formulário testado e funcionando
- [ ] Notificações de e-mail configuradas no Netlify

---

## 🐛 Solução de Problemas

### Formulário não está enviando

1. Verifique se o atributo `data-netlify="true"` está presente
2. Certifique-se de que o `<input type="hidden" name="form-name" value="contato">` existe
3. Faça um novo deploy após alterações no formulário
4. Verifique o console do navegador para erros

### Logo não aparece

1. Verifique se o arquivo `logo.png` está em `assets/`
2. Confirme o caminho: `assets/logo.png`
3. Teste localmente antes do deploy

### Menu mobile não funciona

1. Verifique se o arquivo `js/main.js` está carregando
2. Abra o console do navegador (F12) e procure por erros
3. Certifique-se de que os IDs `nav-toggle` e `nav` estão corretos

---

## 📞 Suporte

Para dúvidas sobre:

- **HTML/CSS/JS:** Consulte a documentação no código (comentários detalhados)
- **Netlify Forms:** [Documentação oficial](https://docs.netlify.com/forms/setup/)
- **Deploy Netlify:** [Guia completo](https://docs.netlify.com/get-started/)

---

## 📄 Licença

Este projeto foi desenvolvido exclusivamente para **Sartin Advocacia**. Todos os direitos reservados.

---

## 🎯 Próximos Passos

Após configuração inicial:

1. **Adicionar conteúdo real** (textos, imagens, depoimentos)
2. **Configurar domínio personalizado** no Netlify
3. **Ativar SSL/HTTPS** (automático no Netlify)
4. **Configurar Google Analytics** para monitoramento
5. **Adicionar Google Search Console** para SEO
6. **Criar páginas adicionais** (blog, casos de sucesso, etc.)

---

## 📸 Preview

Para visualizar localmente:

```bash
# Opção 1: Abrir diretamente
# Clique duas vezes no arquivo index.html

# Opção 2: Usar servidor local (recomendado)
# Instale: npm install -g live-server
live-server
```

---

## 👨‍💻 Desenvolvedor

Site desenvolvido com foco em performance, acessibilidade e conversão.

**Stack:** HTML5, CSS3, JavaScript ES6+, Netlify

---

## 🔗 Links Úteis

- [Netlify Documentation](https://docs.netlify.com/)
- [Netlify Forms Setup](https://docs.netlify.com/forms/setup/)
- [Google Fonts](https://fonts.google.com/)
- [Heroicons (ícones SVG)](https://heroicons.com/)
- [Can I Use (compatibilidade CSS)](https://caniuse.com/)

---

**🚀 Site pronto para produção! Boa sorte com o Sartin Advocacia!**

---

_Última atualização: Janeiro 2026_
