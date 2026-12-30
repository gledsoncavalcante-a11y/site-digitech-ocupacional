# 05 — Changelog do Site Institucional (`digitechocupacional.com`)

## v3.1 — Refinamento de Design Desktop/Mobile, Logos Retina & Área Técnica (2026-12-30)
- **Cabeçalho e Menu Unificados (`styles.css` + 13 páginas HTML):** Removida a quebra de linha nos links do menu desktop (`white-space: nowrap`, contêiner `1240px`, rótulos concisos e ações compactas `Portal SOC` + `Orçamento`), com transição limpa para o menu gaveta em `<= 1120px`.
- **Faixa Superior Mobile (`top-strip`):** Alinhamento em **1 única linha** no smartphone (`Manaus/AM • Todo o Brasil` + `SAC: (92) 98479-7469`), eliminando quebras verticais desproporcionais.
- **Logotipos em Alta Definição (Retina 1000×275):** Regenerados `logo-digitech-horiz.png` e `logo-digitech-branca.png` a partir da matriz oficial em alta resolução, garantindo nitidez no cabeçalho claro e no rodapé escuro em telas 4K e Retina (iPhone).
- **Área Técnica — Plataforma Digitech SST (`area-cliente.html`, `index.html`, menu mobile e rodapé):** Incorporada seção e acesso direto dedicado para os profissionais da Digitech Ocupacional e gestores autorizados (`https://app.digitechocupacional.com/`), mantendo a separação clara com o Portal do Cliente (`https://sistema.soc.com.br/WebSoc`).
- **Filtros Mobile em `servicos.html`:** Barra de filtros dos 6 pilares convertida em trilho horizontal deslizável no smartphone, reduzindo a altura de rolagem inicial e centralizando automaticamente o pilar selecionado.

---

## v3.0 — SEO Orgânico Avançado & Performance Mobile (2026-12-28)
- **5 Páginas Dedicadas de SEO por Palavra-Chave de Alta Intenção:**
  - `aso-exames-ocupacionais-manaus.html` (ASO admissional, periódico, demissional e exames complementares em Manaus);
  - `pgr-pcmso-ltcat-manaus.html` (PGR, PCMSO, LTCAT, Insalubridade, Periculosidade, PCA, PPR, AEP/AET);
  - `esocial-sst-pericias.html` (Eventos S-2210, S-2220, S-2221, S-2230, S-2240 e Perícias);
  - `riscos-psicossociais-nr01.html` (Adequação à Nova NR-01 integrada ao PGR);
  - `treinamentos-nr-manaus.html` (Treinamentos NR presenciais, híbridos e In Company em Manaus).
- **Performance Mobile (Core Web Vitals):** Substituição dos 5 `<iframe>` pesados do Instagram na Home por capas leves locais em `.webp` (`pub-01.webp` a `pub-05.webp`), eliminando megabytes de scripts de terceiros no carregamento inicial.
- **Limpeza do Repositório:** Remoção do arquivo de teste `03_previa_interativa_carrossel.html` da raiz de produção.
- **SEO Técnico e Dados Estruturados:** Reforço do `<h1>` da Home com localização (`em Manaus`), adição de `geo`, `hasMap`, `priceRange`, `hasOfferCatalog`, `WebSite`, `Service`, `FAQPage` e `BreadcrumbList` em JSON-LD, expansão do `guia-sst.html` (6 guias + 8 FAQs), atualização do rodapé com malha de links internos e `sitemap.xml` atualizado com 13 URLs.


---

## v2.0 — 28/12/2026 (Documentação Base + Compatibilidade Mobile/Tablet + Correções Críticas)

### Correções Críticas
- **`main.js`:** Corrigido `SyntaxError` na linha 137 (`linhas.join("\n")`), que impedia a execução do menu mobile/tablet, do carrossel do Instagram, dos filtros de serviços e do formulário de orçamento.
- **Restauração da Home e Domínio:** Restaurados `index.html` institucional original e `CNAME` (`digitechocupacional.com`), revertendo a sobrescrita acidental por arquivos do ERP (`app.digitechocupacional.com`).
- **SEO / Open Graph:** Corrigidos caminhos de `og:image` e `Schema.org` (`/assets/og-digitech.png` → `/og-digitech.png` e `/assets/logo-digitech-horiz.png` → `/logo-digitech-horiz.png`) em todas as páginas para compatibilidade com a estrutura plana da raiz do GitHub Pages.

### Compatibilidade Mobile e Tablet
- **Breakpoints dedicados (`styles.css`):** Cobertura refinada para Desktop compacto / iPad Pro (`1081px–1180px`), Tablet paisagem/retrato (`<= 1080px`), Tablet retrato estreito / iPad Mini (`<= 860px`), Smartphones (`<= 768px` e `<= 640px`) e Smartphones compactos (`320px–480px`).
- **Navegação Mobile/Tablet (`main.js` + `styles.css`):** Menu hambúrguer com alternância de ícone (menu/fechar), rolagem interna (`100dvh`), fechamento automático ao clicar em links, clicar fora, pressionar `Esc` ou expandir para desktop.
- **Usabilidade Touch e iOS/Android:** Adicionados `viewport-fit=cover`, `env(safe-area-inset-*)`, `-webkit-text-size-adjust: 100%`, `touch-action: manipulation`, alvos de toque mínimos de `44×44px`, proteção contra estouro horizontal em botões/e-mails e folga inferior no rodapé para o botão flutuante do WhatsApp.
- **Carrossel de Publicações:** Leitura dinâmica de `gap`, recálculo automático em `orientationchange` e proteção de gesto *swipe* touch contra conflito com rolagem vertical.

### Documentação Base do Site
- **Páginas legais publicadas no site:** Criadas `privacidade.html` (Política de Privacidade — LGPD) e `termos.html` (Termos de Uso e Aviso Legal), vinculadas ao rodapé de todas as páginas, ao formulário de contato e ao `sitemap.xml`.
- **Documentação técnica do repositório:** Criados `README.md`, `01_Arquitetura_SEO_e_Responsividade.md`, `02_Guia_Publicacao_DNS_e_Manutencao.md`, `03_Politica_de_Privacidade_LGPD_Site.md`, `04_Termos_de_Uso_Site.md` e `05_Changelog_Site.md`.

---

## v1.0 — 27/12/2026 (Lançamento Institucional)
- Publicação inicial do site multipágina (`index.html`, `servicos.html`, `clinica.html`, `guia-sst.html`, `area-cliente.html`, `contato.html`), carrossel de publicações do Instagram, integração com WhatsApp/SOC e apontamento DNS `digitechocupacional.com` via Squarespace → GitHub Pages com HTTPS.
