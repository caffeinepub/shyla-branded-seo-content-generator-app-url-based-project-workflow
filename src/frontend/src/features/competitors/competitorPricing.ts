export interface Competitor {
  id: string;
  name: string;
  url?: string;
  price: number;
  currency: string;
  notes?: string;
}

export interface CompetitorStats {
  min: number;
  max: number;
  avg: number;
  count: number;
  currency: string;
  suggestedRange?: {
    value: { min: number; max: number };
    mid: { min: number; max: number };
    premium: { min: number; max: number };
  };
}

export function calculateCompetitorStats(competitors: Competitor[]): CompetitorStats | null {
  if (competitors.length === 0) return null;

  const prices = competitors.map((c) => c.price).filter((p) => p > 0);
  if (prices.length === 0) return null;

  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const avg = prices.reduce((sum, p) => sum + p, 0) / prices.length;
  const currency = competitors[0]?.currency || 'USD';

  // Calculate suggested ranges
  const range = max - min;
  const suggestedRange = {
    value: {
      min: Math.max(0, min - range * 0.1),
      max: min + range * 0.3,
    },
    mid: {
      min: min + range * 0.3,
      max: min + range * 0.7,
    },
    premium: {
      min: min + range * 0.7,
      max: max + range * 0.2,
    },
  };

  return {
    min,
    max,
    avg,
    count: prices.length,
    currency,
    suggestedRange,
  };
}

export function getPositioningNote(
  price: number,
  stats: CompetitorStats | null
): string {
  if (!stats || !stats.suggestedRange) return 'competitive pricing';

  const { value, mid, premium } = stats.suggestedRange;

  if (price <= value.max) {
    return 'value-focused positioning with competitive pricing';
  } else if (price <= mid.max) {
    return 'mid-market positioning with balanced value';
  } else {
    return 'premium positioning with enhanced features';
  }
}
