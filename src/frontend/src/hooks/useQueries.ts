import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { FarmInput, UserProfile, ForecastResult, AcademySection } from '../backend';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Profit Prediction
export function usePredictProfitLoss() {
  const { actor } = useActor();

  return useMutation<ForecastResult, Error, FarmInput>({
    mutationFn: async (input: FarmInput) => {
      if (!actor) throw new Error('Actor not available');
      return actor.predictProfitLoss(input);
    },
  });
}

// Market Forecasts
export function useGetAllMarketForecasts() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Array<[bigint, string]>>({
    queryKey: ['marketForecasts'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMarketForecasts();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useAddMarketForecast() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      crop: string;
      expectedPrice: number;
      priceDirection: string;
      confidenceRange: number;
      timespan: number;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addMarketForecast(
        params.crop,
        params.expectedPrice,
        params.priceDirection,
        params.confidenceRange,
        params.timespan
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['marketForecasts'] });
    },
  });
}

export function useClearAllForecasts() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.clearAllForecasts();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['marketForecasts'] });
    },
  });
}

// Admin Queries
export function useIsCallerAdmin() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}

// Academy Queries
export function useGetAllAcademySections() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Array<[bigint, AcademySection]>>({
    queryKey: ['academySections'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllAcademySections();
    },
    enabled: !!actor && !actorFetching,
  });
}
