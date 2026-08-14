import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/axios';
import { TourPackage } from '../types';

export const usePackages = (params?: { category?: string; search?: string; featured?: boolean }) => {
  return useQuery<TourPackage[]>({
    queryKey: ['packages', params],
    queryFn: async () => {
      const res = await api.get('/packages', { params });
      return res.data.data;
    },
  });
};

export const usePackageBySlug = (slug: string) => {
  return useQuery<TourPackage>({
    queryKey: ['package', slug],
    queryFn: async () => {
      const res = await api.get(`/packages/slug/${slug}`);
      return res.data.data;
    },
    enabled: Boolean(slug),
  });
};

export const useCreatePackage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<TourPackage>) => {
      const res = await api.post('/packages', data);
      return res.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['packages'] });
    },
  });
};

export const useUpdatePackage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<TourPackage> }) => {
      const res = await api.put(`/packages/${id}`, data);
      return res.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['packages'] });
    },
  });
};

export const useDeletePackage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await api.delete(`/packages/${id}`);
      return res.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['packages'] });
    },
  });
};
