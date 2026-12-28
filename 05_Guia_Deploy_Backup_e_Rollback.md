# Guia de Deploy, Backup e Rollback — Plataforma Digitech SST (v68.0)

**Versão:** v68.0  
**Última atualização:** 27/12/2026

---

## 1. Publicação do Front-end (GitHub Pages)

1. Extraia o pacote `Plataforma_Digitech_SST_v68_Mobile_PWA_Docs.zip` em uma pasta local.
2. Acesse o repositório `gledsoncavalcante-a11y/plataforma-digitech-sst` (branch `main`, raiz `/`).
3. Envie **todos** os arquivos atualizados preservando a estrutura de pastas:
   - Os **15 arquivos `.html`** na raiz;
   - `digitech-shell.css`, `digitech-shell.js`, `manifest.json` e `README.md` na raiz;
   - A pasta completa **`assets/`** (`digitech-logo.png`, `digitech-favicon.png`, `icon-192.png`, `icon-512.png`);
   - A pasta completa **`docs/`** (os 7 documentos legais, técnicos e funcionais).
4. Aguarde 1 a 2 minutos pela compilação automática do GitHub Pages e valide em aba anônima:
   - `hub.html` (login/SSO e ícones 2D);
   - Console do navegador (`F12`) com **0 erros**;
   - Teste em smartphone/tablet (`<= 768px` e `769px–1024px`) confirmando a barra inferior mobile, tabelas roláveis e prompt de instalação PWA.

*(Nota sobre domínio próprio: quando desejar migrar para subdomínio corporativo como `app.digitechocupacional.com`, adicione um arquivo `CNAME` na raiz do repositório contendo o subdomínio e configure o registro DNS `CNAME` apontando para `gledsoncavalcante-a11y.github.io`, mantendo HTTPS forçado ativo no GitHub Pages.)*

---

## 2. Publicação do Back-end (`Codigo.gs` v42 — Google Apps Script)

*Na v68.0 o contrato do `Codigo.gs` (v42) não foi alterado; caso precise republicar:*

1. Abra a planilha **BD_Gestao_Treinamentos_Digitech** → menu **Extensões → Apps Script**.
2. Substitua o conteúdo pelo `Codigo.gs` do pacote e salve (`Ctrl+S`).
3. Clique em **Implantar → Gerenciar implantações → Editar (ícone lápis) → Versão: Nova versão → Implantar**.
4. **Atenção:** utilize sempre *Gerenciar implantações → Nova versão* (nunca *Nova implantação*) para manter a URL de produção (`DEFAULT_CLOUD_URL`) inalterada.

---

## 3. Rotina de Backup

1. **Snapshot automático pré-alteração:** operações críticas (edição de preços, publicação de cursos e restaurações) gravam automaticamente pontos de restauração internos.
2. **Backup manual semanal recomendado:** acesse `admin.html → Nuvem & Backup → Exportar Backup (.JSON)` e salve o arquivo em `99_Backups_e_Auditoria/` no Google Drive com o padrão `Backup_Digitech_SST_AAAA-MM-DD.json`.
3. **Histórico nativo do Google Sheets:** a planilha **BD_Gestao_Treinamentos_Digitech** mantém histórico de versões nativo no Google Drive (`Arquivo → Histórico de versões`).

---

## 4. Procedimento de Rollback (Recuperação em Caso de Falha)

### Cenário A — Rollback do Front-end (GitHub Pages)
1. Reenvie o pacote anterior validado (`Plataforma_Digitech_SST_v67_Governanca_Performance.zip`, armazenado em `00_Core_Plataforma/` no Google Drive) para a branch `main`, **ou** reverta o último commit diretamente no GitHub (`Commits → Revert`).
2. Limpe o cache do navegador (`Ctrl+Shift+R`) e confirme o carregamento normal.

### Cenário B — Rollback do Banco de Dados (Dados)
1. **Feche todas as abas abertas** da plataforma em outros navegadores para evitar `auto-push` de uma aba antiga.
2. Acesse `admin.html → Nuvem & Backup → Restaurar Snapshot` (ou importe o arquivo `.JSON` mais recente de `99_Backups_e_Auditoria/`).
3. Caso o portal esteja inacessível, restaure a revisão desejada diretamente em **BD_Gestao_Treinamentos_Digitech → Arquivo → Histórico de versões** e certifique-se de que a célula `A2` (`UpdatedAt`) na aba `_DB_JSON` contenha um timestamp ISO 8601 válido.
