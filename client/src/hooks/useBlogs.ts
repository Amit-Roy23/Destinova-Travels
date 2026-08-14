import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/axios';
import { BlogPost } from '../types';

export const useBlogs = () => {
  return useQuery<BlogPost[]>({
    queryKey: ['blogs'],
    queryFn: async () => {
      const res = await api.get('/blog');
      return res.data.data;
    },
  });
};

export const useBlogBySlug = (slug: string) => {
  return useQuery<BlogPost>({
    queryKey: ['blog', slug],
    queryFn: async () => {
      const res = await api.get(`/blog/${slug}`);
      return res.data.data;
    },
    enabled: Boolean(slug),
  });
};

export const useCreateBlog = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<BlogPost>) => {
      const res = await api.post('/blog', data);
      return res.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });
};

export const useDeleteBlog = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await api.delete(`/blog/${id}`);
      return res.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });
};
