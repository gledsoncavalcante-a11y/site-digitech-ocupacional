# 02 — Guia de Publicação, DNS e Manutenção do Site

**Projeto:** Site Institucional — Digitech Ocupacional Ltda. (`digitechocupacional.com`)  
**Versão:** 2.0 • **Atualização:** 28/12/2026

---

## 1. Regra de Ouro: Separação dos Dois Repositórios

A Digitech Ocupacional mantém **dois repositórios independentes** no GitHub:

| Repositório | Domínio (`CNAME`) | Conteúdo |
| :--- | :--- | :--- |
| **`site-digitech-ocupacional`** | `digitechocupacional.com` | **Site Institucional público** (`index.html`, `servicos.html`, `clinica.html`, `guia-sst.html`, `area-cliente.html`, `contato.html`, `privacidade.html`, `termos.html`, `styles.css`, `main.js`, imagens `.webp`/`.png`). |
| **`plataforma-digitech-sst`** | `app.digitechocupacional.com` | **Sistema/ERP interno** (`hub.html`, `admin.html`, `aluno.html`, `ead.html`, `cipa.html`, `checklists.html`, `ged.html`, `financeiro.html`, `ppp.html`, `digitech-shell.css/js`). |

> **Importante:** Caso arquivos da Plataforma ERP sejam enviados por engano para `site-digitech-ocupacional`, o arquivo `CNAME` é alterado para `app.digitechocupacional.com` e o `index.html` institucional é substituído, tirando o site institucional do ar. Sempre confira o nome do repositório antes de fazer upload.

---

## 2. Passo a Passo de Publicação / Atualização (GitHub Pages)

1. Extraia o pacote `.zip` da versão atualizada em uma pasta local no computador Windows.
2. Acesse o repositório **`https://github.com/gledsoncavalcante-a11y/site-digitech-ocupacional`** na branch **`main`**.
3. Clique em **Add file → Upload files** e envie os arquivos da raiz extraída (`index.html`, `servicos.html`, `clinica.html`, `guia-sst.html`, `area-cliente.html`, `contato.html`, `privacidade.html`, `termos.html`, `styles.css`, `main.js`, `sitemap.xml`, `robots.txt`, `CNAME` e os `.md` de documentação).
4. Confirme que o arquivo `CNAME` contém exatamente:
   ```text
   digitechocupacional.com
   ```
5. Faça o commit na branch `main` (ex.: `Atualização v2.0 — Documentação base e responsividade Mobile/Tablet`).
6. Em **Settings → Pages**, verifique:
   - **Source:** Deploy from a branch (`main` / `root`)
   - **Custom domain:** `digitechocupacional.com`
   - **Enforce HTTPS:** marcado.
7. Aguarde 1 a 3 minutos e teste em aba anônima no computador, celular e tablet.

---

## 3. Configuração DNS no Squarespace (Referência)

No painel de DNS do domínio `digitechocupacional.com` no **Squarespace**:
- **Registros `A` no host `@`:**
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`
- **Registro `CNAME` no host `www`:** `gledsoncavalcante-a11y.github.io`

---

## 4. Integração do Formulário de Orçamentos (`main.js`)

O formulário em `contato.html` envia os pedidos simultaneamente para:
1. **WhatsApp da Administração/Financeiro:** `(92) 98408-2026` (ativo imediatamente).
2. **E-mail corporativo (`financeiro@digitechocupacional.com`) + confirmação automática ao cliente:** via Web App do Google Apps Script (`Site_Digitech_Orcamentos`).

Para ativar ou atualizar a URL do Web App:
1. Abra `main.js`.
2. Localize a constante `const APPS_SCRIPT_URL = "";` (próxima à linha 95).
3. Cole a URL publicada do Web App (`https://script.google.com/macros/s/.../exec`) entre as aspas e salve.

---

## 5. Limpeza de Arquivos Estranhos no Repositório (Se Aplicável)

Se houver arquivos residuais da Plataforma ERP (`hub.html`, `admin.html`, `aluno.html`, `checklists.html`, `cipa.html`, `comunicacao.html`, `dashboard.html`, `ead.html`, `estrutura.html`, `financeiro.html`, `ged.html`, `governanca.html`, `ppp.html`, `relatorios.html`, `studio.html`, `acessos.html`, `digitech-shell.css`, `digitech-shell.js`, `manifest.json`) na raiz de `site-digitech-ocupacional`, recomenda-se removê-los deste repositório para manter o site institucional limpo, rápido e seguro (mantendo-os apenas no repositório `plataforma-digitech-sst`).

---

## 6. Backup, Rollback e Indexação no Google

- **Backup:** Mantenha sempre o arquivo `.zip` da última versão estável salvo na pasta `01 - Trabalho (Digitech) / Sites` no Google Drive.
- **Rollback:** Caso qualquer alteração cause erro visual, basta reenviar os arquivos do último `.zip` estável ou reverter o commit no histórico do GitHub.
- **Google Search Console:** Após adicionar novas páginas (como `privacidade.html` e `termos.html`), acesse o Google Search Console da propriedade `digitechocupacional.com` e reenvie `https://digitechocupacional.com/sitemap.xml`.
