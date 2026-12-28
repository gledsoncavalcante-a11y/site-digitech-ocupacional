# Política de Segurança da Informação — Plataforma Digitech SST

**Versão:** 1.0 (Baseline v68.0)  
**Última atualização:** 27/12/2026

> **Nota de conformidade:** Esta política estabelece controles técnicos e organizacionais alinhados às boas práticas de segurança da informação e à **LGPD (Lei nº 13.709/2018)**. A Digitech Ocupacional Ltda. **não declara certificação ISO 9001 ou ISO/IEC 27001**, adotando estas diretrizes como padrão interno de governança.

---

## 1. Controle de Acesso e Princípio do Menor Privilégio (RBAC)

- Todos os 12 portais internos exigem autenticação via gateway único (`hub.html`) com **Single Sign-On (SSO)** unificado (`digitech_admin_sso_v1` / `digitech_sso_v1`) e guarda Zero-Flash no carregamento.
- As sessões SSO expiram automaticamente em **8 (oito) horas**, exigindo nova autenticação após o vencimento.
- O controle de acesso segue a matriz granular **RBAC (`I / E / A / C / AT`)** por módulo e perfil, somada ao **isolamento multiempresa (LGPD)** que confina usuários de clientes externos exclusivamente às empresas expressamente liberadas em seu cadastro.
- O **Modo Desenvolvedor** é restrito exclusivamente à conta administradora designada.

## 2. Proteção de Credenciais e Chaves

- **Proibição de senhas em texto puro:** senhas definitivas de usuários e alunos são armazenadas exclusivamente sob **hash criptográfico SHA-256**. Senhas temporárias de primeiro acesso exigem troca pelo titular em até 7 dias úteis e são migradas automaticamente para SHA-256 no primeiro login.
- **Chaves privadas e certificados digitais A1 (`.pfx`/`.p12`):** é estritamente proibido armazenar certificados A1, senhas de certificado, tokens ou chaves privadas no Google Sheets, no repositório GitHub ou no back-end compartilhado. O uso de certificado A1 ocorre apenas na sessão local do signatário, com solicitação obrigatória de senha a cada operação.

## 3. Segurança em Trânsito e Integridade dos Dados

- **Criptografia em trânsito:** toda a comunicação entre o navegador do usuário, o GitHub Pages e o back-end Google Apps Script ocorre exclusivamente sobre **HTTPS / TLS**.
- **Escudo Anti-Wipe em 3 Camadas (Front-end + `Codigo.gs` v42):**
  1. O cache SWR nunca é servido sem timestamp de sincronização válido (`digitech_last_sync_ts`) nem quando dados de demonstração (`_isDemoSeed`) estiverem ativos;
  2. O front-end bloqueia gravações (`cloudPush`) sem usuário autenticado ou contendo dados de seed (`__isSeed: true`);
  3. O back-end (`Codigo.gs` v42) valida no servidor (`isDemoSeedPayload_`) e rejeita sobrescritas de demonstração sobre a base de produção.
- **Lixeira e Backups:** exclusões operacionais são direcionadas à Lixeira por 30 dias (`soft-delete`), complementadas por snapshots automáticos pré-alteração e exportação manual em JSON via `admin.html`.

## 4. Assinatura Eletrônica (Lei nº 14.063/2020 e MP nº 2.200-2/2001)

- A plataforma implementa atualmente **Assinatura Eletrônica Avançada** (Lei nº 14.063/2020, Art. 4º, II), vinculando o documento ao signatário autenticado com carimbo visual visível, nome, e-mail, registro profissional, data/hora e código hash SHA-256 verificável.
- A emissão de **Assinatura Eletrônica Qualificada (ICP-Brasil PAdES-BES com selo verde validável no `validar.iti.gov.br`)** depende da ativação do microsserviço dedicado de assinatura PAdES em Cloud Run (`digitech-assinador-iti`), não sendo realizada nativamente pelo comando de impressão do navegador.

## 5. Logs de Auditoria e Resposta a Incidentes

- Ações críticas (criação, edição, exclusão, assinaturas, alterações de preço, overrides de duplicidade e restaurações) são registradas nos **Logs de Auditoria** (`admin.html`) com data/hora, usuário, módulo/rota e snapshot estruturado de evidência.
- **Fluxo básico de resposta a incidentes:**
  1. **Contenção imediata:** revogar credenciais afetadas, ativar Modo Manutenção se necessário e preservar os logs;
  2. **Avaliação:** identificar escopo, dados potencialmente expostos e causa raiz;
  3. **Recuperação:** restaurar snapshot íntegro (vide `docs/05_Guia_Deploy_Backup_e_Rollback.md`) e aplicar correção;
  4. **Comunicação:** notificar a diretoria, empresas clientes impactadas, titulares e a **ANPD** dentro dos prazos regulamentares da LGPD sempre que houver risco ou dano relevante.
