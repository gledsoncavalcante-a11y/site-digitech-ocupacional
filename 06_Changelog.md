# Changelog — Plataforma Digitech SST

Histórico versionado das entregas validadas da Plataforma Digitech SST.

---

## v69.0 — 2026-12-28 (Refatoração Modular — 17 Portais: Acessos & A1 + Comunicação & Alertas)

### Escopo Validado
- **Novo Portal `acessos.html` (Identidade, Acessos & Assinatura A1):**
  - 4 abas com controle RBAC por aba: Pessoas & Usuários (Admin/Gestão + Kit de 1º Acesso em 2 e-mails + conselhos + papéis técnicos + isolamento LGPD), Perfis de Acesso / RBAC (Admin + matriz `I/E/A/C/AT` já incluindo `acessos` e `comunicacao`), Meu Certificado Digital A1 & Biometria (qualquer signatário autenticado, cofre local `.pfx`/`.p12` nunca gravado no Sheets, WebAuthn e captura facial) e Assinador PAdES-BES / ITI (`Cloud Run`).
- **Novo Portal `comunicacao.html` (Central de Comunicação & Alertas):**
  - 5 abas: Central de Alertas do Sino (consolidado RBAC/LGPD + botão **Abrir Central de Alertas** no sino da topbar apontando para `comunicacao.html#alertas`), Notificações Automáticas (`db.notificationRules` compatível com `executarNotificacoesAgendadas()` do `Codigo.gs`), E-mails Corporativos & Templates (tabelas HTML puras + E-mail de Teste), WhatsApp & Mensagens Automáticas (`{{nome}}`, `{{empresa}}`, `{{curso}}`, `{{vencimento}}`, `{{link}}` + `wa.me` + estrutura futura segura sem tokens expostos) e Histórico de Disparos paginado com CSV.
- **Desafogamento de `index.html` e `admin.html` + `getPadesUrl()` Global:**
  - `digitech-shell.js` (v69): lista oficial atualizada para 17 portais com ícones 2D SVG Outline, motor unificado `window.DigitechAlerts` + sino interativo em tempo real, e `window.DigitechPades` / `window.getPadesUrl()` lendo `db.padesUrl || localStorage || DEFAULT_PADES_URL` (`https://digitech-assinador-iti-74818507778.southamerica-east1.run.app`).
  - `hub.html`: novos cards oficiais de `acessos.html` e `comunicacao.html` na seção de Governança + `PAGE_MAP` atualizado.
  - `index.html`: bridge modular redirecionando atalhos legados de Usuários, Perfis, A1 e Notificações para `acessos.html` e `comunicacao.html`, preservando `.v63-legacy-sink`.
  - `admin.html`: focado exclusivamente em Infraestrutura & Sistema (White-Label, Modo Desenvolvedor, Nuvem/Backups, Lixeira 30d, Importação Universal e Logs de Auditoria) com cards de atalho para `acessos.html` e `comunicacao.html`.
  - `ged.html`, `checklists.html` e `cipa.html` alinhados ao `window.getPadesUrl()` compartilhado.

### Testes Executados
- Validação de sintaxe via `node --check` em `digitech-shell.js` e em 100% dos blocos `<script>` JavaScript dos **17 portais HTML**: **0 erros**.
- Auditoria de conformidade (0 `alert()`/`confirm()`/`prompt()` nativos, 0 `@digitech.com`, estrutura flat na raiz): **APROVADO**.

---

## v68.0 — 2026-12-27 (Mobile/Tablet de Campo, PWA, Performance, Modais Assíncronos & Pacote Documental)

### Escopo Validado
- **Arquitetura Responsiva Dedicada (Smartphones + Tablets de Campo + Baixa RAM/CPU):**
  - Adicionada faixa dedicada para **Tablets de Campo (`769px–1024px`)** e refinamento para **Smartphones (`<= 768px`)** em `digitech-shell.css?v=68`, com **zero impacto no layout Desktop (`> 1024px`)**.
  - Alvos de toque `>= 44px`, inputs `16px` no mobile (evita zoom automático no iOS), envelopamento automático de tabelas (`.v68-table-scroll`), adaptação de gráficos e barra inferior rápida exclusiva para smartphones (`#v68-mobile-bottom-nav` com suporte a `safe-area-inset-bottom`).
  - Detecção automática de dispositivos de entrada (baixa RAM/CPU ou `prefers-reduced-motion`) aplicando classe `v68-low-end` para manter rolagem fluida.
- **Suporte PWA (`manifest.json`):**
  - Criado `manifest.json` e ícones oficiais `assets/icon-192.png` e `assets/icon-512.png`, com meta tags PWA (`theme-color`, `apple-mobile-web-app-capable`, `apple-touch-icon`) injetadas nos 15 portais HTML.
- **Extração de Logos Base64 Duplicados (~2,08 MB de economia):**
  - Extraídos `assets/digitech-logo.png` e `assets/digitech-favicon.png` (antes replicados 32x e 15x inline), reduzindo o peso somado dos 15 HTMLs de **5.112,6 KB** para **3.030,4 KB** (~40,7% mais leve), preservando uma única referência cacheada em `digitech-shell.js` (`window.DIGITECH_LOGO_DATA`) para compatibilidade síncrona com PDFs, Word `.doc` e e-mails.
- **Eliminação de 100% dos Diálogos Nativos (`alert`, `confirm`, `prompt`):**
  - Criado modal corporativo assíncrono `window.digitechPrompt()` em `digitech-shell.js`.
  - Migradas todas as **42 chamadas `alert()`**, **60 chamadas `confirm()`** e **15 chamadas `prompt()`** nos 15 portais para `window.digitechToast`, `await window.digitechConfirm` e `await window.digitechPrompt`.
- **Compliance & Documentação Obrigatória:**
  - Corrigidas as 3 ocorrências residuais de `@digitech.com` no seed do `index.html` para `@digitechocupacional.com`.
  - Versionados `README.md` na raiz e os 7 documentos obrigatórios na pasta `docs/`.

### Testes Executados
- Validação de sintaxe via `node --check` em todos os blocos `<script>` JavaScript dos 15 HTMLs, `digitech-shell.js` e `Codigo.gs`: **0 erros**.
- Auditoria de conformidade (0 diálogos nativos, 0 `@digitech.com`, 0 alegações de certificação ISO, 100% da documentação presente): **APROVADO**.

---

## v67.0 — 2026-12-27 (Central de Governança In-App & Performance de Navegação)
- Criação do portal dedicado `governanca.html` centralizando Manuais Oficiais, Políticas, POPs, Plano Pedagógico NR-01 e RTs/ARTs com visualizador integrado e controle RBAC/LGPD.
- Extração do shell compartilhado para `digitech-shell.css?v=67` e `digitech-shell.js?v=67`, SWR com cooldown de 50s, View Transitions, Speculation Rules, prefetch em `mouseenter`/`touchstart` e paginação automática de 50 linhas.

## v66.0 — 2026-12-27 (Fechamento de UI/UX Base)
- Unificação de modais, formulários, barras de filtro, toasts semânticos, empty states com ícones 2D e barra de carregamento global `#v66-top-loader`.

## v65.0 — 2026-12-27 (PDFs Consolidados, Biblioteca Financeiro & Nitidez Tipográfica)
- PDF único consolidado (Capa Executiva + Documento) nos módulos operacionais, biblioteca de 7 PDFs no `financeiro.html` e tipografia `Inter` + `Plus Jakarta Sans` com `font-synthesis: none`.
