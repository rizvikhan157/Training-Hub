import { defineType, Generators } from '$sdk';

export interface Analysis {
  id: string;
  ticker: string;
  companyName: string;
  headline: string;
  verdict: 'Buy' | 'Hold' | 'Sell' | 'Watch';
  confidence: number;
  currentPrice: number;
  dayChangePct: number;
  fundamentalSummary: string;
  technicalSummary: string;
  sentimentSummary: string;
  riskSummary: string;
  rsi: number;
  macdSignal: string;
  movingAverageNote: string;
  peRatio: number;
  marketCapNote: string;
  polymarketNote: string;
  sourcesNote: string;
  createdAt: number;
}

export const AnalysisDef = defineType<Analysis>({
  typeName: 'Analysis',
  fields: {
    id: { type: 'string', runtimeManaged: true, isPreview: true },
    ticker: { type: 'string', runtimeManaged: true, isPreview: true },
    companyName: {
      type: 'string',
      isPreview: true,
      description: 'Company or asset name for the ticker',
    },
    headline: {
      type: 'string',
      isPreview: true,
      description: 'One-line verdict summary, max 90 characters',
    },
    verdict: {
      type: 'string',
      literalValues: ['Buy', 'Hold', 'Sell', 'Watch'] as const,
      isPreview: true,
      description: 'Buy Hold Sell or Watch',
    },
    confidence: {
      type: 'number',
      isPreview: true,
      description: 'Confidence 0 to 100',
    },
    currentPrice: {
      type: 'number',
      isPreview: true,
      description: 'Latest price in asset currency, use 0 if unavailable',
    },
    dayChangePct: {
      type: 'number',
      isPreview: true,
      description: 'Day change percent, 0 if unavailable',
    },
    fundamentalSummary: {
      type: 'string',
      isMarkdown: true,
      isPreview: false,
      description: 'Fundamental agent: valuation, earnings, balance sheet, max 100 words',
    },
    technicalSummary: {
      type: 'string',
      isMarkdown: true,
      isPreview: false,
      description: 'Technical agent: trend, support, momentum, max 100 words',
    },
    sentimentSummary: {
      type: 'string',
      isMarkdown: true,
      isPreview: false,
      description: 'News and sentiment agent, max 100 words',
    },
    riskSummary: {
      type: 'string',
      isMarkdown: true,
      isPreview: false,
      description: 'Risk agent: key risks, max 80 words',
    },
    rsi: {
      type: 'number',
      isPreview: true,
      description: 'RSI 0 to 100, 50 if unknown',
    },
    macdSignal: {
      type: 'string',
      isPreview: true,
      description: 'MACD signal e.g. Bullish, Bearish, Neutral',
    },
    movingAverageNote: {
      type: 'string',
      isPreview: true,
      description: 'Price vs 20/50 day moving averages, max 60 characters',
    },
    peRatio: {
      type: 'number',
      isPreview: true,
      description: 'PE ratio, 0 if not applicable',
    },
    marketCapNote: {
      type: 'string',
      isPreview: true,
      description: 'Market cap note or asset size, max 60 characters',
    },
    polymarketNote: {
      type: 'string',
      isPreview: false,
      description: 'Relevant Polymarket odds if any, otherwise No relevant market',
    },
    sourcesNote: {
      type: 'string',
      isPreview: false,
      description: 'Short sources note, max 80 characters',
    },
    createdAt: {
      type: 'timestamp',
      generatedBy: Generators.timestamps.current,
      isPreview: true,
    },
  },
});
