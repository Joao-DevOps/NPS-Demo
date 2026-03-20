# NPS Demo Showcase

Versão demonstrativa de um portal analítico de satisfação (NPS), criada para portfólio.

Este projeto apresenta uma interface moderna de análise de feedback com dados fictícios, focada em visualização, organização de componentes e experiência de navegação.

---

## Objetivo

Demonstrar habilidades em:

- construção de dashboards analíticos
- organização de frontend em Next.js
- uso de dados mockados para simulação de cenários reais
- criação de interfaces limpas e reutilizáveis
- estruturação de aplicações escaláveis

---

## Módulos disponíveis

Esta versão pública foi reduzida intencionalmente e inclui apenas:

### Dashboard
- KPIs principais (NPS, volume de respostas)
- evolução mensal
- ranking por unidade
- comentários recentes

### Comparativo
- comparação entre unidades fictícias
- métricas de NPS, respostas e participação

### Participação
- distribuição de respostas completas vs incompletas
- taxa de participação por unidade

---

## Dados

Todos os dados exibidos são 100% fictícios (mockados) e gerados localmente.

Não há:
- conexão com banco de dados
- persistência real
- integração com APIs externas

---

## Autenticação

A aplicação utiliza um modo demonstração, sem login real.

- não há validação de credenciais
- não há sessão de usuário real
- acesso é liberado apenas para fins de visualização

---

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Recharts
- Framer Motion
- Lucide React

---

## Estrutura

app/
  portal/
    (auth)/login/
    (admin)/dashboard/
    (admin)/comparativo/
    (admin)/participacao/

components/
  portal/
  ui/
  motion/

lib/
  mock-data.ts
  mock-metrics.ts

---

## Como rodar

npm install
npm run dev

---

## Observação

Esta é uma versão pública, reduzida e anonimizada, criada exclusivamente para demonstração técnica.

O sistema original possui arquitetura, regras de negócio e integrações adicionais que não estão incluídas neste repositório.