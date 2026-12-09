import type { StoreMigration } from '$sdk';
import type { Analysis } from '../../types';

export interface PersistedState extends Record<string, unknown> {
  analyses: Analysis[];
  selectedAnalysisId: string | null;
}

export const STORE_SCHEMA_VERSION = 0;

export const STORE_MIGRATIONS: StoreMigration<PersistedState>[] = [];
