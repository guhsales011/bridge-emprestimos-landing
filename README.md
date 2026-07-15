# BRIDGE Empréstimos — Landing Page

Landing page institucional da **BRIDGE Empréstimos**, empresa de crédito rápido para trabalhadores, profissionais autônomos, motoristas de transporte escolar e colaboradores CLT em todo o Estado de São Paulo.

Site estático (HTML, CSS e JavaScript puro), sem dependências de build, pronto para deploy na Vercel.

## Estrutura do projeto

```
.
├── index.html          # Página única (semântica, SEO on-page, JSON-LD)
├── css/
│   └── styles.css       # Estilos globais, responsivos e animações
├── js/
│   └── script.js         # Interações: WhatsApp, menu mobile, accordion, scroll reveal
├── assets/
│   └── icon.svg          # Ícone/monograma da marca (favicon e manifest)
├── images/                # Reservado para fotos/imagens de conteúdo
├── favicon.ico            # Placeholder — substituir por ícone real (ver "Pendências")
├── manifest.json          # Web App Manifest (PWA)
├── robots.txt              # Diretivas para crawlers
├── sitemap.xml              # Mapa do site
└── vercel.json                # Configuração de headers/cache para deploy na Vercel
```

## Funcionalidades implementadas (`js/script.js`)

- `openWhatsApp(origin)` — abre o WhatsApp com mensagem contextual conforme o botão clicado (hero, menu, CTA final, botão flutuante).
- Menu responsivo mobile (hambúrguer, overlay, fechamento por clique fora/tecla Esc/link).
- Botão flutuante do WhatsApp com animação de pulso.
- FAQ em formato accordion (acessível via teclado, `aria-expanded`/`aria-controls`).
- Scroll suave entre seções, com ajuste de foco para leitores de tela.
- Animações de entrada ao rolar a página via `IntersectionObserver`.
- Efeito de hover e ripple ao clicar nos CTAs.
- Header sticky com estado "scrolled" (encolhe e ganha sombra).
- Otimizações de performance: eventos de scroll com `requestAnimationFrame`, `resize` com debounce, listeners `passive`, `IntersectionObserver` no lugar de scroll listeners para as animações.

## SEO técnico

- Meta tags completas (title, description, robots, canonical, theme-color).
- Open Graph e Twitter Cards.
- JSON-LD `FinancialService` (dados da empresa) e `FAQPage` (perguntas frequentes).
- `robots.txt` e `sitemap.xml`.
- HTML semântico: `<main>`, hierarquia única de `<h1>`, listas (`<ul>`/`<ol>`) para conteúdo em lista, tabela com `<caption>`/`<th scope>`.

## Rodando localmente

Como não há build step, basta servir os arquivos estáticos. Exemplos:

```bash
npx serve .
# ou
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080` (ou a porta exibida no terminal).

## Deploy na Vercel

O projeto já está pronto para deploy como site estático:

```bash
npm i -g vercel
vercel
```

O arquivo `vercel.json` configura `cleanUrls`, cache de longo prazo para `css/`, `js/` e `assets/`, e headers básicos de segurança (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

## Pendências antes de publicar

1. **Domínio real**: `index.html`, `robots.txt` e `sitemap.xml` usam o domínio placeholder `https://www.bridgeemprestimos.com.br/`. Atualize para o domínio definitivo assim que o deploy na Vercel estiver configurado.
2. **Imagem de Open Graph**: `og:image`/`twitter:image` apontam para `assets/og-image.jpg` (1200×630px), que ainda não existe. Adicione uma imagem real para que os previews em redes sociais e WhatsApp funcionem.
3. **Favicon/ícones binários**: `favicon.ico` está vazio (0 bytes). O site já usa `assets/icon.svg` como ícone principal (suportado pela maioria dos navegadores modernos), mas para compatibilidade total (iOS/Safari antigo, `apple-touch-icon`) gere um `favicon.ico` e um `apple-touch-icon.png` a partir do `assets/icon.svg` (ex.: via realfavicongenerator.net).
4. **Script do Font Awesome removido**: o `<script src="https://kit.fontawesome.com/xxxxxx.js">` original usava um kit ID de exemplo (quebrado). Os ícones de WhatsApp e telefone foram substituídos por SVG inline — não é necessário reintroduzir essa dependência externa.
5. **Conformidade regulatória**: a taxa exibida (“a partir de 1% ao dia”) equivale a um Custo Efetivo Total (CET) elevado. Recomenda-se revisão jurídica/compliance para incluir CNPJ, CET anualizado e demais avisos exigidos pela regulamentação de crédito no Brasil antes da publicação.
6. **Analytics**: nenhuma ferramenta de analytics/pixel foi adicionada. Se for usar Google Analytics/Meta Pixel, inclua-os respeitando LGPD (banner de cookies, se aplicável).
