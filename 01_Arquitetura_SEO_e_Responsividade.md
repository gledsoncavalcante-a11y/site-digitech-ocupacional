# 01 — Arquitetura, SEO Técnico e Compatibilidade Mobile/Tablet

**Projeto:** Site Institucional — Digitech Ocupacional Ltda. (`https://digitechocupacional.com`)  
**Versão:** 2.0 • **Atualização:** 28/12/2026

---

## 1. Arquitetura Técnica

O site adota arquitetura **multipágina estática leve** (HTML5 semântico + CSS3 moderno com variáveis CSS + JavaScript vanilla sem frameworks pesados), garantindo:
- Carregamento ultrarrápido em redes móveis 4G/5G (PageSpeed 95–100);
- Independência de servidor de aplicação (hospedagem 100% gratuita e resiliente no GitHub Pages com HTTPS);
- Estrutura plana (*flat root*) no repositório, mantendo todas as páginas, folhas de estilo, scripts e imagens otimizadas (`.webp`/`.png`) diretamente na raiz para links simples e confiáveis.

### Design System Oficial
- **Paleta:** `--primary: #0B68B8` • `--primary-dark: #073B6E` • `--accent-cyan: #0EA5E9` • `--accent-green: #10B981` • `--bg-page: #FFFFFF` • `--bg-soft: #F8FAFC` • `--text-main: #0F172A`.
- **Tipografia Nítida (Anti-Serrilhado):** `Plus Jakarta Sans` (`600;700;800`) para títulos e `Inter` (`400;500;600;700`) para textos, menus e botões, com `font-synthesis: none` e `-webkit-text-size-adjust: 100%`.
- **Iconografia:** SVG 2D linear (`stroke="currentColor"`, `stroke-width="1.75"`, `aria-hidden="true"`), sem uso de emojis na interface.

---

## 2. Matriz de Compatibilidade Mobile, Tablet e Desktop (`styles.css` + `main.js`)

| Faixa de Tela | Dispositivos Alvo | Comportamento Aplicado |
| :--- | :--- | :--- |
| **`> 1180px`** | Desktops e monitores widescreen | Container `1180px`, menu superior fixo completo, grades em 3 colunas (`.editorial-grid`, `.summary-grid`), 4 colunas no rodapé e 3 slides no carrossel do Instagram. |
| **`1081px – 1180px`** | Notebooks compactos e iPad Pro 11"/12.9" (paisagem) | Espaçamento refinado no `.main-nav` (`gap: 15px`) e botões do cabeçalho compactos para evitar quebra de linha no topo. |
| **`861px – 1080px`** | Tablets em paisagem e retrato largo (iPad Air / Galaxy Tab) | Ativa menu hambúrguer acessível (`.mobile-drawer` rolável com `100dvh`, fechamento por clique fora, clique em link e tecla `Esc`), Hero/SOC/Contato em 1 coluna com mídia centralizada (`max-width: 720px`), cards editoriais/rodapé em 2 colunas e carrossel com 2 slides por vez. |
| **`769px – 860px`** | Tablets em retrato estreito (iPad Mini 768px–834px) | `.pillars-grid` e `.edu-grid` passam para 1 coluna para evitar cartões espremidos, preservando leitura confortável. |
| **`481px – 768px`** | Smartphones grandes / Phablets | Cabeçalho compacto (`66px`, logo `36px`), faixa superior enxuta, alvos de toque mínimos de `44×44px` (WCAG), inputs com `font-size: 16px` (evita zoom automático no iOS), mapa reduzido para `280px`, rodapé com folga inferior (`84px` + `safe-area-inset-bottom`) para o botão flutuante do WhatsApp não cobrir links legais. |
| **`320px – 480px`** | Smartphones compactos (iPhone SE, Android 360px) | Margem lateral `16px`, botões com quebra de texto segura (`white-space: normal`), CTAs principais em largura `100%`, abas do formulário empilhadas (`1fr`), carrossel em 1 slide com gesto *swipe* touch protegido contra conflito com rolagem vertical e tabelas legais com rolagem horizontal isolada (`.legal-table-wrap`). |

### Recursos de Usabilidade Touch & iOS/Android
- `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">` em todas as páginas;
- `touch-action: manipulation` em botões, links e acordeões FAQ (elimina atraso de toque);
- Recálculo automático do carrossel nos eventos `resize` e `orientationchange` (rotação de tablet/smartphone).

---

## 3. SEO Técnico Padrão Ouro

Todas as 8 páginas HTML incluem:
- `<html lang="pt-BR">`, `<title>` exclusivo (50–60 caracteres) e `<meta name="description">` (130–160 caracteres);
- `<link rel="canonical">` apontando para `https://digitechocupacional.com/...`;
- **Open Graph (`og:*`)** e **Twitter Cards** com imagem oficial `https://digitechocupacional.com/og-digitech.png`;
- **Dados Estruturados JSON-LD (`Schema.org`)** válidos (`MedicalClinic`/`LocalBusiness` na Home, `FAQPage` no Guia SST e `WebPage` nas páginas institucionais/legais);
- `robots.txt` e `sitemap.xml` atualizados com todas as 8 rotas públicas.

---

## 4. Travas Obrigatórias de Compliance da Marca

1. **Zero alegação de certificação ISO 9001/27001:** citar apenas alinhamento às boas práticas de gestão, governança documental e LGPD.
2. **Horário oficial:** anunciar exclusivamente **Segunda a Sexta-feira, das 07h às 16h** (nunca anunciar atendimento aos sábados).
3. **Vocabulário comercial natural:** evitar o jargão "B2B" nos textos voltados ao cliente; usar *Atendimento Empresarial*, *Consultoria Empresarial* e *Solicitar Proposta*.
4. **Domínio de e-mail oficial:** utilizar exclusivamente `@digitechocupacional.com` (`financeiro@digitechocupacional.com`).
5. **Treinamentos EAD:** manter links de vitrine EAD omitidos do menu principal enquanto o projeto EAD estiver em fase de estruturação comercial.
