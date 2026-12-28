# Plataforma Digitech SST — v69.0

Plataforma web corporativa modular de **Saúde e Segurança do Trabalho (SST)** da **Digitech Ocupacional Ltda.** (CNPJ `46.697.718/0001-80`, Manaus/AM), composta por **17 portais HTML especializados**, shell visual compartilhado (`digitech-shell.css` / `digitech-shell.js`), suporte **PWA** para smartphones e tablets de campo, e back-end em nuvem via **Google Apps Script (`Codigo.gs` v42)** integrado ao banco **BD_Gestao_Treinamentos_Digitech**.

---

## Stack Tecnológica

- **Front-end & PWA:** HTML5, CSS3 (tipografia `Inter` + `Plus Jakarta Sans`, ícones 2D SVG Outline, White-Label dinâmico via `db.appBranding`), JavaScript modular, `manifest.json`, Cache-First SWR (cooldown 50s), View Transitions e Speculation Rules.
- **Hospedagem Front-end:** GitHub Pages (`main`, raiz `/`).
- **Back-end Nuvem:** Google Apps Script (`Codigo.gs` v42) com Escudo Anti-Wipe em 3 camadas, envio de e-mails corporativos com PDFs em tabelas HTML puras e auto-BCC dinâmico (`shouldAutoBccOwner`).
- **Persistência:** Google Sheets (**BD_Gestao_Treinamentos_Digitech** — `_DB_JSON` + abas espelho) + cache local sincronizado (`localStorage`: `digitech_gestao_treinamentos_v1`).

---

## Estrutura de Pastas e Arquivos

```text
/
├── hub.html                 # Gateway único de Login/SSO e Central de Módulos personalizável
├── dashboard.html           # BI Executivo consolidado multimódulo
├── estrutura.html           # MDM (Grupos → Empresas → Unidades → Setores → Cargos → GHE → Funcionários)
├── index.html               # Módulo #01 — Gestão de Treinamentos (NR-01 / Tabela 28 eSocial)
├── cipa.html                # Módulo #02 — Gestão de CIPA (NR-05)
├── checklists.html          # Módulo #03 — Inspeções, Checklists, DDS, NR-23 e LV Aquaviário
├── ppp.html                 # Módulo #04 — Gestão de PPP & LTCAT
├── ged.html                 # Central Digitech GED (repositório, .zip e assinatura em lote)
├── financeiro.html          # Departamento Financeiro + biblioteca de 7 PDFs
├── studio.html              # Studio de Criação de Cursos EAD
├── relatorios.html          # Relatórios consolidados multimódulo (CSV, PDF ABNT, Word, E-mail)
├── admin.html               # Administração Central (White-Label, Pessoas, RBAC, Lixeira, Logs, Importação)
├── governanca.html          # Central In-App de Manuais, Políticas, POPs, Plano Pedagógico e RTs/ARTs
├── ead.html                 # Vitrine EAD pública e validador de certificados
├── aluno.html               # Campus Virtual do Aluno
├── digitech-shell.css       # Shell corporativo + arquitetura responsiva Desktop/Tablet/Mobile (v68)
├── digitech-shell.js        # Shell corporativo, modais assíncronos, SWR e engine Mobile/Low-End (v68)
├── manifest.json            # Manifesto PWA (Android / iOS / Tablets de Campo)
├── Codigo.gs                # Back-end Google Apps Script (v42)
├── assets/                  # Logos oficiais e ícones PWA cacheados em disco
│   ├── digitech-logo.png
│   ├── digitech-favicon.png
│   ├── icon-192.png
│   └── icon-512.png
├── README.md                # Este arquivo
└── docs/                    # Pacote obrigatório legal, técnico e funcional
    ├── 01_Termos_de_Uso.md
    ├── 02_Politica_de_Privacidade_LGPD.md
    ├── 03_Politica_Seguranca_Informacao.md
    ├── 04_Arquitetura_e_Dicionario_de_Dados.md
    ├── 05_Guia_Deploy_Backup_e_Rollback.md
    ├── 06_Changelog.md
    └── 07_Manual_do_Usuario.md
```

---

## Como Testar Localmente em 1 Minuto

1. Extraia o arquivo `.zip` em uma pasta no seu computador (Windows/macOS/Linux).
2. Para testar com todos os recursos PWA e prefetch ativos, inicie um servidor HTTP local simples na pasta extraída:
   ```bash
   python3 -m http.server 8080
   ```
   e acesse `http://localhost:8080/hub.html` no navegador (ou abra `hub.html` diretamente para inspeção rápida).
3. Para publicação em produção no GitHub Pages, envie todos os arquivos da raiz, a pasta `assets/` e a pasta `docs/` para a branch `main` conforme detalhado em `docs/05_Guia_Deploy_Backup_e_Rollback.md`.


## Novidades da v69.0 (17 Portais — Refatoração Modular)
- **`acessos.html` (Identidade, Acessos & Assinatura A1):** Centraliza Pessoas & Usuários, Perfis RBAC (I/E/A/C/AT + LGPD), Cofre Local de Certificado Digital A1 (`.pfx`/`.p12`), Biometria WebAuthn, Captura Facial e configuração global do Assinador PAdES-BES / ITI (`Google Cloud Run`).
- **`comunicacao.html` (Central de Comunicação & Alertas):** Consolida Alertas do Sino em tempo real (`comunicacao.html#alertas`), Regras de Notificações Automáticas (`Codigo.gs`), Templates de E-mail Corporativo (tabelas HTML puras), Modelos WhatsApp (`wa.me` + estrutura opcional segura) e Histórico de Disparos.
- **`admin.html` & `index.html` desafogados:** `admin.html` focado exclusivamente em Infraestrutura & Sistema (White-Label, Modo Desenvolvedor, Nuvem/Backups, Lixeira 30d, Importação Universal e Auditoria); `index.html` redireciona atalhos legados preservando `.v63-legacy-sink`.
