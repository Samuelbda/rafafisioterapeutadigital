# Rafaela Evangelista — Site Estático

Site 100% HTML, CSS e JavaScript puro. Sem build, sem dependências.

## Arquivos
- `index.html` — página
- `style.css` — estilos
- `script.js` — interações (máscara + WhatsApp)
- `rafaela.jpg` — foto

## Publicar no Cloudflare Pages

### Opção 1 — Upload direto (mais rápido)
1. Acesse https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Upload assets**
2. Dê um nome ao projeto (ex.: `rafaela-fisio`)
3. Arraste **os 4 arquivos** desta pasta (ou o ZIP)
4. Clique em **Deploy site**

### Opção 2 — Via GitHub
1. Suba esta pasta para um repositório no GitHub
2. Cloudflare Pages → **Connect to Git** → selecione o repo
3. Build settings:
   - **Framework preset:** None
   - **Build command:** (deixe vazio)
   - **Build output directory:** `/`
4. Deploy

### Domínio
Após publicar, em **Custom domains** você pode conectar um domínio próprio.
