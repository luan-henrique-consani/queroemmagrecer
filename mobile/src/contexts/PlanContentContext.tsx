import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { CustomPlanContent } from '../types';
import { clearCustomPlanContent, getCustomPlanContent } from '../storage/planContentStorage';
import { importPlanFromDocx } from '../services/importPlanFromDocx';

type PlanContentContextValue = {
  /** Plano importado pelo usuário; null = usar plano padrão. */
  customContent: CustomPlanContent | null;
  loading: boolean;
  error: string | null;
  /** Recarrega do storage (após importar ou resetar). */
  reload: () => Promise<void>;
  /** Abre seletor de .docx, importa e salva. */
  importDocx: () => Promise<void>;
  /** Remove plano importado e volta ao padrão. */
  resetToDefault: () => Promise<void>;
};

const PlanContentContext = createContext<PlanContentContextValue | null>(null);

export function PlanContentProvider({ children }: { children: React.ReactNode }) {
  const [customContent, setCustomContent] = useState<CustomPlanContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const content = await getCustomPlanContent();
      setCustomContent(content);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao carregar.');
    } finally {
      setLoading(false);
    }
  }, []);

  const importDocx = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await importPlanFromDocx();
      if (result.ok) {
        await reload();
      } else {
        setError(result.message);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao importar.');
    } finally {
      setLoading(false);
    }
  }, [reload]);

  const resetToDefault = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await clearCustomPlanContent();
      setCustomContent(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao resetar.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const value: PlanContentContextValue = {
    customContent,
    loading,
    error,
    reload,
    importDocx,
    resetToDefault,
  };

  return (
    <PlanContentContext.Provider value={value}>
      {children}
    </PlanContentContext.Provider>
  );
}

export function usePlanContent(): PlanContentContextValue {
  const ctx = useContext(PlanContentContext);
  if (!ctx) throw new Error('usePlanContent must be used inside PlanContentProvider');
  return ctx;
}
