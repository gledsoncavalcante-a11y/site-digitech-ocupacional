# Arquitetura e Dicionário de Dados — Plataforma Digitech SST (v69.0)

**Versão:** v69.0  
**Última atualização:** 27/12/2026

---

## 1. Visão Geral da Arquitetura

```text
[ Navegador Desktop / Smartphone / Tablet de Campo (PWA) ]
        │
        ├─ Arquivos estáticos cacheados (GitHub Pages - branch main /)
        │    ├─ 17 Portais HTML (hub, index, cipa, checklists, ppp, ged,
        │    │   financeiro, studio, dashboard, estrutura, relatorios,
        │    │   admin, governanca, ead, aluno)
        │    ├─ digitech-shell.css?v=68 + digitech-shell.js?v=68
        │    ├─ manifest.json + assets/ (logos e ícones PWA cacheados)
        │    └─ Cache Local (localStorage: digitech_gestao_treinamentos_v1)
        │         └─ Estratégia Cache-First SWR (cooldown 50s + Anti-Wipe)
        │
        ▼  HTTPS (?action=pull | POST action="push" / envio de e-mail & PDF)
[ Back-end Google Apps Script — Codigo.gs (v42) ]
        │    ├─ Guarda Anti-Wipe server-side (isDemoSeedPayload_)
        │    ├─ Conversor HTML → PDF em tabelas puras (buildSafePdfBlob)
        │    └─ Auto-BCC dinâmico para grupos/aliases (shouldAutoBccOwner)
        │
        ▼
[ Google Sheets — BD_Gestao_Treinamentos_Digitech ]
        ├─ _DB_JSON (payload consolidado + A2 UpdatedAt ISO 8601)
        └─ Abas espelho: Treinamentos, Empresas, Turmas, Logs_Auditoria
```

---

## 2. Dicionário de Dados Principal (`db` em `_DB_JSON`)

| Entidade (`db.<chave>`) | Descrição | Campos Principais | Chave / Relacionamento |
| :--- | :--- | :--- | :--- |
| `companyGroups` | Grupos Empresariais / Holdings | `id`, `name`, `notes` | Referenciado por `companies[].groupId` |
| `companies` | Empresas Clientes | `id`, `name`, `cnpj`, `cityUf`, `email`, `groupId`, `logo` | `id` único; CNPJ normalizado |
| `units` | Unidades / Obras / Contratos | `id`, `companyId`, `name`, `address` | FK `companyId` → `companies.id` |
| `sectors` | Setores | `id`, `companyId`, `unitId`, `name` | FK `companyId`, `unitId` |
| `roles` / `cargos` | Cargos / CBO | `id`, `companyId`, `name`, `cbo`, `gheId` | FK `companyId`, `gheId` |
| `ghes` | Grupos Homogêneos de Exposição | `id`, `companyId`, `name`, `risks` | FK `companyId` |
| `employees` | Funcionários / Trabalhadores | `id`, `companyId`, `name`, `cpf`, `role`, `sector`, `email`, `phone`, `birthDate`, `sex`, `passwordHash` | Deduplicação por `cpf` ou `name+companyId` |
| `courses` | Catálogo de Cursos / NRs | `id`, `name`, `nrCode`, `esocialTable28`, `workload`, `validityMonths`, `theorySyllabus`, `practiceSyllabus` | Referenciado por `classes` e `trainings` |
| `instructors` | Instrutores e RTs | `id`, `name`, `council`, `registration`, `uf`, `specialty`, `roleType` | Vinculável a `users[]` |
| `classes` | Turmas de Treinamento | `id`, `courseId`, `companyId`, `instructorId`, `rtId`, `startDate`, `endDate`, `status`, `participants[]` | FK `courseId`, `companyId`, `instructorId` |
| `trainings` | Registros de Treinamento | `id`, `employeeId`, `companyId`, `courseId`, `classId`, `status`, `progress`, `grade`, `completionDate`, `expiryDate` | FK `employeeId`, `courseId`, `classId` |
| `gedDocs` | Central Digitech GED | `id`, `code`, `module`, `type`, `title`, `companyId`, `employeeName`, `date`, `status`, `signedBy`, `signedAt`, `signHash`, `htmlContent` | Vínculo 1:1 com inspeções/certificados/atas |
| `checklists` | Inspeções, Checklists, NR-23, LV e DDS | `id`, `templateName`, `companyId`, `unit`, `date`, `items[]`, `ncActions[]`, `gedDocId`, `signedBy` | FK `companyId`, `gedDocId` |
| `cipa` | Gestão CIPA (NR-05) | `mandates[]`, `members[]`, `meetings[]`, `actions5w2h[]`, `occurrences[]`, `elections[]` | Vinculado a `companyId` e `gedDocs` |
| `pppRecords` | Registros de PPP e LTCAT | `id`, `employeeId`, `companyId`, `ltcatRef`, `sector`, `role`, `agents`, `signedBy`, `signHash` | FK `employeeId`, `companyId` |
| `finOrders` / `finExpenses` / `finProducts` | Financeiro, Pedidos EAD e Catálogo | `id`, `origin`, `companyId`, `buyerName`, `buyerEmail`, `amount`, `status`, `paymentMethod`, `dueDate` | Integrado a `ead.html`, `aluno.html` e `index.html` |
| `users` | Pessoas e Usuários da Plataforma | `id`, `name`, `email`, `cpf`, `passwordHash`, `profileId`, `accessAllCompanies`, `allowedCompanyIds[]`, `hubLayout`, `favoritePortals[]` | SSO + RBAC + isolamento LGPD |
| `profiles` | Perfis de Acesso (RBAC) | `id`, `name`, `permissions` (`I/E/A/C/AT` por módulo), `locks` | Referenciado por `users[].profileId` |
| `governanceDocs` | Central de Governança (`governanca.html`) | `id`, `category`, `title`, `url`, `visibility`, `updatedAt` | Visibilidade segmentada por perfil |
| `trash` | Lixeira (Retenção 30 dias) | `id`, `entity`, `deletedAt`, `deletedBy`, `payload` | Restauração exclusiva do Administrador |
| `auditLogs` | Trilha de Auditoria | `id`, `timestamp`, `userEmail`, `action`, `modulePath`, `evidenceSnapshot` | Somente leitura; exportável em CSV |
| `appBranding` | White-Label Corporativo | `systemName`, `primaryColor`, `sidebarColor`, `logoDataUrl` | Herdado por todos os 17 portais |

---

## 3. Matriz de Permissões (RBAC)

As permissões são controladas por módulo segundo os 5 verbos **`I` (Incluir)**, **`E` (Excluir)**, **`A` (Alterar)**, **`C` (Consultar)** e **`AT` (Ação Técnica / Assinar)**:

| Perfil Predefinido | Escopo de Empresas | Módulos Principais | Restrições LGPD |
| :--- | :--- | :--- | :--- |
| **Digitech Desenvolvedor** | Acesso Total | Todos os 17 portais + Modo Desenvolvedor | Sem restrições |
| **Gestão Técnica & Administração** | Acesso Total | Todos os portais operacionais + Admin | Sem Modo Desenvolvedor |
| **Financeiro** | Acesso Total | `hub`, `financeiro`, `ged` (Financeiro), `relatorios` | Sem edição técnica SST/Studio |
| **Técnico de Campo / Instrutor** | Acesso Total ou Vinculadas | `hub`, `index`, `checklists`, `cipa`, `ppp`, `ged` | Sem valores financeiros; assina apenas próprias turmas/inspeções |
| **Cliente Gestor SST / SESMT** | Somente Empresas Liberadas | `hub`, `dashboard`, `estrutura`, `index`, `checklists`, `cipa`, `ged`, `relatorios` | Isolamento estrito por CNPJ; sem Financeiro/Admin |
| **Cliente RH / DP** | Somente Empresas Liberadas | `hub`, `dashboard`, `estrutura`, `index`, `ged`, `relatorios` | Isolamento estrito por CNPJ; consulta/matrículas |
| **Aluno SST** | Próprio cadastro | `aluno.html` + `governanca.html` (visão aluno) | Redirecionamento automático no login |

---

## 4. Limites Técnicos de Escala e Gatilhos de Migração (Estágio 1 → Estágio 2)

A arquitetura atual (**Estágio 1 — Google Sheets `_DB_JSON` + Apps Script**) oferece custo zero de infraestrutura e alta velocidade de operação para até **~4,5 MB** de JSON consolidado (monitorado em tempo real no medidor de capacidade em `admin.html → Nuvem`).

**Gatilhos recomendados para migração ao Estágio 2 (FastAPI/Node.js em Cloud Run + PostgreSQL/Supabase):**
1. Tamanho do `_DB_JSON` ultrapassar **3,5 MB** (zona amarela/vermelha do medidor);
2. Mais de **25 usuários gravando simultaneamente** no mesmo minuto (alta concorrência de escrita);
3. Necessidade de **webhooks 24/7 em tempo real** para baixa automática de PIX/Cartão (Asaas / Mercado Pago) ou assinatura **PAdES ICP-Brasil** em alto volume.


---

## Adendo Arquitetural — v69.0 (17 Portais & Microserviço PAdES Global)
- **Novos Portais Dedicados (raiz flat):**
  - `acessos.html`: 4 abas com controle RBAC por aba (Pessoas & Usuários, Perfis RBAC com 15 módulos na matriz, Meu Certificado A1 & Biometria acessível a qualquer signatário autenticado, e Assinador PAdES-BES / ITI no Cloud Run).
  - `comunicacao.html`: 5 abas (Central de Alertas do Sino em tempo real via `window.DigitechAlerts`, Notificações Automáticas compatíveis com `executarNotificacoesAgendadas()`, Templates de E-mail HTML em tabelas puras, WhatsApp `wa.me` + estrutura opcional segura sem tokens no front-end, e Histórico de Disparos paginado).
- **Novos Campos no `_DB_JSON` (`BD_Gestao_Treinamentos_Digitech`):**
  - `db.padesUrl` (string): URL global do microserviço PAdES-BES ICP-Brasil no Cloud Run (`DEFAULT_PADES_URL = "https://digitech-assinador-iti-74818507778.southamerica-east1.run.app"`), consumida por `window.getPadesUrl()` em `digitech-shell.js` (`index.html`, `ged.html`, `checklists.html`, `cipa.html`, `acessos.html`).
  - `db.alertStates` (object): Estado `read` / `resolved` por ID de alerta operacional.
  - `db.emailTemplates` (array): Modelos editáveis de e-mail corporativo em tabelas HTML puras.
  - `db.whatsappTemplates` (array) & `db.whatsappConfig` (object sem tokens secretos): Modelos com variáveis dinâmicas e metadados públicos de integração futura.
  - `db.commHistory` (array): Log histórico de disparos (E-mail, WhatsApp e Sino).
