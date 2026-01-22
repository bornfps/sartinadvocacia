# 📸 Guia de Fotos do Escritório

## 📁 Estrutura de Pastas

```
assets/
├── logo.png                    # Logo principal do escritório
├── favicon.ico                 # Ícone do navegador (opcional)
├── images/                     # 📂 PASTA PARA SUAS FOTOS
│   ├── escritorio-fachada.jpg       # Fachada externa ⭐
│   ├── escritorio-recepcao.jpg      # Recepção/Hall de entrada ⭐
│   ├── escritorio-sala-reuniao.jpg  # Sala de reuniões ⭐
│   ├── escritorio-biblioteca.jpg    # Biblioteca jurídica ⭐
│   ├── escritorio-sala-trabalho.jpg # Sala de trabalho ⭐
│   ├── escritorio-area-comum.jpg    # Área comum ⭐
│   ├── escritorio-equipe.jpg        # Foto da equipe
│   ├── hero-background.jpg          # Imagem de fundo do Hero
│   └── advogado-[nome].jpg          # Fotos individuais (se tiver seção equipe)
```

---

## 🖼️ Onde as Fotos Aparecem no Site

### 1. **Hero Section (Fundo)**
- **Local:** Seção inicial (banner principal)
- **Arquivo sugerido:** `assets/images/hero-background.jpg`
- **Dimensões:** 1920x1080px (Full HD)
- **Descrição:** Imagem profissional (pode ser do escritório, sala de audiência, biblioteca jurídica, ou imagem conceitual de advocacia)

### 2. **Seção Sobre**
- **Local:** Logo após o Hero, ao lado do texto "Quem Somos"
- **Arquivo sugerido:** `assets/images/escritorio-equipe.jpg` ou `escritorio-recepcao.jpg`
- **Dimensões:** 800x600px (proporção 4:3)
- **Descrição:** Foto da equipe, do escritório ou do sócio principal

### 3. **Galeria do Escritório** ⭐ NOVA SEÇÃO
- **Local:** Entre "Sobre" e "Áreas de Atuação"
- **Arquivos necessários (6 fotos):**
  - `escritorio-fachada.jpg` - Fachada externa
  - `escritorio-recepcao.jpg` - Recepção/Hall
  - `escritorio-sala-reuniao.jpg` - Sala de reuniões
  - `escritorio-biblioteca.jpg` - Biblioteca jurídica
  - `escritorio-sala-trabalho.jpg` - Sala de trabalho
  - `escritorio-area-comum.jpg` - Área comum/Copa
- **Dimensões:** 800x600px cada (proporção 4:3)
- **Descrição:** Grid de 6 fotos mostrando os ambientes do escritório

### 4. **Galeria Adicional (Opcional)**
- Fotos extras das instalações
- Dimensões: 600x400px cada

---

## ✅ Recomendações Técnicas

### **Formato**
- **JPG:** Para fotos (menor tamanho, boa qualidade)
- **PNG:** Para logo e imagens com transparência
- **WebP:** Para melhor performance (opcional, mas recomendado)

### **Dimensões Recomendadas**

| Uso | Dimensões Ideais | Peso Máximo |
|-----|------------------|-------------|
| Hero Background | 1920x1080px | 300KB |
| Seção Sobre | 800x600px | 150KB |
| Logo | 400x120px | 50KB |
| Fotos Equipe | 400x400px | 80KB cada |
| Favicon | 32x32px ou 64x64px | 10KB |

### **Otimização**
- Comprima as imagens antes de subir
- Use ferramentas: [TinyPNG](https://tinypng.com/), [Squoosh](https://squoosh.app/)
- Mantenha qualidade entre 75-85%

---

## 🔧 Como Adicionar as Fotos

### **Passo 1: Preparar as Fotos**
1. Tire ou selecione fotos profissionais do escritório
2. Edite e ajuste iluminação/cores se necessário
3. Redimensione conforme tabela acima
4. Comprima os arquivos
5. Salve com nomes descritivos (sem espaços, use hífen)

### **Passo 2: Colocar na Pasta**
Copie os arquivos para a pasta `assets/images/`

Exemplo:
```
assets/images/escritorio-fachada.jpg
assets/images/escritorio-recepcao.jpg
assets/images/hero-background.jpg
```

### **Passo 3: Atualizar o HTML**

#### **A) Hero Background**
No arquivo `css/style.css`, linha ~365, altere:

```css
.hero {
    /* ... */
    background-image: 
        var(--gradient-overlay),
        url('../assets/images/hero-background.jpg'); /* 👈 ADICIONE SUA FOTO */
    /* ... */
}
```

#### **B) Seção Sobre**
No arquivo `index.html`, linha ~90, altere:

```html
<div class="about__image">
    <img src="assets/images/escritorio-equipe.jpg" alt="Equipe Sartin Advocacia" class="img-responsive">
</div>
```

---

## 🎨 Ideias de Fotos

### **Fotos Obrigatórias** ⭐
1. **Logo** (já deve ter)
2. **6 fotos da galeria do escritório:**
   - Fachada
   - Recepção
   - Sala de reuniões
   - Biblioteca
   - Sala de trabalho
   - Área comum
3. **Foto da equipe ou escritório** (seção Sobre)
4. **Background do Hero** (banner principal)

### **Fotos Opcionais** ✨
1. Fachada do escritório
2. Recepção/Hall
3. Sala de reuniões
4. Biblioteca jurídica (se tiver)
5. Fotos individuais dos advogados
6. Detalhes decorativos (estantes, diplomas, etc.)

### **Dicas de Fotografia**
- ✅ Boa iluminação natural
- ✅ Ambiente organizado e limpo
- ✅ Ângulos profissionais
- ✅ Cores neutras e elegantes
- ❌ Evite fotos desfocadas
- ❌ Evite excesso de pessoas no fundo
- ❌ Evite informações confidenciais visíveis

---

## 📝 Exemplos de Código

### **Adicionar Galeria de Fotos (Opcional)**

Se quiser adicionar uma galeria, insira antes da seção de Áreas de Atuação:

```html
<!-- GALERIA DO ESCRITÓRIO -->
<section class="section gallery">
    <div class="container">
        <div class="section__header section__header--center">
            <span class="section__label">Conheça Nosso Espaço</span>
            <h2 class="section__title">Estrutura do Escritório</h2>
        </div>
        
        <div class="gallery__grid">
            <div class="gallery__item">
                <img src="assets/images/escritorio-fachada.jpg" alt="Fachada do Escritório">
            </div>
            <div class="gallery__item">
                <img src="assets/images/escritorio-recepcao.jpg" alt="Recepção">
            </div>
            <div class="gallery__item">
                <img src="assets/images/escritorio-sala-reuniao.jpg" alt="Sala de Reuniões">
            </div>
        </div>
    </div>
</section>
```

E adicione o CSS:

```css
.gallery__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: var(--spacing-md);
}

.gallery__item {
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: var(--shadow-md);
    transition: transform var(--transition-normal);
}

.gallery__item:hover {
    transform: scale(1.05);
}

.gallery__item img {
    width: 100%;
    height: 300px;
    object-fit: cover;
    display: block;
}
```

---

## 🚀 Após Adicionar as Fotos

1. **Teste localmente:** Abra o `index.html` no navegador
2. **Verifique responsividade:** Teste em mobile
3. **Otimize o peso:** Use ferramentas de compressão
4. **Faça commit no Git:**
   ```bash
   git add assets/images/
   git commit -m "Adicionar fotos do escritório"
   git push
   ```
5. **Deploy no Netlify:** O site será atualizado automaticamente

---

## ⚠️ Atenção

- **Direitos de Imagem:** Use apenas fotos próprias ou com licença
- **LGPD:** Se houver pessoas, tenha autorização para uso da imagem
- **Consistência:** Mantenha o mesmo estilo visual em todas as fotos
- **Backup:** Guarde cópias das fotos originais em alta resolução

---

## 🆘 Precisa de Ajuda?

Se não tiver fotos profissionais agora, pode usar:
- **Bancos de imagens gratuitos:**
  - [Unsplash](https://unsplash.com/s/photos/law-office)
  - [Pexels](https://www.pexels.com/search/law%20office/)
  - [Pixabay](https://pixabay.com/pt/images/search/escrit%C3%B3rio%20advocacia/)

Pesquise por: "law office", "lawyer office", "legal office"

---

**✨ Dica Final:** Fotos profissionais fazem MUITA diferença na credibilidade do site. Se possível, contrate um fotógrafo profissional para registrar o escritório!
