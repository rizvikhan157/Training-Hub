import { agentClient, configureStorage, createStore, Generators } from '$sdk';
import { AnalysisDef } from '../types';
import type { Analysis } from '../types';
import { STORE_MIGRATIONS, STORE_SCHEMA_VERSION } from './migrations';

configureStorage({
  partialize: (state: AppState) => ({
    analyses: state.analyses,
    selectedAnalysisId: state.selectedAnalysisId,
  }),
  schemaVersion: STORE_SCHEMA_VERSION,
  migrations: STORE_MIGRATIONS,
});

interface AppState {
  analyses: Analysis[];
  selectedAnalysisId: string | null;
  isAnalyzing: boolean;
  analyzingTicker: string;
  error: string | null;
  runAnalysis: (ticker: string) => Promise<string | null>;
  selectAnalysis: (id: string) => void;
  deleteAnalysis: (id: string) => void;
  clearError: () => void;
}

export const useAppStore = createStore<AppState>((set, get) => ({
  analyses: [],
  selectedAnalysisId: null,
  isAnalyzing: false,
  analyzingTicker: '',
  error: null,

  runAnalysis: async (raw: string) => {
    const query = raw.trim();
    if (!query) {
      set({ error: 'Enter a ticker like AAPL, BTC, or EURUSD' });
      return null;
    }
    const ticker = query.toUpperCase().replace(/\s+/g, ' ').slice(0, 24);
    const requestId = crypto.randomUUID();
    const id = Generators.ids.random();
    set({ isAnalyzing: true, analyzingTicker: ticker, error: null });
    try {
      const result = await agentClient.run({
        requestId,
        instructions: `Tauric-style multi-agent research for "${ticker}". Run fundamental, technical, news/sentiment and risk agents using web search: latest Yahoo-style price, earnings/valuation, recent news, chart momentum (RSI/MACD/MA), and Polymarket odds if relevant. Return a balanced Buy/Hold/Sell/Watch research verdict with confidence. Research only, not financial advice. Use 0/50/Neutral fallbacks when data is missing and say so in summaries.`,
        context: { ticker, query },
        output: AnalysisDef,
        data: { id, ticker },
      });
      set((state) => ({
        analyses: [result, ...state.analyses].slice(0, 40),
        selectedAnalysisId: result.id,
        isAnalyzing: false,
        analyzingTicker: '',
        error: null,
      }));
      return result.id;
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Analysis failed. Try again.';
      set({
        isAnalyzing: false,
        analyzingTicker: '',
        error: msg,
      });
      throw new Error(msg);
    }
  },

  selectAnalysis: (id) => set({ selectedAnalysisId: id }),

  deleteAnalysis: (id) =>
    set((state) => ({
      analyses: state.analyses.filter((a) => a.id !== id),
      selectedAnalysisId: state.selectedAnalysisId === id ? null : state.selectedAnalysisId,
    })),

  clearError: () => set({ error: null }),
}));
