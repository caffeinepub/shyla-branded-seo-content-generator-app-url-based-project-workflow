import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ProjectMeta, ProjectContent, ProjectSettings, UserProfile, ProjectStatus } from '../backend';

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

export function useListProjects() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ProjectMeta[]>({
    queryKey: ['projects'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSortedProjects();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useFetchProjectMeta(projectId: string | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ProjectMeta | null>({
    queryKey: ['projectMeta', projectId],
    queryFn: async () => {
      if (!actor || !projectId) return null;
      return actor.fetchProjectMeta(projectId);
    },
    enabled: !!actor && !actorFetching && !!projectId,
  });
}

export function useFetchProjectContent(projectId: string | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ProjectContent | null>({
    queryKey: ['projectContent', projectId],
    queryFn: async () => {
      if (!actor || !projectId) return null;
      return actor.fetchProjectContent(projectId);
    },
    enabled: !!actor && !actorFetching && !!projectId,
  });
}

export function useUpdateProjectMeta() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { id: string; title: string; isService: boolean; status: ProjectStatus }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateProjectMeta(params.id, params.title, params.isService, params.status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.invalidateQueries({ queryKey: ['projectMeta'] });
    },
  });
}

export function useSaveProjectContent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { projectId: string; content: ProjectContent }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveProjectContent(params.projectId, params.content);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['projectContent', variables.projectId] });
    },
  });
}

export function useSaveProjectSettings() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (settings: ProjectSettings) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveProjectSettings(settings);
    },
  });
}
