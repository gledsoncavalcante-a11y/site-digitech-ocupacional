# Política de Privacidade e Proteção de Dados (LGPD)

**Versão:** 1.0 (Baseline v68.0)  
**Última atualização:** 27/12/2026  
**Base Legal:** Lei Geral de Proteção de Dados Pessoais — **Lei nº 13.709/2018 (LGPD)** e Marco Civil da Internet — **Lei nº 12.965/2014**.

> **Aviso de governança:** Esta minuta técnica estrutura os controles reais implementados na Plataforma Digitech SST e deve ser validada pelo setor jurídico / Encarregado de Dados (DPO) da Digitech Ocupacional Ltda.

---

## 1. Controladora e Operadora

- **Organização:** Digitech Ocupacional Ltda. (`CNPJ 46.697.718/0001-80`)
- **Endereço:** Rua Comendador Clementino, 227 — Centro, Manaus/AM
- **Papel no Tratamento:** Atua como **Controladora** para dados de clientes diretos, alunos EAD, colaboradores internos e faturamento, e como **Operadora** quando trata dados de trabalhadores inseridos por empresas clientes contratantes no escopo de gestão de SST.

## 2. Dados Pessoais Tratados

1. **Dados cadastrais e profissionais:** nome completo, CPF, data de nascimento, sexo, e-mail, telefone/WhatsApp, matrícula, empresa/unidade, setor, cargo, CBO, GHE e registros profissionais de instrutores/RTs (CREA, COREN, CRM, MTE, CRQ).
2. **Dados operacionais de SST e EAD:** matrículas em turmas, frequência, notas de provas online, certificados NR-01, atas de CIPA, checklists/evidências fotográficas de inspeção, registros de PPP/LTCAT e documentos arquivados no Digitech GED.
3. **Dados financeiros e comerciais:** lançamentos de cobrança, pedidos EAD, recibos e dados de faturamento B2B/B2C.
4. **Logs de acesso e auditoria (Marco Civil da Internet):** data/hora, identificador do usuário, módulo/rota acessada e evidência estruturada da operação.
5. **Dados sensíveis (Art. 5º, II, LGPD):** quando vinculados a registros ocupacionais (ex.: PPP/LTCAT ou dados de saúde ocupacional), são tratados sob sigilo legal estrito, acesso segregado por perfil (**RBAC**) e isolamento multiempresa.

## 3. Finalidades e Bases Legais

- **Cumprimento de obrigação legal ou regulatória (Art. 7º, II / Art. 11, II, "a"):** atendimento às Normas Regulamentadoras (NR-01, NR-05, NR-23 e demais NRs), eSocial (Tabela 28) e legislação previdenciária (PPP/LTCAT).
- **Execução de contrato ou procedimentos preliminares (Art. 7º, V):** prestação de serviços de treinamentos presenciais/EAD, emissão de certificados, inspeções técnicas e faturamento.
- **Exercício regular de direitos (Art. 7º, VI / Art. 11, II, "d"):** manutenção de trilha de auditoria, validade jurídica de assinaturas eletrônicas e guarda documental para defesa em processos trabalhistas, previdenciários ou administrativos.
- **Consentimento (Art. 7º, I):** quando aplicável no checkout público do portal EAD (`ead.html`) ou comunicações opt-in.

## 4. Compartilhamento e Operadores de Infraestrutura

Os dados não são comercializados. O compartilhamento ocorre apenas quando estritamente necessário com:
- **Infraestrutura em nuvem:** Google Workspace / Google Cloud (Google Sheets, Google Drive e Google Apps Script) e GitHub Pages (hospedagem estática do front-end, sem armazenamento de dados de clientes no repositório);
- **Empresas clientes contratantes:** restrito exclusivamente aos trabalhadores vinculados às respectivas empresas autorizadas no perfil de acesso;
- **Autoridades públicas:** mediante obrigação legal ou ordem judicial.

## 5. Retenção e Descarte Seguro

- Registros excluídos operacionalmente permanecem na **Lixeira** (`soft-delete`) por até **30 dias**, com restauração restrita ao Administrador.
- Documentos ocupacionais e previdenciários (como certificados NR-01, atas de CIPA e registros de PPP/LTCAT) observam os prazos mínimos legais trabalhistas e previdenciários aplicáveis (incluindo guarda de longo prazo de 20 anos quando exigida por norma).
- Encerrada a finalidade e cumpridos os prazos legais, os dados são eliminados ou anonimizados de forma segura.

## 6. Direitos do Titular (Art. 18 da LGPD)

O titular de dados pode solicitar, a qualquer momento:
- Confirmação da existência de tratamento e acesso aos dados;
- Correção de dados incompletos, inexatos ou desatualizados;
- Anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos;
- Portabilidade e informação sobre compartilhamento;
- Revogação do consentimento, quando esta for a base legal aplicada.

## 7. Canal do Encarregado de Dados (DPO)

Para exercer direitos previstos na LGPD ou esclarecer dúvidas sobre privacidade, entre em contato pelo canal oficial:
- **E-mail de atendimento / DPO:** `financeiro@digitechocupacional.com` *(ou `{{ EMAIL_DPO }}` caso a organização designe caixa postal dedicada exclusivamente ao Encarregado)*.
