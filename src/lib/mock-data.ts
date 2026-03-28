export type RiskSeverity = 'critical' | 'high' | 'medium' | 'low';
export type RiskCategory = 'financial' | 'macro' | 'operational' | 'regulatory';
export type RiskTrend = 'up' | 'down' | 'stable';

export interface Risk {
  id: string;
  name: string;
  category: RiskCategory;
  severity: RiskSeverity;
  exposureValue: number;
  probability: number;
  residualValue: number;
  trend: RiskTrend;
  trendDelta: number;
  sparkline: number[];
  controls: { name: string; status: 'active' | 'pending' | 'inactive' }[];
  sources: { name: string; lastSync: string }[];
  history: { date: string; value: number }[];
}

export interface Alert {
  id: string;
  riskId: string;
  severity: RiskSeverity;
  title: string;
  description: string;
  timestamp: string;
  metadata?: string;
  read: boolean;
}

export interface MacroIndicator {
  name: string;
  value: string;
  trend: RiskTrend;
  delta: string;
}

export interface MacroNews {
  id: string;
  impact: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  contractsAffected: number;
  estimatedImpact?: number;
  source: string;
  timestamp: string;
}

function generateHistory(baseValue: number, days: number = 30): { date: string; value: number }[] {
  const history: { date: string; value: number }[] = [];
  let value = baseValue * 0.8;
  for (let i = days; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    value = value + (Math.random() - 0.4) * baseValue * 0.05;
    value = Math.max(value, baseValue * 0.5);
    history.push({ date: d.toISOString().split('T')[0], value: Math.round(value) });
  }
  return history;
}

export const risks: Risk[] = [
  {
    id: 'risk-001',
    name: 'Risco de Caixa',
    category: 'financial',
    severity: 'critical',
    exposureValue: 240000000,
    probability: 73,
    residualValue: 84000000,
    trend: 'up',
    trendDelta: 30000000,
    sparkline: [45, 48, 52, 55, 60, 68, 73],
    controls: [
      { name: 'Monitoramento diário de caixa', status: 'active' },
      { name: 'Alerta automático SELIC > 14%', status: 'active' },
      { name: 'Revisão semanal pelo gestor', status: 'pending' },
    ],
    sources: [
      { name: 'SAP', lastSync: '2026-03-27T22:10:00' },
      { name: 'API Bacen', lastSync: '2026-03-27T22:00:00' },
    ],
    history: generateHistory(240000000),
  },
  {
    id: 'risk-002',
    name: 'Risco Macro / SELIC',
    category: 'macro',
    severity: 'high',
    exposureValue: 180000000,
    probability: 61,
    residualValue: 63000000,
    trend: 'stable',
    trendDelta: 0,
    sparkline: [55, 58, 56, 59, 60, 61, 61],
    controls: [
      { name: 'Hedge cambial ativo', status: 'active' },
      { name: 'Revisão mensal de exposição', status: 'active' },
    ],
    sources: [
      { name: 'API Bacen', lastSync: '2026-03-27T22:00:00' },
      { name: 'Feed Reuters', lastSync: '2026-03-27T21:55:00' },
    ],
    history: generateHistory(180000000),
  },
  {
    id: 'risk-003',
    name: 'NF Atrasada #4521',
    category: 'operational',
    severity: 'high',
    exposureValue: 89000000,
    probability: 85,
    residualValue: 44500000,
    trend: 'up',
    trendDelta: 12000000,
    sparkline: [30, 35, 42, 55, 65, 78, 85],
    controls: [
      { name: 'Alerta de atraso > 7 dias', status: 'active' },
      { name: 'Escalonamento ao diretor', status: 'pending' },
    ],
    sources: [
      { name: 'SAP', lastSync: '2026-03-27T22:10:00' },
    ],
    history: generateHistory(89000000),
  },
  {
    id: 'risk-004',
    name: 'Exposição Cambial USD',
    category: 'financial',
    severity: 'medium',
    exposureValue: 125000000,
    probability: 45,
    residualValue: 37500000,
    trend: 'down',
    trendDelta: -8000000,
    sparkline: [60, 55, 52, 50, 48, 46, 45],
    controls: [
      { name: 'Hedge cambial 60%', status: 'active' },
      { name: 'Revisão diária de câmbio', status: 'active' },
    ],
    sources: [
      { name: 'Bloomberg', lastSync: '2026-03-27T21:30:00' },
      { name: 'API Bacen', lastSync: '2026-03-27T22:00:00' },
    ],
    history: generateHistory(125000000),
  },
  {
    id: 'risk-005',
    name: 'Regulação Tributária',
    category: 'regulatory',
    severity: 'high',
    exposureValue: 120000000,
    probability: 55,
    residualValue: 48000000,
    trend: 'up',
    trendDelta: 15000000,
    sparkline: [30, 32, 35, 40, 45, 50, 55],
    controls: [
      { name: 'Monitoramento Diário Oficial', status: 'active' },
      { name: 'Assessoria jurídica dedicada', status: 'active' },
      { name: 'Plano de contingência fiscal', status: 'inactive' },
    ],
    sources: [
      { name: 'Diário Oficial', lastSync: '2026-03-27T20:00:00' },
    ],
    history: generateHistory(120000000),
  },
  {
    id: 'risk-006',
    name: 'Inadimplência Clientes',
    category: 'financial',
    severity: 'low',
    exposureValue: 65000000,
    probability: 22,
    residualValue: 13000000,
    trend: 'stable',
    trendDelta: 0,
    sparkline: [20, 21, 22, 21, 22, 22, 22],
    controls: [
      { name: 'Análise de crédito pré-aprovação', status: 'active' },
      { name: 'Cobrança automatizada', status: 'active' },
    ],
    sources: [
      { name: 'SAP', lastSync: '2026-03-27T22:10:00' },
      { name: 'Serasa', lastSync: '2026-03-27T18:00:00' },
    ],
    history: generateHistory(65000000),
  },
  {
    id: 'risk-007',
    name: 'Risco de Obra PROJ-089',
    category: 'operational',
    severity: 'critical',
    exposureValue: 340000000,
    probability: 40,
    residualValue: 102000000,
    trend: 'up',
    trendDelta: 45000000,
    sparkline: [25, 28, 30, 33, 35, 38, 40],
    controls: [
      { name: 'Inspeção semanal de campo', status: 'active' },
      { name: 'Seguro de obra ativo', status: 'active' },
      { name: 'Revisão de cronograma', status: 'pending' },
    ],
    sources: [
      { name: 'SAP', lastSync: '2026-03-27T22:10:00' },
      { name: 'Sistema Interno', lastSync: '2026-03-27T21:00:00' },
    ],
    history: generateHistory(340000000),
  },
  {
    id: 'risk-008',
    name: 'Fornecedor Crítico',
    category: 'operational',
    severity: 'medium',
    exposureValue: 78000000,
    probability: 35,
    residualValue: 23400000,
    trend: 'stable',
    trendDelta: 2000000,
    sparkline: [33, 34, 35, 34, 35, 35, 35],
    controls: [
      { name: 'Dual sourcing ativo', status: 'active' },
      { name: 'Estoque de segurança', status: 'pending' },
    ],
    sources: [
      { name: 'SAP', lastSync: '2026-03-27T22:10:00' },
    ],
    history: generateHistory(78000000),
  },
];

export const alerts: Alert[] = [
  {
    id: 'alert-001',
    riskId: 'risk-001',
    severity: 'critical',
    title: 'Risco de Caixa atualizado: R$2.1M → R$2.4M',
    description: 'Gatilho: contas a pagar excederam projeção mensal em 15%.',
    timestamp: '2026-03-27T22:14:00',
    read: false,
  },
  {
    id: 'alert-002',
    riskId: 'risk-003',
    severity: 'high',
    title: 'NF #4521 — 12 dias de atraso na aprovação',
    description: 'Nota fiscal aguardando aprovação do gestor.',
    timestamp: '2026-03-27T21:45:00',
    metadata: 'Gestor: João Silva | Contrato: PROJ-2024-089',
    read: false,
  },
  {
    id: 'alert-003',
    riskId: 'risk-002',
    severity: 'medium',
    title: 'Novo risco detectado: SELIC → impacto em 3 contratos ativos',
    description: 'Banco Central elevou taxa básica. Reavaliação automática em andamento.',
    timestamp: '2026-03-27T20:30:00',
    read: false,
  },
  {
    id: 'alert-004',
    riskId: 'risk-007',
    severity: 'critical',
    title: 'Risco de Obra PROJ-089: atraso de 3 semanas detectado',
    description: 'Cronograma de obra apresenta desvio significativo. Custo adicional estimado em R$450k.',
    timestamp: '2026-03-27T19:00:00',
    read: true,
  },
  {
    id: 'alert-005',
    riskId: 'risk-004',
    severity: 'low',
    title: 'Sync completo: SAP + Bacen atualizados',
    description: 'Todas as fontes de dados sincronizadas com sucesso.',
    timestamp: '2026-03-26T18:00:00',
    read: true,
  },
  {
    id: 'alert-006',
    riskId: 'risk-005',
    severity: 'high',
    title: 'Risco Macro: nova regulação tributária detectada',
    description: 'Publicação no Diário Oficial pode impactar contratos do setor industrial.',
    timestamp: '2026-03-26T14:22:00',
    metadata: 'Fonte: Diário Oficial | Impacto estimado: R$1.2M',
    read: true,
  },
  {
    id: 'alert-007',
    riskId: 'risk-006',
    severity: 'low',
    title: 'Inadimplência estável: sem variação nos últimos 7 dias',
    description: 'Índice de inadimplência manteve-se em 2.2%. Nenhuma ação necessária.',
    timestamp: '2026-03-26T10:00:00',
    read: true,
  },
  {
    id: 'alert-008',
    riskId: 'risk-008',
    severity: 'medium',
    title: 'Fornecedor Crítico: lead time aumentou 20%',
    description: 'Prazo de entrega do fornecedor principal passou de 15 para 18 dias.',
    timestamp: '2026-03-25T16:30:00',
    read: true,
  },
  {
    id: 'alert-009',
    riskId: 'risk-001',
    severity: 'high',
    title: 'Fluxo de caixa projetado abaixo do mínimo para abril',
    description: 'Projeção indica déficit de R$380k no fluxo operacional do próximo mês.',
    timestamp: '2026-03-25T11:00:00',
    read: true,
  },
  {
    id: 'alert-010',
    riskId: 'risk-002',
    severity: 'medium',
    title: 'IPCA acumulado 12 meses: 4.87%',
    description: 'Inflação dentro da meta mas com tendência de alta. Monitoramento ativo.',
    timestamp: '2026-03-25T09:15:00',
    read: true,
  },
  {
    id: 'alert-011',
    riskId: 'risk-007',
    severity: 'high',
    title: 'Seguro de obra vence em 30 dias',
    description: 'Renovação do seguro da obra PROJ-089 precisa ser providenciada.',
    timestamp: '2026-03-24T14:00:00',
    read: true,
  },
  {
    id: 'alert-012',
    riskId: 'risk-003',
    severity: 'medium',
    title: 'NF #4518 aprovada com 8 dias de atraso',
    description: 'Processo de aprovação concluído. Risco residual recalculado.',
    timestamp: '2026-03-24T09:30:00',
    read: true,
  },
];

export const macroIndicators: MacroIndicator[] = [
  { name: 'SELIC', value: '14.25%', trend: 'up', delta: '+0.25pp' },
  { name: 'IPCA', value: '4.87%', trend: 'stable', delta: 'estável' },
  { name: 'USD/BRL', value: 'R$5.12', trend: 'down', delta: '-0.03' },
  { name: 'PIB', value: '+2.1%', trend: 'stable', delta: 'estável' },
];

export const macroNews: MacroNews[] = [
  {
    id: 'news-001',
    impact: 'high',
    title: 'Banco Central eleva SELIC para 14.25%',
    description: 'Decisão unânime do Copom. Mercado já precificava alta de 0.25pp. Impacto direto no custo de crédito e contratos indexados à taxa básica.',
    contractsAffected: 3,
    estimatedImpact: 45000000,
    source: 'Reuters',
    timestamp: '2026-03-27T20:00:00',
  },
  {
    id: 'news-002',
    impact: 'medium',
    title: 'Nova regulação tributária para setor industrial',
    description: 'Publicação no Diário Oficial altera base de cálculo do ICMS para importação de insumos industriais. Período de adaptação de 90 dias.',
    contractsAffected: 5,
    source: 'Diário Oficial',
    timestamp: '2026-03-27T17:00:00',
  },
  {
    id: 'news-003',
    impact: 'medium',
    title: 'Dólar recua com entrada de fluxo estrangeiro',
    description: 'Real se valoriza 0.6% frente ao dólar. Expectativa de manutenção do diferencial de juros atrai capital especulativo.',
    contractsAffected: 2,
    source: 'Bloomberg',
    timestamp: '2026-03-27T14:30:00',
  },
  {
    id: 'news-004',
    impact: 'low',
    title: 'Relatório trimestral: setor de engenharia estável',
    description: 'IBGE divulga dados do 4T2025. Setor de construção civil cresce 1.2% no trimestre, abaixo da expectativa de 1.8%.',
    contractsAffected: 0,
    source: 'IBGE',
    timestamp: '2026-03-26T10:00:00',
  },
  {
    id: 'news-005',
    impact: 'high',
    title: 'Governo anuncia pacote de infraestrutura de R$80bi',
    description: 'Programa de concessões e PPPs para 2026-2028. Oportunidade de novos contratos mas aumento de concorrência no setor.',
    contractsAffected: 4,
    estimatedImpact: 80000000,
    source: 'Valor Econômico',
    timestamp: '2026-03-26T08:00:00',
  },
  {
    id: 'news-006',
    impact: 'low',
    title: 'Confiança do empresário atinge maior nível em 6 meses',
    description: 'Índice de Confiança Empresarial (ICE) sobe 2.3 pontos em março, puxado pelo setor de serviços.',
    contractsAffected: 0,
    source: 'FGV',
    timestamp: '2026-03-25T09:00:00',
  },
];

export const connectedSources = [
  { name: 'SAP', status: 'active' as const, lastSync: '2026-03-27T22:10:00' },
  { name: 'Bacen', status: 'active' as const, lastSync: '2026-03-27T22:00:00' },
  { name: 'Reuters', status: 'active' as const, lastSync: '2026-03-27T21:55:00' },
];

export const activityFeed = [
  { time: '22:14', text: 'Risco #03 atualizado: R$2.1M → R$2.4M' },
  { time: '21:45', text: 'Alerta: NF #4521 atrasada 12 dias' },
  { time: '20:30', text: 'Novo risco detectado: macro/SELIC' },
  { time: '19:00', text: 'Risco de Obra PROJ-089: atraso de 3 semanas' },
  { time: '18:30', text: 'Sync automático: SAP + Bacen concluído' },
  { time: '17:15', text: 'Regulação tributária: impacto em análise' },
  { time: '16:00', text: 'Fornecedor Crítico: lead time +20%' },
  { time: '14:45', text: 'Dashboard executivo atualizado' },
  { time: '13:30', text: 'Relatório semanal gerado automaticamente' },
  { time: '12:00', text: 'Câmbio USD/BRL atualizado: R$5.12' },
];

export const copilotMockResponses: Record<string, string> = {
  'qual meu maior risco': `Seu maior risco é **Risco de Caixa**, com exposição de R$2.4M e probabilidade de 73%. A SELIC subiu 0.25pp ontem, o que aumenta o custo de crédito caso precise de empréstimo.\n\n**Recomendação:** revisar projeção de caixa para os próximos 30 dias e avaliar linhas de crédito pré-aprovadas.`,
  'resumo da semana': `**Resumo da semana (21-27 Mar 2026):**\n\n• 3 riscos aumentaram de exposição (Caixa, NF#4521, Obra PROJ-089)\n• 1 risco diminuiu (Exposição Cambial USD, -R$80k)\n• 2 novos alertas críticos gerados\n• SELIC elevada para 14.25% — impacto em 3 contratos\n• Exposição total: R$12.4M (+R$1.2M vs semana anterior)\n\n**Ação recomendada:** priorizar revisão dos 3 riscos em alta antes da reunião de quinta.`,
  'top 3 riscos': `**Top 3 riscos por exposição:**\n\n1. **Risco de Obra PROJ-089** — R$3.4M (prob. 40%) ↑\n   Atraso de 3 semanas detectado. Seguro vence em 30 dias.\n\n2. **Risco de Caixa** — R$2.4M (prob. 73%) ↑\n   Contas a pagar excederam projeção em 15%.\n\n3. **Risco Macro/SELIC** — R$1.8M (prob. 61%) →\n   SELIC em 14.25%. Custo de crédito em alta.`,
  'o que mudou hoje': `**Mudanças em 27/03/2026:**\n\n• SELIC subiu 0.25pp para 14.25% (decisão Copom)\n• NF #4521 completou 12 dias de atraso — escalonamento pendente\n• Risco de Caixa reavaliado: R$2.1M → R$2.4M\n• Câmbio USD/BRL recuou para R$5.12 (-0.6%)\n• Sync automático: todas as fontes atualizadas até 22:14`,
  'risco de caixa': `**Risco de Caixa — Análise Detalhada:**\n\nExposição atual: R$2.4M (↑ R$300k em 7 dias)\nProbabilidade: 73% (alta)\nRisco residual: R$840k (após controles)\n\n**Controles ativos:**\n• Monitoramento diário de caixa ✓\n• Alerta SELIC > 14% ✓\n• Revisão semanal pelo gestor ⏳ pendente\n\n**Gatilho:** contas a pagar excederam projeção mensal em 15%. Com a SELIC a 14.25%, o custo de uma eventual linha de crédito emergencial seria significativo.\n\n**Recomendação:** agendar reunião com tesouraria para revisar projeções do próximo trimestre.`,
};
