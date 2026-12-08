# Beleza que Vale — blog estático (Hugo)

Blog migrado do Blogger para Hugo + Cloudflare Pages. Nada aqui publica sozinho: o deploy é manual, com revisão antes.

## Rodar local

```bash
# 1. Hugo (binário já baixado em ~/hugo/hugo, v0.152.2)
export PATH="$HOME/hugo:$PATH"

# 2. Servidor local com recarregamento (abre em http://localhost:1313)
cd ~/workspace/blog-beleza-que-vale/hugo
hugo server -D

# 3. Build de produção (gera a pasta public/)
hugo --minify
```

## Deploy (Cloudflare Pages) — fazer só com revisão

1. Criar conta grátis na Cloudflare (se ainda não tiver).
2. Subir este diretório `hugo/` para um repositório Git (GitHub) — ou usar deploy direto por upload.
3. Na Cloudflare Pages: **Create application → Pages → Connect to Git**.
   - Framework preset: **Hugo**
   - Build command: `hugo --minify`
   - Build output directory: `public`
   - Variável de ambiente: `HUGO_VERSION = 0.152.2`
4. O endereço inicial será `*.pages.dev`. **Atualizar `baseURL` em `hugo.toml`** para o endereço real antes do deploy final (hoje está `https://belezaquevale.pages.dev/` como placeholder).
5. Domínio próprio depois: apontar o domínio na Cloudflare (DNS) e trocar o `baseURL`.
6. **Manter o Blogger no ar** até o novo endereço estar indexado; o Blogger não faz redirecionamento 301 de verdade, então a transição de SEO precisa de acompanhamento (Search Console nos dois endereços).

## Publicar um post novo

1. Copiar `content/posts/serum-vitamina-c-principia-vc-10.md` como modelo.
2. Preencher o front matter (título, data, descrição, imagem, categorias, tags, `product:` com nome, avaliação, vendas, vendedor e link de afiliado).
3. Escrever o corpo em Markdown (ver `padrao-beleza-que-vale.md` na pasta do blog).
4. Imagens do post vão em `static/images/` e são referenciadas como `/images/nome.jpg`.
5. Rodar `hugo server` e conferir. Depois, build + deploy.

## Estrutura

- `hugo.toml` — configuração (baseURL, taxonomias, sitemap, RSS, JSON de busca).
- `content/posts/` — posts em Markdown (URL preservada do Blogger via `url:` no front matter).
- `content/busca.md` — página de busca.
- `layouts/` — templates próprios (sem tema externo): base, home, post, listas, parciais, hooks de link/imagem, `index.json` (busca).
- `assets/css/main.css` — CSS Paleta A (claro + escuro), gerado a partir de `tema-beleza-que-vale.css` + `tema-beleza-que-vale-dark.css` + `assets/css/site.css` (chrome do site). Para mudar o CSS do artigo, edite os arquivos-fonte na pasta do blog e regenere com:
  `cat ../../../tema-beleza-que-vale.css ../../../tema-beleza-que-vale-dark.css site.css > main.css` (dentro de `assets/css/`).
- `assets/js/main.js` — progresso de leitura, barra de oferta, voltar ao topo, copiar link.
- `assets/js/search.js` — busca local.
- `static/images/` — logos e fotos do post (locais, sem hotlink).
- `static/robots.txt` — robots + sitemap.

## Regras que o site segue (não quebrar)

- Sem preço no post nem nos Pins — o preço só aparece na Shopee, depois do clique.
- Links de afiliado sempre com `rel="sponsored noopener"` e `target="_blank"` (o hook de link faz isso sozinho para `s.shopee.com.br`).
- Aviso de afiliado (#publi) antes do primeiro link do post.
- JSON-LD Product/Review sem `reviewRating`, sem `AggregateRating` e sem preço.
- Menu em HTML estático — nunca injetar menu via JS (foi o que quebrou o blog no Blogger).
- Selo "✓ Vale a pena" estático no HTML — nunca depender de JS para aparecer.
- Sem nome pessoal no blog — a marca é só "Beleza que Vale".
