# Site — Maria Teresa Costa Veit

Next.js 16 (App Router) + TypeScript. Sem Tailwind e sem bibliotecas de UI: CSS puro em `src/app/globals.css`.

## Rodar localmente

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção
```

## Onde mexer

| O quê | Arquivo |
|---|---|
| Toda a copy (transcrita do .md aprovado) | `src/content/site.ts` |
| Imagens (placeholders → fotos) | `src/content/images.ts` |
| Cores, tipografia, espaçamentos | `src/app/globals.css` (bloco `:root`) |
| Fontes (Manrope + Bodoni Moda, auto-hospedadas) | `src/app/fonts.ts` |

### Trocar placeholders por fotos

**Padrão das imagens:** WebP, nome em minúsculas-com-hífen, até ~1200 px de largura (faixa panorâmica até ~2000 px), qualidade ~80. Fotos com fundo transparente também em WebP (mantém a transparência). Os originais em alta ficam fora do repositório, em `maria-teresa/imagens-originais`.

1. Coloque o arquivo em `public/images/` (ex.: `hero-desktop.jpg`).
2. Em `src/content/images.ts`, preencha `src: "/images/nome-da-foto.webp"` e o `alt`.
3. Use `position` para ajustar o ponto focal (ex.: `"60% 30%"`).

Hero: no desktop (≥ 960 px) o fundo é vinho e o retrato recortado `public/images/hero-retrato.webp` (`heroPortrait`, WebP transparente) fica à direita, colado na base. Para trocar a foto, substitua o arquivo mantendo a proporção ou ajuste `width`/`height` em `src/components/Hero.tsx`. Abaixo de 960 px o hero usa a imagem de fundo `heroMobile` (retrato).

### Destaques em serifa

Nos títulos, o trecho entre `*asteriscos*` em `site.ts` aparece em Bodoni Moda itálico. Os asteriscos não aparecem no site.

## Páginas

`/` (home 100vh + todas as seções) · `/areas-de-atuacao` · `/sobre-mim` · `/como-funciona` · `/duvidas-frequentes` · `/contato`

Também: botão flutuante de WhatsApp. Todos os links de WhatsApp abrem com a mensagem padrão da copy.

### Animações de entrada

Elementos com `data-reveal` aparecem ao entrar na tela (`src/components/RevealObserver.tsx` + bloco "animações de entrada" em `globals.css`). Imagens usam `data-reveal="image"` (cortina de baixo para cima). O atraso de cada item vem de `--d` (90 ms por passo). Quem ativa "reduzir movimento" no sistema vê tudo sem animação.

Na seção "Como funciona", as etapas são uma timeline (`src/components/StepsTimeline.tsx`): a linha dourada se preenche com a rolagem (horizontal no desktop, vertical abaixo de 960 px) e cada etapa acende quando a linha chega ao seu marcador.

## SEO

| O quê | Onde |
|---|---|
| Títulos e descrições de cada página | `src/content/seo.ts` |
| Imagem de compartilhamento (1200 × 630) | `public/og-image.jpg` (e `socialImage` em `seo.ts`) |
| Dados estruturados (Attorney, Person, WebSite, FAQPage, breadcrumbs) | `src/content/schema.ts` |
| Favicon e ícones | `src/app/favicon.ico`, `icon.png`, `apple-icon.png`, `public/icon-*.png` |
| Sitemap, robots e manifest | `src/app/sitemap.ts`, `robots.ts`, `manifest.ts` |

- Cada página tem title, description, canonical, Open Graph e Twitter Card próprios.
- Deploys de preview da Vercel ficam fora do Google (`robots.txt` com `Disallow: /`); só produção é indexada.
- Página 404 em português, com `noindex`.

## Deploy na Vercel

Importe o repositório; se o projeto estiver numa subpasta, defina **Root Directory** = `site`.

Variáveis de ambiente:

| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Obrigatória ao ter domínio próprio.** Domínio final (ex.: `https://www.dominio.com.br`) — usado em canonical, sitemap, Open Graph e dados estruturados. Sem ela, usa o domínio de produção da Vercel. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Código de verificação do Google Search Console (opcional, se verificar pela meta tag). |


## Pendências da copy (checklist do .md)

- [ ] Validar endereço, WhatsApp, e-mail e perfis sociais (`contact` em `site.ts`)
- [ ] URL da página do Facebook (`contact.facebook.url`)
- [ ] Link da Política de Privacidade (`contact.privacyPolicyUrl`) — usado no rodapé
- [ ] Confirmar atendimento presencial, online ou híbrido
- [ ] Confirmar planejamento sucessório como serviço complementar
"# maria-teresa" 
"# maria-teresa" 
