# Configuração para SPA com Vue Router

Este projeto usa Vue Router com History Mode. Para funcionar corretamente em produção, o servidor precisa redirecionar todas as requisições para `index.html`.

## Configurações por Servidor

### Vercel / Netlify
✅ Já configurado! Os arquivos `vercel.json` e `public/_redirects` cuidam disso automaticamente.

### Apache (.htaccess)
✅ Já configurado! O arquivo `public/.htaccess` será copiado para dist/

### Nginx
Adicione no seu `nginx.conf`:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### Node.js (Express)
```javascript
const express = require('express')
const path = require('path')
const app = express()

app.use(express.static(path.join(__dirname, 'dist')))

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'))
})

app.listen(3000)
```

### Vite Preview (desenvolvimento)
```bash
pnpm preview
```

O servidor de preview do Vite já vem configurado para SPAs.

## Testando Localmente

```bash
# Build
pnpm build

# Preview com servidor correto
pnpm preview
```

## Troubleshooting

**Erro 404 ao recarregar a página?**
- Verifique se o servidor está redirecionando para index.html
- Verifique os arquivos de configuração acima
- Em desenvolvimento, use `pnpm dev` (não abre arquivos HTML diretamente)
