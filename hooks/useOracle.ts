import { useState, useCallback } from 'react';
import { Prophecy, OracleRequest } from '@/lib/types';
import { invokeOracle } from '@/actions/oracle';

interface UseOracleState {
  loading: boolean;
  prophecy: Prophecy | null;
  error: string | null;
}

interface UseOracleReturn extends UseOracleState {
  consultOracle: (request: OracleRequest) => Promise<void>;
  retry: () => Promise<void>;
  clearProphecy: () => void;
}

export function useOracle(): UseOracleReturn {
  const [state, setState] = useState<UseOracleState>({
    loading: false,
    prophecy: null,
    error: null,
  });

  const [lastRequest, setLastRequest] = useState<OracleRequest | null>(null);

  const consultOracle = useCallback(async (request: OracleRequest) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    setLastRequest(request);

    try {
      const response = await invokeOracle(request);
      
      if (response.success && response.prophecy) {
        setState(prev => ({
          ...prev,
          loading: false,
          prophecy: response.prophecy!,
          error: null,
        }));
      } else {
        setState(prev => ({
          ...prev,
          loading: false,
          prophecy: null,
          error: response.error || 'The Oracle is silent. Please try again.',
        }));
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        prophecy: null,
        error: 'Failed to consult the Oracle. Please try again.',
      }));
    }
  }, []);

  const retry = useCallback(async () => {
    if (lastRequest) {
      await consultOracle(lastRequest);
    }
  }, [lastRequest, consultOracle]);

  const clearProphecy = useCallback(() => {
    setState({
      loading: false,
      prophecy: null,
      error: null,
    });
    setLastRequest(null);
  }, []);

  return {
    ...state,
    consultOracle,
    retry,
    clearProphecy,
  };
}