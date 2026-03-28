export function formatCurrency(valueInCents: number): string {
  const value = valueInCents / 100;
  if (value >= 1_000_000) {
    return `R$${(value / 1_000_000).toFixed(1)}M`;
  }
  if (value >= 1_000) {
    return `R$${(value / 1_000).toFixed(0)}k`;
  }
  return `R$${value.toFixed(0)}`;
}

export function formatCurrencyFull(valueInCents: number): string {
  const value = valueInCents / 100;
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function formatDate(isoString: string): string {
  const d = new Date(isoString);
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function formatTime(isoString: string): string {
  const d = new Date(isoString);
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

export function timeAgo(isoString: string): string {
  const now = new Date();
  const date = new Date(isoString);
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffH = Math.floor(diffMin / 60);
  const diffD = Math.floor(diffH / 24);

  if (diffMin < 1) return 'agora';
  if (diffMin < 60) return `há ${diffMin}min`;
  if (diffH < 24) return `há ${diffH}h`;
  if (diffD === 1) return 'ontem';
  return `há ${diffD}d`;
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function trendArrow(trend: 'up' | 'down' | 'stable'): string {
  switch (trend) {
    case 'up': return '↑';
    case 'down': return '↓';
    case 'stable': return '→';
  }
}

export function severityColor(severity: 'critical' | 'high' | 'medium' | 'low') {
  switch (severity) {
    case 'critical': return { bg: 'bg-hk-red-900', text: 'text-hk-red-500', border: 'border-hk-red-500/20' };
    case 'high': return { bg: 'bg-hk-orange-900', text: 'text-hk-orange-500', border: 'border-hk-orange-500/20' };
    case 'medium': return { bg: 'bg-hk-yellow-900', text: 'text-hk-yellow-500', border: 'border-hk-yellow-500/20' };
    case 'low': return { bg: 'bg-hk-green-900', text: 'text-hk-green-500', border: 'border-hk-green-500/20' };
  }
}
