# Studio MiMimos — Catálogo

Catálogo online do Studio MiMimos (atelier de lembrancinhas e presentes personalizados — Fortaleza/CE).

- Instagram: [@studiomimimos](https://instagram.com/studiomimimos)
- WhatsApp: (85) 99732-7204

## Como rodar localmente

É HTML/CSS/JS puro. Basta abrir `Catálogo.html` no navegador, ou servir a pasta com um servidor estático:

```
npx serve .
```

## Deploy no Vercel

1. Faça login em [vercel.com](https://vercel.com) com GitHub, GitLab ou e-mail.
2. Clique em **Add New → Project**.
3. Arraste esta pasta inteira (ou conecte o repositório se estiver no Git).
4. Na tela de configuração:
   - **Framework Preset:** Other
   - **Build Command:** (deixe vazio)
   - **Output Directory:** (deixe vazio — a raiz já serve direto)
5. Clique em **Deploy**.

Pronto — em ~30s o site estará no ar em `studio-mimimos.vercel.app` (ou o nome que você escolher).

## Estrutura

```
index.html          → página principal
components.jsx      → componentes React
data.js             → lista de categorias e produtos
styles.css          → estilos
assets/logo.jpg     → logo
vercel.json         → config de deploy
```

## Como trocar fotos dos produtos

1. Coloque as imagens em `assets/produtos/`
2. Em `data.js`, adicione o campo `image`:

```js
{ id: 1, cat: "...", name: "...", price: 4.50, image: "assets/produtos/sabonete.jpg" }
```

3. Em `components.jsx`, no componente `ProductImage`, troque o placeholder por:

```jsx
{product.image
  ? <img src={product.image} alt={product.name} className="product-photo" />
  : <div className="product-image-bg" />}
```
