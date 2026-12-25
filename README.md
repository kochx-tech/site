# KochX Technologies — site

Site institucional da KochX Technologies. Vite, React e TypeScript, seguindo o brandbook v1.0 (2026).

## Rodar

```bash
npm install
npm run dev        # desenvolvimento
npm run build      # typecheck + build em dist/
npm run preview    # serve o build
```

## Estrutura

```
src/
  content.ts            textos em PT e EN (edite aqui para mudar o conteúdo)
  i18n.tsx              idioma: pelo endereço: português na raiz, inglês em /en/
  lib/symbol.ts         símbolo montado pelas medidas do brandbook (M=14, R=41, r=R/√3)
  components/           Symbol, GridBackground (malha de módulos), Reveal, Header, Footer
  sections/             Hero, Brand, Positioning, Services, Process, Name, Contact
  allzy/                página /allzy: textos em allzy/content.ts, estilos em allzy/allzy.css
  kovy/                 página /kovy: textos em kovy/content.ts, estilos em kovy/kovy.css, mapa em kovy/map.ts
  styles.css            tokens do brandbook: cores, Archivo e JetBrains Mono, escala tipográfica
allzy/ e kovy/          entradas das rotas /allzy e /kovy (título e imagem de compartilhamento próprios)
public/                 favicon (versão sólida) e og.png
```

## SEO

- `npm run build` gera o HTML completo de cada página, em português (`/`, `/allzy/`, `/kovy/`) e inglês (`/en/...`), a partir de `src/prerender.tsx`.
- Títulos e descrições: `meta` em cada `content.ts`. Dados estruturados (empresa e produtos): `src/prerender.tsx`.
- `sitemap.xml` e `robots.txt` saem do mesmo passo.

## Marca

- Cores: Preto KochX `#0B0B0A`, Grafite `#55554F`, Cinza médio `#8A8A84`, Cinza claro `#D6D6D1`, Névoa `#ECECE7`, Branco osso `#F4F4F2`, Branco `#FFFFFF`. Sem cor de acento.
- Tipografia: Archivo (títulos e texto) e JetBrains Mono (rótulos, dados e código).
- Malha de módulos com no máximo 12% de contraste; um único módulo em destaque.
- O símbolo é gerado por código a partir das medidas do brandbook. Se houver o arquivo vetorial original, prefira trocá-lo em `src/lib/symbol.ts` e `public/favicon.svg`.

## Animações

Entrada por rolagem (Reveal e Rule), símbolo que se monta módulo a módulo, malha reativa ao ponteiro, `>` e `<` formando o `X`, e barra de progresso de rolagem. Respeita `prefers-reduced-motion`.

## Deploy

O workflow `.github/workflows/deploy.yml` publica no GitHub Pages a cada push no `main`.
Ative em **Settings > Pages > Source: GitHub Actions**. Para usar `kochx.com.br`, adicione o domínio em Settings > Pages e crie um arquivo `public/CNAME` com o domínio.
O `og:image` em `index.html` aponta para `https://kochx.com.br/og.png`: ajuste se o domínio for outro.
