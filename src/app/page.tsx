'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Post } from './types/Post';

export default function Home() {
  const query = useQuery({
    queryKey: ['posts'],
    queryFn: async (): Promise<Post[]> => {
      const result = await axios.get(
        'https://jsonplaceholder.typicode.com/posts',
      );
      return result.data;
    },
  });

  return (
    <div>
      <main>Olá Mundo</main>

      {query.isLoading && <div>carregando...</div>}
      {query.isError && <div>Erro: {query.error.message}</div>}

      {query.data && (
        <ul>
          {query.data.map((post: Post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
