import { useQuery } from '@tanstack/react-query';
import { getPost, getPosts, getUsers } from './api';

export const usePosts = () => {
  const query = useQuery({
    networkMode: 'online',
    queryKey: ['posts'],
    queryFn: getPosts,
  });
  return query;
};

export const usePost = (id: number) => {
  return useQuery({
    queryKey: ['posts', id],
    queryFn: () => getPost(id),
  });
};

export const useUsers = () =>
  useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
  });
